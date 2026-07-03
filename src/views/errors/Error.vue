<template>
  <div class="full-screen"></div>
  <ErrorPage />
</template>

<script setup>
import { onMounted } from "vue";
import ErrorPage from "@/components/ErrorPage.vue";

import { useErrorPageStore } from "@/stores/errorPage";

// Pinia
const errorPageStore = useErrorPageStore();

const openErrorPage = () => {
  errorPageStore.showErrorPage({
    title: "僅限中華民國國籍",
    content:
      "線上開戶僅限中華民國國籍。因你於本行留存的國籍非中華民國，請至臨櫃辦理開戶。",
    image: "error.svg",
    button1Text: "返回開戶首頁",
    button2Text: "查看分行據點",
    button1Action: () => {
      window.location.href = "https://ebank.education.example.com/ecntr/";
    },
    button2Action: () => {
      window.location.href =
        "https://www.education.example.com/bank/spotMap/list.do";
    },
  });
};

onMounted(() => {
  openErrorPage();
});
</script>

<style scoped>
.full-screen {
  width: 100%;
  top: 80px;
  bottom: 80px;
  height: calc(100vh - 160px);
  background-color: var(--field-color);
}

@media (max-width: 768px) {
  .full-screen {
    height: calc(100vh - 116px);
  }
}
</style>
