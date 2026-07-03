<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">{{ pageTitle }}</div>
    </div>
    <router-view />
  </div>
</template>
<script setup>
import { computed, provide } from "vue";
import { useRoute, useRouter } from "vue-router";

import aoaService from "@/apis/aoa";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";

const route = useRoute();
const router = useRouter();

const { setGlobalLoading } = useGlobalStore();
const verificationStore = useUserVerificationStore();

if (route.name === "FinancialGroup") {
  router.replace({ name: "FinancialMethodSelect" });
}

// 標題由 meta.title 控制（每個子頁設定）
const pageTitle = computed(() => route.meta?.title ?? "金融驗證");
const goPrev = () => {
  router.push({ name: "FinancialMethodSelect" });
};

// 共用存檔與導向
const saveData = async (type, additionalData = {}) => {
  setGlobalLoading(true);
  const request = {
    custId: verificationStore.userInfo.custId,
    step: 0,
    step0: {
      authType: type,
      ...additionalData,
    },
  };
  try {
    const res = await aoaService.digAcctFillInDataSave(request);
    if (res.status === 200) {
      // 存檔完成 → 進 EKYC（或你要的下一步）
      router.push({ name: "EKYCVerification" });
    }
  } catch (e) {
    console.error(e);
  } finally {
    setGlobalLoading(false);
  }
};

provide("goPrev", goPrev);
provide("saveData", saveData);
</script>
