<template>
  <div class="inner-container">
    <h2>RedirectLoading</h2>

    <div class="description">
      <p>此區塊提供 <code>RedirectLoading</code> 的使用方式：</p>
      <ul>
        <li>全螢幕遮罩載入動畫，通常用於頁面跳轉過渡期間</li>
        <li>無需傳入 props，直接渲染即可顯示</li>
        <li>以 <code>v-if</code> 控制顯示 / 隱藏</li>
      </ul>
    </div>

    <h3>預覽</h3>
    <Button @click="showRedirect"
      >點擊顯示 RedirectLoading（3 秒後關閉）</Button
    >

    <teleport to="body">
      <RedirectLoading v-if="isVisible" />
    </teleport>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import RedirectLoading from "@/components/RedirectLoading.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const isVisible = ref(false);

const showRedirect = () => {
  isVisible.value = true;
  setTimeout(() => {
    isVisible.value = false;
  }, 3000);
};
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
