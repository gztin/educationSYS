import { defineStore } from "pinia";
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useStorage } from "@/utils/useStorage";

export const useTimeoutPopupStore = defineStore("timeoutPopup", () => {
  const router = useRouter();
  const route = useRoute();
  const { deleteSession } = useStorage();
  // --- State ---
  const isVisible = ref(false);
  const initCountDown = 600;
  const countdown = ref(initCountDown);
  let countdownInterval = null;
  let isCounting = false;

  // --- Actions ---
  const showDialog = () => {
    isVisible.value = true;
  };
  const hideDialog = () => {
    isVisible.value = false;
  };

  const clearCountdown = () => {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
      isCounting = false;
    }
  };

  // 專門處理逾時後的導向邏輯
  const handleTimeoutRedirect = () => {
    // 1. 先清除敏感資料
    deleteSession(["token", "id"]);

    // 2. 取得當前路徑
    const currentPath = route.path;

    // 3. 根據路徑決定導向哪裡 (使用 Vue Router 的 name)
    if (currentPath.startsWith("/open")) {
      router.replace({ name: "Homepage" });
    } else if (currentPath.startsWith("/apply")) {
      router.replace({ name: "LoanHomepage" });
    } else {
      // 預設導回首頁
      router.replace({ name: "Homepage" });
    }
  };

  const startCountdown = () => {
    if (isCounting) return;

    isCounting = true;
    countdownInterval = setInterval(() => {
      if (countdown.value > 0) countdown.value--;

      if (countdown.value === 60) showDialog();

      if (countdown.value === 0) {
        clearCountdown();
        hideDialog();
        // --- 這裡呼叫新的導向邏輯 ---
        handleTimeoutRedirect();
      }
    }, 1000);
  };

  const resetCountdown = () => {
    clearCountdown();
    countdown.value = initCountDown;
    startCountdown();
  };

  return {
    isVisible,
    countdown,
    showDialog,
    hideDialog,
    startCountdown,
    resetCountdown,
    clearCountdown,
  };
});
