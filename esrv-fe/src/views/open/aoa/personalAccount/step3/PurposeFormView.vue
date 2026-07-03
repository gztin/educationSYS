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
  { title: "開戶目的", routeName: "AccountPurposeForm_personal" },
  { title: "確認資料", routeName: "AccountConfirm_personal" },
];

// --- lifecycle ---
onMounted(() => {
  pageType.value = historyParams?.pageType;

  // 路由跳頁
  const rawIndex = componentList.findIndex(
    (item) => item.routeName === route.name
  );
  const finalIndex = rawIndex === -1 ? 0 : rawIndex;

  const step = Number(historyParams?.flowStep || finalIndex);
  currentStep.value = step;
  router.replace({ name: componentList[currentStep.value].routeName });
});

// 模式 'normal', 'modify'
const pageType = ref("normal");

/** 上一步 */
const goPrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
    router.push({ name: componentList[currentStep.value].routeName });
  }
};

/** To step2 last page */
const prevStep = (step) => {
  const params = { flowStep: step };
  router.push({ name: "InfoFormView_personal", state: { params } });
};

/** 下一頁 */
const goNext = async (step) => {
  // 跳頁
  currentStep.value = step;
  if (currentStep.value < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
  } else {
    // To step4
    router.push({ name: "ServiceView_personal" });
  }
};

/** 修改模式跳頁 */
const goToStep = async (stepIndex, newPageType, jumpStep) => {
  currentStep.value = stepIndex;
  if (jumpStep) {
    const params = { flowStep: stepIndex, pageType: newPageType };
    router.push({ name: "InfoFormView_personal", state: { params } });
  } else if (stepIndex >= 0 && stepIndex < componentList.length) {
    pageType.value = newPageType;
    router.push({ name: componentList[currentStep.value].routeName });
  }
};

provide("currentStep", currentStep);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("prevStep", prevStep);
provide("pageType", pageType);
provide("goToStep", goToStep);
</script>
