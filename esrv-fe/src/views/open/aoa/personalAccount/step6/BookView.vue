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
  { title: "開戶分行預約", routeName: "BookBankForm_personal" },
  { title: "預約結果", routeName: "BookBankResult_personal" },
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

// --- methods --- 
/** 下一步 */
const goNext = async (step) => {
  // 跳頁
  currentStep.value = step;
  if (currentStep.value < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
  }
};

/** To step4 page */
const prevStep4 = (step) => {
  const params = { flowStep: step };
  router.push({ name: "ServiceView_personal", state: { params } });
};

/** To step5 page */
const prevStep5 = (step) => {
  const params = { flowStep: step };
  router.push({ name: "CreditCardView_personal", state: { params } });
};

provide("currentStep", currentStep);
provide("goNext", goNext);
provide("prevStep4", prevStep4);
provide("prevStep5", prevStep5);
</script>
