<template>
  <div class="inner-container">
    <h2>BrowseIdCard</h2>

    <div class="description">
      <p>此區塊提供 <code>BrowseIdCard</code> 的使用方式：</p>
      <ul>
        <li>
          <code>url</code>：已拍攝的照片 base64 或 URL，未傳入時顯示預設浮水印圖
        </li>
        <li>
          <code>showWatermark</code>：是否顯示預設底圖，預設 <code>true</code>
        </li>
      </ul>
    </div>

    <h3>未上傳（顯示浮水印底圖）</h3>
    <BrowseIdCard />

    <h3>已上傳照片</h3>
    <p>（使用 DataUpload 上傳後顯示）</p>
    <DataUpload @photoCaptured="handlePhoto" />
    <BrowseIdCard :url="photoUrl" :showWatermark="!photoUrl" />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import BrowseIdCard from "@/components/BrowseIdCard.vue";
import DataUpload from "@/components/DataUpload.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const photoUrl = ref("");

const handlePhoto = (src) => {
  photoUrl.value = src;
};
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
