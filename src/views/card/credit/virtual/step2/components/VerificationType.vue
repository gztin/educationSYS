<!-- 補發核卡-選擇寄送方式 -->
<template>
  <div class="item-group-20">
    <div class="heading-h5">補發核卡卡片</div>
    <img :src="userInfo.selectCard.url" alt="helthCard" class="image" />
    <div class="heading-h6">{{ userInfo.selectCard.label }}</div>

    <div class="divider"></div>
    <Dropdown
      title="選擇補發核卡驗證碼方式"
      placeholder="請選擇"
      :type="errors.resendType.type"
      :message="errors.resendType.message"
      :options="resendTypeList"
      v-model="resendType"
      @update:modelValue="updateError(errors, 'resendType')"
    />

    <!--所選項目資料start-->
    <div class="item-group-4" v-if="resendType.value === 'email'">
      <div class="heading-h6">你的電子郵件</div>
      <div class="paragraph-body1-EN">{{ otpInfo.maskEmailAddr }}</div>
    </div>
    <div class="item-group-4" v-if="resendType.value === 'sms'">
      <div class="heading-h6">你的手機號碼</div>
      <div class="paragraph-body1-EN">{{ otpInfo.maskMobileNo }}</div>
    </div>
    <!--所選項目資料end-->
  </div>
  <!-- Buttons -->
  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import creditVirtualService from "@/apis/creditVirtual";
import { useGlobalStore } from "@/stores/globalStore";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";

import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";

const router = useRouter();

// Pinia
const userVerificationStore = useUserVerificationStore();

// 同步 store 的值
const { userInfo, otpInfo } = userVerificationStore;

const { setGlobalLoading } = useGlobalStore();

const resendType = ref(""); // 補發核卡驗證碼方式

const resendTypeList = ref([
  { value: "email", label: "電子郵件" },
  { value: "sms", label: "手機簡訊" },
]);

const errors = reactive({
  resendType: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(resendType.value) || "請選擇"],
  },
});

/** 回首頁 */
const goToHome = () => {
  router.push({ name: "Homepage" });
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  if (!validateInputs(errors)) {
    await nextTick();
    scrollToFirstError();
    return;
  }
  await handleReissuePwdApply();
};

const handleError = () => {
  userVerificationStore.setResultInfo({
    uiResult: false,
  });
  router.push({ name: "VirtualResult_virtual" });
};

const handleReissuePwdApply = async () => {
  try {
    setGlobalLoading(true);
    const data = {
      custId: userInfo.custId,
      birthday: userInfo.birthday,
      resendType: resendType.value.value,
      cardProduct: userInfo.selectCard.value,
    };
    const res = await creditVirtualService.reissuePwdApply(data);
    if (res.status !== 200) {
      throw res;
    }
    userVerificationStore.setResultInfo({ uiResult: true });
    router.push({ name: "VirtualResult_virtual" });
  } catch (error) {
    handleError();
  } finally {
    setGlobalLoading(false);
  }
};

const handleCardInfo = async () => {
  try {
    setGlobalLoading(true);
    const data = {
      custId: userInfo.custId,
      birthday: userInfo.birthday,
      cardProduct: userInfo.selectCard.value,
      actionType: "reissue",
    };
    const res = await creditVirtualService.virtualQuery(data);

    if (res.status !== 200) {
      throw res;
    }
  } catch (error) {
    handleError();
  } finally {
    setGlobalLoading(false);
  }
};
// --- lifecycle ---
onMounted(async () => {
  await handleCardInfo();
});
</script>

<style scoped>
.paragraph-body1-EN {
  text-align: left;
}

.card-password-wrapper {
  background-color: #fafafa;
  padding: 16px;
}
.image {
  max-width: 200px;
}
</style>
