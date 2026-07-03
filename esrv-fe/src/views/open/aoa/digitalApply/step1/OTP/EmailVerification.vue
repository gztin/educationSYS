<template>
  <emailOTP
    v-model:email="custInfo.email"
    :cust-id="userInfo.custId"
    :phone-otp-id="custInfo.phoneOtpId"
    :apply-case-no="faceMeInfo.applyCaseNo"
    case-type="OPA"
    msg-id="openDigitalActApply"
    @verified="handleEmailVerified"
  />
</template>

<script setup>
import { inject } from "vue";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

import userService from "@/apis/user.js";
import aoaService from "@/apis/aoa";

const { setGlobalLoading } = useGlobalStore();
const confirmPopupStore = useConfirmPopupStore();

const userVerificationStore = useUserVerificationStore();
const { userInfo, custInfo, faceMeInfo } = userVerificationStore;

const goNext = inject("goNext", () => {});

// Email OTP 驗證成功後的處理
const handleEmailVerified = async () => {
  try {
    setGlobalLoading(true);
    // 1. 做 FATCA / CRS / JUDICIAL 檢核
    await validCustByItems();

    // 2. 儲存資料
    await digAcctFillInDataSave();

    // 3. 下一步
    goNext();
  } catch (error) {
    console.error("handleEmailVerified error", error);
  } finally {
    setGlobalLoading(false);
  }
};

const validCustByItems = async () => {
  const request = {
    rules: ["FATCA", "CRS", "JUDICIAL", "NPA"],
    payload: {
      custId: userInfo.custId,
    },
  };
  const config = { meta: { isErrorHandle: true } };

  try {
    const response = await userService.validCustByItems(request, config);
    if (response.status !== 200) {
      const message = response.body?.message ?? "";
      const code = response.body?.code ? "(" + response.body.code + ")" : "";
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: message + code,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: async () => {},
      });
      // 如果這裡你要中斷就 throw error
      throw new Error("validCustByItems failed");
    }
  } catch (error) {
    console.error("validCustByItems error:", error);
    throw error;
  }
};

const digAcctFillInDataSave = async () => {
  const request = {
    custId: userInfo.custId,
    step: 0,
    projectType: userInfo.projectType,
    step0: {
      email: custInfo.email,
      mobile: custInfo.mobileNo,
    },
  };

  try {
    const response = await aoaService.digAcctFillInDataSave(request);
    if (response.status !== 200) {
      throw new Error("digAcctFillInDataSave failed");
    }
  } catch (error) {
    console.error(error);
    throw error;
  }
};
</script>
