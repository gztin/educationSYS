<template>
  <div class="inner-container">
    <h2>ErrorMessage</h2>

    <div class="description">
      <p>此區塊提供 <code>ErrorMessage</code> 的使用方式：</p>
      <ul>
        <li><code>message</code>：顯示的錯誤訊息文字</li>
        <li>也可使用預設 <code>slot</code> 插入自訂內容</li>
      </ul>
    </div>

    <h3>使用 props 傳入訊息</h3>
    <ErrorMessage message="此欄位為必填項目" />

    <h3>不同錯誤訊息</h3>
    <ErrorMessage message="輸入格式不正確，請重新確認" />
    <ErrorMessage message="驗證碼已過期，請重新申請" />

    <h3>使用 slot 自訂內容</h3>
    <ErrorMessage>
      <p class="custom-error">⚠️ 自訂錯誤：資料送出失敗，請稍後再試</p>
    </ErrorMessage>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });
</script>

<style scoped>
.custom-error {
  color: var(--error-color);
  font-size: 14px;
  margin: 0;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
