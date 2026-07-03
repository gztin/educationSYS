<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">Email驗證</div>
    </div>
    <div class="heading-h5">驗證本行與你聯繫之電子郵件信箱</div>
    <FieldInput
      title="Email"
      subTitle="編輯"
      :showSubTitle="isProgressing"
      :subTitleOnClick="subTitleOnClick"
      placeholder="請輸入Email"
      v-model="reservationUser.email"
      :type="errors.email.type"
      :message="errors.email.message"
      @onBlur="validateEmail"
    />
    <!-- 進度條 -->
    <div class="progress-bar" v-if="isProgressing">
      <ProgressBar
        ref="progressBarRef"
        title="重新發送"
        :duration="timeOut"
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
        :disabled="verifyBtnStatus"
        @click="goVerificationCode"
      >
        確認，進行驗證
      </Button>
    </div>

    <!-- 電子信箱重複對話框 -->
    <Dialog
      v-if="isEmailDuplicate"
      :title="'電子信箱重複'"
      @close="handleEmailDuplicateClose"
    >
      <template #content>
        <div class="item-group-24 dialog-container">
          <div class="item-group-8">
            <div class="paragraph-body1-EN">{{ reservationUser.email }}</div>
            <div style="color: var(--highlight-color)">
              你本次新增/變更的電子信箱與本行其他客戶相同，請確認是否有和他人共用電子信箱的情形。若要修改，可回上一頁進行變更。
            </div>
          </div>
          <Checkbox
            :options="checkboxItems"
            @update:modelValue="handleConfirmEmail"
          />
          <div class="item-group-8" v-if="!isDialogEmailFormType">
            <Dropdown
              title="電子信箱重複原因"
              placeholder="請選擇"
              :options="reasonList"
              v-model="reservationUser.emailDupCode"
            />
            <InputTextArea
              v-if="otherReason"
              v-model="reservationUser.emailDupDesc"
              :maxLength="20"
              :rows="5"
              :cols="30"
              :auto-resize="true"
              @update:modelValue="emailDupDescChange"
            />
          </div>
          <div v-if="otherReason" style="color: var(--highlight-color)">
            確認後將發送驗證碼至你輸入的電子信箱
          </div>
        </div>
      </template>
      <template #footer>
        <div class="item-group-landscape dialog-container">
          <Button outlined @click="goBackToModify">返回修改</Button>
          <Button :disabled="isEmailConfirm" @click="handleConfirm">
            確認
          </Button>
        </div>
      </template>
    </Dialog>
  </div>
</template>

<script setup>
import { ref, computed, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
import { isEmail } from "@/utils/verificationUtils";

import Button from "@/components/Button.vue";
import Checkbox from "@/components/Checkbox.vue";
import Dropdown from "@/components/Dropdown.vue";
import InputTextArea from "@/components/InputTextArea.vue";
import Dialog from "@/components/Dialog.vue";
import FieldInput from "@/components/FieldInput.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import VerificationInput from "@/components/VerificationInput.vue";
import TimeoutMessage from "@/components/TimeoutMessage.vue";
import otpService from "@/apis/otp.js";
import userService from "@/apis/user.js";
import loanService from "@/apis/loan.js";
// import esrvService from "@/apis/esrv.js";

// import { useConstantsStore } from "@/stores/constantsStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useStorage } from "@/utils/useStorage";
// import { upJsonFormat } from "@/utils/commonUtils";

const { setGlobalLoading } = useGlobalStore();
const route = useRoute();
const router = useRouter();
const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode, showLoanDialog } = loanPopupStore;
const userInfoStore = useUserInfoStore();
const {
  setCustInfo,
  setPersonalData,
  setEmploymentInformation,
  setOverdraftAccount,
  setIdVerification,
} = userInfoStore;
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const applyDetails = computed(() => userInfoStore.applyDetails);
const productParam = route.params.product;

const { setSession } = useStorage();
const historyParams = history.state.params || {};
// 重複EMAIL確認勾選項目
const checkboxItems = [
  {
    key: "checkbox1",
    text: "我確認此電子信箱正確無誤且為本人使用",
    disabled: false,
  },
];

const reasonList = [
  { value: "1", label: "本人確認與親友共用電子郵件信箱" },
  {
    value: "2",
    label: "無法確定與誰共用電子郵件信箱，惟此電子信箱確實為本人所使用",
  },
  { value: "9", label: "其它原因" },
];

// --- States ---
const reservationUser = ref({
  email: personalData?.value.email,
  emailDupCode: "", //email重複原因
  emailDupDesc: "", //EMAIL重複說明
});

const errors = ref({
  email: {
    type: "default",
    message: "",
    valid: false,
  },
});

const isEmailDuplicate = ref(false);
const isEmailDuplicateConfirmFlag = ref(false); // 不重複跳 確認email重複 popup
const isDialogEmailFormType = ref(true);
const isEmailConfirm = ref(true);

const otherReason = ref(false);
const verificationCode = ref("");
const verificationTime = ref(0);
const timeOut = ref(0);
const customTimeOut = ref(120); // 需求調整調整為 120s
const countdownInterval = ref(null);
const isProgressing = ref(false);
const verifyBtnStatus = ref(true);
const resendStatus = ref(true);
const otpCode = ref("");
const otpId = ref("");
const verificationInputRef = ref(null);
const timeoutMessageRef = ref(null);
const serverTimeOut = ref(0);
const applyCaseNo = ref(null);
const progressBarRef = ref(null);
const progressDisabled = ref(false); // 是否開放請求 OTP

// const hascif = computed(() => {
//   return reservationUser.value.email ===  personalData?.value.email;
// });
// const hascif = computed(() => personalData?.value.email);
const useCifEmail = computed(() => {
  return reservationUser.value.email === personalData?.value.email;
});

// --- Methods ---

/** 編輯 email */
const subTitleOnClick = () => {
  isProgressing.value = false;
  errors.value.email.type = "default";
};

/** 鎖定 email 輸入框 */
const lockEmailInput = (type = "disabled") => {
  errors.value.email.type = type;
};

// 重送驗證
const resend = async () => {
  if (!useCifEmail.value && !isEmailDuplicateConfirmFlag.value) {
    await emailRepeatCheck();
    if (isEmailDuplicate.value) return;
  }

  verificationTime.value = serverTimeOut.value;
  verifyBtnStatus.value = false;
  startCountdown();
  setTimeout(() => {
    resendStatus.value = true;
  }, 300);

  lockEmailInput();

  // 檢查是否可發OTP
  queryOtpStatus();
};

// 倒數輸入驗證秒數
const startCountdown = () => {
  // Ensure previous timer is cleared
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }

  countdownInterval.value = setInterval(() => {
    if (verificationTime.value > 0) {
      verificationTime.value--;
      if (verificationTime.value > timeOut.value) resendStatus.value = false;
    } else {
      resendStatus.value = false;
      verifyBtnStatus.value = true;
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

// 取得驗證碼
const getVerificationCode = async () => {
  let email = reservationUser.value.email;
  errors.value.email.valid = isEmail(email);
  // 驗證 EMAIL 必填
  if (!email || !errors.value.email.valid) {
    return;
  }
  // 驗證EMAIL重複
  // if (!hascif.value) {
  if (!useCifEmail.value && !isEmailDuplicateConfirmFlag.value) {
    await emailRepeatCheck();
    if (isEmailDuplicate.value) return;
  }
  // email 驗證錯誤不發 OTP
  if (!errors.value.email.valid) {
    return;
  }

  lockEmailInput();

  // 檢查是否可發OTP
  queryOtpStatus();
};

// 檢查EMAIL是否重覆
const emailRepeatCheck = async () => {
  isDialogEmailFormType.value = true;
  isEmailConfirm.value = true;
  reservationUser.value.emailDupCode = "";
  reservationUser.value.emailDupDesc = "";
  const request = {
    custId: personalData.value.personalId,
    email: reservationUser.value.email,
  };

  await userService
    .emailRepeatCheck(request)
    .then((response) => {
      if (response.status === 200 && response.body?.result === "Y") {
        isEmailDuplicate.value = true;
      } else {
        // 等於N或各種非預期資料
        isEmailDuplicate.value = false;
      }
    })
    .catch((error) => {
      console.error(error);
    });
};

// 檢查是否可發OTP
const queryOtpStatus = () => {
  const request = {
    custId: personalData.value.personalId,
  };

  setGlobalLoading(true);

  otpService
    .queryOtpStatus(request)
    .then((response) => {
      if (response.status === 200 && response.body) {
        if (response.body.status === "0") {
          // 產生動態簡訊密碼
          createEmailOtp();
        } else {
          // 驗證碼錯誤超過次數
          showLoanDialog({
            title: "貼心提醒",
            content:
              "你連續取得驗證碼但未輸入或輸入錯誤達3次，已停止簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。",
            hideSpecialContact: true,
            buttonText2: "我知道了",
            buttonAction2: () => {
              window.location.href = "https://ebank.education.example.com/ecntr/";
            },
          });
        }
      } else {
        console.log(response.body?.code);
      }
    })
    .catch((error) => {
      console.error(error);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

// format進入頁參數
const formatEntryId = (value) => {
  if (typeof value !== "string") return "";
  const trimmedValue = value.trim();
  return trimmedValue ? trimmedValue.padStart(7, "0") : "";
};

// 線上信用貸款找進入頁參數
const getGenkiLoanFindEntryParams = async () => {
  const request = {
    custId: personalData.value.personalId,
    prdCode: productParam === "creditLoanApply" ? "6C" : "6D",
  };

  try {
    const response = await loanService.genkiLoanFindEntryParams(request);
    if (response.status !== 200 || !response.body) return;

    const apiEmpId = formatEntryId(response.body.empId);
    const apiRecommender = formatEntryId(response.body.recommender);

    if (apiEmpId) {
      applyDetails.value.saleseId = apiEmpId;
    }
    if (apiRecommender) {
      applyDetails.value.recommender = apiRecommender;
    }
  } catch (err) {
    console.error(err);
  }
};

// 取得案件編號
const getApplyCaseNo = async () => {
  const request = {
    custId: personalData.value.personalId,
    saleseId: applyDetails.value.saleseId,
  };
  try {
    const response = await loanService.genkiGetApplyCaseNo(request);
    if (response.status === 200 && response.body) {
      const data = response.body;
      applyCaseNo.value = data.applyCaseNo;
      applyDetails.value.applyCaseNo = data.applyCaseNo;
    }
  } catch (err) {
    console.error(err);
  }
};

// 產生動態EMAIL密碼
const createEmailOtp = async () => {
  // 線上信用貸款找進入頁參數
  await getGenkiLoanFindEntryParams();
  // 取得案件編號
  await getApplyCaseNo();

  const request = {
    id: historyParams?.otpId || "",
    msgId: personalData.value.useCifPhone
      ? "cifAccountOpenBookingSalary"
      : "accountOpenBookingSalary",
    custId: personalData.value.personalId,
    email: reservationUser.value.email,
    applyCaseNo: applyCaseNo.value,
    caseType: "CRL",
  };

  setGlobalLoading(true);

  otpService
    .createEmailOtp(request)
    .then((response) => {
      if (response.status === 200 && response.body) {
        const data = response.body;
        timeOut.value = customTimeOut.value;
        verificationCode.value = data.partAlphabet; // 取得網頁識別碼

        // TODO：timeOut should from API
        serverTimeOut.value = Number(5) * 60;
        verificationTime.value = serverTimeOut.value;
        otpId.value = data.id || "";
        isProgressing.value = true;
        startCountdown(); // 倒數
      } else {
        lockEmailInput("default");
        // 失敗跳錯誤提醒
        showLoanDialog({
          title: "貼心提醒",
          content: `${response.body.message}(${response.body.code})`,
          hideSpecialContact: true,
          buttonText2: "我知道了",
        });
      }
    })
    .catch((error) => {
      console.error(error);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

// 確認並進行驗證
const goVerificationCode = () => {
  if (otpCode.value.length < 6) {
    timeoutMessageRef.value.showMessage("請輸入正確驗證碼");
    return;
  }
  verifyEmailOtp(otpCode.value);
};

// 驗證動態Email密碼
const verifyEmailOtp = async (otp) => {
  setGlobalLoading(true);

  const request = {
    otpId: historyParams?.otpId || "",
    id: otpId.value || "",
    custId: personalData.value.personalId,
    email: reservationUser.value.email,
    partAlphabet: verificationCode.value,
    pw: otp,
    msgId: personalData.value.useCifPhone
      ? "cifAccountOpenBookingSalary"
      : "accountOpenBookingSalary",
  };

  try {
    // 驗證OTP
    const response = await otpService.verifyEmailOtp(request);
    if (response.status === 200 && response.body?.status === "0") {
      if (!useCifEmail.value) {
        setPersonalData({ email: reservationUser.value.email });
      }
      setSession("token", response.body?.token);

      await getUserInfo();
      await getOverdraftAcctList();

      setIdVerification(true);

      router.push({ name: "CreditLoanApply_AgreeToTheTerms" });
    } else {
      openOtpErrorPopup3();
    }
  } catch (error) {
    handleLoanErrorCode(error?.body?.code);
  } finally {
    setGlobalLoading(false);
  }
};

// 查主機客戶資料
const getUserInfo = async () => {
  const request = {
    custId: personalData.value.personalId,
  };

  try {
    const response = await userService.userInfo(request);
    if (response.status === 200 && response.body) {
      setCustInfo(response.body ?? {});
      setPersonalData({
        romanNameFlag: custInfo.value.nameroma50 ? "Y" : "N", // 是否具原住民身分
        romanName:
          (custInfo.value.nameroma50 ?? "") +
          (custInfo.value.nameroma100 ?? ""), // 原住民姓名
      });
      setEmploymentInformation({
        company: custInfo.value.employerName, // 公司名稱
        companyTel: custInfo.value.companyPhoneNo, // 公司電話號碼
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 取得透支台幣帳戶
const getOverdraftAcctList = async () => {
  const request = {
    custId: personalData.value.personalId,
    prdCode: productParam === "creditLoanApply" ? "6C" : "6D",
  };

  try {
    const response = await loanService.overdraftAcctList(request);
    if (response.status !== 9999) {
      if (response.status === 200 && response.body?.length > 0) {
        let arr = [];
        response.body.forEach((e) => {
          let item = {
            value: e["acctNo"],
            label: e["acctNo"],
            branchCode: e["branchCode"],
            hasFlagComprehensiveAcct: e["hasFlagComprehensiveAcct"],
          };
          arr.push(item);
        });
        setOverdraftAccount({ twdAcctInfoList: arr });
      } else {
        handleLoanErrorCode("NCL_0012");
      }
    } else {
      handleLoanErrorCode(response.body?.code);
    }
  } catch (error) {
    handleLoanErrorCode(error?.body?.code);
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
  progressBarRef.value.restartProgress();
  clearVerificationInput();
  timeOut.value = 0;
  setTimeout(() => {
    timeOut.value = customTimeOut.value;
  });
}

// 驗證碼錯誤，請重新輸入 Popup
const openOtpErrorPopup3 = () => {
  showLoanDialog({
    title: "貼心提醒",
    content: `你驗證碼輸入錯誤。<br />驗證碼已重新發送，請於有效時間內完成驗證。`,
    buttonText2: "我知道了",
    buttonAction2: handleInputError,
  });
};

// 驗證 email
const validateEmail = () => {
  let isValid = isEmail(reservationUser.value.email);
  if (isValid === true) {
    errors.value.email.type = "default";
    errors.value.email.message = "說明文字";
    errors.value.email.valid = true;
    return isValid;
  } else {
    errors.value.email.type = "error";
    errors.value.email.message = "請輸入正確電子信箱郵件格式";
    errors.value.email.valid = false;
    return isValid;
  }
};

// Email重複彈窗關閉事件
const handleEmailDuplicateClose = () => {
  isEmailDuplicate.value = false;
  isEmailDuplicateConfirmFlag.value = false;
  clearInterval(countdownInterval.value);
};

// 確認Email為本人使用
const handleConfirmEmail = (isChecked) => {
  isDialogEmailFormType.value = !(isChecked.length > 0);
  isEmailConfirm.value = true;
};

const emailDupDescChange = (value) => {
  if (value) {
    isEmailConfirm.value = false;
  } else {
    isEmailConfirm.value = true;
  }
};

// Email重複對話框 返回修改
const goBackToModify = () => {
  isProgressing.value = false;
  isEmailDuplicate.value = false;
  isEmailDuplicateConfirmFlag.value = false;
};

// Email重複對話框 確認
const handleConfirm = () => {
  isEmailDuplicate.value = false;
  isEmailDuplicateConfirmFlag.value = true;

  lockEmailInput();

  // 檢查是否可發OTP
  queryOtpStatus();
};

// 重複原因欄位異動
watch(
  () => [reservationUser.value.emailDupCode],
  () => {
    otherReason.value = reservationUser.value.emailDupCode.value === "9";
    reservationUser.value.emailDupDesc = "";
    if (otherReason.value) {
      isEmailConfirm.value = true;
    } else {
      isEmailConfirm.value = false;
    }
  }
);
watch(
  () => reservationUser.value.email,
  () => {
    isEmailDuplicateConfirmFlag.value = false;
  }
);
</script>

<style scoped>
.message {
  color: var(--error-color);
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  margin: 0;
  text-align: left;
}
.button {
  max-width: 100%;
}

.dialog-container {
  padding: 0 32px;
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

.paragraph-body1-EN {
  text-align: left;
}

.paragraph-body2-EN {
  color: var(--text-color);
}

.paragraph-body2 {
  color: var(--neutral-500-color);
}

.progress-bar {
  width: 100%;
}
</style>
