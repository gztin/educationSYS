<template>
  <phoneOTP
    :hasCif="custInfo.hasCif"
    :maskMobileNo="custInfo.maskMobileNo"
    v-model:mobileNo="custInfo.mobileNo"
    v-model:phoneOtpId="custInfo.phoneOtpId"
    :custId="userInfo.custId"
    msg-id="openDigitalActApply"
    @verified="handleVerified"
  />
</template>

<script setup>
import { inject } from "vue";
import { storeToRefs } from "pinia";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";

const userVerificationStore = useUserVerificationStore();
const { userInfo, custInfo } = storeToRefs(userVerificationStore);

// 原本你頁面中的 goNext 可以繼續用（或直接寫在這支父層）
const goNext = inject("goNext", () => {});

const handleVerified = () => {
  goNext();
};
</script>
