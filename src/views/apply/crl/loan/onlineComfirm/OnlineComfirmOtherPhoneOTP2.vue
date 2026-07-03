<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <div class="heading-h5">
      將傳送簡訊驗證碼到{{ personalData.otherPhone }}
    </div>
    <div class="item-group-landscape hover-pointer">
      <div class="other-validate-group" @click="cifValidateStep">
        <div class="paragraph-body1-Link other-validate-text">
          以留存於本行的手機號碼驗證
        </div>
        <img
          title="This is a tooltip"
          src="@/assets/images/arrows/right.svg"
          alt="right icon"
        />
      </div>
    </div>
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
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useStorage } from "@/utils/useStorage";

import VerificationInput from "@/components/VerificationInput.vue";
import TimeoutMessage from "@/components/TimeoutMessage.vue";
import Button from "@/components/Button.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import otpService from "@/apis/otp.js";
import loanService from "@/apis/loan.js";
import userService from "@/apis/user.js";

import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";

import { generateRandomOTPCode } from "@/utils/commonUtils";

const router = useRouter();
const { setGlobalLoading } = useGlobalStore();
const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode, showLoanDialog } = loanPopupStore;
const userInfoStore = useUserInfoStore();
const { setPersonalData, setComfirmlData, setCustInfo, setIdVerification } =
  userInfoStore;
const personalData = computed(() => userInfoStore.personalData);
const { setSession } = useStorage();

// --- States ---
// const custInfo = ref({
//   maskMobileNo: personalData?.value.maskMobileNo,
// });
const verificationCode = ref("");
const verificationTime = ref(0);
const timeOut = ref(0);
const customTimeOut = ref(120); // 需求調整調整為 120s
const seqNo = ref("");
const otpId = ref("");
const countdownInterval = ref(null);
const resendStatus = ref(true);
const verifyBtnStatus = ref(true);
const isProgressing = ref(false);
const otpCode = ref("");
const otpFailTimes = ref(0);
const verificationInputRef = ref(null);
const timeoutMessageRef = ref(null);
const serverTimeOut = ref(0);
const progressBarRef = ref(null);
const progressDisabled = ref(false); // 是否開放請求 OTP

// const hascif = computed(() => custInfo.value.maskMobileNo);

/** 元氣貸資料紀錄 */
const genkiRecordLog = async () => {
  let result = false;
  const request = {
    type: "confirmotp",
    custId: personalData.value.personalId,
  };

  await loanService
    .genkiRecordLog(request)
    .then((response) => {
      if (response.status !== 9999) {
        if (response.status === 200) {
          // 紀錄完成
          result = true;
          return;
        }
      }
      handleLoanErrorCode(response.body?.code);
    })
    .catch((error) => {
      console.error(error);
    });
  return result;
};

// 以留存於本行的手機號碼驗證
const cifValidateStep = () => {
  router.push({ name: "OnlineComfirmPhoneOTP" });
};

// 重送驗證
const resend = () => {
  verificationTime.value = serverTimeOut.value;
  verifyBtnStatus.value = false;
  startCountdown();
  setTimeout(() => {
    resendStatus.value = true;
  }, 300);
  clearVerificationInput();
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

function handleInputError() {
  // 重置計時器
  progressBarRef.value.restartProgress();
  clearVerificationInput();
  timeOut.value = 0;
  setTimeout(() => {
    timeOut.value = customTimeOut.value;
  });
  console.log("reset timeOut");
}

// 驗證碼錯誤，請重新輸入 Popup
const openOtpErrorPopup3 = () => {
  otpFailTimes.value += 1;
  if (otpFailTimes.value === 3) {
    progressDisabled.value = true;
    showLoanDialog({
      title: "貼心提醒",
      content: `你驗證碼輸入錯誤已累積${otpFailTimes.value}次，達3次將暫停簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。`,
      hideSpecialContact: true,
      buttonText2: "我知道了",
      buttonAction2: () => {
        window.location.href = "https://ebank.education.example.com/ecntr/";
      },
    });
  } else {
    showLoanDialog({
      title: "貼心提醒",
      content: `你驗證碼輸入錯誤已累積${otpFailTimes.value}次，達3次將暫停簡訊認證功能。<br />OTP簡訊已重新發送，請於有效時間內完成驗證。`,
      hideSpecialContact: true,
      buttonText2: "我知道了",
      buttonAction2: handleInputError,
      cancelAble: false,
    });
  }
};

// 檢查是否可發OTP
const queryOtpStatus = () => {
  const data = {
    custId: personalData.value.personalId,
  };

  setGlobalLoading(true);

  otpService
    .queryOtpStatus(data)
    .then((response) => {
      if (response.status === 200 && response.body) {
        if (response.body.status === "0") {
          otpFailTimes.value = Number(response.body.failTimes);
          // 產生動態簡訊密碼
          createOtp();
        } else {
          // 驗證碼錯誤超過次數
          progressDisabled.value = true;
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
        handleLoanErrorCode(response.body?.code);
      }
    })
    .catch((error) => {
      console.error(error);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

// 產生動態簡訊密碼
const createOtp = () => {
  const request = {
    custId: personalData.value.personalId,
    mobileNo: personalData.value.otherPhone,
    identifier: verificationCode.value,
    msgId: "PLoanOnlineComfirm",
  };

  setGlobalLoading(true);

  otpService
    .createOtp(request)
    .then((response) => {
      if (response.status === 200 && response.body) {
        const data = response.body;
        timeOut.value = customTimeOut.value;
        serverTimeOut.value = Number(data.timeOut) * 60;
        verificationTime.value = serverTimeOut.value;
        seqNo.value = data.seqNo;
        otpId.value = data.id;
        isProgressing.value = true;
        startCountdown(); // 倒數
      }
    })
    .catch((error) => {
      console.error(error);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

// 取得驗證碼
const getVerificationCode = async () => {
  // 產生驗證碼亂數
  verificationCode.value = generateRandomOTPCode();

  // 檢查是否可發OTP
  queryOtpStatus();
};

// 確認並進行驗證
const goVerificationCode = () => {
  if (otpCode.value.length < 6) {
    timeoutMessageRef.value.showMessage("請輸入正確驗證碼");
    return;
  }
  verifyOtp(otpCode.value);
};

// 驗證動態簡訊密碼
const verifyOtp = async (otp) => {
  setGlobalLoading(true);

  const request = {
    id: otpId.value,
    seqNo: seqNo.value,
    custId: personalData.value.personalId,
    mobileNo: personalData.value.otherPhone,
    pw: otp,
    msgId: "PLoanOnlineComfirm",
  };

  try {
    // 驗證OTP
    const response = await otpService.verifyOtp(request);
    if (response.status === 200 && response.body?.status === "0") {
      setSession("token", response.body?.token);
      setPersonalData({ useCifPhone: false });

      await getUserInfo();
      const accessStatus = await getOnlineConfirmDetail();

      setIdVerification(true);

      if (!accessStatus) return;

      let isRecordLog = await genkiRecordLog();
      if (isRecordLog) {
        router.push({ name: "OnlineComfirmLoanTerms" });
      }
    } else {
      openOtpErrorPopup3();
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 元氣貸取得對保明細資料
const getOnlineConfirmDetail = async () => {
  setGlobalLoading(true);

  const request = {
    custId: personalData.value.personalId,
  };

  try {
    const response = await loanService.getOnlineConfirmDetail(request);
    if (response.status !== 9999) {
      if (response.status === 200 && response.body) {
        setComfirmlData(response.body ?? {});
        return true;
      }
    }
    handleLoanErrorCode(response.body?.code, {
      code: response.body?.code,
      msg: response.body?.message,
      verified: true,
    });
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
  return false;
};

// 清空 VerificationInput
const clearVerificationInput = () => {
  if (verificationInputRef.value) {
    verificationInputRef.value.clearInputs();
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
    }
  } catch (error) {
    console.error(error);
  }
};
</script>

<style scoped>
.button {
  max-width: 100%;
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

.other-validate-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.other-validate-text {
  color: var(--primary-color);
}
</style>
