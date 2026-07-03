<template>
  <phoneOTP
    :hasCif="'Y'"
    :maskMobileNo="otpInfo.maskMobileNo"
    v-model:mobileNo="otpInfo.maskMobileNo"
    v-model:phoneOtpId="otpInfo.phoneOtpId"
    :custId="userInfo.custId"
    msg-id="openCreditVirtualApply"
    @verified="handleVerified"
  />
</template>

<script setup>
import { onMounted, inject } from "vue";
import { useRouter } from "vue-router";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";
const router = useRouter();

const goNext = inject("goNext", () => {});

const userVerificationStore = useUserVerificationStore();
const { userInfo, otpInfo } = userVerificationStore;

const handleVerified = () => {
  // 開卡、查詢-->核卡驗證碼
  if (userInfo.serviceType !== "reissue") {
    goNext("code");
    return;
  }

  // 補發-檢核戶政司:失敗->email驗證
  if (otpInfo.moiResult === "N") {
    goNext("email");
  } else {
    // 補發-檢核戶政司:成功->選擇卡片與寄送方式
    router.push({ name: "InfoFormView_virtual" });
  }
};
onMounted(() => {});
</script>
