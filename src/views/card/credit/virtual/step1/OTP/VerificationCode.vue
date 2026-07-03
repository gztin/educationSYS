<template>
  <div class="item-group-40">
    <div class="item-group-4">
      <div class="d-flex justify-space-between">
        <div class="heading-h6">核卡驗證碼</div>
        <div
          class="paragraph-body1-Link hover-pointer"
          style="color: var(--primary-color)"
          @click="handleForget"
        >
          忘記請點此
        </div>
      </div>
      <FieldInput
        placeholder="請輸入核卡驗證碼"
        v-model="verificationCode"
        maxLength="6"
        inputmode="numeric"
        :type="errors.verificationCode.type"
        :message="errors.verificationCode.message"
        @update:modelValue="updateError(errors, 'verificationCode')"
      />
    </div>
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goToHome">回首頁</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, ref, nextTick } from "vue";
import router from "@/router";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { useGlobalStore } from "@/stores/globalStore";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";
import creditVirtualService from "@/apis/creditVirtual";

// Pinia
const userVerificationStore = useUserVerificationStore();
const { userInfo } = userVerificationStore;

const { setGlobalLoading } = useGlobalStore();

const verificationCode = ref("");

const errors = reactive({
  verificationCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(verificationCode.value) || "請輸入核卡驗證碼",
      () =>
        /^\d{6}$/.test(verificationCode.value) || "限輸入6位數字阿拉伯數字 ",
    ],
  },
});

const handleForget = () => {
  userVerificationStore.setUserInfo({
    serviceType: "reissue",
  });
  router.push({ name: "ServiceSelection_virtual" });
};

const goToHome = () => {
  router.push({ name: "Homepage" });
};

const nextStep = async () => {
  if (!validateInputs(errors)) {
    await nextTick();
    scrollToFirstError(errors);
    return;
  }
  await handleVirtualQuery();
};

const handleVirtualQuery = async () => {
  try {
    setGlobalLoading(true);
    const data = {
      custId: userInfo.custId,
      birthday: userInfo.birthday,
      verificationCode: verificationCode.value,
      cardProduct: userInfo.selectCard.value,
      actionType: "verify",
    };

    const res = await creditVirtualService.virtualQuery(data);
    if (res.status === 200) {
      userVerificationStore.setOtpInfo({
        verificationCode: verificationCode.value,
        cardProduct: res.cardProduct,
      });

      // 若為查詢服務，則直接帶入查詢結果並跳轉至結果頁
      if (userInfo.serviceType === "query") {
        userVerificationStore.setResultInfo({
          uiResult: true,
        });
      }
      router.push({ name: "InfoFormView_virtual" });
    } else {
      throw res;
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};
</script>
