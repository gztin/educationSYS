<template>
  <div v-if="visible" class="dialog-overlay">
    <div class="dialog" ref="dialogRef">
      <div class="card-header" v-if="!disableHeader">
        <p class="heading-h5">{{ title }}</p>
        <button class="close-button" @click="handleClose"></button>
      </div>
      <div
        :class="[
          'card-body',
          { 'no-overflow': !dialogHasScrollBar, disabledBorder: disableHeader },
        ]"
        ref="cardBodyRef"
      >
        <slot name="image">
          <div class="image-container" v-if="image">
            <img :src="require('@/assets/images/icon/' + image)" alt="icon" />
          </div>
        </slot>
        <slot name="content">
          <div class="paragraph-body1 content-container">
            <span>{{ content }}</span>
          </div>
        </slot>
      </div>
      <div class="card-footer">
        <slot name="footer">
          <div class="item-group-landscape">
            <Button outlined v-if="buttonText1" @click="handleButtonClick1">{{
              buttonText1
            }}</Button>
            <Button v-if="buttonText2" @click="handleButtonClick2">{{
              buttonText2
            }}</Button>
          </div>
        </slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  defineEmits,
  defineProps,
  ref,
  computed,
  watch,
  onMounted,
  onUnmounted,
  nextTick,
} from "vue";
import Button from "./Button.vue";

const props = defineProps({
  title: { type: String, default: "預設標題" },
  visible: { type: Boolean, default: true },
  content: { type: String, default: "預設內容" },
  image: { type: String, default: null },
  buttonText1: { type: String, default: "確認" },
  buttonText2: { type: String, default: "取消" },
  disableHeader: { type: Boolean, default: false },
});

const emit = defineEmits(["close"]);

const dialogRef = ref(null);
const cardBodyRef = ref(null);

const isScrollBarVisible = ref(false);
const hasOpenedOnce = ref(false);

const dialogHasScrollBar = computed(() => {
  return (
    cardBodyRef.value &&
    cardBodyRef.value.scrollHeight > cardBodyRef.value.clientHeight
  );
});

const checkScrollBarVisibility = () => {
  if (!cardBodyRef.value) return;
  isScrollBarVisible.value =
    cardBodyRef.value.scrollHeight > cardBodyRef.value.clientHeight;
};

const adjustDialogHeight = () => {
  if (!dialogRef.value) return;
  dialogRef.value.style.maxHeight = "75vh";
};

const handleClose = () => emit("close");
const handleButtonClick1 = handleClose;
const handleButtonClick2 = handleClose;

let resizeObserver;

/**
 * 啟動/停止 ResizeObserver
 */
const startObserving = () => {
  if (!cardBodyRef.value || typeof ResizeObserver === "undefined") return;

  // 先清一次，避免重複 observe
  stopObserving();

  resizeObserver = new ResizeObserver(() => {
    checkScrollBarVisibility();
    adjustDialogHeight();
  });
  resizeObserver.observe(cardBodyRef.value);
};

const stopObserving = () => {
  if (resizeObserver) {
    resizeObserver.disconnect();
    resizeObserver = undefined;
  }
};

/**
 * 生命週期：在頂層註冊（不要把 onUnmounted 放在 onMounted 內）
 */
onMounted(() => {
  // 如需在掛載時做一次性初始化可寫在這裡
});

onUnmounted(() => {
  stopObserving();
});

/**
 * watch 也在頂層註冊
 * 對話框顯示時才測量 DOM + 開啟 Observer；關閉時關閉 Observer
 */
watch(
  () => props.visible,
  async (visible) => {
    if (visible) {
      await nextTick(); // 等到 DOM 出現
      checkScrollBarVisibility();
      adjustDialogHeight();
      startObserving();
      hasOpenedOnce.value = true;
    } else {
      stopObserving();
    }
  },
  { immediate: true } // 如果一開始就 visible，會立即跑一次
);

/**
 * 監控滾動條可見性，必要時再調整高度
 */
watch(isScrollBarVisible, (newVal) => {
  if (newVal) adjustDialogHeight();
});
</script>

<style scoped>
.dialog {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  margin: 0 16px;
  max-height: 75vh; /* 确保对话框最大高度 */
  max-width: 540px;
  width: calc(100% - 32px);
  /* overflow: hidden; 防止对话框内容超出 */
}

.dialog-overlay {
  align-items: center;
  background: rgba(50, 50, 50, 0.9);
  display: flex;
  height: 100%;
  justify-content: center;
  left: 0;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 100;
}

.card-header {
  align-items: center;
  background-color: var(--white-color);
  border-bottom: 1px solid var(--disabled-border-color);
  border-radius: 16px 16px 0 0;
  display: flex;
  height: 59px;
  justify-content: center;
  padding: 0 16px;
  position: sticky;
  text-align: center;
  top: 0;
  z-index: 1;
}

.card-body {
  border-top: 1px solid var(--disabled-border-color);
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto; /* 内容超出时显示滚动条 */
  padding: 16px 0 24px 0;
  box-sizing: border-box;
  max-height: calc(75vh - 59px - 56px); /* 减去 header 和 footer 高度 */
}

.card-body.disabledBorder {
  border-top: none;
}

.card-body.no-overflow {
  overflow-y: unset;
}

.card-footer {
  background-color: var(--white-color);
  border-radius: 0 0 16px 16px;
  padding: 16px;
  position: sticky;
  bottom: 0;
  z-index: 1;
}

.close-button {
  background-image: url("@/assets/images/btns/close.svg");
  background-repeat: no-repeat;
  background-size: cover;
  border: none;
  cursor: pointer;
  height: 16px;
  position: absolute;
  right: 16px;
  width: 16px;
}

.image-container {
  display: flex;
  justify-content: center;
  padding: 0 16px;
}

.item-group-landscape {
  padding: 0 32px;
}

.content-container {
  overflow: auto;
  padding: 0 32px;
  text-align: left;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .close-button {
    background-size: contain;
    background-color: #fff;
    height: 13px;
    width: 13px;
  }
}

@media (max-width: 767px) {
  .close-button {
    background-size: contain;
    background-color: #fff;
    height: 10px;
    width: 10px;
  }
}
</style>
