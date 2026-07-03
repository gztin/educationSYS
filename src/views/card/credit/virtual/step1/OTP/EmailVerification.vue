<template>
  <emailOTP
    v-model:email="otpInfo.email"
    :cust-id="userInfo.custId"
    :phoneOtpId="otpInfo.phoneOtpId"
    :apply-case-no="otpInfo.applyCaseNo"
    case-type="CRC"
    msg-id="virtualApply"
    @verified="handleEmailVerified"
  />
</template>

<script setup>
import { inject } from "vue";

import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";
import { useGlobalStore } from "@/stores/globalStore";

const { setGlobalLoading } = useGlobalStore();

const userVerificationStore = useUserVerificationStore();
const { userInfo, otpInfo } = userVerificationStore;

const goNext = inject("goNext", () => {});

// Email OTP 驗證成功後的處理
const handleEmailVerified = async () => {
  try {
    setGlobalLoading(true);
    const nextPage = userInfo.serviceType === "query" ? "result" : "info";
    goNext(nextPage);
  } catch (error) {
    console.error("handleEmailVerified error", error);
  } finally {
    setGlobalLoading(false);
  }
};
</script>
