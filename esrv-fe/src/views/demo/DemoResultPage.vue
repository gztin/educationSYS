<template>
  <div class="inner-container">
    <h2>ResultPage</h2>

    <div class="description">
      <p>此區塊提供 <code>ResultPage</code> 的使用方式：</p>
      <ul>
        <li>
          <code>resultType</code>：<code>S</code>（成功）/
          <code>F</code>（失敗）
        </li>
        <li><code>headTitle</code>：上方主標題</li>
        <li><code>primaryButtonText</code>：主要按鈕文字（右側實心）</li>
        <li><code>secondaryButtonText</code>：次要按鈕文字（左側 outlined）</li>
        <li><code>showLine</code>：是否顯示 LINE 區塊，預設 true</li>
        <li><code>#subtitle</code> 插槽：副標題/日期</li>
        <li><code>#main</code> 插槽：主要文案</li>
        <li><code>#extra</code> 插槽：額外內容</li>
        <li><code>@primary-click</code>：主要按鈕點擊事件</li>
        <li><code>@secondary-click</code>：次要按鈕點擊事件</li>
      </ul>
    </div>

    <h3>切換類型</h3>
    <div class="button-group">
      <Button @click="resultType = 'S'" :outlined="resultType !== 'S'"
        >成功</Button
      >
      <Button @click="resultType = 'F'" :outlined="resultType !== 'F'"
        >失敗</Button
      >
    </div>

    <ResultPage
      :resultType="resultType"
      :headTitle="resultType === 'S' ? '申請成功' : '申請失敗'"
      primaryButtonText="確認"
      secondaryButtonText="返回"
      :showLine="false"
      @primary-click="() => console.log('primary clicked')"
      @secondary-click="() => console.log('secondary clicked')"
    >
      <template #subtitle>2024/01/01 12:00:00</template>
      <template #main>
        <p v-if="resultType === 'S'">您的申請已成功送出，請靜候審核通知。</p>
        <p v-else>申請失敗，請確認資料後重新嘗試。</p>
      </template>
    </ResultPage>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import ResultPage from "@/components/ResultPage.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const resultType = ref("S");
</script>

<style scoped>
.button-group {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
