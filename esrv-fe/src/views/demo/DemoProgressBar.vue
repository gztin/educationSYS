<template>
  <div class="inner-container">
    <h2>ProgressBar</h2>

    <div class="description">
      <p>此區塊展示 <code>ProgressBar</code> 的元件功能與使用方式：</p>
      <ul>
        <li>
          <code>ProgressBarRef</code>：取得元件內事件，可呼叫
          <code>restartProgress()</code> 重新倒數
        </li>
        <li><code>duration</code>：設定進度條的持續時間（秒）</li>
        <li><code>title</code>：按鈕上顯示的文字</li>
        <li><code>disabled</code>（可選）：是否禁用按鈕</li>
        <li><code>@startProgress</code>：點擊後啟動進度時觸發</li>
      </ul>
      <p>搭配 <code>VerificationInput</code> 流程說明：</p>
      <ul>
        <li>
          第一次點擊「發送驗證碼」後顯示 <code>ProgressBar</code> 與輸入框
        </li>
        <li>倒數結束後可點擊重新發送，觸發 <code>@startProgress</code></li>
        <li>輸入錯誤三次後按鈕變為 <code>disabled</code></li>
      </ul>
    </div>

    <Button @click="firstSend" v-if="!isProcessing">發送驗證碼</Button>

    <template v-if="isProcessing">
      <ProgressBar
        ref="ProgressBarRef"
        :duration="timeOut"
        title="重新發送"
        :disabled="progressDisabled"
        @startProgress="resend"
      />
      <p>剩餘時間：{{ verificationTime }} 秒</p>
      <p v-if="verificationTime">🔒 無法重新發送</p>
      <p v-else>✅ 可再次發送</p>
      <br />
      <VerificationInput
        ref="verificationInputRef"
        v-model="progressOTP"
        @update:complete="(val) => (progressBarVerifyBtnStatus = !val)"
        @enterSubmit="handleSend"
      />
      <br />
      <Button @click="handleSend" :disabled="progressBarVerifyBtnStatus"
        >確認，發送驗證碼</Button
      >
    </template>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import ProgressBar from "@/components/ProgressBar.vue";
import VerificationInput from "@/components/VerificationInput.vue";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const { showLoanDialog } = useConfirmPopupStore();

const isProcessing = ref(false);
const progressOTP = ref("");
const ProgressBarRef = ref(null);
const progressDisabled = ref(false);
const timeOut = ref(0);
const customTimeOut = ref(10);
const verificationTime = ref(0);
const verificationTimeOut = ref(20);
const countdownInterval = ref(null);
const otpFailTimes = ref(0);
const progressBarVerifyBtnStatus = ref(true);
const verificationInputRef = ref(null);

const firstSend = () => {
  isProcessing.value = true;
  verificationTime.value = verificationTimeOut.value;
  timeOut.value = customTimeOut.value;
  startCountdown();
};

const resend = () => firstSend();

const startCountdown = () => {
  if (countdownInterval.value) clearInterval(countdownInterval.value);
  countdownInterval.value = setInterval(() => {
    if (verificationTime.value > 0) {
      verificationTime.value--;
    } else {
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

const handleInputError = () => {
  ProgressBarRef.value.restartProgress();
  timeOut.value = customTimeOut.value;
  verificationTime.value = verificationTimeOut.value;
};

const reloadWindow = () => {
  setTimeout(() => window.location.reload(true), 3000);
};

const handleSend = () => {
  if (!verificationTime.value) {
    showLoanDialog({
      title: "貼心提醒",
      content: "已超過驗證時間，請重新操作。",
      buttonText2: "我知道了",
      buttonAction2: reloadWindow,
    });
    return;
  }
  if (progressOTP.value !== "123456") {
    otpFailTimes.value++;
    if (otpFailTimes.value >= 3) {
      progressDisabled.value = true;
      showLoanDialog({
        title: "貼心提醒",
        content: "你驗證碼輸入錯誤三次，已無法再使用驗證，請重新操作。",
        buttonText2: "我知道了",
        buttonAction2: reloadWindow,
      });
    } else {
      showLoanDialog({
        title: "貼心提醒",
        content:
          "你驗證碼輸入錯誤。<br />驗證碼已重新發送，請於有效時間內完成驗證。",
        buttonText2: "我知道了",
        buttonAction2: handleInputError,
      });
    }
  }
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
