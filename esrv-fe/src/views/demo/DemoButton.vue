<template>
  <div class="inner-container">
    <h2>Button</h2>

    <div class="description">
      <p>
        此區塊提供 <code>Button</code> 及 <code>TextButton</code> 的使用方式：
      </p>
      <ul>
        <li><code>outlined</code>（可選）：顯示為 Ghost / Secondary 樣式</li>
        <li><code>disabled</code>（可選）：禁用按鈕</li>
        <li><code>@click</code>：按鈕點擊事件</li>
      </ul>
      <p><code>TextButton</code> 額外屬性：</p>
      <ul>
        <li><code>arrow</code>（可選）：在文字後方顯示箭頭圖示</li>
        <li><code>disabled</code>（可選）：禁用文字按鈕</li>
      </ul>
    </div>

    <h3>Button Primary (Solid)</h3>
    <div class="button-group">
      <Button @click="() => console.log('Primary clicked')">按鈕</Button>
      <Button disabled>disabled 按鈕</Button>
    </div>

    <h3>Button Secondary (Ghost)</h3>
    <div class="button-group">
      <Button outlined @click="() => console.log('Ghost clicked')">按鈕</Button>
      <Button outlined disabled>disabled 按鈕</Button>
    </div>

    <h3>TextButton</h3>
    <div class="button-group-col">
      <TextButton @click="() => console.log('TextButton clicked')"
        >按鈕</TextButton
      >
      <TextButton arrow>按鈕（含箭頭）</TextButton>
      <TextButton arrow disabled>disabled 按鈕</TextButton>
    </div>

    <h3>Loader</h3>
    <Button @click="showLoading">Open Loader（5 秒後關閉）</Button>
  </div>

  <div class="back-home">
    <Button @click="goHome">回首頁</Button>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import TextButton from "@/components/TextButton.vue";
import { useGlobalStore } from "@/stores/globalStore";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const { setGlobalLoading } = useGlobalStore();

const showLoading = () => {
  setGlobalLoading(true);
  setTimeout(() => setGlobalLoading(false), 5000);
};
</script>

<style scoped>
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 16px;
}
.button-group-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 16px;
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
