<template>
  <div class="inner-container">
    <h2>Stepper</h2>

    <div class="description">
      <p>此區塊提供 <code>Stepper</code> 的使用方式：</p>
      <ul>
        <li>
          <code>meta.currentStep</code>：由路由中設定目前所在的步驟位置，供
          <code>stepper</code> 呈現。
        </li>
        <li>
          <code>meta.isStepperVisible</code>：決定是否顯示
          <code>stepper</code> 元件。
        </li>
        <li>
          <code>getStepListByUrl()</code
          >：根據目前路徑比對集中設定檔（<code>stepperMap</code>）取得對應步驟清單。
          <ul>
            <li>
              支援條件過濾，例如依據
              <code>userInfoStore.accountType.applyCreditCard</code>
              判斷是否顯示特定步驟。
            </li>
          </ul>
        </li>
        <li>
          <code>stepperStore</code
          >：集中管理步驟狀態，包含是否顯示、目前步驟、步驟清單與總步驟數。
        </li>
        <li>
          在 <code>router.beforeEach</code> 中：
          <ul>
            <li>
              從 <code>meta</code> 讀取設定並更新 <code>stepperStore</code> 狀態
            </li>
            <li>
              透過目前路徑呼叫 <code>getStepListByUrl()</code> 並更新步驟清單
            </li>
          </ul>
        </li>
      </ul>
    </div>

    <Stepper />

    <h3>切換 stepList</h3>
    <div class="button-group">
      <Button @click="changeStepList('/open/aoa/PreOpen')">PreOpen</Button>
      <Button @click="changeStepList('/open/aoa/PreOpen(without)')"
        >PreOpen (without creditCard)</Button
      >
      <Button @click="changeStepList('/open/aoa/digitalUpgradeBooking')"
        >digitalUpgradeBooking</Button
      >
      <Button @click="changeStepList('/apply/crl/creditLoanApply')"
        >creditLoanApply</Button
      >
      <Button @click="changeStepList('')">clear</Button>
    </div>

    <h3 v-show="stepperStore.stepList.length">切換 currentStep</h3>
    <div class="button-group">
      <Button
        v-for="(step, index) in stepperStore.stepList"
        :key="`${step}-${index}`"
        @click="stepperStore.setCurrentStep(index + 1)"
        >{{ index + 1 }}</Button
      >
    </div>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Stepper from "@/components/Stepper.vue";
import { useStepperStore } from "@/stores/stepper";

const router = useRouter();
const stepperStore = useStepperStore();

const goHome = () => router.push({ name: "demoHomePage" });

const changeStepList = (url) => {
  let removeCredit = false;
  if (url.includes("(without)")) removeCredit = true;

  const config = stepperStore.getStepListByUrl(url);
  let stepList = config.stepList;

  if (removeCredit) {
    stepList = stepList.filter((step) => step !== "申辦信用卡");
  }
  stepperStore.setStepList(stepList);
  stepperStore.setTotalSteps(stepList.length);
};
</script>

<style scoped>
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
.back-home-link {
  font-size: 13px;
  color: #999;
  cursor: pointer;
}
.back-home-link:hover {
  color: var(--primary-color, #007acc);
}
</style>
