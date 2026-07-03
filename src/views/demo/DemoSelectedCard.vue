<template>
  <div class="inner-container">
    <h2>SelectedCard</h2>

    <div class="description">
      <p>此區塊提供 <code>SelectedCard</code> 的使用方式：</p>
      <ul>
        <li><code>#header</code> 插槽：卡片標題區域</li>
        <li><code>#body</code> 插槽：卡片展開後的內容區域</li>
        <li>
          <code>#error</code> 插槽（可選）：自訂錯誤訊息，搭配
          <code>showError</code> 使用
        </li>
        <li><code>showError</code>（可選）：是否顯示錯誤框線與錯誤訊息</li>
        <li>
          <code>type</code>（可選）：設為
          <code>toggle</code> 時，支援點擊切換選取狀態
        </li>
        <li><code>modelValue</code>：綁定選取狀態（true/false）</li>
        <li><code>@select</code>：點擊卡片時觸發</li>
      </ul>
    </div>

    <h3>基本示例（含錯誤狀態）</h3>
    <SelectedCard :show-error="hasCardError">
      <template #header>申辦資格與帳戶類型</template>
      <template #body>
        <p>資格：XXXXX</p>
        <p>必備條件：XXXXX</p>
        <p>類型：數位臺/外幣存款帳戶（基礎帳戶）</p>
        <p>非約轉限額：XXXXXX</p>
        <ToggleButton
          :toggled="isButtonToggled"
          @update:toggled="isButtonToggled = $event"
          >點擊我A</ToggleButton
        >
        <ToggleButton
          :toggled="!isButtonToggled"
          @update:toggled="isButtonToggled = !$event"
          >點擊我B</ToggleButton
        >
      </template>
      <template #error>
        <div>自定義錯誤訊息</div>
      </template>
    </SelectedCard>

    <br />
    <Button @click="hasCardError = !hasCardError">
      切換錯誤狀態（目前：{{ hasCardError ? "顯示" : "隱藏" }}）
    </Button>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import SelectedCard from "@/components/SelectedCard.vue";
import ToggleButton from "@/components/ToggleButton.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const hasCardError = ref(true);
const isButtonToggled = ref(false);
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
