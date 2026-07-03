<template>
  <div class="inner-container">
    <h2>InputTextArea</h2>

    <div class="description">
      <p>此區塊提供 <code>InputTextArea</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定文字內容</li>
        <li><code>placeholder</code>：提示文字</li>
        <li><code>rows</code>：顯示行數，預設 2</li>
        <li><code>cols</code>：顯示欄數，預設 20</li>
        <li><code>disabled</code>：是否禁用</li>
        <li><code>autoResize</code>：是否允許垂直縮放</li>
        <li><code>maxLength</code>：最大字元數</li>
        <li><code>message</code>：下方提示訊息</li>
      </ul>
    </div>

    <h3>基本示例</h3>
    <InputTextArea v-model="text1" placeholder="請輸入文字..." :rows="3" />
    <p>內容：{{ text1 }}</p>

    <h3>帶提示訊息</h3>
    <InputTextArea
      v-model="text2"
      placeholder="最多 50 字"
      maxLength="50"
      :rows="4"
      message="最多輸入 50 個字元"
    />

    <h3>允許縮放</h3>
    <InputTextArea
      v-model="text3"
      placeholder="可拖曳縮放..."
      :autoResize="true"
      :rows="3"
    />

    <h3>禁用狀態</h3>
    <InputTextArea
      v-model="text4"
      placeholder="已禁用"
      :disabled="true"
      :rows="2"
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
import InputTextArea from "@/components/InputTextArea.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const text1 = ref("");
const text2 = ref("");
const text3 = ref("");
const text4 = ref("這是禁用的文字內容");
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
