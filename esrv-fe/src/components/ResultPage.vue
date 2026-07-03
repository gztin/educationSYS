<template>
  <div class="body-container">
    <div class="card">
      <!-- 上方圖片 + 覆蓋文字 -->
      <div class="item-group-24 image-container">
        <img
          :src="baseImageSrc"
          :alt="isSuccess ? '成功' : '失敗'"
          :class="imageClass"
        />

        <div
          class="overlay-txt item-group-4"
          :class="{ 'default-image': showDefaultImage }"
        >
          <div class="item-group-4">
            <div class="item-group-landscape">
              <img :src="statusIcon" alt="status-icon" class="icon-28" />
              <!-- 標題文字（父層 props 傳入） -->
              <div class="heading-h4" v-if="headTitle">
                {{ headTitle }}
              </div>
            </div>

            <!-- 副標 / 日期時間（父層 slot） -->
            <div class="paragraph-body1-EN">
              <slot name="subtitle"></slot>
            </div>
          </div>

          <!-- 主要文案（父層 slot） -->
          <div class="paragraph-body1">
            <slot name="main"></slot>
          </div>
        </div>
      </div>

      <!-- 下半部 -->
      <div class="item-group-40 section">
        <!-- 貼心提醒 or 其他說明（父層 slot） -->
        <div class="paragraph-body2 notice">
          <slot name="notice"></slot>
        </div>

        <div class="item-group-24">
          <!-- 加入 LINE 官方帳號（可開關，按下去 emit 事件，由父層決定行為） -->
          <div
            v-if="showLine"
            class="ads-card d-flex align-center justify-space-between"
            @click="handleClickLine"
          >
            <div class="d-flex align-center gap-16">
              <img :src="iconLogo" alt="Logo" />
              <div>
                <div class="heading-h6">加入LINE官方帳號</div>
                <div class="paragraph-body2">並在申辦成功時自動綁定</div>
              </div>
            </div>
            <img :src="iconRight" alt="icon-right" class="icon" />
          </div>

          <!-- 額外區塊（如果之後有需要，可用 slot 塞東西） -->
          <slot name="extra"></slot>

          <!-- 底部按鈕（寫死兩顆，由 props 決定要顯示幾顆，事件用 emit） -->
          <div
            class="item-group-landscape"
            v-if="primaryButtonText || secondaryButtonText"
          >
            <Button
              v-if="secondaryButtonText"
              outlined
              @click="handleSecondaryClick"
            >
              {{ secondaryButtonText }}
            </Button>
            <Button v-if="primaryButtonText" @click="handlePrimaryClick">
              {{ primaryButtonText }}
            </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";

const mSuccessImage = require("@/assets/images/account/result-success-m.svg");
const mFailImage = require("@/assets/images/account/result-fail-m.svg");
const defaultImage = require("@/assets/images/account/result-m.svg");

const iconRight = require("@/assets/images/icon/icon-right.png");
const iconLogo = require("@/assets/images/icon/icon-logo.png");
const iconCheckCircle = require("@/assets/images/icon/check_circle.svg");
const iconFailCircle = require("@/assets/images/icon/fail_circle.svg");

const props = defineProps({
  /**
   * S: success, F: fail
   */
  resultType: {
    type: String,
    default: "S",
    validator: (val) => ["S", "F"].includes(val),
  },
  /**
   * 上方標題文字
   */
  headTitle: {
    type: String,
    default: "",
  },
  /**
   * 是否為成人（目前只當作可能樣式或判斷參考用）
   */
  isAdult: {
    type: Boolean,
    default: true,
  },
  /**
   * 是否顯示 LINE 區塊
   */
  showLine: {
    type: Boolean,
    default: true,
  },
  /**
   * 主要按鈕文字（右邊 / 實心）
   */
  primaryButtonText: {
    type: String,
    default: "",
  },
  /**
   * 次要按鈕文字（左邊 / outlined）
   */
  secondaryButtonText: {
    type: String,
    default: "",
  },
  /**
   * 是否使用預設底圖
   */
  showDefaultImage: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["primary-click", "secondary-click", "click-line"]);

const isSuccess = computed(() => props.resultType === "S");

const statusIcon = computed(() =>
  isSuccess.value ? iconCheckCircle : iconFailCircle
);

const imageClass = computed(() => {
  if (props.showDefaultImage) {
    return "image-default";
  } else {
    return isSuccess.value ? "image" : "image-fail";
  }
});

// 手機版預設圖片，平板 / 桌機由 CSS 的 content 覆蓋
const baseImageSrc = computed(() => {
  if (props.showDefaultImage) {
    return defaultImage;
  } else {
    return isSuccess.value ? mSuccessImage : mFailImage;
  }
});

const handleClickLine = () => {
  emit("click-line");
};

const handlePrimaryClick = () => {
  emit("primary-click");
};

const handleSecondaryClick = () => {
  emit("secondary-click");
};
</script>

<style scoped>
li::marker {
  font-size: 13px;
}

.body-container {
  align-items: center;
  background-color: var(--field-color);
  display: flex;
  flex-direction: column;
}

.button {
  max-width: 100%;
}

.card {
  background-color: var(--neutral-50-color);
  border-radius: 16px;
}

.ads-card {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  cursor: pointer;
  padding: 16px;
}

.custom-list {
  list-style-type: decimal;
}

.gap-16 {
  gap: 16px;
}

.heading-h4 {
  text-align: center;
}

.paragraph-body1 {
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: normal;
}

.icon {
  height: 24px !important;
  width: 24px !important;
}

.icon-28 {
  height: 28px !important;
  width: 28px !important;
}

.image {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.image-fail {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.image-default {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.item-group-landscape {
  justify-content: center;
}

.paragraph-body2.notice {
  text-align: left;
  color: var(--neutral-500-color);
}

.paragraph-body2.txt {
  text-align: center;
}

.image-container {
  display: grid;
  width: 100%;
}

.image-container > img {
  grid-area: 1 / 1 / 2 / 2;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  min-height: 0;
}

.overlay-txt {
  grid-area: 1 / 1 / 2 / 2;
  align-self: end;
  width: 100%;
  padding-bottom: 6%;
  color: var(--white-color);
  display: flex;
  flex-direction: column;
}

.overlay-txt.default-image {
  align-self: start;
  padding-top: 10%;
  padding-bottom: 0;
}

/* >= 1024px */
@media (min-width: 1024px) {
  .card {
    margin: 32px auto;
    width: 960px;
  }

  .image {
    content: url("@/assets/images/account/result-success-w.svg");
  }

  .image-default {
    content: url("@/assets/images/account/result-w.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/result-fail-w.svg");
  }

  .section {
    padding: 40px 240px;
  }
}

/* 678px ~ 1023px */
@media (min-width: 768px) and (max-width: 1023px) {
  .card {
    margin: 32px auto;
    width: 704px;
  }

  .image {
    content: url("@/assets/images/account/result-success-p.svg");
  }

  .image-default {
    content: url("@/assets/images/account/result-p.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/result-fail-p.svg");
  }

  .section {
    padding: 32px 112px;
  }
}

/* < 768px */
@media (max-width: 767px) {
  .body-container {
    background-color: var(--neutral-50-color);
    min-height: calc(100vh - 256px);
  }

  .card {
    border-radius: 0;
    width: 100%;
  }

  .image {
    border-radius: 0;
    content: url("@/assets/images/account/result-success-m.svg");
  }

  .image-default {
    border-radius: 0;
    content: url("@/assets/images/account/result-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/result-fail-m.svg");
  }

  .section {
    padding: 0 16px 24px;
  }
}
</style>
