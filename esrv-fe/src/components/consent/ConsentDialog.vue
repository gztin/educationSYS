<template>
  <div
    v-if="visible"
    :class="['dialog-overlay', { 'mobile-dialog': isMobile }]"
  >
    <div class="dialog" :class="{ 'dialog-mobile': isMobile }">
      <!-- 內容 -->
      <Button
        v-if="showScrollButton && !isScrollToBottom"
        outlined
        class="scroll-button"
        @click="scrollToBottom"
      >
        <div class="button-group">
          請向下滑動閱讀<img
            title="This is a tooltip"
            src="@/assets/images/arrows/toBottom.svg"
            alt="icon"
          />
        </div>
      </Button>
      <div class="card-header">
        <p class="heading-h5">{{ title }}</p>
        <button class="close-button" @click="handleClose('N')"></button>
      </div>
      <div class="card-body" ref="cardBody" @scroll="handleScroll">
        <div class="inner-card-body" v-if="isPdf">
          <slot name="image">
            <div class="image-container" v-if="image">
              <img
                :src="require('@/assets/images/icon/' + image)"
                alt="Dialog Image"
              />
            </div>
          </slot>
          <slot name="content">
            <div class="paragraph-body1 content-container">
              <span>{{ content }}</span>
            </div>
          </slot>
        </div>
        <template v-else>
          <slot name="content">
            <div class="paragraph-body1 content-container">
              <span>{{ content }}</span>
            </div>
          </slot>
        </template>
      </div>
      <div class="card-footer">
        <template v-if="btnList.length">
          <div class="item-group-landscape">
            <Button
              v-for="(btn, index) in btnList"
              :key="`${btn}+${index}`"
              class="button"
              @click="handleClose('Y', btn.type)"
              >{{ btn.text }}</Button
            >
          </div>
        </template>
        <div v-else class="dialog-container">
          <Button
            class="button"
            :disabled="!isReadAndAgree"
            @click="handleClose('Y')"
            >我已閱讀並同意</Button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, computed } from "vue";
import { defineEmits, defineProps } from "vue";
import { isMobileOrPad } from "@/utils/mobileDetective";
import Button from "../Button.vue"; // Import Button component

const props = defineProps({
  title: {
    type: String,
    default: "預設標題",
  },
  visible: {
    type: Boolean,
    default: true,
  },
  content: {
    type: String,
    default: "預設內容",
  },
  isPdf: {
    type: Boolean,
    default: true,
  },
  image: {
    type: String,
    default: null,
  },
  btnList: {
    type: Array,
    default: () => [],
  },
  formData: {
    type: Object,
    default: null,
  },
});

const emit = defineEmits(["close"]);
const cardBody = ref(null);
const showScrollButton = ref(false);
const isScrollToBottom = ref(false);
const isPdfReady = ref(!props.isPdf); // 如果不是 PDF，預設為 true
const isMobile = isMobileOrPad();

const isReadAndAgree = computed(
  () => isPdfReady.value && (!showScrollButton.value || isScrollToBottom.value)
);

function setDialogHeight() {
  const vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty("--vh", `${vh}px`);
}
setDialogHeight();
window.addEventListener("resize", setDialogHeight);

const handleClose = (status, type = "default") => {
  emit("close", { status, type, data: props?.formData ?? {} });
};

const scrollToBottom = () => {
  if (cardBody.value) {
    cardBody.value.scrollTo({
      top: cardBody.value.scrollHeight,
      behavior: "smooth",
    });
  }
};

const handleScroll = () => {
  if (cardBody.value) {
    const scrollTop = cardBody.value.scrollTop;
    const scrollHeight = cardBody.value.scrollHeight;
    const clientHeight = cardBody.value.clientHeight;

    // 增加容錯率，允許有1像素的誤差
    if (scrollTop + clientHeight >= scrollHeight - 3) {
      if (!isScrollToBottom.value) {
        isScrollToBottom.value = true;
      }
    } else {
      isScrollToBottom.value = false;
    }
    // 內容有超出容器 且 尚未滾到底 才顯示按鈕
    showScrollButton.value =
      scrollHeight > clientHeight && !isScrollToBottom.value;
  }
};

const checkScroll = () => {
  nextTick(() => {
    if (cardBody.value) {
      const scrollHeight = cardBody.value.scrollHeight;
      const clientHeight = cardBody.value.clientHeight;

      showScrollButton.value = scrollHeight > clientHeight;
    }
    isPdfReady.value = true;
  });
};

defineExpose({
  checkScroll,
});

// Check scroll when component is mounted and updated
onMounted(() => {
  if (!props.isPdf) {
    checkScroll(); // 非 PDF 才在 mounted 時自動檢查
  }
});
</script>

<style scoped>
.dialog {
  position: relative;
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  margin: 0 16px;
  max-height: 75vh;
  max-width: 960px;
  width: calc(100% - 32px);
  overflow: hidden;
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

.button-group {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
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
  left: 0;
  z-index: 5;
}

.card-body {
  position: relative;
  border-top: 1px solid var(--disabled-border-color);
  background-color: var(--white-color);
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 0; /* 移除原有的内边距 */
}

.inner-card-body {
  background-color: var(--field-color);
  margin: 0;
  padding: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-footer {
  background-color: var(--white-color);
  border-radius: 0 0 16px 16px;
  padding: 16px;
  position: sticky;
  bottom: 0;
  left: 0;
  z-index: 5;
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
  /* padding: 0 32px; */
  text-align: left;
}

.dialog-container {
  padding: 0 32px;
}

.button {
  max-width: 100%;
}

.scroll-button {
  position: absolute;
  bottom: 80px;
  max-width: 180px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 200;
}

.dialog-mobile {
  width: 100vw;
  height: 100dvh;
  max-width: 100vw;
  max-height: 100dvh;
  border-radius: 0;
  margin: 0;
}
@media (max-width: 1023px) {
  /* .dialog {
    width: 100dvw;
    height: 100dvh;
    height: calc(var(--vh, 1vh) * 100);
    max-width: 100dvw;
    max-height: 100dvh;
    border-radius: 0;
    margin: 0;
  } */
  /* .scroll-button {
    position: absolute;
    bottom: 12%;
    max-width: 180px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 200;
  } */
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  /* .dialog {
    max-width: 704px;
  } */
  .close-button {
    background-size: contain;
    background-color: #fff;
    height: 13px;
    width: 13px;
  }
}

@media (max-width: 677px) {
  .close-button {
    background-size: contain;
    background-color: #fff;
    height: 10px;
    width: 10px;
  }
}
</style>
