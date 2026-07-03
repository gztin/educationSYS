<template>
  <div class="inner-container">
    <h2>TabView</h2>

    <div class="description">
      <p>此區塊提供 <code>TabView</code> 的使用方式：</p>
      <ul>
        <li>
          <code>tabs</code>：標籤陣列，每項需包含 <code>header</code> 標題文字
        </li>
        <li>
          <code>#tab-0</code>、<code>#tab-1</code>... 插槽：對應每個分頁的內容
        </li>
        <li>點擊標籤可平滑捲動至對應內容區塊</li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <TabView :tabs="tabs">
      <template #tab-0>
        <div class="tab-content-block">
          <h4>第一頁內容</h4>
          <p>這裡是第一個分頁的詳細說明文字。</p>
          <p>可以放置任意內容，例如表單、說明文字或圖片。</p>
        </div>
      </template>
      <template #tab-1>
        <div class="tab-content-block">
          <h4>第二頁內容</h4>
          <p>這裡是第二個分頁的詳細說明文字。</p>
        </div>
      </template>
      <template #tab-2>
        <div class="tab-content-block">
          <h4>第三頁內容</h4>
          <p>這裡是第三個分頁的詳細說明文字。</p>
        </div>
      </template>
    </TabView>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import TabView from "@/components/TabView.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const tabs = [{ header: "分頁一" }, { header: "分頁二" }, { header: "分頁三" }];
</script>

<style scoped>
.tab-content-block {
  padding: 24px 16px;
  min-height: 150px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
