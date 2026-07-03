<template>
  <div class="heading-h5">
    {{ subTitle }}
  </div>

  <!-- 舊戶 -->
  <div v-if="props.hasCif === 'Y'" class="item-group-landscape hover-pointer">
    <div>這不是我的手機號碼</div>
    <img
      src="@/assets/images/icon/info.svg"
      alt="info icon"
      @click="openAddModifyPhonePopup"
    />
  </div>
  <!-- 新戶 -->
  <FieldInput
    v-else
    title="手機號碼"
    placeholder="請輸入手機號碼"
    v-model="mobileNo"
    :type="isProgressing ? 'disabled' : errors.mobileNo.type"
    :message="errors.mobileNo.message"
    max-length="10"
    inputmode="numeric"
    @input="transMobileNo('mobileNo')"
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

  <Button v-if="!isProgressing" class="button" @click="getVerificationCode">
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
      type="button"
      :disabled="verifyBtnStatus"
      @click.prevent="goVerificationCode"
    >
      確認，進行驗證
    </Button>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";

import Button from "@/components/Button.vue";

import FieldInput from "@/components/FieldInput.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import VerificationInput from "@/components/VerificationInput.vue";
import TimeoutMessage from "@/components/TimeoutMessage.vue";

import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
// import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useStorage } from "@/utils/useStorage";
import { generateRandomOTPCode } from "@/utils/commonUtils";
import { formatNumber } from "@/utils/formatUtils";
import otpService from "@/apis/otp";
import { isEmpty, updateError, validateInputs } from "@/utils/helperUtils";
import { isValidTaiwanMobile } from "@/utils/verificationUtils";

// ===== props & emits =====
const props = defineProps({
  // 舊戶／新戶判斷
  hasCif: {
    type: String,
    default: "N", // "Y" 舊戶 / "N" 新戶
  },
  // 顯示用遮罩手機號碼 (舊戶)
  maskMobileNo: {
    type: String,
    default: "",
  },
  // custId 從父層傳入（不直接依賴 store）
  custId: {
    type: String,
    required: true,
  },
  // 後端 OTP 用的 msgId，可在不同情境客製
  msgId: {
    type: String,
    default: "openDigitalActApply",
  },
  // 舊戶一進來就自動發 OTP
  autoSendWhenOldCustomer: {
    type: Boolean,
    default: true,
  },
  // 重新發送倒數秒數
  resendTimeOutProp: {
    type: Number,
    default: 90,
  },
});

const emit = defineEmits([
  "verified", // 驗證成功事件
]);

// ===== store =====
const confirmPopupStore = useConfirmPopupStore();
const { setGlobalLoading } = useGlobalStore();

// ===== state =====

// 使用 defineModel 取代 mobileNo prop + emit
const mobileNo = defineModel("mobileNo", {
  default: "",
});
const phoneOtpId = defineModel("phoneOtpId", {
  default: "",
});

const verificationCode = ref(""); // 驗證碼
const verificationTime = ref(0); // 輸入驗證碼倒數計時
const resendCountDownTime = ref(0); // 重新發送倒數計時
const timeOut = ref(300); // 後端回來的時間（秒）
const resendTimeOut = ref(props.resendTimeOutProp); // 重新發送時間（秒）
const { setSession } = useStorage();
const countdownInterval = ref(null);
const resendCountdownInterval = ref(null);
const verifyBtnStatus = ref(true);
const isProgressing = ref(false);

const otpCode = ref("");
const otpFailTimes = ref(0);
const verificationInputRef = ref(null);
const timeoutMessageRef = ref(null);
const progressBarRef = ref(null);

// 後端回傳的 OTP id / seqNo（不再塞回 store，元件內自己記）
const seqNo = ref("");

const errors = reactive({
  mobileNo: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(mobileNo.value) || "請輸入手機號碼",
      () => isValidTaiwanMobile(mobileNo.value) || "請輸入正確的手機號碼格式",
    ],
  },
});

const resendTitle = computed(() =>
  resendCountDownTime.value
    ? `重新發送(${resendCountDownTime.value}s)`
    : "重新發送"
);

// 判斷是否新戶決定內容
const subTitle = computed(() =>
  props.hasCif === "N"
    ? "驗證後將作為本行與你聯繫之號碼"
    : `將傳送簡訊驗證碼到${props.maskMobileNo}`
);

const progressDisabled = computed(() => otpFailTimes.value >= 3); // 是否開放請求 OTP

// ===== methods =====
const transMobileNo = () => {
  mobileNo.value = formatNumber(mobileNo.value);
  updateError(errors, "mobileNo");
};

// 取得驗證碼
const getVerificationCode = async () => {
  // 若是舊戶 (hasCif === "Y")，沒有輸入手機欄位就不用檢查
  if (props.hasCif === "N") {
    const formValid = validateInputs(errors);
    if (!formValid) return;
  }

  // 檢查是否可發 OTP
  await queryOtpStatus();
};

// 檢查是否可發 OTP
const queryOtpStatus = async () => {
  const request = {
    custId: props.custId,
  };
  setGlobalLoading(true);
  try {
    const response = await otpService.queryOtpStatus(request);
    if (response.body.status === "0") {
      otpFailTimes.value = Number(response.body.failTimes);
      // 產生動態簡訊密碼
      await createOtp();
    } else {
      openOtpErrorPopup();
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 產生動態簡訊密碼
const createOtp = async () => {
  // 產生驗證碼亂數
  verificationCode.value = generateRandomOTPCode();
  try {
    const request = {
      custId: props.custId,
      identifier: verificationCode.value,
      msgId: props.msgId,
      mobileNo: mobileNo.value, // 新戶用輸入的手機；舊戶可以事先帶進來
    };
    const response = await otpService.createOtp(request);

    if (response.body) {
      const data = response.body;
      timeOut.value = Number(data.timeOut) * 60;
      verificationTime.value = timeOut.value;
      resendCountDownTime.value = resendTimeOut.value;

      phoneOtpId.value = data.id;
      seqNo.value = data.seqNo;

      isProgressing.value = true;

      startCountdown();
    }
  } catch (error) {
    console.error(error);
  }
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

  // 輸入驗證碼的倒數計時
  countdownInterval.value = setInterval(() => {
    if (verificationTime.value > 0) {
      verificationTime.value--;
    } else {
      verifyBtnStatus.value = true;
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

// 重送驗證
const resend = () => {
  verificationTime.value = timeOut.value;
  resendCountDownTime.value = resendTimeOut.value;
  verifyBtnStatus.value = true;
  queryOtpStatus();
  clearVerificationInput();
};

// 驗證碼未輸入或輸入錯誤達3次 Popup
const openOtpErrorPopup = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    cancelAble: false,
    content:
      "你連續取得驗證碼但未輸入或輸入錯誤達3次，已停止簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。",
    buttonText2: "我知道了",
    buttonAction2: () => {
      window.location.href = "https://ebank.yuantabank.com.tw/ecntr/";
    },
  });
};

// 驗證碼錯誤，請重新輸入 Popup
const openOtpErrorPopup3 = () => {
  otpFailTimes.value += 1;
  if (otpFailTimes.value === 3) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      cancelAble: false,
      content: `你驗證碼輸入錯誤已累積${otpFailTimes.value}次，達3次將暫停簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。`,
      buttonText2: "我知道了",
      buttonAction2: () => {
        window.location.href = "https://ebank.yuantabank.com.tw/ecntr/";
      },
    });
  } else {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      cancelAble: false,
      content: `你驗證碼輸入錯誤已累積${otpFailTimes.value}次，達3次將暫停簡訊認證功能。<br />OTP簡訊已重新發送，請於有效時間內完成驗證。`,
      buttonText2: "我知道了",
      buttonAction2: () => {
        // 重置計時器
        progressBarRef.value?.restartProgress();
      },
    });
  }
};

// 如何新增/變更手機號碼
const openAddModifyPhonePopup = () => {
  const contentHtml = `<ol>
<li>若要新增/變更手機號碼，請備妥晶片卡與讀卡機至網銀進行變更，或洽本行臨櫃辦理。</li>
<li>請確認手機為可接收簡訊的狀態，以利簡訊收發。</li>
<li>若您連續取得認證密碼但未輸入或輸入錯誤達3次，將停止認證密碼功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。</li>
</ol>`;
  confirmPopupStore.showDialog({
    title: "如何新增/變更手機號碼",
    content: contentHtml,
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
};

// 清空 VerificationInput
const clearVerificationInput = () => {
  if (verificationInputRef.value) {
    verificationInputRef.value.clearInputs();
  }
};

// 確認並進行驗證
const goVerificationCode = () => {
  if (otpCode.value.length < 6) {
    timeoutMessageRef.value?.showMessage("請輸入正確驗證碼");
    return;
  }
  verifyOtp(otpCode.value);
};

const verifyOtpStatus = ref(false);

// 驗證動態簡訊密碼
const verifyOtp = async (otp) => {
  if (verifyOtpStatus.value) return;

  verifyOtpStatus.value = true; // 先鎖住，避免重複點擊
  setGlobalLoading(true);
  const request = {
    id: phoneOtpId.value,
    seqNo: seqNo.value,
    custId: props.custId,
    mobileNo: mobileNo.value,
    pw: otp,
    msgId: props.msgId,
  };

  try {
    const response = await otpService.verifyOtp(request);
    if (response.body.status === "0") {
      // 驗證成功，通知父層
      setSession("token", response.body.token);
      emit("verified");
    } else {
      openOtpErrorPopup3(); // 驗證失敗，顯示錯誤
      verifyOtpStatus.value = false; // 還原鎖定，允許重試
    }
  } catch (error) {
    console.error(error);
    verifyOtpStatus.value = false; // 發生錯誤也還原鎖定
  } finally {
    setGlobalLoading(false);
  }
};

onMounted(() => {
  // 舊戶一進來就自動發 OTP
  if (props.hasCif === "Y" && props.autoSendWhenOldCustomer) {
    getVerificationCode();
  }
});
</script>

<style scoped>
.button {
  max-width: 100%;
}

.field-input-container {
  width: 100%;
}

.item-group {
  display: flex;
  align-items: flex-end;
  gap: 8px;
  justify-content: space-between;
}

.item-group-landscape {
  align-items: center;
}

.paragraph-body1-EN {
  text-align: left;
}

.paragraph-body2-EN {
  color: var(--text-color);
}

.paragraph-body2 {
  color: var(--neutral-500-color);
}

@media (max-width: 768px) {
  .item-group {
    align-items: flex-start;
    flex-direction: column;
  }

  .progress-bar {
    width: 100%;
  }
}
</style>
