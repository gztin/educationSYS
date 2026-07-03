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
  { title: "個人資料", routeName: "BasicInfoForm_salary" },
  { title: "通訊資料", routeName: "ContactInfoForm_salary" },
  // { title: "法定代理人資料", routeName: "AgentInfoForm_salary" },
];

// 模式 'normal', 'modify'
const pageType = ref("normal");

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

/** 上一步 */
const goPrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
    router.push({ name: componentList[currentStep.value].routeName });
  }
};

const prevStep = () => {
  router.push({ name: "AccountType_salary" });
};

/** 下一步 */
const goNext = async (step) => {
  // 跳頁
  currentStep.value = step;
  if (currentStep.value < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
  } else {
    // To step3
    router.push({ name: "PurposeFormView_salary" });
  }
};

/** 修改模式跳頁 */
const goToStep = async (stepIndex, newPageType, jumpStep) => {
  if (jumpStep) {
    const params = { flowStep: stepIndex, pageType: newPageType };
    router.push({ name: "PurposeFormView_salary", state: { params } });
    pageType.value = newPageType;
  }
};

provide("currentStep", currentStep);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("prevStep", prevStep);
provide("goToStep", goToStep);
provide("pageType", pageType);
</script>
