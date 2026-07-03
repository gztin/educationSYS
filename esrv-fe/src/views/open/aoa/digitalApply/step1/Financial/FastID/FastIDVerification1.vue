<template>
  <div class="item-group-24">
    <Dropdown
      title="選擇你要驗證的Fast-ID銀行"
      placeholder="請選擇"
      :options="bankList"
      :type="errors.fastIDCode.type"
      :message="errors.fastIDCode.message"
      v-model="custInfo.fastID.fastIDCode"
    />
  </div>
  <div class="item-group-8 option-container">
    <div class="heading-h7">
      <span
        >本行將自您選擇的銀行取得您的資料，請在驗證時確認資料正確並同意授權：</span
      >
    </div>
    <ul class="content-list">
      <li>行動電話90天內異動紀錄</li>
      <li>存款帳戶開戶方式</li>
      <!-- 新戶才要顯示以下內容 -->
      <template v-if="!hasCif">
        <li>行動電話</li>
        <li>通訊地址</li>
      </template>
    </ul>
  </div>
  <Checkbox
    v-model="custInfo.fastID.selectedOptions"
    ref="checkboxComponent"
    :options="custInfo.fastID.checkboxList"
    :showError="!errors.checkbox.valid"
    :keepBlack="true"
    @link-clicked="handleSelectedCheckbox"
  />

  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button outlined @click="goPrev">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
  <teleport to="body">
    <ConsentDialog
      ref="consentDialogRef"
      :key="dialog.type"
      :visible="dialog.open"
      :title="'同意書'"
      :isPdf="dialog.isPdf"
      :btn-list="dialog.btn"
      @close="closeDialog"
    >
      <template #content>
        <div ref="pdfRef"></div>
      </template>
    </ConsentDialog>
  </teleport>
</template>
<script setup>
import { reactive, ref, inject, onMounted, computed } from "vue";

import ConsentDialog from "@/components/consent/ConsentDialog.vue";

import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useGlobalStore } from "@/stores/globalStore";

import { isEmpty, validateInputs } from "@/utils/helperUtils";
import { upJsonFormat, isProduction } from "@/utils/commonUtils";
// 條款pdf
import loadPdf from "@/utils/pdfUtils";

import fastidService from "@/apis/fastid";
import esrvService from "@/apis/esrv";

const userVerificationStore = useUserVerificationStore();

const { setGlobalLoading } = useGlobalStore();

const custInfo = userVerificationStore.custInfo;
const bankList = ref([]);
const hasCif = computed(() => custInfo.hasCif === "Y");

onMounted(async () => {
  await getIdps();
  // 取得 pdf url
  await getNibFile();
  custInfo.fastID.checkboxList.forEach((item) => {
    if (item.key === "checkbox2") {
      item.highlightText = hasCif.value
        ? "行動電話90天內異動紀錄與存款帳戶開戶方式"
        : "行動電話90天內異動紀錄、存款帳戶開戶方式、行動電話、通訊地址。";
    }
  });
});

const goPrev = inject("goPrev", () => {});
const fastIDGoNext = inject("fastIDGoNext", () => {});

const getIdps = async () => {
  try {
    const response = await fastidService.idps();
    bankList.value = upJsonFormat(
      response.body,
      "idpClientId",
      "idpName"
    ).filter((item) => item.value !== "FF08651731500000");
  } catch (error) {
    console.error(error);
  }
};

const errors = reactive({
  fastIDCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(custInfo.fastID.fastIDCode) || "請選擇你要驗證的Fast-ID銀行",
  },
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      // 如果有選單，就驗證每個都要勾選，沒有就直接通過
      (custInfo.fastID.checkboxList || []).every(
        (item) => !item.required || item.confirmed
      ),
  },
});

const getNibFile = async () => {
  setGlobalLoading(true);
  try {
    const request = {
      fileKeys: ["PDFOAC04"],
    };
    const response = await esrvService.getNibFile(request);
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  try {
    setGlobalLoading(true); // 開始載入 PDF

    const originalPath = dialogPdfs.value[checkbox.key]?.filePath;
    if (!originalPath) throw new Error("找不到 PDF 路徑");

    // 根據環境決定 PDF 路徑
    const src = isProduction
      ? originalPath.replace(/^(https?:\/\/.+?)\/nib/, `${location.origin}/nib`)
      : originalPath.replace(/^(https?:\/\/.+?)\/nib/, "/pdf/nib");

    await loadPdf(src, pdfRef);

    consentDialogRef.value?.checkScroll();
  } catch (error) {
    console.error("PDF 載入失敗：", error);
    // 如果遇到跨域請求失敗，則改拿本地的檔案
    const pdfModule = await oringin_dialogPdfs[checkbox.key]();
    const src = pdfModule.default;
    await loadPdf(src, pdfRef);
    consentDialogRef.value?.checkScroll();
  } finally {
    setGlobalLoading(false); // 無論成功或失敗都結束 loading 狀態
  }
};

const consentDialogRef = ref(null);
const pdfRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false, // 判斷是否 loadPdf
  btn: [], // {type :"close會回傳的值", text :"按鈕名稱", }
  key: "",
};

const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};

const closeDialog = (dialogObj) => {
  // 如果同意就打勾
  if (dialogObj.status === "Y") {
    // 先找到要打勾的項目
    const item = custInfo.fastID.checkboxList.find(
      (i) => i.key === dialog.value.key
    );

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      custInfo.fastID.selectedOptions = [
        ...custInfo.fastID.selectedOptions,
        item,
      ];
    }
  }
  const container = pdfRef?.value;
  if (container) {
    container.innerHTML = ""; // 清空 canvas
  }

  resetDialog();
};

const oringin_dialogPdfs = {
  PDFOAC04: () => import("@/assets/pdf/fastid_agreement_1140925.pdf"),
};

const dialogPdfs = ref({
  PDFOAC04: {},
});

const nextStep = async () => {
  if (validateInputs(errors)) {
    fastIDGoNext();
  }
};
</script>
<style scoped>
.option-container {
  padding: 12px;
  background-color: #fafafa;
}
</style>
