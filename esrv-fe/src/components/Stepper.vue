<template>
  <div class="steps-container">
    <div
      v-for="(step, index) in stepStore.stepList"
      :key="`step-${index}`"
      :class="[
        'step-wrapper',
        { 'last-step': index === stepStore.totalSteps - 1 },
      ]"
    >
      <div :class="['step-container', { 'vertical-step': isVertical }]">
        <div
          :class="[
            'step',
            {
              clicked: stepStore.currentStep === index + 1,
              active: stepStore.currentStep > index + 1,
              default: stepStore.currentStep < index + 1,
            },
          ]"
        >
          <div class="step-content"></div>
          <!-- <div class="step-content" @click="handleClick(step)"></div> -->
        </div>
        <div
          :class="[
            'step-text',
            'paragraph-body1',
            {
              show: stepStore.currentStep === index + 1,
              clicked: stepStore.currentStep >= index + 1,
            },
          ]"
        >
          {{ step }}
        </div>
      </div>
      <div
        v-if="index < stepStore.totalSteps - 1"
        :class="['connector-line-wrapper', { 'vertical-line': isVertical }]"
      >
        <div
          :class="['connector-line', { active: stepStore.currentStep > step }]"
        ></div>
      </div>
    </div>
    <!-- Background block below the steps -->
    <div class="background-overlay"></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import { useStepperStore } from "@/stores/stepper";

const stepStore = useStepperStore();

// const internalCurrentStep = ref(stepStore.currentStep);

// const steps = computed(() => {
//   return Array.from({ length: stepStore.totalSteps }, (_, i) => i + 1);
// });

// watch(
//   () => stepStore.currentStep,
//   (newStep) => {
//     internalCurrentStep.value = newStep;
//   }
// );

const isVertical = ref(window.innerWidth >= 767);

const handleResize = () => {
  isVertical.value = window.innerWidth >= 767;
};

onMounted(() => {
  window.addEventListener("resize", handleResize);
  // internalCurrentStep.value = stepStore.currentStep; // Initialize at mount
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
.steps-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 44px;
  box-sizing: border-box;
  position: relative;
}

.step {
  display: flex;
  align-items: center;
  position: relative;
  left: -10px;
  /* cursor: pointer; */
}

.step-content {
  width: 20px;
  height: 20px;
  background-size: cover;
  transition: background-image 0.3s, transform 0.3s;
}

.step.clicked .step-content {
  background-image: url("@/assets/images/steps/step-clicked.svg");
}

.step.active .step-content {
  background-image: url("@/assets/images/steps/step-active.svg");
}

.step.default .step-content {
  background-image: url("@/assets/images/steps/step-default.svg");
}

@media (max-width: 767px) {
  .step {
    position: relative;
    left: 0px;
  }
  .steps-container {
    flex-direction: row;
    align-items: center;
    margin: 8px 0;
  }

  .step-wrapper {
    display: flex;
    align-items: center;
    flex: 1;
  }

  .step-wrapper.last-step {
    flex: none;
  }

  .step-container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .step-text {
    color: var(--highlight-color);
    position: absolute;
    top: -28px;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.3s, visibility 0.3s;
    white-space: nowrap;
  }

  .step-text.show {
    opacity: 1;
    visibility: visible;
  }

  .step-text.clicked {
    color: var(--highlight-color);
  }

  .connector-line-wrapper {
    flex: 1;
    position: relative;
    margin: 0px;
  }

  .connector-line {
    height: 1px;
    background-color: var(--disabled-text-color) !important;
    transition: background-color 0.3s, width 0.3s;
    width: 100%;
  }

  .connector-line.active {
    background-color: var(--highlight-color) !important;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .steps-container {
    width: 176px;
    flex-direction: column;
    height: auto;
    justify-content: flex-start;
    margin: 0;
  }

  .step-wrapper {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
  }

  .step-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
  }

  .step-text {
    white-space: nowrap;
    font-size: 20px;
    line-height: 28px;
    color: var(--neutral-500-color);
  }

  .step-container.active .step-text {
    color: var(--highlight-color);
  }

  .step-text.clicked {
    color: var(--highlight-color);
  }

  .connector-line-wrapper.vertical-line {
    width: 1px;
    height: 49px;
    margin: 0 0;
    display: flex;
    justify-content: center;
  }

  .connector-line-wrapper.vertical-line .connector-line {
    height: 100%;
    width: 100%;
    background-color: var(--disabled-text-color);
  }

  .connector-line-wrapper.vertical-line .connector-line.active {
    background-color: var(--highlight-color);
    position: relative;
    right: 54px;
  }
}

@media (min-width: 1024px) {
  .steps-container {
    flex-direction: column;
    height: 413px;
    justify-content: flex-start;
    width: 240px;
    margin: 0;
  }

  .step-wrapper {
    display: flex;
    flex-direction: column;
    align-items: self-start;
    width: 100%;
  }

  .step-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    justify-content: center;
  }

  .step-text {
    white-space: nowrap;
    font-size: 20px;
    line-height: 28px;
    color: var(--neutral-500-color);
  }

  .step-container.active .step-text {
    color: var(--highlight-color);
  }

  .step-text.clicked {
    color: var(--highlight-color);
  }

  .connector-line-wrapper.vertical-line {
    width: 1px;
    height: 49px;
    margin: 0 0;
    display: flex;
    justify-content: center;
  }

  .connector-line-wrapper.vertical-line .connector-line {
    height: 100%;
    width: 100%;
    background-color: var(--disabled-text-color);
  }

  .connector-line-wrapper.vertical-line .connector-line.active {
    background-color: var(--highlight-color);
    position: relative;
    right: 54px;
  }
}
</style>
