<template>
  <DebitCardLogin
    loginType="MarketingNotifications"
    @verified="handleVerified"
  />
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";

const router = useRouter();
const { resetUserInfo } = useLoginInfoStore();

const handleVerified = async () => {
  router.push({ name: "MarketingNotifications_Setting" });
};

onMounted(() => {
  resetUserInfo();
});
</script>

<style scoped></style>
