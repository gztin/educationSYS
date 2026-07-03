<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">選擇你想開的帳戶類型</div>
    </div>
    <div class="item-group-20">
      <!-- 臺幣 + 外幣帳戶 -->
      <SelectedCard
        :disabled="needOpenLock"
        :modelValue="openAccountType === '1'"
        @click="selectAccountType('1')"
      >
        <template #header>
          <div class="d-flex align-center gap-8">
            <img src="@/assets/images/icon/account.svg" alt="account icon" />
            <span>臺幣 + 外幣帳戶</span>
            <Tooltip text="" @click="handleTipDialog('foreignCurrency')">
              <img src="@/assets/images/icon/info.svg" alt="info icon" />
            </Tooltip>
          </div>
        </template>
        <template #body>
          <div class="item-group-12">
            <div class="button-group">
              <ToggleGroup
                v-model="productType"
                type="single"
                :disabled="oaKindLock"
                :options="toggleTwProductTypeList"
                @click="selectProduceType()"
              />
            </div>

            <div class="divider"></div>

            <div class="button-group">
              <ToggleGroup
                v-model="acctType"
                v-if="productType"
                type="single"
                :options="toggleGroupList"
              />
              <ToggleGroup
                v-model="acctType"
                v-else
                type="single"
                :options="toggleGroupList.slice(0, 1)"
                @update:modelValue="keepAcctTypeTrue()"
              />
            </div>
          </div>
        </template>
      </SelectedCard>
      <!-- 臺幣帳戶 -->
      <SelectedCard
        :disabled="needOpenLock"
        :modelValue="openAccountType === '0'"
        @click="selectAccountType('0')"
      >
        <template #header>
          <div class="d-flex align-center gap-8">
            <img src="@/assets/images/icon/account.svg" alt="account icon" />
            <span>臺幣帳戶</span>
            <Tooltip text="" @click="handleTipDialog('TWD')">
              <img src="@/assets/images/icon/info.svg" alt="info icon" />
            </Tooltip>
          </div>
        </template>
        <template #body>
          <div class="item-group-12">
            <div>
              <ToggleGroup
                v-model="productType"
                type="single"
                :disabled="oaKindLock"
                :options="toggleProductTypeList"
                @click="selectProduceType()"
              />
            </div>

            <div class="divider"></div>

            <div>
              <ToggleGroup
                v-model="acctType"
                v-if="productType"
                type="single"
                :options="toggleGroupList"
              />
              <ToggleGroup
                v-model="acctType"
                v-else
                type="single"
                :options="toggleGroupList.slice(0, 1)"
                @update:modelValue="keepAcctTypeTrue()"
              />
            </div>
          </div>
        </template>
      </SelectedCard>
      <!-- 信託戶 -->
      <SelectedCard
        v-model="trustAccount"
        type="no-body"
        v-if="applyTrustAccountAllowed"
        :disabled="needOpenLock"
      >
        <template #header>
          <div class="d-flex align-center gap-8">
            <img src="@/assets/images/icon/trust.svg" alt="trust icon" />
            <span>信託戶</span>
          </div>
        </template>
      </SelectedCard>
      <!-- 信用卡 -->
      <SelectedCard
        v-model="creditCard"
        type="no-body"
        v-if="pageInfo.adult"
        :disabled="needOpenLock"
      >
        <template #header>
          <div class="d-flex align-center gap-8">
            <img
              src="@/assets/images/icon/credit-card.svg"
              alt="credit-card icon"
            />
            <span>信用卡</span>
          </div>
        </template>
      </SelectedCard>
      <teleport to="body">
        <ConsentDialog
          ref="consentDialogRef"
          :key="dialog.key"
          :visible="dialog.open"
          :title="'同意書'"
          :isPdf="dialog.isPdf"
          :btn-list="dialog.btn"
          :form-data="dialog.data"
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
    </div>
    <Checkbox
      v-model="pageInfo.selectedOptions"
      :showError="errors.checkbox.type === 'error'"
      :options="checkboxItems"
      @link-clicked="handleSelectedCheckbox"
    />
    <div class="item-group-landscape">
      <Button @click="nextStep" style="max-width: 100%">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, inject, nextTick } from "vue";
import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useConstantsStore } from "@/stores/constantsStore";
import { useRouter } from "vue-router";

import apptService from "@/apis/appt.js";
import esrvService from "@/apis/esrv";

import { isProduction } from "@/utils/commonUtils";
import loadPdf, { closePdf } from "@/utils/pdfUtils";
import Private from "@/components/consent/Private.vue";
import CustomerDataConsentAgreement from "@/components/consent/CustomerDataConsentAgreement.vue";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import { useStepperStore } from "@/stores/stepper";

const router = useRouter();

// inject
const goNext = inject("goNext", () => {});
const goBookBankResult = inject("goBookBankResult", () => {});

// Pinia
const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();

const { getPreOpenSalaryAccountRoutes } = useConstantsStore();
const { setCropInfo } = userInfoStore;
const stepperStore = useStepperStore();

// --- States ---
const reservationUser = userInfoStore.reservationUser;
const cropInfo = userInfoStore.cropInfo;

const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  applyTrustAccount: true, //申辦信託帳戶
  applyCreditCard: true, //申辦信用卡
  selectedOptions: [], //同意書
  agreeApplyTerm1: "", //口我已閱讀並同意帳戶往來暨相關服務約定書
  agreeApplyTerm2: "", //口我已閱讀並同意隱私權保護聲明
  agreeApplyTerm3: "", //口我已閱讀共同行銷客戶基本資料使用聲明連動與數存一致條款
  agreeApplyTerm3Agree: "", //同意共同行銷客戶基本資料使用聲明連動與數存一致條款
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  accountType: "", //帳戶類別: 2002 活期存款帳戶/ 2004 綜合存款帳戶
  productType: "", //開戶類別: 0001 一般戶/0002 證券戶
  needSignCrs: "", //N=本國人稅務身分, Y=非本國人稅務身分
  hasTrust: "", // 是否具信託戶 (Y/N)
  adult: "", // true=成年
  taiwanese: "", //true=本國人
};

const pageInfo = reactive({
  ...initialPageInfo,
});

const setPageInfo = (newPageInfo) => {
  Object.assign(pageInfo, newPageInfo);
};

//開戶類別: "0" 台幣/ "1"  台幣+外幣 //預設選取[臺幣+外幣帳戶]
const openAccountType = ref("1");
//帳戶類別: 2002(true) 活期存款帳戶/ 2004(false) 綜合存款帳戶
const acctType = ref(true);
//開戶類別: 0001(true) 一般戶/0002(false) 證券戶
const productType = ref(true);
//信託帳戶
const trustAccount = ref(true);
//信用卡
const creditCard = ref(true);
// 申辦項目鎖定(Y=鎖定)
const needOpenLock = computed(
  () =>
    cropInfo.applyCaseType === "1" ||
    (cropInfo.applyCaseType === "2" && cropInfo.needOpenLock === "Y")
);

// 帳戶種類鎖定(Y=鎖定)
const oaKindLock = computed(
  () =>
    cropInfo.applyCaseType === "1" ||
    (cropInfo.applyCaseType === "2" && cropInfo.oaKindLock === "Y")
);

//是否顯示信託戶
const applyTrustAccountAllowed = computed(
  () => pageInfo.hasTrust === "N" && pageInfo.needSignCrs === "N"
);

const toggleProductTypeList = [
  { value: true, label: "一般戶", customClass: "flex-1 justify-center" },
  { value: false, label: "證券戶", customClass: "flex-1 justify-center" },
];
const toggleTwProductTypeList = [
  { value: true, label: "臺幣一般戶", customClass: "flex-1 justify-center" },
  { value: false, label: "臺幣證券戶", customClass: "flex-1 justify-center" },
];
const toggleGroupList = [
  { value: true, label: "綜合存款帳戶", customClass: "flex-1 justify-center" },
  { value: false, label: "活期存款帳戶", customClass: "flex-1 justify-center" },
];

const tipsMap = {
  securities: {
    title: "證券",
    content: `<ul>
          <li>若選用證券戶為薪轉撥薪戶，僅適用於證券戶資格，無法享有薪轉戶優惠。</li>
          <li>開立「銀行證券戶(交割戶)」前，需先完成「證券戶」及「集保戶」開戶，你的元大證券「證券戶」與「集保戶」開戶完成了嗎？</li>
        </ul>
      `,
  },
  TWD: {
    title: "台幣",
    content: `<ul>
          <li>綜合存款帳戶：將活(儲)存、定(儲)存及存單擔保放款綜合納入同一本存摺內。</li>
          <li>活期(儲蓄)存款帳戶：僅活期存款、活期儲蓄存款，無定存帳戶。</li>
        </ul>
      `,
  },
  foreignCurrency: {
    title: "",
    content: `【臺幣帳戶】
      <ul>
        <li>綜合存款帳戶：將活(儲)存、定(儲)存及存單擔保放款綜合納入同一本存摺內。</li>
        <li>活期(儲蓄)存款帳戶：僅活期存款、活期儲蓄存款，無定存帳戶。</li>
      </ul>
      【外幣帳戶】
      <ul>
        <li>綜合存款帳戶：將綜合外匯活存、定存及短期擔保放款綜合納入同一帳戶，以一本存摺分別記載。</li>
        <li>活期存款帳戶：客戶以存、取款憑條或依約定方式隨時存入或提領外匯的存款。</li>
      </ul>
      `,
  },
};

/** 取得頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.sApplyProject(payload);
    return response;
  } catch (error) {
    console.error("sApplyProject error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    needOpenAccount: pageInfo.openAccountType,
    oaKind: pageInfo.productType,
    accountType: pageInfo.accountType,
    needOpenTrust: pageInfo.applyTrustAccount ? "Y" : "N",
    needOpenCreditCard: pageInfo.applyCreditCard ? "Y" : "N",
    agreeApplyTerm1: pageInfo.agreeApplyTerm1 ? "Y" : "N",
    agreeApplyTerm2: pageInfo.agreeApplyTerm2 ? "Y" : "N",
    agreeApplyTerm3: pageInfo.agreeApplyTerm3 ? "Y" : "N",
    agreeApplyTerm3Agree: pageInfo.agreeApplyTerm3Agree.key,
  };
  setGlobalLoading(true);
  try {
    await apptService.sApplyProjectNext(payload);
    return true;
  } catch (error) {
    console.error("sApplyProjectSave error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

/** 重新填寫 */
const resetPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.sApplyProjectReset(payload);
    return response;
  } catch (error) {
    console.error("sApplyProjectReset error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 前次預約尚未完成 */
const openAccountOpeningStatus = async (response) => {
  const contentHtml =
    "你的預約作業尚未完成，是否載入前次作業繼續填寫開戶資料？";
  confirmPopupStore.showDialog({
    title: "前次預約開戶作業尚未完成",
    content: contentHtml,
    buttonText1: "重新填寫",
    buttonText2: "繼續開戶",
    // 重新填寫
    buttonAction1: async () => {
      await resetPageData();
      const response = await getPageData();
      // 初始化頁面
      initPage(response);
    },
    // 繼續開戶
    buttonAction2: () => {
      router.push({
        name: getPreOpenSalaryAccountRoutes()[response.body.step],
      });
    },
  });
};

const selectAccountType = (type) => {
  // 申辦項目鎖定(Y=鎖定)
  if (needOpenLock.value) return;
  openAccountType.value = type;
};

const selectProduceType = () => {
  const { content } = tipsMap["securities"];
  if (!productType.value) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content,
      buttonText1: "否",
      buttonText2: "是",
      // 否
      buttonAction1: () => {
        productType.value = true;
      },
      // 是
      buttonAction2: () => {
        acctType.value = true;
      },
    });
  }
};

const keepAcctTypeTrue = () => {
  if (!acctType.value) acctType.value = true;
};

/** 控制帳戶提示彈窗 */
const handleTipDialog = (id) => {
  if (!Object.keys(tipsMap).includes(id)) return;

  const { title, content } = tipsMap[id];

  confirmPopupStore.showDialog({
    title: `${title}帳戶說明`,
    content,
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
};

// 同意書
// #region -------- Dialog --------
const consentDialogRef = ref(null);
const pdfRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false, // 判斷是否 loadPdf
  btn: [], // {type :"close會回傳的值", text :"按鈕名稱", }
  type: "",
};

const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};

const currentDialog = computed(() => {
  return dialogComponents[dialog.value.key];
});

const dialogComponents = {
  checkbox2: Private,
  checkbox3: CustomerDataConsentAgreement,
};

const oringin_dialogPdfs = {
  PDFOAC01: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
};

const dialogPdfs = ref({
  PDFOAC01: {},
});


const getNibFile = async () => {
  try {
    const request = {
      fileKeys: ["PDFOAC01"],
    };
    const response = await esrvService.getNibFile(request);
    if (response.status !== 200) {
      throw new Error(`${response.body.message}(${response.body.code}`);
    }
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : JSON.stringify(error);
    throw new Error(`getNibFile: ${msg}`);
  }
};

const closeDialog = async (dialogObj) => {
  // 如果同意就打勾
  if (dialogObj.status === "Y") {
    // 先找到要打勾的項目
    const item = checkboxItems.value.find((i) => i.key === dialog.value.key);

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      pageInfo.selectedOptions = [...pageInfo.selectedOptions, item];
    }
  }
  if (dialogObj.type === "isAgree") {
    // 如果沒有選擇是否同意，跳彈窗提醒且不關閉彈窗
    if (!Object.keys(dialog.value.data).length) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "請選擇是否同意共同行銷客戶基本資料使用聲明",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
      return;
    } else {
      // 如果有選擇是否同意，儲存狀態到 pageInfo.agreeApplyTerm3Agree
      pageInfo.agreeApplyTerm3Agree = dialogObj.data;
      // 先找到要打勾的項目
      const item = checkboxItems.value.find((i) => i.key === dialog.value.key);

      // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
      if (item && !item.confirmed) {
        item.confirmed = true;
        pageInfo.selectedOptions = [...pageInfo.selectedOptions, item];
      }
    }
  }

  await closePdf(pdfRef);
  resetDialog();
};

const checkboxItems = ref([
  {
    key: "PDFOAC01",
    text: "我已閱讀並同意帳戶往來暨相關服務約定書",
    linkText: "帳戶往來暨相關服務約定書",
    confirmed: false,
  },
  {
    key: "checkbox2",
    text: "我已閱讀並同意隱私權保護聲明",
    linkText: "隱私權保護聲明",
    confirmed: false,
  },
  {
    key: "checkbox3",
    text: "我同意共同行銷客戶基本資料使用聲明",
    linkText: "共同行銷客戶基本資料使用聲明",
    confirmed: false,
  },
]);

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  if (!checkbox.key.startsWith("checkbox")) {
    dialog.value.isPdf = true;
    await nextTick();

    try {
      setGlobalLoading(true); // 開始載入 PDF

      const originalPath = dialogPdfs.value[checkbox.key]?.filePath;
      if (!originalPath) throw new Error("找不到 PDF 路徑");

      // 根據環境決定 PDF 路徑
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
      // 如果遇到跨域請求失敗，則改拿本地的檔案
      const pdfModule = await oringin_dialogPdfs[checkbox.key]();
      const src = pdfModule.default;
      await loadPdf(src, pdfRef);
      consentDialogRef.value?.checkScroll();
    } finally {
      setGlobalLoading(false); // 無論成功或失敗都結束 loading 狀態
    }
  } else if (checkbox.key === "checkbox3") {
    dialog.value.data = pageInfo.agreeApplyTerm3Agree;
    dialog.value.btn = [{ type: "isAgree", text: "確認並送出" }];
  }
};

const errors = ref({
  atLeastOne: { type: "default", message: "" },
  checkbox: { type: "default", message: "" },
});

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      switch (e.name) {
        case "atLeastOne":
          errors.value[e.name].message = "台外幣帳戶請至少選一項";
          break;
        default:
          break;
      }
    }
  });
};

//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    { name: "atLeastOne", field: true },
    {
      name: "checkbox",
      field: checkboxItems.value.every((item) =>
        pageInfo.selectedOptions.some((selected) => selected.key === item.key)
      ),
    },
  ];

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

const nextStep = async () => {
  if (validateInputs()) {
    //開戶類別: 0 台幣/ 1  台幣+外幣
    pageInfo.openAccountType = openAccountType.value;
    //開戶類別: 0001 一般戶/0002 證券戶
    pageInfo.productType = productType.value ? "0001" : "0002";
    //帳戶類別: 2002 活期存款帳戶/ 2004 綜合存款帳戶
    pageInfo.accountType = acctType.value ? "2004" : "2002";
    //申辦信託帳戶
    pageInfo.applyTrustAccount = trustAccount.value;
    //申辦信用卡
    pageInfo.applyCreditCard = creditCard.value;

    pageInfo.agreeApplyTerm1 = checkboxItems.value.some(
      (item) => item.key === "PDFOAC01"
    )
      ? "Y"
      : "N";
    pageInfo.agreeApplyTerm2 = checkboxItems.value.some(
      (item) => item.key === "checkbox2"
    )
      ? "Y"
      : "N";
    pageInfo.agreeApplyTerm3 = checkboxItems.value.some(
      (item) => item.key === "checkbox3"
    )
      ? "Y"
      : "N";

    //更新Stepper用
    stepperStore.setTaiwanese(pageInfo.taiwanese);
    stepperStore.setApplyCreditCard(pageInfo.applyCreditCard);

    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;
    // 進EKYC
    goNext(5); //	進度一：身分驗證

    //下一步
    if (pageInfo.taiwanese) {
      router.push({ name: "EKYCVerification_salary" }); // To step1 進EKYC
    } else {
      router.push({ name: "InfoFormView_salary" }); // To step2
    }
  }
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  // 薪轉：帶入薪轉後台申辦項目、帳戶種類設定值，不可修改
  // 申辦項目預設(1=臺幣,2臺幣+外幣,3=信託戶,4=信用卡)
  setCropInfo(response.body.corp);
  const hasDefaultState =
    cropInfo.needOpenDefault.includes("1") ||
    cropInfo.needOpenDefault.includes("2");
  if (hasDefaultState) {
    openAccountType.value = cropInfo.needOpenDefault.includes("1") ? "0" : "1";
  }
  trustAccount.value = cropInfo.needOpenDefault.includes("3");
  creditCard.value = pageInfo.adult && cropInfo.needOpenDefault.includes("4");
  // 帳戶種類預設(0001=一般戶,0002=證券戶)
  productType.value = cropInfo.oaKindDefault === "0001" ? true : false;

  const accountData = {
    needSignCrs: response.body.needSignCrs,
    hasTrust: response.body.hasTrust,
    adult: response.body.adult,
    taiwanese: response.body.taiwanese,
  };
  setPageInfo(accountData);
};

onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();
  // 取得PDF
  await getNibFile();
  //更新Stepper用
  if (response.status === 200) {
    stepperStore.setTaiwanese(response.body.taiwanese);
    stepperStore.setApplyCreditCard(pageInfo.applyCreditCard);
  }

  // 已預約成功 跳轉結果頁
  if (response.status === 200 && response.body.apptSuccess === "Y") {
    goBookBankResult();
    return;
  }

  // 前次預約開戶作業尚未完成
  if (response.status === 200 && Number(response.body.step) > 0) {
    openAccountOpeningStatus(response);
    return;
  }
  // 初始化頁面
  initPage(response);
});
</script>

<style scoped>
.button-group {
  display: flex;
  gap: 8px;
  justify-content: flex-start;
}

.divider {
  margin: 0 -16px;
  width: auto;
}

.gap-8 {
  gap: 8px;
}
</style>
