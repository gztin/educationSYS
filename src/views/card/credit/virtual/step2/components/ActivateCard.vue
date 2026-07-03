<!-- 開卡-申請卡片 -->
<template>
  <div class="item-group-20">
    <div class="heading-h5">申請卡片</div>
    <img :src="userInfo.selectCard.url" alt="helthCard" class="image" />
    <div class="heading-h6">{{ userInfo.selectCard.label }}</div>

    <div class="divider"></div>

    <!--信用卡卡號start-->
    <div class="item-group-4">
      <div class="heading-h6">信用卡卡號</div>
      <div class="paragraph-body1-EN">{{ pageInfo.cardNo }}</div>
    </div>
    <!--信用卡卡號end-->

    <!--有效月年start-->
    <div class="item-group-4">
      <div class="heading-h6">有效月年</div>
      <div class="paragraph-body1-EN">{{ pageInfo.carDedt }}</div>
    </div>
    <!--有效月年end-->

    <!--開卡密碼 start-->
    <FieldInput
      title="開卡密碼"
      placeholder="出生日兩碼+身分證後四碼"
      v-model="password"
      maxLength="6"
      inputmode="numeric"
      :type="errors.password.type"
      :message="errors.password.message"
      @update:modelValue="updateError(errors, 'password')"
    />
    <!--開卡密碼 end-->

    <!--開卡密碼說明start-->
    <div class="item-group-4 card-password-wrapper">
      <div class="heading-h6">開卡密碼說明</div>
      <div class="paragraph-body1-EN">
        密碼為您的出生日期(兩碼)+身分證字號後四碼
      </div>
      <div class="paragraph-body1-EN gray-area">
        <span>(例如:您的出生日期為02月</span>
        <sapn class="highlight">01</sapn>
        <sapn>日，身份證字號為K12345</sapn>
        <sapn class="primary">6789</sapn>
        <sapn>，則開卡密碼為</sapn>
        <sapn class="highlight">01</sapn>
        <sapn class="primary">6789</sapn>
        <sapn class="highlight">)</sapn>
      </div>
    </div>
    <!--開卡密碼說明end-->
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
import { reactive, onMounted, nextTick, ref } from "vue";
import { useRouter } from "vue-router";
import creditVirtualService from "@/apis/creditVirtual";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";
import handleError from "@/utils/errorHandler";
import { useGlobalStore } from "@/stores/globalStore";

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

const password = ref("");

// 開卡畫面資料
const pageInfo = ref({
  cardUrl: "",
  cardName: "",
  cardType: "",
  carDedt: "",
  cardNo: "",
});

const errors = reactive({
  password: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(password.value) || "請輸入出生日兩碼+身分證後四碼",
      () => password.value.length === 6 || "限輸入6位數字阿拉伯數字 ",
    ],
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
  await virtualApply();
};

// 去掉數字以外的符號
const stripNonDigits = (value) => String(value ?? "").replace(/\D/g, "");

const virtualApply = async () => {
  try {
    setGlobalLoading(true);
    const data = {
      cardNo: stripNonDigits(pageInfo.value.cardNo),
      password: stripNonDigits(password.value),
      carDedt: stripNonDigits(pageInfo.value.carDedt),
    };
    const res = await creditVirtualService.virtualApply(data);
    userVerificationStore.setResultInfo({
      uiResult: res.status === 200,
    });
    if (res.status === 200) {
      router.push({ name: "VirtualResult_virtual" });
    } else {
      throw res;
    }
  } catch (error) {
    userVerificationStore.setResultInfo({
      uiResult: false,
    });
    console.log("error-----------", error);
    handleError({
      error: error?.body || {},
      errorPage: "VirtualResult_virtual",
      verified: true,
      faceMeError: true,
    });
  } finally {
    setGlobalLoading(false);
  }
};

// --- lifecycle ---
onMounted(async () => {
  password.value = "";
  await handleVirtualQuery();
});

const handleVirtualQuery = async () => {
  try {
    setGlobalLoading(true);
    const data = {
      custId: userInfo.custId,
      birthday: userInfo.birthday,
      verificationCode: otpInfo.verificationCode,
      cardProduct: userInfo.selectCard.value,
      actionType: userInfo.serviceType,
    };
    const res = await creditVirtualService.virtualQuery(data);
    if (res.status !== 200) {
      throw res;
    }
    pageInfo.value = { ...res.body.cardInfo };
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};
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
