<template>
  <CommonConsent
    :title="title"
    :description="description"
    :content-list="contentList"
    v-model="modelValue"
  />
</template>

<script setup>
import CommonConsent from "./CommonConsent.vue";
const modelValue = defineModel();
const title = "學員個人資料共享與推廣服務同意書";

const description =
  "學員聲明已充分閱讀、瞭解並同意下述關於個人資料共享與推廣服務之事項：（下列選項請務必擇一勾選）";
const contentList = [
  {
    title: "",
    contents: [
      {
        type: "radio",
        options: [
          {
            key: "Y",
            name: "同意<br>本學院、本學院所屬之軟體學院股份有限公司及其各分校與合作教學平台，得於教學管理、學習輔導或就業推介等合理目的範圍內，對學員之基本資料（如姓名、電話、電子郵件信箱、報名課程等）進行建檔、課程推薦與就業機會轉介，並得將上述基本資料提供予其合作之就業輔導單位或教學合作機構。",
          },
          {
            key: "N",
            name: "不同意<br>本學院將上述學員基本資料提供予軟體學院股份有限公司以外之其他合作分校與教學平台。",
          },
        ],
      },
    ],
  },
  {
    title: "",
    contents: [
      {
        type: "text",
        content:
          "注意事項：軟體學院股份有限公司及其所屬各分校與教學平台為提升學員服務與推廣學習課程之目的，得依法交互運用學員基本資料（如姓名、電話、Email等）。學員基本資料如有變更，可隨時通知本學院修正，並得隨時以書面或平台簡易作業方式，要求停止基本資料之交互運用與推廣用途。（該通知自送達本學院後，七個工作日起生效）",
      },
    ],
  },
  {
    title: "",
    contents: [
      {
        type: "text",
        content:
          "說明：軟體學院股份有限公司之合作機構與分校日後若有增刪，將於官方網站公告，並於平台首頁或營業處所內明顯位置公告。",
      },
    ],
  },
];
</script>
