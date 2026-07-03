<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">eKYC核身驗證</div>
    </div>

    <div class="item-group-20">
      <div class="heading-h5">進行元大eKYC流程，準備好請點選開始</div>
      <div class="item-group-8">
        <div>1. 請備妥身分證明文件。</div>
        <div>2. 請保持面部乾淨，請勿戴口罩進行驗證。</div>
        <div>3. 拍攝證件過程中，請避免證件反光或陰影。</div>
      </div>
    </div>

    <img src="@/assets/images/account/ekyc-m.svg" alt="Ekyc" class="image" />

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button class="button" @click="nextStep">開始</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

import Button from "@/components/Button.vue";
import facemeService from "@/apis/faceme.js";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode } = loanPopupStore;
const { setGlobalLoading } = useGlobalStore();
const userInfoStore = useUserInfoStore();
const personalData = computed(() => userInfoStore.personalData);
const applyDetails = computed(() => userInfoStore.applyDetails);

// --- Methods ---
// 產生QRCodeURL
const createFAuthPage = async () => {
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
    isDesktop: "N",
    caseType: "CRL",
  };

  try {
    setGlobalLoading(true);
    const response = await facemeService.createFAuthPage(request);
    if (response.status !== 9999) {
      if (response.status === 200 && response.body?.url) {
        window.location.href = response.body.url;
        return;
      }
    }
    handleLoanErrorCode(response.body?.code, {
      verified: true,
      code: response.body?.code,
      msg: response.body?.message,
    });
  } catch (error) {
    handleLoanErrorCode(error.body?.code, {
      verified: true,
      code: error.body?.code,
      msg: error.body?.message,
    });
  } finally {
    setGlobalLoading(false);
  }
};

// 開始
const nextStep = () => {
  createFAuthPage();
};
</script>

<style scoped>
.button {
  max-width: 100%;
}

.image {
  height: auto;
  width: 100%;
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .image {
    content: url("@/assets/images/account/ekyc-p.svg");
  }
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  .image {
    content: url("@/assets/images/account/ekyc-p.svg");
  }
}
</style>
