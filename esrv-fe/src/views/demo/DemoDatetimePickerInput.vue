<template>
  <div class="inner-container">
    <h2>datetimePickerInput</h2>

    <div class="description">
      <p>此區塊提供 <code>datetimePickerInput</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定日期字串（格式：YYYY-MM-DD）</li>
        <li><code>title</code>：欄位標題</li>
        <li><code>placeholder</code>：提示文字</li>
        <li><code>isRequiredTitle</code>：是否顯示必填星號</li>
        <li>
          <code>type</code>：狀態，<code>default</code> / <code>error</code> /
          <code>warning</code> / <code>disabled</code>
        </li>
        <li><code>message</code>：下方提示訊息</li>
        <li><code>minDate</code>：最小可選日期</li>
        <li><code>maxDate</code>：最大可選日期</li>
        <li><code>highlightDates</code>：標記日期陣列</li>
        <li><code>disabledDates</code>：不可選擇的日期陣列</li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <datetimePickerInput
      v-model="dateValue1"
      title="選擇日期"
      placeholder="請選擇日期"
    />
    <p>值：{{ dateValue1 }}</p>

    <h3>必填 + 錯誤狀態</h3>
    <datetimePickerInput
      v-model="dateValue2"
      title="預約日期"
      placeholder="請選擇預約日期"
      :isRequiredTitle="true"
      type="error"
      message="請選擇有效日期"
    />

    <h3>限制可選範圍</h3>
    <datetimePickerInput
      v-model="dateValue3"
      title="有效日期（未來 30 天）"
      placeholder="請選擇日期"
      :minDate="minDate"
      :maxDate="maxDate"
    />
    <p>值：{{ dateValue3 }}</p>

    <h3>Disabled 狀態</h3>
    <datetimePickerInput
      v-model="dateValue4"
      title="開戶日期"
      type="disabled"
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
import datetimePickerInput from "@/components/datetimePickerInput.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const dateValue1 = ref("");
const dateValue2 = ref("");
const dateValue3 = ref("");
const dateValue4 = ref("2024-01-01");

const today = new Date();
const future = new Date();
future.setDate(today.getDate() + 30);
const minDate = today.toISOString().slice(0, 10);
const maxDate = future.toISOString().slice(0, 10);
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
