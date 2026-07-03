<template>
  <DebitCardLogin loginType="Discountmember" @verified="handleVerified" />
</template>

<script setup>
import { useRouter } from "vue-router";
import userService from "@/apis/user";
import { useGlobalStore } from "@/stores/globalStore";
import { useDiscountmemberStore } from "@/stores/campaign/discountmember/discountmemberStore";
import { useLoginInfoStore, showAlert } from "@/stores/login/loginInfoStore";

const { setGlobalLoading } = useGlobalStore();
const discountmemberStore = useDiscountmemberStore();
const userStore = useLoginInfoStore();
const router = useRouter();
const userInfo = userStore.userInfo;

userStore.resetUserInfo();
const handleVerified = async () => {
  setGlobalLoading(true);
  try {
    const response = await userService.oafFlag({
      custId: userInfo.custId,
    });
    if (response.status === 200) {
      discountmemberStore.setResultData({
        status: response.body.responseFlag,
      });
      if (response.body.responseFlag === "0") {
        router.push({ name: "AgreementTerms" });
      } else if (response.body.responseFlag === "9") {
        showAlert();
      } else {
        router.push({ name: "Discountmember_Result" });
      }
    } else {
      showAlert();
    }
  } catch (error) {
    showAlert();
  } finally {
    setGlobalLoading(false);
  }
};
</script>

<style scoped></style>
