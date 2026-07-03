<template>
  <div class="item-group-8">
    <ol>
      <li>
        請備妥有相片之身分證明文件，包含：中華民國身分證及第二證件(二擇一：健保卡、駕照)。
      </li>
      <li>請保持面部乾淨，請勿帶口罩進行驗證。</li>
      <li>拍攝證件過程中，請避免證件反光或陰影。</li>
    </ol>
  </div>
  <div class="paragraph-body1 content-container item-group-8">
    <div class="heading-h5 content-title" @click="fastPass">
      手機掃條碼，即可輕鬆完成
    </div>
    <canvas ref="canvasEl"></canvas>
    <div class="countDown-container">
      <p>逾時5分鐘請按更新鈕</p>
      <p>{{ minutes }}:{{ seconds }}</p>
      <p @click="resend" class="refresh">
        <img :src="iconRefresh" alt="refresh icon" />
      </p>
    </div>
  </div>

  <div class="item-group-16">
    <div class="item-group-landscape">
      <!-- <Button outlined :disabled="resendStatus" @click="resend">更新QR code</Button> -->
      <!-- <Button outlined @click="resend">更新QR code</Button> -->
      <Button @click="checkStatus" style="max-width: 100%">掃描完成</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import QRCode from "qrcode";
import logo from "@/assets/images/logo/logo-qrcode.png";
import facemeService from "@/apis/faceme.js";
import handleError from "@/utils/errorHandler";
import { isProduction } from "@/utils/commonUtils";

import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/personalAccount/userVerificationStore";
import { useGlobalStore } from "@/stores/globalStore";

const router = useRouter();

const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const userVerificationStore = useUserVerificationStore();
const globalStore = useGlobalStore();

const { setGlobalLoading } = globalStore;
// const { showLoanDialog } = confirmPopupStore;
// const { setFaceMeInfo } = userVerificationStore;

const faceMeInfo = userVerificationStore.faceMeInfo;
const reservationUser = userInfoStore.reservationUser;

const canvasEl = ref(null); // QRCode
const intervalId = ref(null);
const isLoading = ref(false); // 請求鎖定狀態
const isCheckStatusClicked = ref(false);
const errorPage = "BookBankResult_personal"; // 引導錯誤頁

const iconRefresh = require("@/assets/images/icon/refresh_outline.svg");

// --- States ---
const verificationTime = ref(300); // QRCode有效時限倒數計時器初始值
const minutes = computed(() => {
  const mathMinutes = Math.floor(verificationTime.value / 60);
  return mathMinutes < 10 ? "0" + mathMinutes : mathMinutes;
});
const seconds = computed(() => {
  const mathSeconds = verificationTime.value % 60;
  return mathSeconds < 10 ? "0" + mathSeconds : mathSeconds;
});
const countdownInterval = ref(null);
// const resendStatus = ref(true);

onMounted(async () => {
  await createFAuthPage();
  startCountdown();
});

onBeforeUnmount(() => {
  clearInterval(intervalId.value);
});

// --- Methods ---

// 倒數秒數
const startCountdown = () => {
  // Ensure previous timer is cleared
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }
  verificationTime.value = 300;

  countdownInterval.value = setInterval(() => {
    if (verificationTime.value > 0) {
      verificationTime.value--;
    } else {
      // resendStatus.value = false;
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

// 更新QR code
const resend = () => {
  startCountdown();
  setTimeout(async () => {
    await createFAuthPage();
    // resendStatus.value = true;
  }, 300);
};

// 產生QR code
const setQRCode = () => {
  QRCode.toCanvas(
    canvasEl.value,
    faceMeInfo.url,
    {
      width: 300,
      margin: 2,
    },
    (error) => {
      if (error) console.error("QRCode error:", error);

      const ctx = canvasEl.value?.getContext("2d");
      const img = new Image();
      img.src = logo;
      img.onload = () => {
        const logoSize = 40;
        const x = (canvasEl?.value?.width - logoSize) / 2;
        const y = (canvasEl?.value?.height - logoSize) / 2;
        if (ctx) ctx.drawImage(img, x, y, logoSize, logoSize);
      };
    }
  );
};

// 產生QRCodeURL
const createFAuthPage = async () => {
  clearInterval(intervalId.value);
  setGlobalLoading(true);

  // eslint-disable-next-line
  const request = {
    custId: reservationUser.custId,
    applyCaseNo: reservationUser.applyCaseNo,
    isDesktop: "Y",
    caseType: "APT",
  };

  try {
    const response = await facemeService.createFAuthPage(request);
    if (
      response.status !== 9999 &&
      response.status === 200 &&
      response.body?.url &&
      response.body?.taskUUID
    ) {
      faceMeInfo.taskUuid = response.body.taskUUID;
      faceMeInfo.url = response.body.url;
      setQRCode();
      startPolling();
    } else {
      userInfoStore.setBookBankInfo({
        txnErrorCode: response.body?.code ?? "",
        txnResult: "IDF",
      });

      handleError({
        error: response.body || {},
        errorPage,
        verified: true,
        faceMeError: true,
      });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// // 每5秒自動檢查checkFAuthTask
const startPolling = () => {
  intervalId.value = setInterval(checkFAuthTask, 5000);
};

// 檢查FAuth task狀態
const checkFAuthTask = async () => {
  // 如果正在載入，則不發起新的請求
  if (isLoading.value) return;
  isLoading.value = true;

  const request = {
    taskUuid: faceMeInfo.taskUuid,
  };
  try {
    const response = await facemeService.checkFAuthTask(request);
    if (response.status === 200 && response.body) {
      if (response.body === "READY") {
        if (isCheckStatusClicked.value) {
          isCheckStatusClicked.value = false;
          confirmPopupStore.showDialog({
            title: "先等等",
            content: "透過手機相機掃描QRcode，就可以在手機進行證件確認喔!",
            buttonText2: "我知道了",
            buttonAction2: () => {},
          });
        }
      } else {
        faceMeInfo.fAuthTaskstatus = response.body;
        clearInterval(intervalId.value);
        router.push({
          name: "FaceMeComeBackView_personal",
          query: {
            taskUuid: faceMeInfo.taskUuid,
            applyCaseNo: reservationUser.applyCaseNo,
          },
        });
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    isLoading.value = false;
  }
};

// 掃描完成，checkFAuthTask
// 防抖函數：限制按鈕頻繁點擊
let debounceTimer = null;
const checkStatus = () => {
  // router.push({ name: "FaceMeComeBackView_personal" });
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    isCheckStatusClicked.value = true;
    checkFAuthTask();
  }, 1000); // 1000 毫秒內重複點擊只會觸發一次
};

const fastPass = () => {
  if (isProduction) return;
  faceMeInfo.fastPass = true;
  router.push({
    name: "FaceMeComeBackView_personal",
    query: {
      taskUuid: faceMeInfo.taskUuid,
      applyCaseNo: reservationUser.applyCaseNo,
    },
  });
};
</script>

<style scoped>
.content-container {
  margin: 0 auto;
}
.content-title {
  text-align: center;
  color: var(--highlight-color);
}

.countDown-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.refresh {
  cursor: pointer;
}
</style>
