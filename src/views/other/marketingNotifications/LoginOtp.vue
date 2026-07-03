<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <phoneOTP
      :hasCif="userInfo.hasCif"
      :maskMobileNo="userInfo.maskMobileNo"
      v-model:mobileNo="userInfo.mobileNo"
      :custId="userInfo.custId"
      msg-id="marketingNotifications"
      @verified="handleVerified"
    />
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";

const router = useRouter();
const loginInfoStore = useLoginInfoStore();
const userInfo = computed(() => loginInfoStore.userInfo);

const handleVerified = async () => {
  router.push({ name: "MarketingNotifications_Setting" });
};
</script>
