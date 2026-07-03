<template>
  <div v-if="visible" class="dialog-overlay">
    <div class="dialog">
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
        <button class="close-button" @click="handleClose"></button>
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
import { ref, onMounted, onUpdated, nextTick, watch } from "vue";
import { defineEmits, defineProps } from "vue";
import Button from "./Button.vue"; // Import Button component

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
  buttonText1: {
    type: String,
    default: "確認",
  },
  buttonText2: {
    type: String,
    default: "取消",
  },
  isDefaultScrollTop: {
    type: Boolean,
  },
});

const emit = defineEmits(["close", "scrolledToBottom", "whitoutScrollButton"]);
const cardBody = ref(null);
const showScrollButton = ref(false);
const isScrollToBottom = ref(false);

const handleClose = () => {
  emit("close");
};

const handleButtonClick1 = () => {
  handleClose();
};

const handleButtonClick2 = () => {
  handleClose();
};

const scrollToBottom = () => {
  if (cardBody.value) {
    cardBody.value.scrollTop = cardBody.value.scrollHeight;
    showScrollButton.value = false;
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
        emit("scrolledToBottom");
      }
    } else {
      isScrollToBottom.value = false;
    }
  }
};

const checkScroll = () => {
  nextTick(() => {
    if (cardBody.value) {
      const scrollHeight = cardBody.value.scrollHeight;
      const clientHeight = cardBody.value.clientHeight;

      showScrollButton.value = scrollHeight > clientHeight;
    }
    if (!showScrollButton.value && props.visible) {
      emit("whitoutScrollButton");
    }
  });
};

watch(
  () => props.isDefaultScrollTop,
  (val) => {
    // 初始化置頂
    if (cardBody.value && val) {
      setTimeout(() => {
        cardBody.value.scrollTo(0, 0);
      });
    }
  }
);

// Check scroll when component is mounted and updated
onMounted(checkScroll);
onUpdated(checkScroll);
</script>

<style scoped>
.dialog {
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
  border-top: 1px solid var(--disabled-border-color);
  background-color: var(--white-color);
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 0;
}

.inner-card-body {
  background-color: var(--field-color);
  margin: 16px 32px 8px 32px;
  padding: 16px;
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

.scroll-button {
  position: fixed;
  bottom: 20%;
  /* 距離底部20% */
  max-width: 180px;
  left: 50%;
  transform: translateX(-50%);
  /* 水平居中 */
  z-index: 200;
}

@media (max-width: 1023px) {
  .dialog {
    width: 100vw;
    height: 100vh;
    max-width: 100vw;
    max-height: 100vh;
    border-radius: 0;
    margin: 0;
  }

  .scroll-button {
    position: absolute;
    bottom: 12%;
    max-width: 180px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 200;
  }

  .inner-card-body {
    padding: 0;
    margin: 0;
  }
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
  .pre-open-dialog .inner-card-body::v-deep canvas {
    width: 100%;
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
