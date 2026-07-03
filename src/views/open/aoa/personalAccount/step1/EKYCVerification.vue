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
import { isMobileOrPad } from "@/utils/mobileDetective";

const router = useRouter();
const route = useRoute();

// --- lifecycle ---
onMounted(async () => {
  const currentPath = route.path;
  const skipPages = ["faceMeComeBack"];
  if (skipPages.some((p) => currentPath.includes(p))) return;

  const target = isMobileOrPad() ? "mobile" : "desktop";

  router.replace(`/open/aoa/preOpenAccountPersonal/step1/${target}`);
});
</script>
