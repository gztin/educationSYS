<template>
  <div class="inner-container">
    <h2>VerificationInput & TimeoutMessage</h2>

    <div class="description">
      <p>
        此區塊提供 <code>VerificationInput</code> 及
        <code>TimeoutMessage</code> 的使用方式：
      </p>
      <ul>
        <li>
          <code>v-model</code
          >：綁定輸入的數值，讓驗證碼輸入框的內容即時同步到父元件。
        </li>
        <li>
          <code>verificationInputRef</code>：用於取得元件的實例，以呼叫
          <code>clearInputs()</code> 清除輸入內容。
        </li>
        <li>
          <code>update:complete</code>：偵測使用者是否已輸入完整六碼驗證碼。
        </li>
        <li><code>enterSubmit</code>：輸入 Enter 時會觸發的事件。</li>
        <li>
          <code>timeoutMessageRef</code>：用於取得元件的實例，以呼叫
          <code>showMessage(msg, timeout)</code>
          <ul>
            <li><code>msg</code>：錯誤訊息</li>
            <li><code>timeout</code>：顯示時間</li>
          </ul>
        </li>
      </ul>
    </div>

    <h3>驗證碼輸入示例</h3>
    <p>otpCode: {{ otpCode }}</p>
    <VerificationInput
      ref="verificationInputRef"
      v-model="otpCode"
      @update:complete="(val) => (verifyBtnStatus = !val)"
      @enterSubmit="handleEnter"
    />
    <TimeoutMessage ref="timeoutMessageRef" />
    <br />
    <Button :disabled="verifyBtnStatus" @click="handleEnter"
      >確認，進行驗證</Button
    >

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import VerificationInput from "@/components/VerificationInput.vue";
import TimeoutMessage from "@/components/TimeoutMessage.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const verificationInputRef = ref(null);
const timeoutMessageRef = ref(null);
const otpCode = ref("");
const verifyBtnStatus = ref(true);

const clearVerificationInput = () => {
  verificationInputRef.value?.clearInputs();
};

const handleEnter = () => {
  if (otpCode.value.length < 6) {
    timeoutMessageRef.value.showMessage("請輸入正確驗證碼");
    clearVerificationInput();
    return;
  }
  console.log("驗證 otpCode", otpCode.value);
};
</script>

<style scoped>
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
