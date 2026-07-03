<template>
  <div class="body-container">
    <div class="card">
      <!-- <img v-if="bookBankInfo.txnResult === 'S'" src="@/assets/images/account/booking-success-m.svg" alt="Logo" class="image" /> -->
      <img
        v-if="bookBankInfo.txnResult === 'S'"
        :src="successImageSrc"
        alt="Logo"
        class="image"
      />
      <div
        v-if="bookBankInfo.txnResult === 'S'"
        class="paragraph-body1-EN timestamp"
      >
        {{ bookBankInfo.txnDate?.replace(/-/g, "/") }}
        {{ bookBankInfo.txnTime?.replace(/(\d{2})(\d{2})(\d{2})/, "$1:$2:$3") }}
      </div>
      <!-- <img v-if="bookBankInfo.txnResult === 'F'" src="@/assets/images/account/booking-fail-m.svg" alt="Logo" class="image-fail" /> -->
      <img
        v-if="bookBankInfo.txnResult === 'F'"
        :src="failImageSrc"
        alt="Logo"
        class="image-fail"
      />
      <div
        v-if="bookBankInfo.txnResult === 'F'"
        class="paragraph-body1-EN timestamp-fail"
      >
        {{ bookBankInfo.txnDate?.replace(/-/g, "/") }}
        {{ bookBankInfo.txnTime?.replace(/(\d{2})(\d{2})(\d{2})/, "$1:$2:$3") }}
      </div>
      <div class="item-group-64 section">
        <div class="item-group-24" v-if="bookBankInfo.txnResult === 'S'">
          <div class="item-group-20">
            <div class="item-group">
              <div class="paragraph-body1-EN">分行名稱</div>
              <div class="paragraph-body1">
                {{ bankName }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">分行地址</div>
              <div class="paragraph-body1">
                {{ bookBankInfo.bank?.zipCode }}
                {{ bookBankInfo.bank?.address }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">預約日期</div>
              <div class="paragraph-body1">
                {{ bookDate }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">預約時間</div>
              <div class="paragraph-body1" v-if="response.bookStartTime">
                {{ response.bookStartTime }}－{{ response.bookEndTime }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">取號結果</div>
              <div class="heading-h3">{{ response.bookNum }}</div>
            </div>
          </div>
          <div class="divider"></div>
          <div class="paragraph-body1">
            <div>
              您已完成預約，請攜帶相關證件於預約時段前往服務分行辦理。提醒您，至分行仍須依實際報到之【取號時序】在現場依序等候叫號，感謝您的耐心等待！
            </div>
          </div>
        </div>
        <div v-if="bookBankInfo.txnResult === 'S'" class="item-group-landscape">
          <Button outlined @click="leftButton">我知道了</Button>
          <Button @click="rightButton">截圖保存</Button>
        </div>
        <div v-if="bookBankInfo.txnResult === 'F'" class="item-group-landscape">
          <Button outlined @click="goBackHome">返回首頁</Button>
          <Button @click="retry">重新申請</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import Button from "@/components/Button.vue";
import html2canvas from "html2canvas";
import { formatDateLabel } from "@/utils/dateUtils";

const userInfoStore = useUserInfoStore();

const response = computed(() => userInfoStore.response);
const bookBankInfo = computed(() => userInfoStore.bookBankInfo);

const bankName = computed(() => bookBankInfo.value.bank.name?.split("<br>")[0]);
const bookDate = computed(() => {
  // 判斷是否為前一頁的下拉選單
  const date = bookBankInfo.value.date?.value ?? bookBankInfo.value.date;
  return formatDateLabel(date);
});

const router = useRouter();

const mSuccessImage = require("@/assets/images/account/booking-success-m.svg");
const pSuccessImage = require("@/assets/images/account/booking-success-p.svg");
const wSuccessImage = require("@/assets/images/account/booking-success-w.svg");
const mFailImage = require("@/assets/images/account/booking-fail-m.svg");
const pFailImage = require("@/assets/images/account/booking-fail-p.svg");
const wFailImage = require("@/assets/images/account/booking-fail-w.svg");
const successImageSrc = ref("");
const failImageSrc = ref("");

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

const leftButton = () => {
  router.push({ name: "Homepage" });
};

const rightButton = async () => {
  await nextTick();
  const cardElement = document.querySelector("#app");
  if (cardElement) {
    html2canvas(cardElement).then((canvas) => {
      // Convert canvas to image
      const img = canvas.toDataURL("image/png");

      // Create a link element
      const link = document.createElement("a");
      link.href = img;
      link.download = "screenshot.png";

      // Append link to body, click it, then remove it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  }
};

const goBackHome = () => {
  window.location.href = "https://ebank.education.example.com/ecntr/";
};

const retry = () => {
  router.push({ name: "Homepage" });
};

onMounted(() => {
  updateImage();
  window.addEventListener("resize", updateImage);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", updateImage);
});
</script>

<style scoped>
.body-container {
  align-items: center;
  background-color: var(--field-color);
  display: flex;
  flex-direction: column;
}

.card {
  background-color: var(--white-color);
  border-radius: 16px;
}

.description {
  align-items: center;
  background-color: var(--active-color);
  border-radius: 100px;
  color: var(--white-color);
  display: inline-flex;
  font-family: Roboto;
  height: 32px;
  justify-content: center;
  width: 80px;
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

.item-group {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.item-group-landscape {
  justify-content: center;
}

.paragraph-body1 {
  color: var(--text-color);
  text-align: left;
}

.paragraph-body1-EN {
  color: var(--neutral-500-color);
}

.timestamp {
  position: absolute;
  top: 445px;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
}

.timestamp-fail {
  position: absolute;
  top: 425px;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--white-color);
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .card {
    margin: 32px auto;
    width: 960px;
  }

  .image {
    content: url("@/assets/images/account/booking-success-w.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/booking-fail-w.svg");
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
    content: url("@/assets/images/account/booking-success-p.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/booking-fail-p.svg");
  }

  .section {
    padding: 32px 112px 32px 112px;
  }

  .timestamp {
    top: 430px;
  }

  .timestamp-fail {
    top: 435px;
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
    content: url("@/assets/images/account/booking-success-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/booking-fail-m.svg");
  }

  .section {
    padding: 24px 16px;
  }

  .item-group-64 {
    gap: 40px;
  }

  .timestamp {
    top: 420px;
  }

  .timestamp-fail {
    top: 415px;
  }
}
</style>
