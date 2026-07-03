<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">申請/使用金融憑證</div>
    </div>
    <div class="heading-h5">
      已完成電子授權，本行將依您授權之範圍至聯徵中心查詢您的財力證明文件資料。
    </div>

    <div class="item-group-16">
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">申請平台</div>
          <div class="paragraph-body1">元大e櫃檯</div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">憑證序號</div>
          <div class="paragraph-body1">{{ c3Info.serial }}</div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">生效日</div>
          <div class="paragraph-body1">
            <div>{{ c3Info.notBeforeDate }}</div>
            <div>{{ c3Info.notBeforeTime }}</div>
          </div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">到期日</div>
          <div class="paragraph-body1">
            <div>{{ c3Info.notAfterDate }}</div>
            <div>{{ c3Info.notAfterTime }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <!-- <Button outlined @click="goBack">上一步</Button> -->
        <Button class="button" @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from "vue";
import { useRouter } from "vue-router";

import Button from "@/components/Button.vue";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";

const router = useRouter();

const userInfoStore = useUserInfoStore();
const faceMeInfo = computed(() => userInfoStore.faceMeInfo);

// --- States ---
const deviceType = ref(""); // 設備類型
const historyParams = history.state;
const c3Info = historyParams.c3Info;

// 綜合判斷設備類型
const checkDeviceType = () => {
  const userAgent = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;
  // 手機判斷
  if (
    /mobile|android|iphone|ipod|blackberry|iemobile|opera mini/.test(userAgent)
  ) {
    deviceType.value = "mobile";
  }
  // 平板判斷（含 iPad 與 Android 平板）
  else if (/ipad|tablet/.test(userAgent) || (width >= 768 && width <= 1024)) {
    deviceType.value = "tablet";
  }
  // 電腦判斷
  else {
    deviceType.value = "desktop";
  }
};

// 監聽視窗尺寸變化
const handleResize = () => {
  checkDeviceType();
};

const nextStep = async () => {
  /**
   * 引導前往face me驗證流程
   *
   * 【情境1，客戶使用電腦操作】
   * [電腦]顯示QRCode＞客戶使用[手機]掃描QRCode＞客戶[手機]前往face me頁面
   *   1. 成功情況：[手機]face me流程成功，[手機]畫面導回E櫃台顯示結果頁，顯示客戶完成face me流程請回到[電腦]繼續使用
   *   2. 失敗情況：[手機]face me流程失敗，[手機]畫面導回E櫃台顯示結果頁，顯示客戶失敗須回到[電腦]按更新QRCode按鈕再試一次
   *      (1)失敗第一次：[電腦]按更新QRCode按鈕＞刷新QRCode
   *      (2)失敗第二次：[電腦]按更新QRCode按鈕＞顯示錯訊，強制引導客戶回E櫃台頁面
   *
   * 【情境2，客戶使用手機/平板操作】
   * [手機]由E櫃台直接引導至face me頁面
   *   1. 成功情況：[手機]face me流程成功，[手機]畫面導回E櫃台顯示結果頁 (或是要直接引導到下一頁個人資料輸入頁？)
   *   2. 失敗情況：[手機]face me流程失敗，，[手機]畫面導回E櫃台顯示結果頁
   *      (1)失敗第一次：E櫃台結果頁顯示按鈕可以再試一次
   *      (2)失敗第二次：E櫃台結果頁顯示按鈕專人服務或回首頁
   */
  if (deviceType.value === "mobile" || deviceType.value === "tablet") {
    faceMeInfo.value.isDesktop = "Y";
    router.push({ name: "CreditLoanApply_Ekyc" });
  } else {
    faceMeInfo.value.isDesktop = "N";
    router.push({ name: "CreditLoanApply_Qrcode" });
  }
};

onMounted(() => {
  checkDeviceType();
  window.addEventListener("resize", handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
.button {
  max-width: 100%;
}
.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.paragraph-body1 {
  justify-self: end;
  text-align: right;
  color: var(--text-color);
}
.paragraph-body1-EN {
  min-width: 20%;
  justify-self: start;
  text-align: left;
  color: var(--neutral-500-color);
}
</style>
