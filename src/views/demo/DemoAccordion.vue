<template>
  <div class="inner-container">
    <h2>Accordion</h2>

    <div class="description">
      <p>此區塊提供 <code>Accordion</code> 的使用方式：</p>
      <ul>
        <li><code>#header</code> 插槽：顯示在折疊標題區域的內容</li>
        <li><code>#body</code> 插槽：顯示在展開後的內容區域</li>
        <li>點擊標題可切換展開 / 收合狀態</li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <Accordion>
      <template #header>申辦資格與帳戶類型</template>
      <template #body>
        <p>資格：XXXXX</p>
        <p>必備條件：XXXXX</p>
        <p>類型：數位臺/外幣存款帳戶（基礎帳戶）</p>
        <p>非約轉限額：XXXXXX</p>
      </template>
    </Accordion>

    <h3>多層示例</h3>
    <Accordion>
      <template #header>常見問題一</template>
      <template #body>
        <p>這是第一個問題的回答內容。</p>
      </template>
    </Accordion>
    <Accordion>
      <template #header>常見問題二</template>
      <template #body>
        <p>這是第二個問題的回答內容。</p>
      </template>
    </Accordion>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Accordion from "@/components/Accordion.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });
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
