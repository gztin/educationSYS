<template>
  <div class="layout-shell">
    <BaseHeader v-show="!hiddenHeaderFooter" />

    <div class="layout-main">
      <!-- 有側邊欄 -->
      <div v-if="hasSidebar" class="body-container">
        <!-- phone stepper -->
        <div
          class="stepper-phone"
          v-if="isPhone && stepperStore.isStepperVisible"
        >
          <Stepper />
        </div>

        <div
          :class="['card', { 'card--extended': stepperStore.isStepperVisible }]"
          :style="customCardStyle"
        >
          <!-- PC/Pad stepper -->
          <div class="left-section" v-if="!isPhone && !hideLeftSection">
            <Stepper v-if="stepperStore.isStepperVisible" class="stepper" />
          </div>

          <!-- 右側內容 -->
          <div :class="['right-section', { 'full-bleed': isFullBleed, 'right-section--full': hideLeftSection }]">
            <!-- 頁面內容插槽 -->
            <RouterView />
          </div>
        </div>

        <Reminder />
      </div>

      <!-- 無側邊欄 -->
      <div v-else class="no-sidebar-container">
        <RouterView />
      </div>
    </div>

    <BaseFooter v-show="!hiddenHeaderFooter" />
  </div>

  <!-- 確認彈窗 -->
  <Teleport to="body">
    <ConfirmPopup />
  </Teleport>

  <!-- 閒置提醒 Dialog -->
  <Teleport to="body">
    <Dialog
      v-if="isTimeoutDialogVisible"
      :title="'還在嗎？'"
      @close="handleClose"
    >
      <template #content>
        <div class="item-group-24 content-container">
          <div>
            你於本系統已閒置超過一段時間，為保障你的帳戶資料安全，將於下方秒數倒數結束後，自動結束流程，請選擇繼續使用或結束申辦。
          </div>
          <div style="text-align: center">
            <span>將於</span>
            <span style="color: red">{{ countdown }}</span>
            <span>秒後自動結束</span>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="item-group-landscape dialog-footer">
          <Button outlined @click="handleCancel">結束申辦</Button>
          <Button @click="handleConfirm">繼續使用</Button>
        </div>
      </template>
    </Dialog>
  </Teleport>

  <!-- 全域 Loading -->
  <Teleport to="body">
    <RedirectLoading v-if="globalLoading" />
  </Teleport>

  <!-- Toast message -->
  <Teleport to="body">
    <ToastContainer />
  </Teleport>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import { storeToRefs } from "pinia";

import BaseHeader from "@/layout/BaseHeader.vue";
import BaseFooter from "@/layout/BaseFooter.vue";

import { useStepperStore } from "@/stores/stepper";
import { useTimeoutPopupStore } from "@/stores/timeoutPopup";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";

import { useLeaveConfirmListener } from "@/hooks/useLeaveConfirm";
import { useStorage } from "@/utils/useStorage";
import userService from "@/apis/user";
import { isInApp } from "@/utils/mobileDetective";

// pinia stores
const stepperStore = useStepperStore();
const timeoutPopupStore = useTimeoutPopupStore();
const confirmPopupStore = useConfirmPopupStore();
const globalStore = useGlobalStore();
const { globalLoading } = storeToRefs(globalStore);

const router = useRouter();
const route = useRoute();

useLeaveConfirmListener();

const { countdown } = storeToRefs(timeoutPopupStore);

// === Header/Footer 顯示控制 ===
const hiddenHeaderFooter = computed(
  () => route.meta?.hiddenHeaderFooter === true
);

// === Sidebar & FullBleed 由 meta 控制 ===
const hasSidebar = computed(() => route.meta?.hasSidebar === true);
const isFullBleed = computed(() => route.meta?.fullBleed === true);
const hideLeftSection = computed(() => route.meta?.hideLeftSection === true);

const customCardStyle = computed(() => {
  const meta = route.meta || {};
  const styles = {};
  if (meta.cardWidth) {
    styles["--card-custom-width"] = typeof meta.cardWidth === "number" ? `${meta.cardWidth}px` : meta.cardWidth;
  }
  if (meta.contentMaxWidth) {
    styles["--content-custom-max-width"] = typeof meta.contentMaxWidth === "number" ? `${meta.contentMaxWidth}px` : meta.contentMaxWidth;
  }
  if (meta.rightSectionPadding) {
    styles["--right-section-padding"] = meta.rightSectionPadding;
  }
  if (meta.hideLeftSection) {
    styles["--left-section-width"] = "0px";
  }
  return styles;
});

// === 手機偵測：使用 matchMedia，並在 unmounted 移除監聽 ===
const mq = window.matchMedia("(max-width: 767px)");
const isPhone = ref(mq.matches);

const handleMediaChange = (e) => {
  isPhone.value = e.matches;
};

onMounted(() => {
  // 初始提醒：In-App 提醒用外部瀏覽器
  if (isInApp()) {
    confirmPopupStore.showDialog({
      title: "貼心提醒 ",
      content:
        "建議使用外部瀏覽器開啟，點擊複製連結，貼到外部瀏覽器並重新開啟。",
      cancelAble: false,
      autoClose: false,
      buttonText2: "複製連結",
      buttonAction2: copyCurrentUrl,
    });
  }

  // 監聽媒體查詢（新版/舊版瀏覽器兼容）
  if ("addEventListener" in mq) {
    mq.addEventListener("change", handleMediaChange);
  } else {
    // Safari < 14
    mq.addListener(handleMediaChange);
  }
});

onUnmounted(() => {
  if ("removeEventListener" in mq) {
    mq.removeEventListener("change", handleMediaChange);
  } else {
    mq.removeListener(handleMediaChange);
  }
});

// === In-App 複製連結 ===
function copyCurrentUrl() {
  const url = window.location.href;
  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(url)
      .then(() => alert("已複製連結，請貼到外部瀏覽器開啟。"))
      .catch(() => fallbackCopy(url));
  } else {
    fallbackCopy(url);
  }
}

// 備援複製
function fallbackCopy(text) {
  const input = document.createElement("input");
  input.value = text;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  input.setSelectionRange(0, input.value.length);
  const ok = document.execCommand && document.execCommand("copy");
  document.body.removeChild(input);
  alert(
    ok
      ? "已複製連結，請貼到外部瀏覽器開啟。"
      : "複製失敗，請長按網址列或訊息手動複製。"
  );
}

// === Timeout Dialog ===
const isTimeoutDialogVisible = computed(() => timeoutPopupStore.isVisible);
const { getSession, setSession, deleteSession } = useStorage();

const handleClose = () => {
  timeoutPopupStore.hideDialog();
};

const handleConfirm = () => {
  timeoutPopupStore.resetCountdown();
  handleClose();

  // 重取 Token
  const id = getSession("id");
  const token = getSession("token");
  if (id && token) {
    userService
      .refreshToken({ custId: id })
      .then((response) => {
        if (response.body?.token) setSession("token", response.body.token);
      })
      .catch(console.error);
  }
};

const handleCancel = () => {
  if (route.path.startsWith("/open")) {
    router.push({ name: "Homepage" });
  } else if (route.path.startsWith("/apply")) {
    router.push({ name: "LoanHomepage" });
  } else {
    router.push({ name: "Homepage" });
  }
  handleClose();
  deleteSession(["token", "id"]);
};
</script>

<style scoped>
/* ===== Layout 外框 ===== */
.layout-main {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.layout-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.body-container {
  align-items: center;
  background-color: var(--field-color);
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

.no-sidebar-container {
  background-color: var(--field-color);
  box-sizing: border-box;
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

/* 卡片 */
.card {
  background-color: var(--white-color);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
}
.card--extended {
  min-height: 664px;
}

/* 左側 Stepper 區 */
.left-section {
  background-color: #f3f8ff;
  background-image: url("@/assets/images/account/left-section-image-w.svg");
  background-position: bottom;
  background-repeat: no-repeat;
  background-size: auto;
  position: relative;
}
.stepper {
  position: relative;
  z-index: 2;
}
.stepper-phone {
  display: none;
}

/* 右側內容區（預設為卡片內部 padding + 限寬內容） */
.right-section {
  background-color: var(--white-color);
  border-radius: 0 16px 16px 0;
  box-sizing: border-box;
}
.right-section.right-section--full {
  border-radius: 16px;
}
.content-container {
  overflow: auto;
  padding: 0 32px;
  text-align: left;
}
.right-section:not(.full-bleed) > * {
  margin: 0 auto;
  max-width: var(--content-custom-max-width, 480px);
}

/* ===== 斷點：手機 ===== */
@media (max-width: 767px) {
  .card {
    margin: 32px auto;
    width: calc(100% - 32px);
  }
  .card--extended {
    min-height: auto;
  }
  .left-section {
    display: none;
  }
  .right-section {
    border-radius: 16px;
    padding: 24px 16px;
    width: 100%;
  }
  .stepper-phone {
    display: block;
    box-sizing: border-box;
    margin: 0 auto;
    padding-top: 32px;
    width: 100%;
  }
}

/* ===== 斷點：平板 ===== */
@media (min-width: 768px) and (max-width: 1023px) {
  .card {
    flex-direction: row;
    margin: 48px 32px 40px;
    width: var(--card-custom-width, 704px);
  }
  .left-section {
    background-image: url("@/assets/images/account/left-section-image-p.svg");
    border-radius: 16px 0;
    padding: 32px 0;
    width: var(--left-section-width, 176px);
    flex-shrink: 0;
  }
  .right-section {
    padding: var(--right-section-padding, 32px 24px);
    width: calc(var(--card-custom-width, 704px) - var(--left-section-width, 176px));
  }
}

/* ===== 斷點：桌機 ===== */
@media (min-width: 1024px) {
  .card {
    flex-direction: row;
    margin: 48px 32px 40px;
    width: var(--card-custom-width, 960px);
  }
  .left-section {
    border-radius: 16px 0 0 16px;
    padding: 32px 0;
    width: var(--left-section-width, 240px);
    flex-shrink: 0;
  }
  .right-section {
    padding: var(--right-section-padding, 64px 120px);
    width: calc(var(--card-custom-width, 960px) - var(--left-section-width, 240px));
  }
}

/* Full Bleed 模式：滿版 */
.right-section.full-bleed {
  max-width: none;
  padding: 0;
  width: 100%;
}
</style>
