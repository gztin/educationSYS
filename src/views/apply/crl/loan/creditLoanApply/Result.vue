<template>
  <div class="body-container">
    <div class="card">
      <div class="imageArea">
        <img
          v-if="applyResponse.txnResult === 'success'"
          :src="
            require('@/assets/images/account/apply-credit-loan-success-' +
              (resultImageType || 'm') +
              '.svg')
          "
          alt="Logo"
          class="image"
        />
        <div
          v-if="applyResponse.txnResult === 'success'"
          class="paragraph-body1-EN timestamp"
        >
          {{ applyResponse.txnDate }}
        </div>

        <!-- <img
          v-if="faceMeErrorCode"
          src="@/assets/images/account/face-me-fail-m.svg"
          alt="Logo"
          class="image-face-me-fail"
        /> -->
        <img
          v-if="applyResponse.txnResult === 'error'"
          src="@/assets/images/account/apply-credit-loan-fail-m.svg"
          alt="Logo"
          class="image-fail"
        />
        <div
          v-if="applyResponse.txnResult === 'error'"
          class="paragraph-body1-EN timestamp-fail"
        >
          {{ applyResponse.txnDate }}
        </div>
      </div>

      <div class="item-group-64 section">
        <div class="item-group-24" v-if="applyResponse.txnResult === 'success'">
          <div class="paragraph-body1">
            <ul>
              <li>案件編號：{{ applyDetails.applyCaseNo }}</li>
              <li>
                你可至元大e櫃檯進行案件進度查詢。如於5分鐘內未收到簡訊或有其他查詢，請洽本行客服專線
                : 0800-688-168。
              </li>
            </ul>
          </div>
        </div>
        <div class="item-group-24" v-if="applyResponse.txnResult === 'error'">
          <div class="paragraph-body1">
            <p class="error-msg" v-if="customErrorCode">
              你的身分不適用信貸申請。若有任何問題，請洽臨櫃辦理或本行客服專線：02-21821988、0800-688168。({{
                applyResponse.txnCode
              }})
            </p>
            <p v-else class="error-msg">{{ handleMessage }}</p>
          </div>
        </div>

        <div
          class="item-group-landscape"
          v-if="applyResponse.txnResult === 'success'"
        >
          <Button outlined @click="leftButton">我知道了</Button>
          <Button @click="rightButton">截圖保存</Button>
        </div>
        <!-- 專人聯繫需求 -->
        <div
          class="item-group-landscape"
          v-if="applyResponse.txnResult === 'error'"
        >
          <Button outlined @click="specialContact">{{
            customErrorCode ? "回首頁" : "專人聯繫"
          }}</Button>
          <Button v-if="applyResponse?.txnCode === '6002'" @click="redirect"
            >回首頁</Button
          >
          <Button v-else-if="!customErrorCode" @click="redirect"
            >再試一次</Button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import html2canvas from "html2canvas";
import Button from "@/components/Button.vue";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";

const userInfoStore = useUserInfoStore();
const { resetAll } = userInfoStore;
const router = useRouter();

const loanPopupStore = useLoanPopupStore();
const { specialContactHandler } = loanPopupStore;

// --- States ---
const applyDetails = computed(() => userInfoStore.applyDetails);
const applyResponse = ref({});
// 動態顯示預設圖片
const resultImageType = ref("m");

// 警示戶 error code 客製化
const customErrorCode = computed(() => {
  if (applyResponse.value.txnCode) {
    return applyResponse.value.txnCode === "NCL_0004";
  }
  return false;
});

/** FaceMe 辨識相關錯誤 */
// const faceMeErrorCode = computed(() => {
//   if (applyResponse.value.txnCode) {
//     switch (applyResponse.value.txnCode) {
//       case "FACEME_6001":
//       case "FACEME_6002":
//         return true;

//       default:
//         return applyResponse.value?.faceMeError;
//     }
//   }
//   return false;
// });

const specialContact = () => {
  if (customErrorCode.value) {
    router.push({ name: "LoanHomepage" });
    return;
  }
  const { txnCode, txnMessage } = applyResponse.value;
  specialContactHandler({ code: txnCode, msg: txnMessage, verified: true });
};

// --- Methods ---
const leftButton = () => {
  router.push({ name: "LoanHomepage" });
};

const rightButton = () => {
  const cardElement = document.querySelector(".body-container");
  if (cardElement) {
    html2canvas(cardElement).then((canvas) => {
      // Convert canvas to image
      const img = canvas.toDataURL("image/png");

      // Create a link element
      const link = document.createElement("a");
      link.href = img;
      link.download = "screenshot.png";

      // Append link to body, click it, then remove it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }
};

const handleMessage = computed(() => {
  const { txnCode, txnMessage } = applyResponse.value;
  if (txnMessage && txnCode) {
    return `${txnMessage} (${txnCode})`;
  }
  if (txnCode) {
    return `如有任何問題，請洽本行各分行或撥打客服專線:(02)2182-1988、0800-688168，造成不便之處，敬請見諒。 (${txnCode})`;
  }
  if (txnMessage) {
    return txnMessage;
  }
  return "系統維護中，請稍後再試，或請洽臨櫃辦理";
});

const redirect = () => {
  if (applyResponse.value?.txnCode === "6002") {
    resetAll();
    router.push({ name: "CreditLoanApply_Reservation" });
  } else {
    router.push({ name: "CreditLoanApply_Qrcode" });
  }
};

/** 判斷預設圖片: 為了可正常截圖不變形 */
const handleResize = () => {
  // 顯示容器
  const container = document.querySelector(".body-container");
  // 顯示容器寬度，沒有的話就以視窗寬度為主(可以選自己想要的作為寬度判斷的元素)
  const containerWidth = container?.clientWidth || window.innerWidth;
  // 依照寬度判斷
  if (containerWidth > 1024) {
    resultImageType.value = "w";
  } else if (containerWidth > 768) {
    resultImageType.value = "p";
  } else {
    // width < 678
    resultImageType.value = "m";
  }
};

onMounted(() => {
  // 進元件先判斷預設圖片
  handleResize();
  window.addEventListener("resize", handleResize);

  // 接結果訊息
  if (history.state.params) {
    applyResponse.value = history.state.params;
  }
});
</script>

<style scoped>
.error-msg {
  margin: 0;
}
.body-container {
  align-items: center;
  background-color: var(--field-color);
  display: flex;
  flex-direction: column;
}

.card {
  background-color: var(--white-color);
  border-radius: 16px;
}

.description {
  align-items: center;
  background-color: var(--active-color);
  border-radius: 100px;
  color: var(--white-color);
  display: inline-flex;
  font-family: Roboto;
  height: 32px;
  justify-content: center;
  width: 80px;
}

.image {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.image-fail,
.image-face-me-fail {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.item-group {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.item-group-landscape {
  justify-content: center;
}

.paragraph-body1 {
  color: var(--text-color);
  text-align: center;
}

.paragraph-body1 li {
  text-align: justify;
}

.paragraph-body1-EN {
  color: var(--neutral-500-color);
}

.imageArea {
  position: relative;
}

.timestamp {
  position: absolute;
  bottom: 13%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
}

.timestamp-fail {
  position: absolute;
  bottom: 13%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--white-color);
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .card {
    margin: 32px auto;
    width: 960px;
  }

  .image {
    content: url("@/assets/images/account/apply-credit-loan-success-w.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/apply-credit-loan-fail-w.svg");
  }

  .image-face-me-fail {
    content: url("@/assets/images/account/face-me-fail-w.svg");
  }
  .section {
    padding: 40px 240px;
  }
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  .card {
    margin: 32px auto;
    width: 704px;
  }

  .image {
    content: url("@/assets/images/account/apply-credit-loan-success-p.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/apply-credit-loan-fail-p.svg");
  }

  .image-face-me-fail {
    content: url("@/assets/images/account/face-me-fail-p.svg");
  }

  .section {
    padding: 32px 112px 32px 112px;
  }

  .timestamp {
    bottom: 13%;
  }

  .timestamp-fail {
    bottom: 13%;
  }
}

/* For screens below 768px */
@media (max-width: 767px) {
  .card {
    border-radius: 0;
    width: 100%;
  }

  .image {
    border-radius: 0;
    content: url("@/assets/images/account/apply-credit-loan-success-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/apply-credit-loan-fail-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/face-me-fail-m.svg");
  }

  .section {
    padding: 24px 16px;
  }

  .item-group-64 {
    gap: 40px;
  }

  .timestamp {
    bottom: 8%;
  }

  .timestamp-fail {
    bottom: 8%;
  }
}
</style>
