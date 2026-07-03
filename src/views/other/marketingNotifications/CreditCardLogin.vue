<template>
  <CreditCardLogin
    loginType="MarketingNotifications"
    @verified="handleVerified"
  />
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useMarketingNotificationsStore } from "@/stores/other/marketingNotifications/marketingNotificationsStore";

const router = useRouter();
const loginInfoStore = useLoginInfoStore();
const { resetUserInfo, setUserInfo } = loginInfoStore;
const userInfo = computed(() => loginInfoStore.userInfo);
const marketingNotificationsStore = useMarketingNotificationsStore();

const handleVerified = async () => {
  setUserInfo(userInfo.value);
  if (userInfo.value.hasCif === "Y") {
    router.push({ name: "MarketingNotifications_LoginOtp" });
  } else {
    //無手機
    marketingNotificationsStore.setResultData({ status: "3" });
    router.push({ name: "MarketingNotifications_Result" });
  }
};

onMounted(() => {
  resetUserInfo();
});
</script>

<style scoped></style>
