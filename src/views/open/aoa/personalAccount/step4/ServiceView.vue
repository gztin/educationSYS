<template>
  <router-view />
</template>

<script setup>
import { ref, provide, onMounted,  } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

// --- state ---
const historyParams = history.state.params || {};
const currentStep = ref(0);

const componentList = [
  { title: "服務開通", routeName: "ServiceInfoForm_personal"},
  { title: "網路銀行", routeName: "NetworkBankForm_personal" },
  {
    title: "約定轉入帳號",
    routeName: "DesignatedAccountForm_personal",
  },
  { title: "確認資料", routeName: "ServiceConfirm_personal" },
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

/** To step3 page */
const prevStep = (step) => {
  const params = { flowStep: step };
  router.push({ name: "PurposeFormView_personal", state: { params } });
};

/** 下一頁 */
const goNext = async (step) => {
  // 跳頁
  currentStep.value = step;
  if (currentStep.value < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
  } else {
    // To step5
    router.push({ name: "CreditCardView_personal" });
  }
};

/** To step6 */
const nextStep6 = async () => {
  router.push({ name: "BookView_personal" });
};

/** 修改模式跳頁 */
const goToStep = async (stepIndex, newPageType) => {
  currentStep.value = stepIndex;
  if (stepIndex >= 0 && stepIndex < componentList.length) {
    router.push({ name: componentList[currentStep.value].routeName });
    pageType.value = newPageType;
  }
};

provide("currentStep", currentStep);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("prevStep", prevStep);
provide("nextStep6", nextStep6);
provide("pageType", pageType);
provide("goToStep", goToStep);
</script>
