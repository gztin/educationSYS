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
// import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";

const router = useRouter();
const route = useRoute();

const componentList = computed(() => [
  { title: "手機驗證", name: "PhoneVerification_virtual", type: "phone" },
  { title: "Email驗證", name: "EmailVerification_virtual", type: "email" },
  { title: "檢核核卡驗證碼", name: "VerificationCode_virtual", type: "code" },
  { title: "檢核核卡驗證碼", name: "VirtualResult_virtual", type: "result" },
  { title: "檢核核卡驗證碼", name: "InfoFormView_virtual", type: "info" },
]);

if (route.name === "OtpGroup_virtual") {
  router.replace({ name: "PhoneVerification_virtual" });
}

const stepIndex = ref(0);
const title = computed(() => componentList.value[stepIndex.value]?.title ?? "");

const goNext = (type) => {
  if (type) {
    stepIndex.value = componentList.value.findIndex((c) => c.type === type);
    router.push({ name: componentList.value[stepIndex.value].name });
  }
};

provide("goNext", goNext);
</script>
