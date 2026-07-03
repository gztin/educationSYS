<template>
  <!-- 這裡會渲染 OtpGroupView 或 FinancialVerificationView -->
  <router-view />
</template>
<script setup>
import { useRoute, useRouter } from "vue-router";
const route = useRoute();
const router = useRouter();
// 在組件建立時檢查，如果是剛好停在 step1 根路徑，才轉去 otp
if (route.name === "VerificationView_virtual") {
  router.replace({ name: "OtpGroup_virtual" });
}
</script>
