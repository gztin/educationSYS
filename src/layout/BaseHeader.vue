<template>
  <header class="header">
    <a href="https://www.education.example.com/bank" class="logo-link">
      <img
        src="@/assets/images/logo/yuantabank_logo.png"
        alt="Left Logo"
        class="logo left-logo"
      />
    </a>
    <div class="title-text" @click="goEcntr">元大e櫃檯</div>
  </header>
</template>

<script setup>
import { useConfirmPopupStore } from "@/stores/confirmPopup";
const { showDialog } = useConfirmPopupStore();

const goEcntr = () => {
  showDialog({
    title: "貼心提醒",
    content: "將會回到元大e櫃檯首頁，確定要嗎？",
    cancelAble: false,
    buttonText1: "取消",
    buttonText2: "確認",
    buttonAction1: () => {},
    buttonAction2: () => {
      window.location.href = "https://ebank.education.example.com/ecntr/";
    },
  });
};
</script>

<style scoped>
/* ------- 共用容器 ------- */
.header {
  align-items: center;
  background-repeat: no-repeat;
  background-size: auto;
  display: flex;
  background-image: url("@/assets/images/logo/logo-flower-w.svg");
  background-position: right;
  justify-content: space-between;
  box-sizing: border-box;
  height: 80px;
  padding: 20px;
}
@media (max-width: 1023px) {
  .header {
    background-image: url("@/assets/images/logo/logo-flower-p.svg");
    background-position: right;
  }
}

@media (max-width: 768px) {
  .header {
    background-image: url("@/assets/images/logo/logo-flower-m.svg");
    background-position: left;
    height: 58px;
    padding: 16px;
  }
}

@media (max-width: 480px) {
  .header {
    background-image: url("@/assets/images/logo/logo-flower-m.svg");
    height: 58px;
    padding: 16px;
  }
}

/* ------- 圖片版 LOGO ------- */

.logo {
  height: 100%;
}
.logo-link {
  display: inline-block;
  height: 100%;
}

/* ------- 文字版（元大 e櫃檯） ------- */
/* 桌機版文字（你提供的樣式） */
.title-text {
  color: #2359a5;
  text-align: center;
  font-family: "Noto Sans TC";
  font-size: 24px;
  font-style: normal;
  font-weight: 700;
  line-height: 24px; /* 100% */
  letter-spacing: 1.44px;
  cursor: pointer;
}

/* 手機版文字（你提供的樣式） */
@media (max-width: 768px) {
  .title-text {
    color: #2359a5;
    text-align: center;
    font-family: "Noto Sans TC";
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 24px; /* 150% */
    letter-spacing: 0.96px;
  }
}
</style>
