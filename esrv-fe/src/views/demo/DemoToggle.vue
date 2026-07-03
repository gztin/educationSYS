<template>
  <div class="inner-container">
    <h2>Toggle Group & Toggle Button</h2>

    <div class="description">
      <p>此區塊提供 <code>ToggleGroup</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定選擇的值</li>
        <li>
          <code>type</code
          >：決定單選（<code>single</code>）或多選（<code>multiple</code>）模式
        </li>
        <li>
          <code>options</code>：設定選項列表，格式需為陣列，且每個元素需包含：
          <ul>
            <li><code>value</code>：該選項的值</li>
            <li><code>label</code>：顯示的名稱</li>
            <li><code>disabled</code>（可選）：可設定某個選項是否被禁用</li>
            <li><code>customClass</code>（可選）：可自訂該按鈕的樣式</li>
          </ul>
        </li>
        <li>
          <code>disabled</code>（可選）：設定 <code>true</code> 使整組按鈕被禁用
        </li>
        <li>
          <code>toggleChange</code>（事件）：當選項變更時觸發，回傳新的選擇值
        </li>
      </ul>
      <p>此區塊提供 <code>ToggleButton</code> 的使用方式：</p>
      <ul>
        <li><code>toggled</code>：綁定按鈕的選擇狀態，類型為布林值</li>
        <li>
          <code>disabled</code>（可選）：設定 <code>true</code> 使按鈕禁用
        </li>
        <li><code>isVisible</code>（可選）：決定按鈕是否顯示</li>
        <li><code>customClass</code>（可選）：可自訂按鈕的額外樣式</li>
        <li>
          <code>update:toggled</code
          >（事件）：當按鈕狀態變更時觸發，回傳新的選擇值
        </li>
      </ul>
    </div>

    <h3>ToggleGroup — single mode</h3>
    <div>modelValue: {{ singleToggleValue }}</div>
    <br />
    <ToggleGroup
      v-model="singleToggleValue"
      type="single"
      :options="toggleGroupList"
      @toggle-change="toggleChange"
    />

    <h3>ToggleGroup — multiple mode</h3>
    <div>modelValue: {{ multipleToggleValue }}</div>
    <br />
    <ToggleGroup
      v-model="multipleToggleValue"
      type="multiple"
      :options="toggleGroupList"
    />

    <h3>ToggleButton — 單個按鈕示例</h3>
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

    <h3>ToggleButton — 多種狀態示例</h3>
    <ToggleButton
      :toggled="isButtonDisabled"
      @update:toggled="isButtonDisabled = $event"
      >狀態切換</ToggleButton
    >
    <ToggleButton
      :toggled="isButtonToggled"
      :disabled="!isButtonDisabled"
      @update:toggled="isButtonToggled = $event"
      >狀態 A (disabled)</ToggleButton
    >
    <ToggleButton
      :toggled="!isButtonToggled"
      :isVisible="!isButtonDisabled"
      @update:toggled="isButtonToggled = !$event"
      >狀態 B (isVisible)</ToggleButton
    >

    <h3>ToggleButton — 樣式自訂示例</h3>
    <div class="d-flex">
      <ToggleButton
        :toggled="isButtonToggled"
        customClass="w-50"
        @update:toggled="isButtonToggled = $event"
        >寬度 50%</ToggleButton
      >
      <ToggleButton
        :toggled="!isButtonToggled"
        customClass="w-50"
        @update:toggled="isButtonToggled = !$event"
        >寬度 50%</ToggleButton
      >
    </div>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";
import ToggleButton from "@/components/ToggleButton.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const singleToggleValue = ref("");
const multipleToggleValue = ref(["A", "B"]);
const toggleGroupList = ref([
  { value: "A", label: "測試A" },
  { value: "B", label: "測試B" },
  { value: "C", label: "測試C" },
]);
const toggleChange = (event) => console.log(event);

const isButtonToggled = ref(false);
const isButtonDisabled = ref(false);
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
