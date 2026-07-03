import { reactive } from "vue";
import { defineStore } from "pinia";
export const useMarketingNotificationsStore = defineStore(
  "marketingNotifications_info",
  () => {
    // --- initial data ---
    // 行銷通知資料
    const initialMarketingInfo = {
      isAccepted: null, // 是否接受行銷通知：null=未載入/未選擇
      isTwdAccepted: "", // 是否接受通知-台幣(Y/N/"")
      isCardAccepted: "", // 是否接受通知-信用卡(Y/N/"")
    };

    const qualifyData = {
      status: "",
    };

    // --- reactive data ---
    // 行銷通知資料
    const marketingInfo = reactive({
      ...initialMarketingInfo,
    });

    const resultData = reactive({ ...qualifyData });

    const setMarketingInfo = (newMarketingInfo) => {
      Object.assign(marketingInfo, newMarketingInfo);
    };

    const setResultData = (newResultData) => {
      Object.assign(resultData, newResultData);
    };

    const resetMarketingInfo = () => {
      Object.assign(marketingInfo, initialMarketingInfo);
    };

    const resetResultData = () => {
      Object.assign(resultData, qualifyData);
    };

    const resetAll = () => {
      resetMarketingInfo();
      resetResultData();
    };

    return {
      marketingInfo,
      resultData,
      setMarketingInfo,
      setResultData,
      resetMarketingInfo,
      resetResultData,
      resetAll,
    };
  }
);
