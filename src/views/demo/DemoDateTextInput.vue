<template>
  <div class="inner-container">
    <h2>DateTextInput</h2>

    <div class="description">
      <p>此區塊提供 <code>DateTextInput</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定日期字串（格式：YYYY/MM/DD）</li>
        <li><code>title</code>：欄位標題</li>
        <li><code>placeholder</code>：提示文字</li>
        <li><code>isRequiredTitle</code>：是否顯示必填星號</li>
        <li>
          <code>type</code>：狀態，<code>default</code> / <code>error</code> /
          <code>warning</code> / <code>disabled</code>
        </li>
        <li><code>message</code>：下方提示訊息</li>
        <li><code>suffix</code>：後綴文字</li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <DateTextInput
      v-model="dateValue1"
      title="日期"
      placeholder="請輸入日期（YYYY/MM/DD）"
    />
    <p>值：{{ dateValue1 }}</p>

    <h3>必填 + 錯誤狀態</h3>
    <DateTextInput
      v-model="dateValue2"
      title="出生日期"
      placeholder="請輸入出生日期"
      :isRequiredTitle="true"
      type="error"
      message="日期格式不正確"
    />

    <h3>Warning 狀態</h3>
    <DateTextInput
      v-model="dateValue3"
      title="到期日"
      placeholder="請輸入到期日"
      type="warning"
      message="請確認日期是否正確"
    />

    <h3>Disabled 狀態</h3>
    <DateTextInput
      v-model="dateValue4"
      title="開戶日期"
      type="disabled"
      suffix="（不可修改）"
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
import DateTextInput from "@/components/DateTextInput.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const dateValue1 = ref("");
const dateValue2 = ref("");
const dateValue3 = ref("");
const dateValue4 = ref("2024/01/01");
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
