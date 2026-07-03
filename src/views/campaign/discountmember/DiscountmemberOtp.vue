<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <phoneOTP
      :hasCif="userInfo.hasCif"
      :maskMobileNo="userInfo.maskMobileNo"
      v-model:mobileNo="userInfo.mobileNo"
      :custId="userInfo.custId"
      msg-id="discountmember"
      @verified="handleVerified"
    />
  </div>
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
        //電文異常例外處理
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
