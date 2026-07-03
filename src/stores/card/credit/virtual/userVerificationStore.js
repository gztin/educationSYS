import { reactive } from "vue";
import { defineStore } from "pinia";

// 負責身分驗證的 store
export const useUserVerificationStore = defineStore(
  "cardCreditApply_userVerification",
  () => {
    // 共用
    const initialUserInfo = {
      serviceType: "apply", // 帳戶類型: 開卡'apply'、查詢'query'、補發'reissue'
      custId: "", // 身分證
      birthday: "", // 生日
      selectCard: {
        // 選擇信用卡資訊
        // 還有其他資訊...
        label: "",
        value: "",
        url: "",
      },
    };

    // 暫存資訊-OTP
    const initOtpInfo = {
      applyCaseNo: "", // 申請案件編號
      maskMobileNo: "", // 隱碼的手機
      maskEmailAddr: "", // 隱碼的mail
      verificationCode: "", // 核卡驗證碼
      phoneOtpId: "", // 電話驗證的 otpId
      cardApply: null, // 開卡申請結果，通常是boolean
      moiResult: null, // 戶政司檢核結果:「補發」才需要檢核戶政司結果，其他帶空字串
    };

    // 結果頁
    const initResultInfo = {
      uiResult: null, // 結果:boolean
      errorMessage: "請洽客服人員 02-2182-1968", //error message
    };

    const userInfo = reactive({ ...initialUserInfo });
    const otpInfo = reactive({ ...initOtpInfo });
    const resultInfo = reactive({ ...initResultInfo });

    const setUserInfo = (newUserInfo) => {
      Object.assign(userInfo, newUserInfo);
    };

    const setOtpInfo = (newTempInfo) => {
      Object.assign(otpInfo, newTempInfo);
    };
    const setResultInfo = (newTempInfo) => {
      Object.assign(resultInfo, newTempInfo);
    };

    const resetAll = (initServiceType) => {
      Object.assign(userInfo, {
        ...initialUserInfo,
        serviceType: initServiceType, //保留這個欄位
      });
      Object.assign(otpInfo, initOtpInfo);
      Object.assign(resultInfo, initResultInfo);
    };

    return {
      userInfo,
      otpInfo,
      resultInfo,

      setUserInfo,
      setOtpInfo,
      setResultInfo,

      resetAll,
    };
  }
);
