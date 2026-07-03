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
const title = "共同行銷客戶基本資料使用聲明同意書";

const description =
  "客戶聲明已於合理期間審閱瞭解並同意下述事項，且自即日起以本聲明書內容取代先前就下述事項所為之一切表示：(下列選項請務必擇一勾選)";
const contentList = [
  {
    title: "",
    contents: [
      {
        type: "radio",
        options: [
          {
            key: "Y",
            name: "同意<br>貴公司、貴公司所屬之元大金融控股(股)公司及其所屬各子公司，得於其營業目的或法令許可之範圍內，對客戶之基本資料(如法人名稱、自然人姓名、出生年月日、身分證統一編號、電話、地址及電子郵件信箱等資料)為建檔、揭露、轉介或交互運用，並得將上述基本資料提供予其所委任處理業務行銷相關事務或其他簽署合作協議之人。",
          },
          {
            key: "N",
            name: "不同意<br>貴公司將上述基本資料提供所屬之元大金融控股(股)公司及貴公司以外之各子公司。",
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
          "注意事項：元大金融控股(股)公司之各子公司為共同行銷之目的，得依法交互運用客戶基本資料（如法人名稱、自然人姓名、出生年月日、身分證統一編號、電話、地址及電子郵件信箱等資料），客戶基本資料如有變更，可隨時通知貴公司修正變更資料，並得隨時以書面或貴集團同意之簡易作業方式，要求停止客戶基本資料之交互運用。(該通知將自送達貴公司後，第七個營業日起生效)",
      },
    ],
  },
  {
    title: "",
    contents: [
      {
        type: "text",
        content:
          "說明：元大金融控股(股)公司之各子公司日後若有增刪，將於元大金控公司網站公告，並於相關子公司營業處所內明顯位置公告。",
      },
    ],
  },
];
</script>
