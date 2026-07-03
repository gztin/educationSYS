<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">{{ title }}</div>
    </div>
    <router-view />
  </div>
</template>

<script setup>
import { ref, computed, provide, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";

// Pinia
const userVerificationStore = useUserVerificationStore();

// 同步 store 的值
const userInfo = userVerificationStore.userInfo;

const router = useRouter();
const stepIndex = ref(0);
const componentList = computed(() => [
  { title: "請輸入開卡密碼", name: "ActivateCard_virtual" },
  { title: "選擇卡片與寄送方式", name: "VerificationType_virtual" },
]);

const title = computed(() => componentList.value[stepIndex.value]?.title ?? "");

const goNext = () => {
  nextStep();
};

const nextStep = () => {
  router.push({ name: "VirtualResult_virtual" });
};

provide("goNext", goNext);

onMounted(() => {
  const routeMap = {
    apply: "ActivateCard_virtual",
    query: "VirtualResult_virtual",
    reissue: "VerificationType_virtual",
  };
  const routeName = routeMap[userInfo.serviceType];
  stepIndex.value = componentList.value.findIndex((c) => c.name === routeName);
  if (routeName) {
    router.push({ name: routeName });
  }
});
</script>
