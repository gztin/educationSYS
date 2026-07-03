<template>
  <div class="item-group-20">
    <div class="heading-h5">進行元大eKYC流程，準備好請點選開始</div>
    <div class="item-group-8">
      <ol>
        <li>
          請備妥有相片之身分證明文件，包含：中華民國身分證及第二證件(二擇一：健保卡、駕照)。
        </li>
        <li>請保持面部乾淨，請勿戴口罩進行驗證。</li>
        <li>拍攝證件過程中，請避免證件反光或陰影。</li>
      </ol>
    </div>
  </div>

  <img src="@/assets/images/account/ekyc-m.svg" alt="Ekyc" class="image" />

  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button class="button" @click="nextStep">開始</Button>
    </div>
  </div>
</template>

<script setup>
import facemeService from "@/apis/faceme.js";
import handleError from "@/utils/errorHandler";

import { useGlobalStore } from "@/stores/globalStore";

import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
// import router from "@/router";

const userVerificationStore = useUserVerificationStore();
const userInfoStore = useUserInfoStore();
const globalStore = useGlobalStore();

const { setGlobalLoading } = globalStore;

const userInfo = userVerificationStore.userInfo;
const faceMeInfo = userVerificationStore.faceMeInfo;

const errorPage = "AccountResult"; // 引導錯誤頁

// --- Methods ---

// 開始
const nextStep = () => {
  createFAuthPage();
};

// 跳轉eKYC頁面
const createFAuthPage = async () => {
  const request = {
    custId: userInfo.custId,
    applyCaseNo: faceMeInfo.applyCaseNo,
    isDesktop: "N",
    caseType: "OPA",
  };

  try {
    setGlobalLoading(true);
    const response = await facemeService.createFAuthPage(request);
    if (response.status !== 9999) {
      if (response.status === 200 && response.body?.url) {
        window.location.href = response.body.url;
        return;
      }
    } else {
      userInfoStore.setResult({
        txnEkycErrorCode: response.body?.code ?? "",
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
    userInfoStore.setResult({
      txnEkycErrorCode: error.body?.code ?? "",
      txnResult: "IDF",
    });

    handleError({
      error: error?.body || {},
      errorPage,
      verified: true,
      faceMeError: true,
    });
  } finally {
    setGlobalLoading(false);
  }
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
