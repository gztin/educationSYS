<template>
  <CreditCardLogin loginType="Discountmember" @verified="handleVerified" />
</template>

<script setup>
import { useRouter } from "vue-router";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useDiscountmemberStore } from "@/stores/campaign/discountmember/discountmemberStore";

const discountmemberStore = useDiscountmemberStore();
const userStore = useLoginInfoStore();
const userInfo = userStore.userInfo;
const router = useRouter();

userStore.resetUserInfo();
const handleVerified = async () => {
  userStore.setUserInfo(userInfo);
  if (userInfo.hasCif === "Y") {
    router.push({ name: "Discountmember_Otp" });
  } else {
    //無手機
    discountmemberStore.setResultData({ status: "3" });
    router.push({ name: "Discountmember_Result" });
  }
};
</script>

<style scoped></style>
