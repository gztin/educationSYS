<template>
  <router-view />
</template>

<script setup>
import { ref, provide, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { acctFinishApply } from "@/stores/open/aoa/digitalApply/aoaDataUpload";

const router = useRouter();

const { setGlobalLoading } = useGlobalStore();

onMounted(() => {
  router.push({ name: componentList[currentStep.value].path });
});

// 目前是哪一步驟
const currentStep = ref(0);

// 模式 'normal', 'modify'
const pageType = ref("normal");

// 步驟
const componentList = [
  { name: "投資屬性問卷", path: "KycForm" },
  { name: "確認問卷", path: "KycConfirm" },
];

const goNext = () => {
  if (currentStep.value < componentList.length - 1) {
    currentStep.value++;
    router.push({ name: componentList[currentStep.value].path });
  }
};

const goPrev = () => {
  if (currentStep.value > 0) {
    currentStep.value--;
    router.push({ name: componentList[currentStep.value].path });
  }
};

const goToStep = (stepIndex, newPageType) => {
  if (stepIndex >= 0 && stepIndex < componentList.length) {
    currentStep.value = stepIndex;
    router.push({ name: componentList[currentStep.value].path });
    pageType.value = newPageType;
  }
};

const goToResultPage = async () => {
  setGlobalLoading(true);
  try {
    await acctFinishApply();
    router.push({ name: "AccountResult" });
  } catch (error) {
    console.error(error);
    // API 失敗時停在當前頁面，不繼續跳頁
    return;
  } finally {
    setGlobalLoading(false);
  }
};

watch(currentStep, () => {
  if (pageType.value !== "normal") {
    requestAnimationFrame(() => {
      const el = document.getElementById(pageType.value);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    });
  } else {
    // 切換頁面滾動到最上方
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
});

provide("currentStep", currentStep);
provide("pageType", pageType);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("goToStep", goToStep);
provide("goToResultPage", goToResultPage);
</script>

<style scoped></style>
