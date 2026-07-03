<template>
  <div class="inner-container">
    <h2>Dropdown</h2>

    <div class="description">
      <p>此區塊提供 <code>Dropdown</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定選中的值</li>
        <li><code>title</code>（可選）：顯示在下拉框上方的標題</li>
        <li>
          <code>options</code>：選項列表，格式為陣列，每個元素需包含：
          <ul>
            <li><code>value</code>：該選項的值</li>
            <li><code>label</code>：顯示的名稱</li>
          </ul>
        </li>
        <li><code>placeholder</code>（可選）：未選擇時的提示文字</li>
        <li>
          <code>type</code>（可選）：狀態，可為 <code>default</code> /
          <code>error</code> / <code>warning</code> / <code>disabled</code>
        </li>
        <li><code>message</code>（可選）：顯示在下拉框下方的說明或錯誤訊息</li>
        <li><code>emptyText</code>（可選）：無選項時顯示的文字</li>
        <li>
          <code>@update:modelValue</code>：值變更事件，回傳選中的完整 option
          物件
        </li>
      </ul>
    </div>

    <h3>基本下拉選單</h3>
    <Dropdown
      title="選擇項目"
      :options="dropdownOptions1"
      v-model="dropdownValue1"
    />
    <p>輸入值：{{ dropdownValue1 }}</p>

    <h3>Error 狀態</h3>
    <Dropdown
      title="選擇項目"
      :options="dropdownOptions2"
      v-model="dropdownValue2"
      type="error"
      message="這是一個錯誤訊息"
      @update:modelValue="handleDropdownValueChange"
    />

    <h3>Warning 狀態</h3>
    <Dropdown
      title="選擇項目"
      :options="dropdownOptions2"
      v-model="dropdownValue2"
      type="warning"
      message="這是一個警告訊息"
      @update:modelValue="handleDropdownValueChange"
    />

    <h3>Disabled 狀態</h3>
    <Dropdown
      title="選擇項目"
      :options="dropdownOptions2"
      v-model="dropdownValue2"
      type="disabled"
      message="這是一個禁用訊息"
      @update:modelValue="handleDropdownValueChange"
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
import Dropdown from "@/components/Dropdown.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const dropdownValue1 = ref("");
const dropdownOptions1 = ref([
  { value: "option1", label: "項目1" },
  { value: "option2", label: "項目2" },
  { value: "option3", label: "項目3" },
]);

const dropdownValue2 = ref("");
const dropdownOptions2 = ref([
  { value: "option4", label: "項目4" },
  { value: "option5", label: "項目5" },
  { value: "option6", label: "項目6" },
]);

const handleDropdownValueChange = (newValue) => {
  console.log("DropdownValueChange changed to", newValue);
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
