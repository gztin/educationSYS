<template>
  <div class="inner-container">
    <h2>RadioButton</h2>

    <div class="description">
      <p>此區塊提供 <code>RadioButton</code> 的使用方式：</p>
      <ul>
        <li>
          <code>options</code>：選項清單，格式為陣列，每個元素需包含：
          <ul>
            <li><code>key</code>：唯一識別值</li>
            <li><code>name</code>：顯示的文字</li>
            <li><code>disabled</code>（可選）：是否禁用該選項</li>
            <li><code>error</code>（可選）：是否顯示錯誤樣式</li>
          </ul>
        </li>
        <li><code>v-model</code>（可選）：綁定目前選中的值</li>
        <li><code>border</code>（可選）：是否顯示框線樣式</li>
        <li><code>showError</code>（可選）：整組是否顯示錯誤狀態</li>
        <li>
          <code>@update:selectedRadio</code>：選項變更時觸發，回傳選中的 option
          物件
        </li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <RadioButton
      :options="radioItems"
      @update:selectedRadio="handleSelectedRadio"
    />
    <p>選中的值：{{ selectedRadio }}</p>

    <h3>帶框線（border）示例</h3>
    <RadioButton :options="radioItems" :border="true" v-model="selectedRadio" />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import RadioButton from "@/components/RadioButton.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const selectedRadio = ref("");

const radioItems = [
  { key: "radio1", name: "disabled 選項", disabled: true },
  {
    key: "radio2",
    name: "本人僅具有台灣稅務居民身分，且無他國稅務居民身分",
    disabled: false,
    error: true,
  },
  {
    key: "radio3",
    name: "本人具有他國稅務居民身分，應另於開戶當日簽署 CRS 證明文件。",
    disabled: false,
    error: false,
  },
  {
    key: "radio4",
    name: "其他選項",
    disabled: false,
    error: false,
  },
];

const handleSelectedRadio = (radio) => {
  selectedRadio.value = radio.key;
  console.log("選中的 Radio：", radio.key);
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
