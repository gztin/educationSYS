// stores/agreementStore.js
import { defineStore } from "pinia";
import { ref } from "vue";

export const useAgreementStore = defineStore("agreement", () => {
  const agreementData = ref({
    originPath: "",
    isRead: false,
    currentReadingKey: "",
  });

  const reset = () => {
    agreementData.value = {
      originPath: "",
      isRead: false,
      currentReadingKey: "",
    };
  };

  const setAgreementData = (partialData = {}) => {
    agreementData.value = {
      ...agreementData.value,
      ...partialData,
    };
  };

  return {
    agreementData,
    reset,
    setAgreementData,
  };
});
