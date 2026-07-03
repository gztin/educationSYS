<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">掃描你的證件</div>
    </div>
    <div class="heading-h5">
      請提供彩色清晰之證件，並以橫式拍攝滿版避免反光。
    </div>

    <div class="paragraph-body1 content-container item-group-8">
      <div class="heading-h5 content-title">手機掃條碼，即可輕鬆完成</div>
      <div>逾時5分鐘請按更新鈕</div>
      <div>{{ minutes }}:{{ seconds }}</div>
      <canvas ref="canvasEl"></canvas>
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <!-- <Button outlined :disabled="resendStatus" @click="resend">更新QR code</Button> -->
        <Button outlined @click="resend">更新QR code</Button>
        <Button @click="checkStatus">掃描完成</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import QRCode from "qrcode";
import logo from "@/assets/images/logo/logo-qrcode.png";
import loanService from "@/apis/loan.js";
import facemeService from "@/apis/faceme.js";
import handleError from "@/utils/errorHandler";
import { isProduction } from "@/utils/commonUtils";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

const router = useRouter();
const confirmPopupStore = useConfirmPopupStore();
const { showLoanDialog } = confirmPopupStore;
const userInfoStore = useUserInfoStore();
const { setFaceMeInfo, setPersonalData, setApplyDetails } = userInfoStore;
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const applyDetails = computed(() => userInfoStore.applyDetails);
const faceMeInfo = computed(() => userInfoStore.faceMeInfo);

const url = ref(""); // FAuth引導網址
const taskUUID = ref(""); // FAuth UUID
const canvasEl = ref(null); // QRCode
const intervalId = ref(null);
const isLoading = ref(false); // 請求鎖定狀態
const isCheckStatusClicked = ref(false); // 點擊掃描完成按鈕
const errorPage = ref("CreditLoanApply_Result"); // 引導錯誤頁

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

// --- Methods ---
// 倒數秒數
const startCountdown = () => {
  // Ensure previous timer is cleared
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }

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
  verificationTime.value = 300;
  startCountdown();
  setTimeout(async () => {
    await createFAuthPage();
    setQRCode();
    // resendStatus.value = true;
  }, 300);
};

// 產生QR code
const setQRCode = () => {
  QRCode.toCanvas(
    canvasEl.value,
    url.value,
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

  const request = {
    caseType: "CRL",
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
    isDesktop: "Y",
  };

  try {
    const response = await facemeService.createFAuthPage(request);
    if (
      response.status !== 9999 &&
      response.status === 200 &&
      response.body?.url &&
      response.body?.taskUUID
    ) {
      url.value = response.body.url;
      taskUUID.value = response.body.taskUUID;
      userInfoStore.faceMeInfo.taskUuid = response.body.taskUUID;
      startPolling();
    } else {
      handleError({
        error: response.body || {},
        verified: true,
        faceMeError: true,
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 檢查FAuth task狀態
const checkFAuthTask = async () => {
  // 如果正在載入，則不發起新的請求
  if (isLoading.value) return;
  isLoading.value = true;

  const request = {
    taskUuid: taskUUID.value,
  };
  try {
    const response = await facemeService.checkFAuthTask(request);
    if (response.status === 200 && response.body) {
      if (response.body === "COMPLETED") {
        // FAuth完成
        faceMeInfo.value.fAuthTaskstatus = "COMPLETED";
        clearInterval(intervalId.value);
        doneFAuth();
      } else if (response.body === "FAILED" || response.body === "ERROR") {
        // FAuth失敗
        faceMeInfo.value.fAuthTaskstatus = "FAILED";
        clearInterval(intervalId.value);

        const params = { uuid: taskUUID.value };
        router.push({
          name: "CreditLoanApply_FaceMeComeBack",
          state: { params },
          query: { applyCaseNo: applyDetails.value.applyCaseNo },
        });
      } else if (response.body === "READY" && isCheckStatusClicked.value) {
        isCheckStatusClicked.value = false;
        showLoanDialog({
          title: "先等等",
          content: "透過手機相機掃描QRcode，就可以在手機進行證件確認喔!",
          hideSpecialContact: true,
          buttonText2: "我知道了",
          buttonAction2: () => {},
        });
      }
    }
  } catch (error) {
    handleError({
      error: error?.body || {},
      verified: true,
      faceMeError: true,
    });
  } finally {
    isLoading.value = false;
  }
};

// 每秒自動檢查checkFAuthTask
const startPolling = () => {
  intervalId.value = setInterval(checkFAuthTask, 1000);
};

// 掃描完成，checkFAuthTask
// 防抖函數：限制按鈕頻繁點擊
let debounceTimer = null;
const checkStatus = () => {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    isCheckStatusClicked.value = true;
    checkFAuthTask();
  }, 1000); // 1000 毫秒內重複點擊只會觸發一次
};

// 接收FAuth結果
const doneFAuth = async () => {
  const request = {
    caseType: "CRL",
    applyCaseNo: applyDetails.value.applyCaseNo,
    taskUuid: taskUUID.value,
  };

  try {
    const response = await facemeService.doneFAuth(request);
    const { code } = response.body;

    if (response.status !== 9999 && response.status === 200) {
      if (code && code.includes("CIF")) {
        handleError({
          error: {
            code: response.body.code,
            message:
              "請確認身分辨識結果是否與本行留存的資料相符。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。(CIF)",
          },
          verified: true,
          errorPage,
          faceMeError: true,
        });
      } else if (response.body) {
        await genkiSelectApplyData();
        await setFAuthData(response.body);
        if (isProduction) {
          await checkCif();
        }
      } else {
        handleError({
          error: response.body,
          verified: true,
          errorPage,
          faceMeError: true,
        });
      }
    } else {
      switch (code) {
        case "FACEME_6001":
          handleError({
            error: {
              code: code,
              message: "身份辨識未完成，請點擊下方按鈕，由專人聯繫或再試一次。",
            },
            verified: true,
            errorPage,
          });
          break;
        case "FACEME_6002":
          handleError({
            error: {
              code: code,
              message:
                "身分辨識未完成，請點擊下方按鈕由專人聯繫，或請洽臨櫃或本行客服專線：02-21821988、0800-688-168。",
            },
            verified: true,
            errorPage,
          });
          break;
        default:
          handleError({
            error: response?.body,
            verified: true,
            errorPage,
            faceMeError: true,
          });
          break;
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// 存入FaceMe辨識結果資料
const setFAuthData = async (data) => {
  try {
    setFaceMeInfo(data ?? {});
    setPersonalData({
      birthPlace: data.birthPlace,
      birthPlaceCode: data.birthPlaceCode,
      gender: data.gender === "女" ? "F" : "M",
      marriage: data.marriage === "" ? "1" : "2",
      householdAddrOther: data.householdAddrOther,
    });
    confirmPopupStore.showDialog({
      title: "辨識成功",
      content: "身分辨識完成，請點擊「掃描完成」接續填寫個人基本資料。",
      cancelAble: false,
      buttonText2: "下一步",
      buttonAction2: () => {
        router.push({ name: "CreditLoanApply_BrowseIdCardPage" });
      },
    });
  } catch (e) {
    console.log(e, "setFAuthData Error");
  }
};

// 檢核判斷與CIF資料不符
const checkCif = async () => {
  try {
    // 判斷與CIF資料不符【ID、生日 不相符】
    const faceMeADBirthday = faceMeInfo.value.birthday.replace(
      /民國(\d+)年(\d+)月(\d+)日/,
      (_, year, month, day) =>
        `${parseInt(year, 10) + 1911}-${month.padStart(2, "0")}-${day.padStart(
          2,
          "0"
        )}`
    );
    if (personalData.value.personalId !== faceMeInfo.value.custId) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `請確認身分辨識結果是否與本行留存的資料相符。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。(ID)`,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
    } else if (custInfo.value.birthday !== faceMeADBirthday) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `請確認身分辨識結果是否與本行留存的資料相符。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。(BD)`,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
    }
    router.push({ name: "CreditLoanApply_BrowseIdCardPage" });
  } catch (e) {
    console.log(e, "checkCifData Error");
  }
};

// 元氣貸查詢申辦資料
const genkiSelectApplyData = async () => {
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
  };

  try {
    const response = await loanService.genkiSelectApplyData(request);
    if (response.status !== 9999 && response.status === 200 && response.body) {
      const data = response.body;
      setApplyDetails({ brankchName: data.brankchName });
    } else {
      handleError({ error: response.body || {}, verified: true });
    }
  } catch (error) {
    console.error(error);
  }
};

onMounted(async () => {
  try {
    await createFAuthPage();
    setQRCode();
    startCountdown();
  } catch (e) {
    console.log(e, "onMountedError");
  }
});

onBeforeUnmount(() => {
  clearInterval(intervalId.value);
});
</script>

<style scoped>
.content-container {
  margin: 0 auto;
}
.content-title {
  text-align: center;
  color: var(--highlight-color);
}
</style>
