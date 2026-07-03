import { defineStore } from "pinia";
import { ref } from "vue";

export const useStepperStore = defineStore("stepper", () => {
  const currentStep = ref(1);
  const totalSteps = ref(6);
  const stepList = ref([]);
  const isStepperVisible = ref(false);
  const taiwanese = ref(false);
  const applyCreditCard = ref(false);

  // 這裡是你的集中式對應表
  const stepperMap = [
    {
      url: "/open/aoa/preOpen", // 模糊比對用統一開頭
      stepList: [
        "身分驗證",
        "資料填寫",
        "開戶目的",
        "服務開通",
        "申辦信用卡",
        "分行預約",
      ],
    },
    {
      url: "/open/aoa/digitalUpgradeBooking",
      stepList: ["資料填寫", "申辦信用卡", "服務開通", "分行預約"],
    },
    {
      url: "/open/aoa/digitalApply",
      stepList: ["身分驗證", "eKYC", "資料填寫"],
    },
    {
      url: "/apply/crl/creditLoanApply",
      stepList: ["簽署同意", "資料填寫", "資料確認", "預覽合約"],
    },
    {
      url: "/apply/crl/creditInstallmentApply",
      stepList: ["簽署同意", "資料填寫", "資料確認", "預覽合約"],
    },
    {
      url: "/campaign/discountmember/ebank",
      stepList: ["身分驗證", "約定條款", "申辦結果"],
    },
    {
      url: "/campaign/discountmember/account",
      stepList: ["身分驗證", "約定條款", "申辦結果"],
    },
    {
      url: "/campaign/discountmember/creditCard",
      stepList: ["身分驗證", "約定條款", "申辦結果"],
    },
    {
      url: "/campaign/discountmember/debitCard",
      stepList: ["身分驗證", "約定條款", "申辦結果"],
    },
    {
      url: "/campaign/discountmember/otp",
      stepList: ["身分驗證", "約定條款", "申辦結果"],
    },
    {
      url: "/campaign/discountmember/agreementTerms",
      stepList: ["身分驗證", "約定條款", "申辦結果"],
    },
    {
      url: "/other/marketingNotifications",
      stepList: ["身分驗證", "資料填寫", "申請結果"],
    },
    {
      url: "/card/credit/virtual",
      stepList: ["身分驗證", "資料填寫", "申辦結果"],
    },
  ];

  const setCurrentStep = (step) => {
    currentStep.value = step;
    // 如果外國人，因移除身分驗證 step - 1
    if (step >= 2 && !taiwanese.value) {
      currentStep.value--;
    }
  };

  const setTotalSteps = (steps) => {
    totalSteps.value = steps;
  };

  const setStepList = (list) => {
    stepList.value = list;
  };

  const setisStepperVisible = (visible) => {
    isStepperVisible.value = visible;
  };

  const toggleVisibility = () => {
    isStepperVisible.value = !isStepperVisible.value;
  };

  const setTaiwanese = (value) => {
    taiwanese.value = value;
  };

  const setApplyCreditCard = (value) => {
    applyCreditCard.value = value;
  };

  const getStepListByUrl = (path) => {
    const matched = stepperMap.find((item) => path.includes(item.url));
    let stepList = [];
    if (matched) {
      // 深拷貝，避免改動原始資料
      stepList = [...matched.stepList];
      // 如果不需要申辦信用卡，就移除
      if (!applyCreditCard.value && stepList.includes("申辦信用卡")) {
        stepList = stepList.filter((step) => step !== "申辦信用卡");
      }
       // 如果外國人，就移除身分驗證
      if (!taiwanese.value && stepList.includes("身分驗證")) {
        stepList = stepList.filter((step) => step !== "身分驗證");
      }
    }
    return { stepList: stepList, totalSteps: stepList.length };
  };

  return {
    currentStep,
    totalSteps,
    stepList,
    isStepperVisible,
    setCurrentStep,
    setTotalSteps,
    setStepList,
    setisStepperVisible,
    setTaiwanese,
    setApplyCreditCard,
    toggleVisibility,
    getStepListByUrl,
  };
});
