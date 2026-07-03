<template>
  <div class="body-container">
    <div class="card">
      <div class="imageArea">
        <img
          v-if="applyResponse.txnResult === 'success'"
          src="@/assets/images/account/online-comfirm-success-m.svg"
          alt="Logo"
          class="image"
        />
        <div
          v-if="applyResponse.txnResult === 'success'"
          class="paragraph-body1-EN timestamp"
        >
          {{ applyResponse.txnDate }}
        </div>
        <img
          v-if="applyResponse.txnResult === 'error'"
          src="@/assets/images/account/online-comfirm-fail-m.svg"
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
              <li>你已完成確認貸款條件，本行將盡快完成撥款作業。</li>
              <li>如遇特殊情形至無法如期撥款，將有專人與你聯繫相關事宜。</li>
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
          <Button @click="downloadPdf">下載合約</Button>
        </div>
        <!-- 專人聯繫需求 -->
        <div
          class="item-group-landscape"
          v-if="applyResponse.txnResult === 'error'"
        >
          <Button
            v-if="applyResponse.txnCode !== 9999"
            outlined
            @click="specialContact"
            >{{ customErrorCode ? "回首頁" : "專人聯繫" }}</Button
          >
          <Button v-if="!customErrorCode" @click="retry">再試一次</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import * as pdfjsLib from "pdfjs-dist";
import pdfWorker from "pdfjs-dist/build/pdf.worker.entry";
import Button from "@/components/Button.vue";
import documentService from "@/apis/document.js";

import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";

const userInfoStore = useUserInfoStore();
const { resetAll } = userInfoStore;
const personalData = computed(() => userInfoStore.personalData);
const comfirmlData = computed(() => userInfoStore.comfirmlData);
const router = useRouter();

const loanPopupStore = useLoanPopupStore();
const { specialContactHandler } = loanPopupStore;

const pdfByteArray = ref(null);

const applyResponse = ref({});

// 警示戶 error code 客製化
const customErrorCode = computed(() => {
  if (applyResponse.value.txnCode) {
    return applyResponse.value.txnCode === "NCL_0004";
  }
  return false;
});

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

const retry = () => {
  resetAll();
  router.push({ name: "OnlineComfirmReservation" });
};

const downloadPdf = async () => {
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: comfirmlData.value.applyCaseNo,
  };

  try {
    const response = await documentService.pdfGenkiConfirm(request);
    if (response) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker; // 設定 PDF.js Worker
      pdfByteArray.value = new Uint8Array(response);
      const blob = new Blob([pdfByteArray.value], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "個人金融信用貸款契約書.pdf"; // 檔案名稱
      a.click();
      URL.revokeObjectURL(url); // 釋放記憶體
    }
  } catch (error) {
    console.error(error);
  }
};

onMounted(() => {
  // 接錯誤訊息
  if (history.state.params) {
    applyResponse.value = history.state.params;
    console.log(applyResponse.value);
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

.image-fail {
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
    content: url("@/assets/images/account/online-comfirm-success-w.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/online-comfirm-fail-w.svg");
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
    content: url("@/assets/images/account/online-comfirm-success-p.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/online-comfirm-fail-p.svg");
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
    content: url("@/assets/images/account/online-comfirm-success-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/online-comfirm-fail-m.svg");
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
