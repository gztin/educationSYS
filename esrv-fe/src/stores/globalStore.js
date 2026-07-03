import { defineStore } from "pinia";
import { ref } from "vue";

export const useGlobalStore = defineStore("global", () => {
  const globalLoading = ref(false);

  function setGlobalLoading(value) {
    if (typeof value === "boolean") {
      globalLoading.value = value;
    }
  }

  return {
    globalLoading,
    setGlobalLoading,
  };
});
