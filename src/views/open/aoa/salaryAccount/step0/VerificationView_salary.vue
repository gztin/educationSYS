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
  { title: "開立薪資轉帳戶", routeName: "AccountOpeningPortal_salary" },
  { title: "薪轉帳戶預約開戶", routeName: "AccountReservation_salary" },
  { title: "手機驗證", routeName: "PhoneVerification_salary" },
  { title: "Email驗證", routeName: "EmailVerification_salary" },
  {
    title: "選擇你想開的帳戶類型",
    routeName: "AccountType_salary",
  },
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
const goNext = (step, query) => {
  // 跳頁
  currentStep.value = step;
  
  if (query && step === 1) {
    router.push({
      name: componentList[currentStep.value].routeName,
      query: query,
    });
    return;
  }

  if (process.env.NODE_ENV === "development" && step === 1) {
    router.push({
      name: componentList[currentStep.value].routeName,
      query: {
        p_type: "1",
        p_bid: "99991111",
        p_branch: "0873",
        p_openAcT: "2",
      },
    });
    return;
  }
  if (currentStep.value < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
  }
};

/** To BookBankResult */
const goBookBankResult = () => {
  const params = { flowStep: 0 };
  router.push({ name: "BookView_salary", state: { params } });
};

provide("currentStep", currentStep);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("goBookBankResult", goBookBankResult);
</script>
