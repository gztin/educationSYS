<template>
  <div class="inner-container">
    <h2>DuplicateDialog</h2>

    <div class="description">
      <p>此區塊提供 <code>DuplicateDialog</code> 的使用方式：</p>
      <ul>
        <li><code>title</code>：對話框標題</li>
        <li><code>subTitle</code>：副標題文字</li>
        <li><code>description</code>：描述文字（高亮顯示）</li>
        <li><code>checkboxItems</code>：Checkbox 選項陣列</li>
        <li><code>reasonList</code>：重複原因下拉選單選項</li>
        <li><code>v-model:dupCode</code>：選擇的重複原因代碼</li>
        <li><code>v-model:dupDesc</code>：其他原因說明文字</li>
        <li><code>@close</code>：關閉事件</li>
        <li><code>@confirm</code>：確認事件</li>
      </ul>
    </div>

    <Button @click="isDialogVisible = true">開啟 DuplicateDialog</Button>

    <teleport to="body">
      <DuplicateDialog
        v-if="isDialogVisible"
        title="資料重複確認"
        subTitle="以下資料與系統既有記錄重複"
        description="A123456789"
        :checkboxItems="checkboxItems"
        :reasonList="reasonList"
        v-model:dupCode="dupCode"
        v-model:dupDesc="dupDesc"
        @close="isDialogVisible = false"
        @confirm="handleConfirm"
      />
    </teleport>

    <p v-if="confirmed">
      已確認，重複原因代碼：{{ dupCode }}，說明：{{ dupDesc }}
    </p>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import DuplicateDialog from "@/components/DuplicateDialog.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const isDialogVisible = ref(false);
const dupCode = ref("");
const dupDesc = ref("");
const confirmed = ref(false);

const checkboxItems = [
  {
    key: "c1",
    text: "我確認此資料確實重複",
    linkText: null,
    confirmed: false,
    required: true,
  },
];

const reasonList = [
  { value: "1", label: "本人重複申請" },
  { value: "2", label: "資料填寫錯誤" },
  { value: "9", label: "其他" },
];

const handleConfirm = () => {
  confirmed.value = true;
  isDialogVisible.value = false;
};
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
