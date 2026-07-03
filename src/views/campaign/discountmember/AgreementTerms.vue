<template>
  <div class="item-group-40">
    <!-- Scroll Button：只有內容超出、且尚未滾到底才顯示 -->
    <Button
      v-if="showScrollButton && !isScrollToBottom"
      outlined
      class="scroll-button"
      @click="scrollToBottom"
    >
      <div class="button-group">
        請向下滑動閱讀
        <img
          title="This is a tooltip"
          src="@/assets/images/arrows/toBottom.svg"
          alt="icon"
        />
      </div>
    </Button>

    <!-- PDF 容器，變成可滾動區塊 -->
    <div ref="pdfContainer" class="pdf-container" @scroll="handleScroll">
      <div ref="pdfRef"></div>
    </div>
    <div class="btn-container">
      <Button class="button" :disabled="!isReadAndAgree" @click="agreeButton"
        >我已閱讀並同意</Button
      >
    </div>
  </div>
</template>
<script setup>
import { onMounted, ref, nextTick, computed } from "vue";
import { useRouter } from "vue-router";
import userService from "@/apis/user";
import esrvService from "@/apis/esrv";
import { useLoginInfoStore, showAlert } from "@/stores/login/loginInfoStore";
import { useDiscountmemberStore } from "@/stores/campaign/discountmember/discountmemberStore";
import { useGlobalStore } from "@/stores/globalStore";

import loadPdf from "@/utils/pdfUtils";
import { isProduction } from "@/utils/commonUtils";

const { setGlobalLoading } = useGlobalStore();
const discountmemberStore = useDiscountmemberStore();
const userStore = useLoginInfoStore();
const router = useRouter();
const userInfo = userStore.userInfo;
// PDF DOM
const pdfRef = ref(null);
const pdfContainer = ref(null);

// Scroll 相關
const showScrollButton = ref(false); // 內容高度 > 容器高度 才會是 true
const isScrollToBottom = ref(false); // 是否已經滾到底
const isPdfReady = ref(false);

onMounted(async () => {
  await getNibFile();
});

const isReadAndAgree = computed(
  () => isPdfReady.value && (!showScrollButton.value || isScrollToBottom.value)
);

const getNibFile = async () => {
  setGlobalLoading(true);
  try {
    const request = {
      fileKeys: ["PDFOAC06"],
    };
    const response = await esrvService.getNibFile(request);
    await loadPdfByResponse(response);
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};
const oringin_dialogPdfs = {
  PDFOAC06: () => import("@/assets/pdf/DiscountmemberTerms.pdf"),
};

const loadPdfByResponse = async (response) => {
  try {
    const originalPath = response.body[0].filePath;
    if (!originalPath) throw new Error("找不到 PDF 路徑");

    // 根據環境決定 PDF 路徑
    const src = isProduction
      ? originalPath.replace(/^(https?:\/\/.+?)\/nib/, `${location.origin}/nib`)
      : originalPath.replace(/^(https?:\/\/.+?)\/nib/, "/pdf/nib");
    console.log(src);
    // 載入 PDF
    await loadPdf(src, pdfRef);

    // 等 PDF render 完，再檢查是否需要顯示 scroll button
    await nextTick();
    checkScroll();
  } catch (error) {
    console.error("PDF 載入失敗：", error);
    const pdfModule = await oringin_dialogPdfs["PDFOAC06"]();
    const src = pdfModule.default;
    await loadPdf(src, pdfRef, 1);
    await nextTick();
    checkScroll();
    throw new Error("PDF 載入失敗");
  }
};

/**
 * 檢查內容是否超出容器高度，決定要不要顯示 scroll button
 */
const checkScroll = () => {
  const container = pdfContainer.value;
  if (!container) return;

  const scrollHeight = container.scrollHeight;
  const clientHeight = container.clientHeight;

  // 進入頁面時尚未到最底，且內容超出才顯示
  showScrollButton.value = scrollHeight > clientHeight;

  // 一開始尚未滾動時一定是 false
  isScrollToBottom.value = false;

  isPdfReady.value = true;
};

/**
 * 點按「請向下滑動閱讀」按鈕，直接滑到底
 */
const scrollToBottom = () => {
  const container = pdfContainer.value;
  if (!container) return;

  container.scrollTo({
    top: container.scrollHeight,
    behavior: "smooth",
  });
};

/**
 * 監聽滾動事件，判斷是否已經滾到最底
 */
const handleScroll = () => {
  const container = pdfContainer.value;
  if (!container) return;

  const scrollTop = container.scrollTop;
  const scrollHeight = container.scrollHeight;
  const clientHeight = container.clientHeight;

  // 跟 Dialog 一樣，給一點容錯
  if (scrollTop + clientHeight >= scrollHeight - 3) {
    if (!isScrollToBottom.value) {
      isScrollToBottom.value = true;
      // 如果這個頁面之後也要 emit 事件，這裡可以加 emit('scrolledToBottom')
    }
  } else {
    isScrollToBottom.value = false;
  }

  // 內容有超出容器 且 尚未滾到底 才顯示按鈕
  showScrollButton.value =
    scrollHeight > clientHeight && !isScrollToBottom.value;
};

const agreeButton = async () => {
  setGlobalLoading(true);
  try {
    const response = await userService.oafApply({
      custId: userInfo.custId,
    });
    if (response.status === 200) {
      discountmemberStore.setResultData({
        status: response.body.responseFlag,
      });
      if (response.body.responseFlag === "0") {
        router.push({ name: "Discountmember_Result" });
      } else {
        showAlert();
      }
    } else {
      showAlert();
    }
  } catch (error) {
    showAlert();
  } finally {
    setGlobalLoading(false);
  }
};
</script>

<style scoped>
/* .right-section {
  padding: 0px;
} */
.item-group-40 {
  position: relative; /* 讓 scroll-button 能以這塊為定位參考 */
}

/* 跟 Dialog 裡的 .button-group 共用概念 */
.button-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

/* PDF 容器：可滾動的區塊 */
.pdf-container {
  border: 1px solid var(--disabled-border-color);
  border-radius: 8px;
  max-height: 75vh; /* 可調整要多高 */
  overflow-y: auto;
}

/* Scroll Button：浮在 PDF 容器上面 */
.scroll-button {
  position: absolute;
  bottom: 80px; /* 視設計可調整 */
  left: 50%;
  transform: translateX(-50%);
  max-width: 180px;
  z-index: 10;
}

.btn-container {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
