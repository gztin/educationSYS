<template>
  <div class="item-group-4">
    <div class="gray">你所選擇的他行Fast-ID</div>
    <div class="heading-h5">{{ custInfo.fastID.fastIDCode.label }}</div>
  </div>
  <div class="divider"></div>
  <div class="item-group-8 option-container">
    <div>
      <span v-if="isMobileOrPad()">
        請使用綁定{{
          custInfo.fastID.fastIDCode.label
        }}Fast-ID之行動裝置，掃描下方QRcode進行驗證，或點選「開啟Fast-ID
        APP」進行驗證。</span
      >
      <span v-else>
        請使用綁定{{
          custInfo.fastID.fastIDCode.label
        }}Fast-ID之行動裝置，掃描下方QRcode進行驗證</span
      >
    </div>
  </div>
  <div class="paragraph-body1 content-container item-group-8">
    <canvas ref="canvasEl"></canvas>
    <div class="countDown-container">
      <p>Fast-ID QR code</p>
      <p>{{ minutes }}:{{ seconds }}</p>
      <p @click="resend" class="refresh">
        <img :src="iconRefresh" alt="refresh icon" />
      </p>
    </div>
  </div>
  <div
    class="item-group-8 d-flex justify-center align-center"
    v-if="isMobileOrPad()"
  >
    <Button @click="openFASTIDAPP">開啟 Fast-ID APP</Button>
  </div>

  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button outlined @click="goPrev" class="auto-width"
        >重新選擇金融驗證方式</Button
      >
    </div>
  </div>
</template>
<script setup>
import { ref, inject, onMounted, onBeforeUnmount, computed, watch } from "vue";
// import { useRouter } from "vue-router";
import QRCode from "qrcode";
import logo from "@/assets/images/logo/logo-qrcode.png";

// Service
import fastidService from "@/apis/fastid";
import aoaService from "@/apis/aoa";

// store
import { useGlobalStore } from "@/stores/globalStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

import { isMobileOrPad } from "@/utils/mobileDetective";

const iconRefresh = require("@/assets/images/icon/refresh_outline.svg");

const { setGlobalLoading } = useGlobalStore();
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();

const userInfo = userVerificationStore.userInfo;
const custInfo = userVerificationStore.custInfo;

const canvasEl = ref(null); // QRCode
const intervalId = ref(null);
const isLoading = ref(false); // 請求鎖定狀態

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
  resend();
});

onBeforeUnmount(() => {
  clearInterval(intervalId.value);
});

const goPrev = inject("goPrev", () => {});
const saveData = inject("saveData", () => {});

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
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

// 更新QR code
const resend = async () => {
  startCountdown();

  await verifyRequest();
};

// 產生QR code
const setQRCode = () => {
  QRCode.toCanvas(
    canvasEl.value,
    custInfo.fastID.idpURLScheme,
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

// Fast-ID驗證 產生QRCodeURL
const verifyRequest = async () => {
  clearInterval(intervalId.value);
  setGlobalLoading(true);
  // setGlobalLoading(false);
  const request = {
    custId: userInfo.custId,
    birthday: userInfo.birthday,
    phone: custInfo.mobileNo,
    idpClientId: custInfo.fastID.fastIDCode.value,
    idpName: custInfo.fastID.fastIDCode.label,
  };

  try {
    const response = await fastidService.verifyRequest(request);
    if (response.status === 200 && response.body) {
      userVerificationStore.setCustInfo({
        fastID: {
          ...custInfo.fastID,
          stan: response.body.stan,
          txDateTime: response.body.txDateTime,
          idpURLScheme: response.body.idpURLScheme, // fast-ID QRCodeUrl
        },
      });
      setQRCode();
      startPolling();
    } else {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: response.body.message,
        cancelAble: false,
        buttonText2: "重新選擇金融驗證方式",
        buttonAction2: () => {
          goPrev();
        },
      });
    }
  } catch (error) {
    console.error("Error fetching date:", error);
  } finally {
    setGlobalLoading(false);
  }
};

// 每5秒自動檢查 verifyCheck
const startPolling = () => {
  intervalId.value = setInterval(verifyCheck, 5000);
};

watch(
  () => verificationTime.value,
  (newVal) => {
    if (newVal === 0) {
      verifyCheck();
    }
  }
);

// 檢查FAuth task狀態
const verifyCheck = async () => {
  // 如果正在載入，則不發起新的請求
  if (isLoading.value) return;
  isLoading.value = true;

  const request = {
    stan: custInfo.fastID.stan,
    txDateTime: custInfo.fastID.txDateTime,
  };
  try {
    const response = await fastidService.verifyCheck(request);
    if (response.status === 200 && response.body) {
      if (
        response.body.idpStatus === true ||
        (verificationTime.value === 0 && response.body.idpStatus === false)
      ) {
        // 秒數倒數完後如果還是 false 一樣再打一次 Query
        // 發送財金請求驗證結果
        clearInterval(intervalId.value);
        verifyQuery();
      }
    }
  } catch (error) {
    console.error(error);
  } finally {
    isLoading.value = false;
  }
};

// 接收FAuth結果
const verifyQuery = async () => {
  const request = {
    stan: custInfo.fastID.stan,
    txDateTime: custInfo.fastID.txDateTime,
  };
  try {
    const response = await fastidService.verifyQuery(request);
    const { status, body } = response;
    if (status !== 200 || (status === 200 && !body.verify)) {
      showResultDialog({
        content: response.body.message,
        onClick: goPrev,
      });
    } else {
      // 驗證成功
      showResultDialog({
        content: body.message,
        buttonText: "下一步",
        onClick: () => saveFastIDData(body),
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 存入FastID 辨識結果資料 contactAddress
const saveFastIDData = async (resData) => {
  // 如果是既有戶就不用打 api
  if (resData.hasCif) {
    return saveData("2", {
      vFastidMobileUpdChk: resData.mobilePhoneUpdateCheck,
    });
  }
  // 如果全新戶就儲存
  setGlobalLoading(true);
  const request = {
    custId: userInfo.custId,
    step: 2,
    step2: {
      contactAddr: resData.userShareData.contactAddress,
    },
  };
  try {
    // 存檔
    const response = await aoaService.digAcctFillInDataSave(request);
    if (response.status === 200) {
      saveData("2", {
        vFastidMobileUpdChk: resData.mobilePhoneUpdateCheck,
      });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 共用彈窗方法
const showResultDialog = ({
  title = "驗證結果",
  content,
  buttonText = "重新選擇金融驗證方式",
  onClick,
}) => {
  confirmPopupStore.showDialog({
    title,
    content,
    cancelAble: false,
    buttonText2: buttonText,
    buttonAction2: onClick,
  });
};

// 開啟 FAST-ID APP
const openFASTIDAPP = () => {
  window.open(custInfo.fastID.idpURLScheme, "_blank");
};
</script>
<style scoped>
.option-container {
  padding: 12px;
  background-color: #fafafa;
}
.item-group-4 div {
  text-align: center;
}
.gray {
  color: var(--neutral-500-color);
}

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

.auto-width {
  max-width: none;
}
</style>
