<template>
  <div class="inner-container">
    <h2>Checkbox</h2>

    <div class="description">
      <p>此區塊提供 <code>Checkbox</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定選中的選項陣列</li>
        <li>
          <code>options</code>：選項清單，格式為陣列，每個元素需包含：
          <ul>
            <li><code>key</code>：唯一識別值</li>
            <li><code>text</code>：顯示的主要文字</li>
            <li><code>linkText</code>（可選）：可點擊的連結文字</li>
            <li><code>confirmed</code>：是否已勾選</li>
            <li><code>required</code>（可選）：是否為必填項目</li>
            <li><code>disabled</code>（可選）：是否禁用</li>
          </ul>
        </li>
        <li><code>showError</code>（可選）：是否顯示整組錯誤狀態</li>
        <li><code>keepBlack</code>（可選）：文字保持黑色（不隨狀態變色）</li>
        <li>
          <code>@link-clicked</code>：點擊連結文字時觸發，回傳該 option 物件
        </li>
        <li><code>@update:modelValue</code>：勾選狀態變更時觸發</li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <Checkbox
      :options="checkboxItems"
      v-model="checkboxValue"
      @update:modelValue="handleSelectedCheckbox"
    />
    <p>選中：{{ checkboxValue }}</p>

    <h3>keepBlack 示例</h3>
    <Checkbox
      :options="checkboxItems"
      v-model="checkboxValue"
      :keepBlack="true"
      @link-clicked="handleLinkClicked"
    />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Checkbox from "@/components/Checkbox.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const checkboxValue = ref([]);
const checkboxItems = [
  {
    key: "checkbox1",
    text: "我已閱讀並同意",
    linkText: "帳戶往來暨相關服務約定書",
    confirmed: false,
    required: true,
  },
  {
    key: "checkbox2",
    text: "本人具有他國稅務居民身分，應另於開戶當日簽署 CRS 證明文件。",
    linkText: null,
    confirmed: false,
    required: false,
  },
];

const handleSelectedCheckbox = (value) => {
  console.log("選中的 Checkbox：", value);
};

const handleLinkClicked = (checkbox) => {
  console.log("點擊了連結：", checkbox);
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
