<template>
  <div class="inner-container">
    <h2>Spinner</h2>

    <div class="description">
      <p>此區塊提供 <code>Spinner</code> 的使用方式：</p>
      <ul>
        <li><code>width</code>：寬度（px）</li>
        <li><code>height</code>：高度（px）</li>
        <li><code>color</code>：顏色，預設為主色</li>
      </ul>
    </div>

    <h3>預設大小</h3>
    <Spinner :width="38" :height="38" />

    <h3>大型</h3>
    <Spinner :width="60" :height="60" />

    <h3>小型</h3>
    <Spinner :width="20" :height="20" />

    <h3>自訂顏色</h3>
    <Spinner :width="38" :height="38" color="#e74c3c" />
    <Spinner :width="38" :height="38" color="#2ecc71" />
    <Spinner :width="38" :height="38" color="#3498db" />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Spinner from "@/components/Spinner.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });
</script>

<style scoped>
.inner-container h3 + * {
  margin-top: 8px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
