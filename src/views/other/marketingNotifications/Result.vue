<template>
  <div class="body-container">
    <div class="card">
      <!-- 開戶申請成功(上圖)start -->
      <div
        class="item-group-24 image-container"
        v-if="dataStatus === '1' || dataStatus === '0'"
      >
        <img :src="successImageSrc" alt="Logo" class="image" />
        <div class="overlay-txt item-group-4">
          <div class="item-group-4">
            <div class="item-group-landscape">
              <img :src="iconCheckCircle" alt="check" class="icon-28" />
              <div class="heading-h4">申請完成</div>
            </div>

            <div class="paragraph-body1-EN">
              <span>{{ currentDate }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 開戶申請成功(上圖)end -->

      <!-- 開戶申請失敗(上圖)start -->
      <div
        class="item-group-24 image-container"
        v-if="dataStatus === '2' || dataStatus === '3'"
      >
        <img :src="failImageSrc" alt="Logo" class="image-fail" />
        <div class="overlay-txt item-group-8">
          <div class="item-group-4">
            <div class="item-group-landscape">
              <img :src="iconFailCircle" alt="check" class="icon-28" />
              <div class="heading-h4">申請失敗</div>
            </div>
            <div class="paragraph-body1-EN">
              <span>{{ currentDate }}</span>
            </div>
          </div>
        </div>
      </div>
      <!-- 開戶申請失敗(上圖)end -->

      <div class="item-group-64 section">
        <div class="paragraph-body2 notice">
          <div v-if="dataStatus === '0'" style="text-align: center">
            已為您<span class="key-text">開啟</span
            >銀行/信用卡行銷推廣服務，謝謝您的使用！
          </div>
          <div v-if="dataStatus === '1'" style="text-align: center">
            已為您<span class="key-text">關閉</span
            >銀行/信用卡行銷推廣服務，惟排程中之行銷推廣無法取消，如近日仍有接獲相關訊息，請您見諒。
          </div>
          <div v-if="dataStatus === '2'" style="text-align: center">
            如有任何問題，請洽本行各分行或撥打客服專線:(02)2182-1988、0800-688168，造成不便之處，敬請見諒。
          </div>
          <div v-if="dataStatus === '3'">
            使用此功能需留存手機號碼進行驗證，請備妥您的晶片金融卡與讀卡機至個人網銀新增手機號碼，或至鄰近分行辦理。
          </div>
        </div>

        <div class="item-group-24">
          <!-- 底部按鈕 start -->
          <div class="item-group-landscape">
            <Button @click="goToHome">回首頁</Button>
          </div>
          <!-- 底部按鈕 end -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from "vue";
import { useMarketingNotificationsStore } from "@/stores/other/marketingNotifications/marketingNotificationsStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { getNewDateTimeFormat } from "@/utils/dateUtils";

const mSuccessImage = require("@/assets/images/account/booking-success-m.svg");
const pSuccessImage = require("@/assets/images/account/booking-success-p.svg");
const wSuccessImage = require("@/assets/images/account/booking-success-w.svg");
const mFailImage = require("@/assets/images/account/booking-fail-m.svg");
const pFailImage = require("@/assets/images/account/booking-fail-p.svg");
const wFailImage = require("@/assets/images/account/booking-fail-w.svg");
const iconCheckCircle = require("@/assets/images/icon/check_circle.svg");
const iconFailCircle = require("@/assets/images/icon/fail_circle.svg");

const successImageSrc = ref("");
const failImageSrc = ref("");
const marketingNotificationsStore = useMarketingNotificationsStore();
const confirmPopupStore = useConfirmPopupStore();
const currentDate = ref(getNewDateTimeFormat());

const dataStatus = computed(() => {
  return marketingNotificationsStore.resultData.status;
});

const updateImage = () => {
  const width = window.innerWidth;
  if (width < 768) {
    successImageSrc.value = mSuccessImage;
    failImageSrc.value = mFailImage;
  } else if (width < 1024) {
    successImageSrc.value = pSuccessImage;
    failImageSrc.value = pFailImage;
  } else {
    successImageSrc.value = wSuccessImage;
    failImageSrc.value = wFailImage;
  }
};

const goToHome = () => {
  window.location.href = "https://ebank.education.example.com/ecntr/";
};

onMounted(() => {
  updateImage();
  confirmPopupStore.showDialogBeforeLeave = false;
  window.addEventListener("resize", updateImage);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateImage);
});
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
  background-color: var(--white-color);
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
  position: relative;
  width: 100%;
  display: inline-block;
}

.image-container img {
  width: 100%;
  height: auto;
  display: block;
}

.overlay-txt {
  position: absolute;
  bottom: 6%;
  left: 0;
  width: 100%;
  color: var(--white-color);
}

.key-text {
  font-weight: 600;
  text-decoration: underline;
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .card {
    margin: 32px auto;
    width: 960px;
  }

  .image {
    content: url("@/assets/images/account/result-success-w.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/result-fail-w.svg");
  }

  .section {
    padding: 40px 240px;
  }
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  .card {
    margin: 32px auto;
    width: 704px;
  }

  .image {
    content: url("@/assets/images/account/result-success-p.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/result-fail-p.svg");
  }

  .section {
    padding: 32px 112px 32px 112px;
  }
}

/* For screens below 768px */
@media (max-width: 767px) {
  .card {
    border-radius: 0;
    width: 100%;
  }

  .image {
    border-radius: 0;
    content: url("@/assets/images/account/result-success-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/result-fail-m.svg");
  }

  .section {
    padding: 24px 16px;
  }

  .item-group-64 {
    gap: 40px;
  }
}
</style>
