<template>
  <div class="inner-container">
    <h2>Tooltip</h2>

    <div class="description">
      <p>此區塊提供 <code>Tooltip</code> 的使用方式：</p>
      <ul>
        <li><code>text</code>：Tooltip 顯示的說明文字，支援 HTML 語法</li>
        <li>
          預設插槽（<code>slot</code>）：觸發 Tooltip 的目標元素，通常為 icon
        </li>
      </ul>
    </div>

    <h3>HTML 內容 Tooltip</h3>
    <Tooltip
      text="<ul><li>活期儲蓄帳戶：僅活期存款、活期儲蓄存款，無定存帳戶。</li><li>結合存款帳戶：活(儲)存，定(儲)存及存單擔保放款等綜合納入一本存摺內。</li></ul>"
    >
      <img src="@/assets/images/icon/info.svg" alt="info icon" />
    </Tooltip>

    <h3>純文字 Tooltip</h3>
    <Tooltip text="這是一段說明文字">
      <img src="@/assets/images/icon/info.svg" alt="info icon" />
    </Tooltip>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Tooltip from "@/components/Tooltip.vue";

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
