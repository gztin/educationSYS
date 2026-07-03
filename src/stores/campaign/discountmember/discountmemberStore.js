import { reactive } from "vue";
import { defineStore } from "pinia";
export const useDiscountmemberStore = defineStore("discountmember_info", () => {
  const qualifyData = {
    status: "",
  };

  const resultData = reactive({ ...qualifyData });

  const setResultData = (newPersonalData) => {
    Object.assign(resultData, newPersonalData);
  };

  const resetResultData = () => {
    Object.assign(resultData, qualifyData);
  };

  return {
    resultData,
    setResultData,
    resetResultData,
  };
});
