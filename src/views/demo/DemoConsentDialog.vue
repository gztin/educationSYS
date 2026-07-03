<template>
  <div class="inner-container">
    <h2>ConsentDialog（同意書）</h2>

    <div class="description">
      <p>
        此區塊提供 <code>ConsentDialog</code> 搭配
        <code>Checkbox</code> 的使用方式：
      </p>
      <ul>
        <li><code>visible</code>：控制對話框是否顯示</li>
        <li><code>title</code>：對話框標題</li>
        <li>
          <code>isPdf</code>：是否以 PDF 模式顯示，<code>true</code> 時使用
          <code>loadPdf</code> 載入，<code>false</code> 時渲染手刻元件
        </li>
        <li>
          <code>btn-list</code>：底部按鈕清單，格式為
          <code>[{ type, text }]</code>
        </li>
        <li>
          <code>@close</code>：關閉時觸發，回傳
          <code>{ status: 'Y'|'N', type, data }</code>
        </li>
        <li><code>#content</code> 插槽：對話框內容區域</li>
      </ul>
    </div>

    <Checkbox
      v-model="selectedOptions"
      :options="checkboxList"
      :keepBlack="true"
      @link-clicked="handleSelectedCheckbox"
    />

    <teleport to="body">
      <ConsentDialog
        ref="consentDialogRef"
        :key="dialog.key"
        :visible="dialog.open"
        title="同意書"
        :isPdf="dialog.isPdf"
        :btn-list="dialog.btn"
        @close="closeDialog"
      >
        <template #content>
          <div ref="pdfRef" v-if="dialog.isPdf"></div>
          <component
            v-else
            :is="currentDialog"
            v-model="dialog.data"
          ></component>
        </template>
      </ConsentDialog>
    </teleport>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, nextTick } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Checkbox from "@/components/Checkbox.vue";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import Private from "@/components/consent/Private.vue";
import NotOtherCountryID from "@/components/consent/NotOtherCountryID.vue";
import CustomerDataConsentAgreement from "@/components/consent/CustomerDataConsentAgreement.vue";
import loadPdf, { closePdf } from "@/utils/pdfUtils";
import { isProduction } from "@/utils/commonUtils";
import { useGlobalStore } from "@/stores/globalStore";
import esrvService from "@/apis/esrv";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const { setGlobalLoading } = useGlobalStore();

const consentDialogRef = ref(null);
const pdfRef = ref(null);
const selectedOptions = ref([]);

const checkboxList = ref([
  {
    key: "PDFOAC01",
    text: "我已閱讀並同意",
    linkText: "軟體學院學員服務約定書",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC02",
    text: "我已閱讀並同意",
    linkText: "軟體學院線上帳號註冊條款",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC03",
    text: "我已閱讀並同意",
    linkText: "線上學習系統與行動APP服務使用條款",
    confirmed: false,
    required: true,
  },
  {
    key: "checkbox5",
    text: "我已閱讀並同意",
    linkText: "軟體學院隱私權與個人資料保護聲明",
    confirmed: false,
    required: true,
  },
  {
    key: "checkbox7",
    text: "我已詳閱並同意遵守",
    linkText: "學員誠信守則與規範聲明",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC05",
    text: "我已閱讀並同意",
    linkText: "軟體學院LINE個人化服務條款",
    confirmed: false,
    required: false,
  },
]);

const dialogPdfs = ref({
  PDFOAC01: {},
  PDFOAC02: {},
  PDFOAC03: {},
  PDFOAC05: {},
});

const oringin_dialogPdfs = {
  PDFOAC01: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
  PDFOAC02: () => import("@/assets/pdf/DigitalAccount_TermsV11410.pdf"),
  PDFOAC03: () => import("@/assets/pdf/OnlineMobileBanking_ContractV11309.pdf"),
  PDFOAC05: () => import("@/assets/pdf/line_1017.pdf"),
};

const dialogComponents = {
  checkbox5: Private,
  checkbox7: NotOtherCountryID,
  checkbox9: CustomerDataConsentAgreement,
};

const dialogRaw = { open: false, isPdf: false, btn: [], key: "", data: {} };
const dialog = ref({ ...dialogRaw });
const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};
const currentDialog = computed(() => dialogComponents[dialog.value.key]);

// 取得 PDF url
const getNibFile = async () => {
  try {
    const response = await esrvService.getNibFile({
      fileKeys: ["PDFOAC01", "PDFOAC02", "PDFOAC03", "PDFOAC05"],
    });
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    console.error(error);
  }
};
getNibFile();

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  if (!checkbox.key.startsWith("checkbox")) {
    dialog.value.isPdf = true;
    await nextTick();
    try {
      setGlobalLoading(true);
      const originalPath = dialogPdfs.value[checkbox.key]?.filePath;
      if (!originalPath) throw new Error("找不到 PDF 路徑");
      const src = isProduction
        ? originalPath.replace(
            /^(https?:\/\/.+?)\/nib/,
            `${location.origin}/nib`
          )
        : originalPath.replace(/^(https?:\/\/.+?)\/nib/, "/pdf/nib");
      await loadPdf(src, pdfRef);
      consentDialogRef.value?.checkScroll();
    } catch (error) {
      console.error("PDF 載入失敗：", error);
      const pdfModule = await oringin_dialogPdfs[checkbox.key]();
      await loadPdf(pdfModule.default, pdfRef);
      consentDialogRef.value?.checkScroll();
    } finally {
      setGlobalLoading(false);
    }
  }
};

const closeDialog = async (dialogObj) => {
  if (dialogObj.status === "Y") {
    const item = checkboxList.value.find((i) => i.key === dialog.value.key);
    if (item && !item.confirmed) {
      item.confirmed = true;
      selectedOptions.value = [...selectedOptions.value, item];
    }
  }
  await closePdf(pdfRef);
  resetDialog();
};
</script>

<style scoped>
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
