<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">開立薪資轉帳戶</div>
    </div>
    <div class="heading-h5">請選擇你想開戶的方式</div>
    <div class="item-group-20">
      <!-- 線上立即申請 -->
      <SelectedCard
        :modelValue="openingType === 'digital'"
        type="no-body"
        @click="selectType('digital')"
      >
        <template #header>
          <div class="item-group-landscape">
            <img src="@/assets/images/icon/account.svg" alt="info icon" />
            <div class="item-group-4">
              <div class="heading-h6">線上立即申請</div>
              <div class="paragraph-body2">數位存款薪資轉帳帳戶</div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <!-- 臨櫃開戶 -->
      <SelectedCard
        :modelValue="openingType === 'salary'"
        type="no-body"
        @click="selectType('salary')"
      >
        <template #header>
          <div class="item-group-landscape">
            <img src="@/assets/images/icon/trust.svg" alt="trust icon" />
            <div class="item-group-4">
              <div class="heading-h6">臨櫃開戶</div>
              <div class="paragraph-body2">實體薪資轉帳帳戶</div>
            </div>
          </div>
        </template>
      </SelectedCard>
    </div>

    <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const openingType = ref("digital");

const selectType = (type) => {
  openingType.value = type;
};

// inject
const goNext = inject("goNext", () => {});

// --- States ---
// 進入頁面就拿網址上的 query 資料
const urlQuery = route?.query;

const nextStep = () => {
  if (openingType.value === "digital") {
    router.push({ name: "ProductSelection" });
  } else {
    goNext(1, urlQuery);
  }
};

const goToHome = () => {
  router.push({ name: "Homepage" });
};
</script>

<style scoped>
.item-group-landscape {
  align-items: center;
}
.icon {
  display: block;
  margin-right: 16px;
}

.info-container {
  align-items: start;
  display: flex;
  margin: 24px 0;
}

.warning {
  color: var(--highlight-color);
}

.bank-null {
  color: var(--error-color);
}

.tooltip-container {
  position: relative;
  display: inline-block;
  top: 2px;
}
</style>
