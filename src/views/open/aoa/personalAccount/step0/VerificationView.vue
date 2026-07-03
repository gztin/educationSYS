<template>
  <router-view />
</template>
<script setup>
import { ref, provide, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();


// --- state ---
const historyParams = history.state.params || {};
const currentStep = ref(0);
const componentList = [
  { title: "個人存款帳戶預約開戶", routeName: "AccountReservation_personal" },
  { title: "手機驗證", routeName: "PhoneVerification_personal" },
  { title: "Email驗證", routeName: "EmailVerification_personal" },
  { title: "選擇你想開的帳戶類型", routeName: "AccountType_personal" },
];

// --- lifecycle ---
onMounted(() => {
  // 路由跳頁
  const rawIndex = componentList.findIndex(
    (item) => item.routeName === route.name
  );
  const finalIndex = rawIndex === -1 ? 0 : rawIndex;

  const step = Number(historyParams?.flowStep || finalIndex);
  currentStep.value = step;
  router.replace({ name: componentList[currentStep.value].routeName });
});

/** 上一步 */
const goPrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
    router.push({ name: componentList[currentStep.value].routeName });
  }
};

/** 下一步 */
const goNext = (step) => {
  // 跳頁
  currentStep.value = step;
  if (currentStep.value < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
  } else {
    router.push({ name: "EKYCVerification_personal" });  //	進度一：身分驗證
  }
};

/** To BookBankResult */
const goBookBankResult = () => {
  router.push({ name: "BookBankResult_personal" });
};

provide("currentStep", currentStep);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("goBookBankResult", goBookBankResult);
</script>
