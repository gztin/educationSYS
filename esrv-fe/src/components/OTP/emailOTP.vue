<template>
  <div class="heading-h5">驗證本行與你聯繫之電子郵件信箱</div>

  <FieldInput
    title="Email"
    subTitle="編輯"
    :showSubTitle="isProgressing"
    :subTitleOnClick="subTitleOnClick"
    placeholder="請輸入電子信箱"
    v-model="email"
    :type="errors.email.type"
    :message="errors.email.message"
    @onBlur="validateEmail"
  />

  <!-- 進度條 -->
  <div class="progress-bar" v-if="isProgressing">
    <ProgressBar
      ref="progressBarRef"
      :title="resendTitle"
      :duration="resendTimeOut"
      :disabled="progressDisabled"
      @startProgress="resend"
    />
  </div>

  <Button
    v-if="!isProgressing"
    class="button"
    style="max-width: 100%"
    @click="getVerificationCode"
  >
    取得驗證碼
  </Button>

  <!-- 驗證碼輸入區域 -->
  <div v-if="isProgressing" class="item-group-24">
    <div class="divider"></div>
    <div class="heading-h5">請輸入驗證碼</div>
    <div class="item-group-24">
      <div class="item-group-8">
        <div class="paragraph-body2-EN">{{ verificationCode }}</div>
        <VerificationInput
          ref="verificationInputRef"
          v-model="otpCode"
          @update:complete="(val) => (verifyBtnStatus = !val)"
          @enterSubmit="goVerificationCode"
        />
        <TimeoutMessage ref="timeoutMessageRef" />
        <div class="paragraph-body2">
          <span>系統已發送驗證碼，請於</span>
          <span style="color: red">{{ verificationTime }}</span>
          <span>秒內驗證完成</span>
        </div>
      </div>
    </div>
    <Button
      class="button"
      style="max-width: 100%"
      :disabled="verifyBtnStatus"
      @click="goVerificationCode"
    >
      確認，進行驗證
    </Button>
  </div>

  <!-- 電子信箱重複對話框 -->
  <teleport to="body">
    <DuplicateDialog
      v-if="dialog.isDuplicate"
      :type="dialog.type"
      :title="dialog.title"
      :subTitle="dialog.subTitle"
      :description="dialog.description"
      :checkbox-items="checkboxItems"
      :reason-list="reasonList"
      v-model:dupCode="dialog.dupCode"
      v-model:dupDesc="dialog.dupDesc"
      @close="handleDuplicateClose"
      @confirm="handleConfirm"
    />
  </teleport>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from "vue";

import { isEmail } from "@/utils/verificationUtils";

import otpService from "@/apis/otp.js";
import userService from "@/apis/user.js";
import esrvService from "@/apis/esrv.js";

import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";
import { useStorage } from "@/utils/useStorage";

import { upJsonFormat } from "@/utils/commonUtils";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import VerificationInput from "@/components/VerificationInput.vue";
import TimeoutMessage from "@/components/TimeoutMessage.vue";
import DuplicateDialog from "@/components/DuplicateDialog.vue"; // 路徑照你的專案調整

// ===== props & emits =====
const props = defineProps({
  custId: {
    type: String,
    required: true,
  },
  // 後端 email OTP 用到
  phoneOtpId: {
    type: String,
    default: "",
  },
  applyCaseNo: {
    type: String,
    default: "",
  },
  caseType: {
    type: String,
    default: "OPA",
  },
  msgId: {
    type: String,
    default: "openDigitalActApply",
  },
  // 重新發送時間
  resendTimeOutProp: {
    type: Number,
    default: 90,
  },
});

// ✅ email 改用 defineModel，讓父層可以 v-model:email
const email = defineModel("email", {
  type: String,
  default: "",
});

const emit = defineEmits([
  // 驗證成功事件，將 verifyEmailOtp 回傳 body 丟給父層
  "verified",
]);

// ===== stores =====
const { setGlobalLoading } = useGlobalStore();
const { setSession } = useStorage();
const confirmPopupStore = useConfirmPopupStore();

// ===== state =====
const errors = reactive({
  email: {
    type: "default",
    message: "",
    valid: false,
  },
});

const verificationCode = ref(""); // 驗證碼頁面識別用字母
const verificationTime = ref(0); // 輸入驗證碼倒數計時
const resendCountDownTime = ref(0); // 重新發送倒數計時
const resendTimeOut = ref(props.resendTimeOutProp); // 重新發送時間

const countdownInterval = ref(null);
const resendCountdownInterval = ref(null);
const isProgressing = ref(false);
const verifyBtnStatus = ref(true);
const isEmailDuplicateConfirmFlag = ref(false);

const otpCode = ref("");
const verificationInputRef = ref(null);
const timeoutMessageRef = ref(null);
const serverTimeOut = ref(0);

const progressBarRef = ref(null);
const progressDisabled = ref(false); // 是否開放請求 OTP (目前沿用原本寫法)

// ===== Email 重複 dialog 狀態 =====
const initDialog = {
  isDuplicate: false,
  type: "",
  title: "",
  subTitle: "",
  description: "",
  dupCode: "",
  dupDesc: "",
};

const dialog = ref({
  ...initDialog,
});

// 重複EMAIL確認勾選項目
const checkboxItems = [
  {
    key: "checkbox1",
    text: "我確認此電子信箱正確無誤且為本人使用",
    disabled: false,
  },
];

const reasonList = ref([
  { value: "1", label: "本人確認與親友共用電子郵件信箱" },
  {
    value: "2",
    label: "無法確定與誰共用電子郵件信箱，惟此電子信箱確實為本人所使用",
  },
  { value: "9", label: "其它原因" },
]);

const resendTitle = computed(() =>
  resendCountDownTime.value
    ? `重新發送(${resendCountDownTime.value}s)`
    : "重新發送"
);

// ===== Methods =====

/** 點「編輯」：解除進行中，恢復 email 可編輯 */
const subTitleOnClick = () => {
  isProgressing.value = false;
  errors.email.type = "default";
};

/** 鎖定 email 輸入框 */
const lockEmailInput = (type = "disabled") => {
  errors.email.type = type;
};

// 重送驗證
const resend = async () => {
  await getVerificationCode();
  verifyBtnStatus.value = true;
  clearVerificationInput();
  startCountdown();
};

// 倒數輸入驗證秒數
const startCountdown = () => {
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }

  if (resendCountdownInterval.value) {
    clearInterval(resendCountdownInterval.value);
  }

  // 重新發送的倒數計時
  resendCountdownInterval.value = setInterval(() => {
    if (resendCountDownTime.value > 0) {
      resendCountDownTime.value--;
    } else {
      clearInterval(resendCountdownInterval.value);
    }
  }, 1000);

  // 驗證碼輸入倒數
  countdownInterval.value = setInterval(() => {
    if (verificationTime.value > 0) {
      verificationTime.value--;
    } else {
      verifyBtnStatus.value = true;
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

// 取得驗證碼（主流程）
const getVerificationCode = async () => {
  // 驗證 EMAIL 必填 + 格式
  if (!validateEmail()) return;

  // 判斷 email 是否重複（只要有改過 email 就要重新確認）
  if (!isEmailDuplicateConfirmFlag.value) {
    const isRepeatOk = await emailRepeatCheck();
    if (!isRepeatOk) return;
  }

  // 檢查是否可發 OTP
  await queryOtpStatus();
};

// 檢查是否可發 OTP
const queryOtpStatus = async () => {
  // 鎖定 email 輸入框
  lockEmailInput();
  const request = {
    custId: props.custId,
  };
  setGlobalLoading(true);
  try {
    const response = await otpService.queryOtpStatus(request);
    if (response.status === 200 && response.body) {
      if (response.body.status === "0") {
        // 產生動態 EMAIL 密碼
        createEmailOtp();
      } else {
        // 驗證碼錯誤超過次數
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content:
            "你連續取得驗證碼但未輸入或輸入錯誤達3次，已停止簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。",
          buttonText2: "我知道了",
          buttonAction2: () => {
            window.location.href = "https://ebank.yuantabank.com.tw/ecntr/";
          },
        });
      }
    } else {
      console.log(response.body?.code);
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 產生動態 EMAIL 密碼
const createEmailOtp = async () => {
  const request = {
    id: props.phoneOtpId, // 原本是 custInfo.phoneOtpId
    msgId: props.msgId,
    custId: props.custId,
    email: email.value,
    applyCaseNo: props.applyCaseNo,
    caseType: props.caseType,
  };

  setGlobalLoading(true);

  try {
    const response = await otpService.createEmailOtp(request);
    const { status, body } = response;
    if (status === 200 && body) {
      const data = body;

      verificationCode.value = data.partAlphabet; // 取得網頁識別碼

      serverTimeOut.value = Number(5) * 60;
      verificationTime.value = serverTimeOut.value;
      resendCountDownTime.value = resendTimeOut.value;
      // emailOtpId 直接放在內部 ref
      emailOtpId.value = data.id || "";
      isProgressing.value = true;
      startCountdown(); // 倒數
    } else {
      lockEmailInput("default");
      // 失敗跳錯誤提醒
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `${body.message}(${body.code})`,
        buttonText2: "我知道了",
      });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 儲存 emailOtpId（內部用）
const emailOtpId = ref("");

// 確認並進行驗證
const goVerificationCode = () => {
  if (otpCode.value.length < 6) {
    timeoutMessageRef.value?.showMessage("請輸入正確驗證碼");
    return;
  }
  verifyEmailOtp(otpCode.value);
};

// 驗證動態 Email 密碼
const verifyEmailOtp = async (otp) => {
  const request = {
    otpId: props.phoneOtpId, // 原本 custInfo.phoneOtpId
    id: emailOtpId.value,
    custId: props.custId,
    email: email.value,
    partAlphabet: verificationCode.value,
    pw: otp,
    msgId: props.msgId,
  };
  setGlobalLoading(true);
  try {
    const response = await otpService.verifyEmailOtp(request);
    if (response.status === 200 && response.body?.status === "0") {
      setSession("id", props.custId);
      setSession("token", response.body?.token);
      emit("verified");
    } else {
      openOtpErrorPopup3();
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 清空 VerificationInput
const clearVerificationInput = () => {
  if (verificationInputRef.value) {
    verificationInputRef.value.clearInputs();
  }
};

function handleInputError() {
  // 重置計時器
  progressBarRef.value?.restartProgress();
}

// 驗證碼錯誤，請重新輸入 Popup
const openOtpErrorPopup3 = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: `你驗證碼輸入錯誤。<br />驗證碼已重新發送，請於有效時間內完成驗證。`,
    buttonText2: "我知道了",
    buttonAction2: handleInputError,
  });
};

// 驗證 email
const validateEmail = () => {
  const isValid = isEmail(email.value);

  errors.email.type = isValid ? "default" : "error";
  errors.email.message = isValid ? "說明文字" : "請輸入正確電子信箱郵件格式";
  errors.email.valid = isValid;
  return isValid;
};

// ===== Email 重複相關 =====
const resetDialog = () => {
  dialog.value = { ...initDialog };
};

// 檢查 EMAIL 是否重覆
const emailRepeatCheck = async () => {
  setGlobalLoading(true);
  let pass = true;

  const request = {
    custId: props.custId,
    email: email.value,
  };
  try {
    const response = await userService.emailRepeatCheck(request);

    if (response.status === 200 && response.body?.result === "Y") {
      dialog.value = {
        isDuplicate: true,
        type: "email",
        title: "電子信箱重複原因",
        subTitle: email.value,
        description:
          "你本次新增/變更的電子信箱與本行其他客戶相同，請確認是否有和他人共用電子信箱的情形。若要修改，可回上一頁進行變更。",
        dupCode: "",
        dupDesc: "",
      };
      pass = false; // 要先處理 dialog，不能直接往下發 OTP
    } else {
      dialog.value.isDuplicate = false;
    }
  } catch (error) {
    pass = false;
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }

  return pass;
};

// Email 重複彈窗關閉事件
const handleDuplicateClose = () => {
  resetDialog();
  clearInterval(countdownInterval.value);
};

// Email 重複對話框 確認
const handleConfirm = async () => {
  isEmailDuplicateConfirmFlag.value = true;

  const codeObj = dialog.value.dupCode;
  const codeValue =
    typeof codeObj === "string" ? codeObj : codeObj?.value || "";
  const codeLabel =
    dialog.value.dupDesc ||
    (typeof codeObj === "string" ? "" : codeObj?.label || "");

  resetDialog();
  setGlobalLoading(true);
  try {
    const body = {
      custId: props.custId,
      valType: "1",
      val: email.value,
      reCode: codeValue,
      reDesc: codeLabel,
    };
    const response = await esrvService.recordRepearReson(body);
    if (response.status === 200) {
      // 確認完重複原因後，再檢查是否可發 OTP
      await queryOtpStatus();
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// email 有修改時，要重新做重複確認
watch(
  () => email.value,
  () => {
    isEmailDuplicateConfirmFlag.value = false;
  }
);

// 取列表：Email 重複原因清單
const getOptionListByType = async () => {
  try {
    const request = {
      types: ["DuplicateEmailReason"],
    };
    const response = await esrvService.getOptionListByType(request);
    if (response.status === 200 && response.body) {
      response.body.forEach((item) => {
        switch (item.type) {
          case "DuplicateEmailReason":
            reasonList.value = upJsonFormat(item.optionList, "value", "cnname");
            break;
          default:
            break;
        }
      });
    }
  } catch (error) {
    console.error(error);
  }
};

onMounted(() => {
  getOptionListByType();
});
</script>

<style scoped>
.button {
  max-width: 100%;
}
</style>
