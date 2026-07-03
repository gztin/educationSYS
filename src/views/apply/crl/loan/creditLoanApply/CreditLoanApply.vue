<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container d-flex justify-center">
        <div class="main-title text-center">專案信貸<br />讓資金快速到位</div>
      </div>
      <div class="big-picture-container text-center">
        <img src="#" alt="homepage big image logo" />
      </div>
      <div class="divider"></div>
      <div class="d-flex flex-row justify-space-around">
        <div class="info-container d-flex flex-column">
          <div class="info-label">財力證明</div>
          <span class="paragraph-body2 content">啟用子公司庫存淨值</span>
        </div>
        <div class="info-container d-flex flex-column">
          <div class="info-label">入帳時間</div>
          <span class="paragraph-body2 content">最快20分鐘</span>
        </div>
      </div>
      <div class="item-group-16 d-flex flex-column">
        <div class="advantage-container">
          <img src="" alt="icon" class="icon" />
          <span>365天全年無休，申請到入帳最快20分鐘</span>
        </div>
        <div class="advantage-container">
          <img src="" alt="icon" class="icon" />
          <span>體驗超乎想像的快速撥款程序，全程線上輕鬆搞定</span>
        </div>
      </div>
    </div>
    <div class="item-group-landscape justify-center">
      <Button @click="nextStep">立即申請</Button>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useViewStateStore } from "@/stores/viewState";
import Button from "@/components/Button.vue";

const router = useRouter();
const viewStateStore = useViewStateStore();

viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(1);

/** 下一步 */
const nextStep = () => {
  viewStateStore.setIsReminderVisible(true);

  router.push({ name: "CreditLoanApply_Reservation" });
};
</script>

<style scoped>
.big-picture-container img {
  width: 100%;
  height: 100%;
}

.info-container {
  width: 102px;
}

.info-label {
  display: inline-flex;
  font-weight: bolder;
  background-color: var(--white-color);
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
  padding: 6px 18px;
  border-radius: 21px;
}

.info-container .content {
  color: var(--neutral-500-color);
  margin: 4px 0;
  text-align: center;
}

.advantage-container {
  display: flex;
  padding: 0 2rem;
  justify-content: flex-start;
  align-items: center;
  text-align: justify;
}

.advantage-container span {
  margin-left: 0.8rem;
  color: var(--primary-color);
  font-weight: 700;
}
</style>
