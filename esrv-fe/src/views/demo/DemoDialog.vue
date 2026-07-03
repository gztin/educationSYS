<template>
  <div class="inner-container">
    <h2>Dialog / ConfirmPopup / ErrorPage</h2>

    <div class="description">
      <p>此區塊提供三種彈出元件的使用方式：</p>
      <ul>
        <li>
          <strong>ConfirmPopup</strong>：全域彈窗，透過
          <code>confirmPopupStore.showDialog(config)</code> 呼叫
          <ul>
            <li><code>title</code>：標題</li>
            <li><code>content</code>：內容（支援 HTML）</li>
            <li><code>cancelAble</code>（可選）：點擊遮罩是否可關閉</li>
            <li><code>buttonText1 / buttonAction1</code>：左側按鈕</li>
            <li><code>buttonText2 / buttonAction2</code>：右側按鈕</li>
          </ul>
        </li>
        <li>
          <strong>Dialog</strong>：可自訂插槽的對話框元件
          <ul>
            <li><code>#image</code> 插槽：自訂圖片區域</li>
            <li><code>#content</code> 插槽：自訂內容區域</li>
            <li><code>#footer</code> 插槽（可選）：自訂按鈕區域</li>
            <li><code>@close</code>：關閉事件</li>
          </ul>
        </li>
        <li>
          <strong>ErrorPage</strong>：全域錯誤頁，透過
          <code>errorPageStore.showErrorPage(config)</code> 呼叫
        </li>
      </ul>
    </div>

    <div class="button-group">
      <Button @click="openConfirmPopup">顯示 ConfirmPopup</Button>
      <Button @click="showDialog">顯示 Dialog</Button>
      <Button @click="openErrorPage">顯示 ErrorPage</Button>
    </div>

    <ErrorPage />

    <teleport to="body">
      <Dialog v-if="isDialogVisible" title="還在嗎？" @close="handleClose">
        <template #image>
          <div class="custom-image">
            <img
              src="@/assets/images/account/passport.svg"
              alt="Custom Image"
            />
          </div>
        </template>
        <template #content>
          <div>
            <p>這是一個自訂內容的對話框！</p>
          </div>
        </template>
      </Dialog>
    </teleport>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Dialog from "@/components/Dialog.vue";
import ErrorPage from "@/components/ErrorPage.vue";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useErrorPageStore } from "@/stores/errorPage";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const confirmPopupStore = useConfirmPopupStore();
const errorPageStore = useErrorPageStore();

const isDialogVisible = ref(false);

const showDialog = () => {
  isDialogVisible.value = true;
};
const handleClose = () => {
  isDialogVisible.value = false;
};

const openConfirmPopup = () => {
  confirmPopupStore.showDialog({
    title: "Dialog Title",
    content:
      "這是對話框的內容。這是對話框的內容。這是對話框的內容。這是對話框的內容。",
    image: "image1.svg",
    buttonText1: "Cancel",
    buttonText2: "Confirm",
    buttonAction1: () => console.log("取消"),
    buttonAction2: () => console.log("確認"),
  });
};

const openErrorPage = () => {
  errorPageStore.showErrorPage({
    title: "錯誤頁標題",
    content: "這是錯誤頁的內容。這是對話框的內容。這是對話框的內容。",
    image: "error.svg",
    button1Text: "Cancel",
    button2Text: "Confirm",
    button1Action: () => console.log("取消"),
    button2Action: () => console.log("確認"),
  });
};
</script>

<style scoped>
.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
.back-home-link {
  font-size: 13px;
  color: #999;
  cursor: pointer;
}
.back-home-link:hover {
  color: var(--primary-color, #007acc);
}
</style>
