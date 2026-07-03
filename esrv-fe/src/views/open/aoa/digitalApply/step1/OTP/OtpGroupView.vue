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
import { ref, computed, provide } from "vue";
import { useRouter, useRoute } from "vue-router";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";

const router = useRouter();
const route = useRoute();

const currentStep = ref(0);

const userVerificationStore = useUserVerificationStore();
const userInfo = userVerificationStore.userInfo;

const componentList = computed(() => [
  { title: "手機驗證", name: "PhoneVerification" },
  { title: "Email驗證", name: "EmailVerification" },
]);

if (route.name === "OtpGroup") {
  router.replace({ name: "PhoneVerification" });
}
const title = computed(
  () => componentList.value[currentStep.value]?.title ?? ""
);

const goNext = () => {
  if (currentStep.value < componentList.value.length - 1) {
    currentStep.value++;
    router.push({ name: componentList.value[currentStep.value].name });
  } else {
    nextStep();
  }
};

const nextStep = () => {
  // 如果使用者未成年則跳過金融驗證
  if (userInfo.ageRange !== "2") {
    router.push({ name: "EKYCVerification" });
  } else {
    router.push({ name: "FinancialGroup" });
  }
};

provide("goNext", goNext);
</script>
