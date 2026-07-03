<template>
  <component :is="currentComponent"></component>
</template>
<script setup>
import { ref, computed, provide } from "vue";

import FastIDVerification1 from "../FastID/FastIDVerification1.vue";
import FastIDVerification2 from "../FastID/FastIDVerification2.vue";

const fastIDCurrentStep = ref(0);
const componentList = [
  { component: FastIDVerification1 },
  { component: FastIDVerification2 },
];

const fastIDGoNext = () => {
  if (fastIDCurrentStep.value < componentList.length - 1)
    fastIDCurrentStep.value++;
};

const fastIDGoPrev = () => {
  if (fastIDCurrentStep.value > 0) fastIDCurrentStep.value--;
};

const currentComponent = computed(() => {
  return componentList[fastIDCurrentStep.value].component;
});

provide("fastIDCurrentStep", fastIDCurrentStep);
provide("fastIDGoNext", fastIDGoNext);
provide("fastIDGoPrev", fastIDGoPrev);
</script>
