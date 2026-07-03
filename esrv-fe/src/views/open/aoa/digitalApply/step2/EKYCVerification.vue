<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">eKYC核身驗證</div>
    </div>
    <!-- 顯示 children component -->
    <router-view />
  </div>
</template>
<script setup>
import { onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import aoaService from "@/apis/aoa";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useGlobalStore } from "@/stores/globalStore";

import { isMobileOrPad } from "@/utils/mobileDetective";

const router = useRouter();
const userVerificationStore = useUserVerificationStore();
const { setGlobalLoading } = useGlobalStore();

const userInfo = userVerificationStore.userInfo;

onMounted(async () => {
  const route = useRoute();

  const currentPath = route.path;
  const skipPages = ["faceMeComeBack"];
  if (skipPages.some((p) => currentPath.includes(p))) return;

  await digAcctFillInDataQuery();

  const target = isMobileOrPad() ? "mobile" : "desktop";

  router.replace(`/open/aoa/digitalApply/step2/${target}`);
});

const digAcctFillInDataQuery = async () => {
  setGlobalLoading(true);
  try {
    const request = {
      custId: userInfo.custId,
    };
    const response = await aoaService.digAcctFillInDataQuery(request);

    if (response.status === 200) {
      // 查詢案件編號
      const applyCaseNo = response?.body?.applyCaseNo;
      userVerificationStore.setFaceMeInfo({ applyCaseNo });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};
</script>
