<template>
  <div class="body-container">
    <div class="card">
      <div class="item-group-40 section">
        <div class="item-group-24">
          <div class="content-wrapper">
            <div class="image">
              <img
                src="@/assets/images/homepage/pig.svg"
                alt="Logo"
                class="card-image"
              />
            </div>
            <div class="text">
              <span
                class="paragraph-body1 description online-comfirm-description"
                >線上貸款條件確認</span
              >
              <h1 class="title">元氣循環貸</h1>
              <span class="subtitle"
                >案件核准即可線上同意取得資金，撥款只差臨門一腳。</span
              >
            </div>
          </div>
          <img
            src="@/assets/images/homepage/online-comfirm-3steps-m.svg"
            alt="Logo"
            class="online-comfirm-steps-image"
          />
        </div>
        <div class="button-container">
          <Button @click="nextStep">立即開始</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";

const router = useRouter();

/** 下一步 */
const nextStep = () => {
  router.push({ name: "OnlineComfirmReservation" });
};
</script>

<style scoped>
.body-container {
  align-items: center;
  background-color: var(--field-color);
  display: flex;
  flex-direction: column;
}

.button-container {
  text-align: center;
}

.card {
  background-color: var(--white-color);
  border-radius: 16px;
}

.card-image {
  height: 210px;
  width: 280px;
}

.content-wrapper {
  align-items: center;
  display: flex;
  justify-content: space-between;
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

.online-comfirm-description {
  width: 144px;
}

.image {
  flex: 1;
}

.subtitle {
  font-family: var(--font-family);
  font-size: 18px;
  font-weight: 400;
  line-height: 24px;
  text-align: left;
}

.text {
  flex: 2;
  padding-left: 40px;
}

.title {
  font-family: var(--font-family);
  font-size: 36px;
  font-weight: 600;
  line-height: 54px;
  margin: 12px 0;
  text-align: left;
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .card {
    width: 960px;
    margin: 32px auto;
  }

  .card-image {
    height: 210px;
    width: 280px;
  }

  .section {
    padding: 64px 120px;
  }

  .online-comfirm-steps-image {
    content: url("@/assets/images/homepage/online-comfirm-3steps-w.svg");
  }
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  .card {
    width: 704px;
    margin: 32px auto;
  }

  .card-image {
    height: 162px;
    width: 216px;
  }

  .section {
    padding: 32px 24px 32px 24px;
  }

  .online-comfirm-steps-image {
    content: url("@/assets/images/homepage/online-comfirm-3steps-p.svg");
  }

  .text {
    flex: 2;
    padding-left: 24px;
  }
}

/* For screens below 768px */
@media (max-width: 767px) {
  .card {
    width: calc(100% - 32px);
    margin: 24px auto;
  }

  .card-image {
    padding-top: 24px;
  }

  .content-wrapper {
    flex-direction: column-reverse;
    text-align: left;
  }

  .section {
    padding: 16px;
  }

  .text {
    padding-left: 0;
    padding-top: 16px;
  }
}
</style>
