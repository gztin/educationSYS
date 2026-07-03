<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">申請項目</div>
    </div>
    <div class="item-group-24">
      <div>
        <div class="container">
          <p class="left">貸款類型</p>
          <p class="right">{{ loanType }}</p>
        </div>
        <div class="container">
          <p class="left">申貸期數</p>
          <p class="right" v-if="productParam === 'creditLoanApply'">
            {{ loanMonthsList.label }}
          </p>
        </div>
        <Dropdown
          v-if="productParam === 'creditInstallmentApply'"
          placeholder="請輸入"
          :isRequiredTitle="true"
          :options="loanMonthsList"
          :type="errors.loanMonthsList.type"
          :message="errors.loanMonthsList.message"
          v-model="applyDetails.loanMonthsList"
        />
        <div class="container">
          <p class="left">實際用途</p>
          <p class="right">{{ applyDetails.usageOfFunds }}</p>
        </div>
      </div>
      <FieldInput
        :title="loanTitle"
        placeholder="NT$"
        suffix="萬元整"
        :isRequiredTitle="true"
        :type="errors.debtdollar.type"
        :message="errors.debtdollar.message"
        v-model="applyDetails.debtdollar"
        :max-length="maxNumber.toString().length.toString()"
        inputmode="numeric"
        @input="checkDebtdollar"
        @onBlur="finalizeDebtdollar"
      />
      <div class="notice" v-if="productParam === 'creditLoanApply'">
        <p>
          如使用綜合活儲、活期產品開立透支帳戶，將於額度開同時，同步將上述帳戶轉換為一般活儲、活期帳戶。
        </p>
      </div>
      <Dropdown
        :title="twdAcctInfoTitle"
        placeholder="請輸入"
        :isRequiredTitle="true"
        :options="overdraftAccount.twdAcctInfoList"
        :type="errors.bankAccountData.type"
        :message="errors.bankAccountData.message"
        v-model="applyDetails.bankAccountData"
      />
      <FieldInput
        v-if="userInfoStore.applyDetails.saleseId"
        title="業務人員編號"
        placeholder="請輸入"
        :type="'disabled'"
        v-model="userInfoStore.applyDetails.saleseId"
      />
      <FieldInput
        v-if="userInfoStore.applyDetails.recommender"
        title="引薦人員編號"
        placeholder="請輸入"
        v-model="userInfoStore.applyDetails.recommender"
        :type="'disabled'"
      />
    </div>
    <Checkbox
      v-if="showDraftAccountNoteCheckBox"
      v-model="statusCheckBox"
      :options="checkboxItems"
      :keepBlack="true"
      @link-clicked="handleSelectedCheckbox"
    />
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">契約書收受方式</div>
    </div>
    <div class="heading-h5 color-blue">
      邀請您共同愛護地球，以電子契約之寄發方式，以利日後保存及查閱！
    </div>
    <div>
      <div>以電子契約書提供</div>
      <div class="content">{{ personalData.email }}</div>
      <div class="heading-h6" style="color: var(--highlight-color)">
        如果因無法寄送，本行將另行通知並改回紙本寄送。
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-24">
      <div class="item-group-8">
        <div class="heading-h5">立約人</div>
        <div class="content" data-astar="Display">{{ custInfo.name }}</div>
      </div>
      <Dropdown
        title="契約書下載審閱日期"
        placeholder="請輸入"
        :isRequiredTitle="true"
        :options="getDownloadDateList()"
        :type="errors.downloadDateData.type"
        :message="errors.downloadDateData.message"
        v-model="applyDetails.downloadDateData"
      />
      <div class="heading-h6" style="color: var(--highlight-color)">
        若以上日期無適合選項，請洽詢服務人員或撥打客服專線0800-688-168
      </div>
      <div class="item-group-8">
        <div class="heading-h5">契約起日</div>
        <div class="content">{{ applyDetails.startDate }}</div>
      </div>
      <div class="item-group-8" v-if="productParam === 'creditLoanApply'">
        <div class="heading-h5">繳款日</div>
        <div class="content">{{ applyDetails.payDate }}</div>
      </div>
      <div class="item-group-8">
        <div class="heading-h5">授扣帳戶</div>
        <div class="content">{{ deductionAccountType }}</div>
      </div>
      <div class="item-group-8">
        <div class="heading-h5">利率調整通知方式</div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="applyDetails.noticeMethod"
            type="single"
            :options="toggleGroupList"
          />
        </div>
      </div>
    </div>

    <div class="item-group-16" v-if="!isFormConfirmPage">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
    <div class="item-group-16" v-else>
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">完成</Button>
      </div>
    </div>
    <!--同意書對話框1 -->
    <ConsentDialog
      v-show="openConsentForm"
      :title="'同意書'"
      :isDefaultScrollTop="openConsentForm"
      @close="handleClose"
      @scrolledToBottom="handleScrolledToBottom"
    >
      <template #content>
        <div id="pdf-canvas-container1"></div>
      </template>
      <template #footer>
        <div class="dialog-container">
          <Button
            class="button"
            :disabled="!isReadAndAgree"
            @click="handleConfirm"
            >我已閱讀並同意</Button
          >
        </div>
      </template>
    </ConsentDialog>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted, nextTick } from "vue";
import { useRouter, useRoute } from "vue-router";
import { previousRoute } from "@/router";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";
import loanService from "@/apis/loan.js";
import Checkbox from "@/components/Checkbox.vue";
import ConsentDialog from "@/components/ConsentDialog.vue";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { convertADtoROCYear } from "@/utils/dateUtils";
import { scrollToFirstError } from "@/utils/validation";
import loadPdf from "@/utils/pdfUtils";
import pdfFile from "@/assets/pdf/ACCTService_V11309_QRcode.pdf"; // 帳戶往來暨相關服務約定書

const router = useRouter();
const route = useRoute();

const confirmPopupStore = useConfirmPopupStore();
const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode } = loanPopupStore;
const userInfoStore = useUserInfoStore();
const { setOverdraftAccount } = userInfoStore;
const { setGlobalLoading } = useGlobalStore();
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const applyDetails = computed(() => userInfoStore.applyDetails);
const overdraftAccount = computed(() => userInfoStore.overdraftAccount);
const isFormConfirmPage = computed(
  () => previousRoute.name === "CreditLoanApply_DataInput4"
);
const productParam = route.params.product;

const loanType = computed(() =>
  productParam === "creditLoanApply" ? "循環型" : "分期型"
);
const maxNumber = computed(() =>
  productParam === "creditLoanApply" ? 400 : 1000
);
const loanTitle = computed(() => `貸款金額(最低2萬、最高${maxNumber.value}萬)`);
const twdAcctInfoTitle = computed(() =>
  productParam === "creditLoanApply"
    ? "透支帳戶(限本人臨櫃開立帳戶)"
    : "撥款帳戶(限本人臨櫃開立帳戶)"
);
const deductionAccountType = computed(() =>
  productParam === "creditLoanApply" ? "同透支帳戶" : "同撥款帳戶"
);

// 申貸期數
const creditLoanApplyPeriod = ref({ value: "60", label: "60月" });
const creditInstallmentApplyPeriodList = ref([
  { value: "12", label: "12期" },
  { value: "24", label: "24期" },
  { value: "36", label: "36期" },
  { value: "48", label: "48期" },
  { value: "60", label: "60期" },
  { value: "72", label: "72期" },
  { value: "84", label: "84期" },
  { value: "96", label: "96期" },
  { value: "108", label: "108期" },
  { value: "120", label: "120期" },
]);
const loanMonthsList = computed(() =>
  productParam === "creditLoanApply"
    ? creditLoanApplyPeriod.value
    : creditInstallmentApplyPeriodList.value
);

/* 限制貸款金額判斷 */
const checkDebtdollar = (event) => {
  let value = event.target.value;
  value = value.toString();

  // 轉換全形數字為半形數字
  value = value.replace(/[０-９]/g, (s) =>
    String.fromCharCode(s.charCodeAt(0) - 65248)
  );

  // 移除非數字字元
  value = value.replace(/[^0-9]/g, "");

  // 根據 maxNumber 動態計算最大長度限制
  const maxLength = maxNumber.value.toString().length;
  if (value.length > maxLength) {
    value = value.slice(0, maxLength);
  }

  // 更新 input 的值和 v-model
  event.target.value = value;
  userInfoStore.applyDetails.debtdollar = value;
};

// change 時檢查數字上下限
const finalizeDebtdollar = () => {
  let value = userInfoStore.applyDetails.debtdollar;
  if (value !== "") {
    if (parseInt(value) < 2) {
      value = "2";
      userInfoStore.applyDetails.debtdollar = value;
    }
    if (parseInt(value) > maxNumber.value) {
      value = maxNumber.value + "";
    }
  }

  userInfoStore.applyDetails.debtdollar = value;
};

// 契約書下載審閱日期，取申請日往前推7天~37天的日期
const getDownloadDateList = () => {
  const options = [];
  const today = new Date();
  for (let i = 7; i <= 37; i++) {
    const pastDate = new Date();
    pastDate.setDate(today.getDate() - i);
    const year = pastDate.getFullYear();
    const month = String(pastDate.getMonth() + 1).padStart(2, "0");
    const day = String(pastDate.getDate()).padStart(2, "0");
    const value = `${year}${month}${day}`;
    const label = `${convertADtoROCYear(year)}年${month}月${day}日`;
    options.push({ value, label });
  }
  return options;
};

// 取今日日期(民國年月日)
const getNewROCDate = computed(() => {
  const date = new Date();
  const year = convertADtoROCYear(date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
});

const toggleGroupList = [
  { value: "1", label: "簡訊" },
  { value: "3", label: "網銀" },
  { value: "2", label: "元大e櫃檯" },
];

const errors = ref({
  loanMonthsList: { type: "default", message: "" },
  debtdollar: { type: "default", message: "" },
  bankAccountData: { type: "default", message: "" },
  downloadDateData: { type: "default", message: "" },
});

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    {
      name: "debtdollar",
      field: userInfoStore.applyDetails.debtdollar,
    },
    {
      name: "bankAccountData",
      field: userInfoStore.applyDetails.bankAccountData,
    },
    {
      name: "downloadDateData",
      field: userInfoStore.applyDetails.downloadDateData,
    },
  ];

  if (productParam === "creditInstallmentApply") {
    requiredFields.push({
      name: "loanMonthsList",
      field: userInfoStore.applyDetails.loanMonthsList,
    });
  }

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

/* 0718 新增勾選元件與連動帳戶類型選單 */
const statusCheckBox = ref([]); // 勾選狀態
const showDraftAccountNoteCheckBox = ref(false); // 勾選物件，預設隱藏

const checkboxItems = ref([
  {
    key: "checkbox1",
    text: "立約人辦理變更存款業務約定時，均願遵守「帳戶往來暨相關服務總約定書」相關條款及貴行有關規定",
    disabled: false,
    linkText: "帳戶往來暨相關服務總約定書",
    confirmed: false,
  },
]);

const pickOverdraftAccount = computed(() => {
  const selectAccount = userInfoStore.applyDetails.bankAccountData;
  return selectAccount && selectAccount.hasFlagComprehensiveAcct === "Y";
});

watch(
  () => userInfoStore.applyDetails.bankAccountData,
  (val) => {
    if (productParam !== "creditLoanApply") {
      showDraftAccountNoteCheckBox.value = false;
      return;
    }

    if (val && val.hasFlagComprehensiveAcct === "Y") {
      confirmPopupStore.showDialog({
        title: "提醒",
        content:
          "立約人辦理變更存款業務約定時，均願遵守「帳戶往來暨相關服務總約定書」相關條款及貴行有關規定",
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
      showDraftAccountNoteCheckBox.value = true;
    } else {
      showDraftAccountNoteCheckBox.value = false;
    }
  },
  { immediate: true }
);

watch(statusCheckBox, (val) => {
  console.log("已勾選", val);
});

const pdfSrc = ref(pdfFile);
const openConsentForm = ref(false);
const isReadAndAgree = ref(false);

// PDF 帳戶往來暨相關服務約定書
const handleSelectedCheckbox = () => {
  openConsentForm.value = true;
};

const handleClose = () => {
  openConsentForm.value = false;
};

const handleScrolledToBottom = () => {
  isReadAndAgree.value = true;
};

const handleConfirm = () => {
  openConsentForm.value = false;
  checkboxItems.value[0].confirmed = true;
  statusCheckBox.value = [...statusCheckBox.value, checkboxItems.value[0]];
};
/* 0718 end */

/** 下一步的資料驗證  */
const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

/** 欄位空值提示文字 */
const nullMessage = (item) => {
  switch (item) {
    case "loanMonthsList":
      errors.value[item].message = "請輸入申貸期數";
      break;
    case "debtdollar":
      errors.value[item].message = "請輸入貸款金額";
      break;
    case "bankAccountData":
      errors.value[item].message = "請選擇撥款帳戶";
      break;
    case "downloadDateData":
      errors.value[item].message = "請選擇契約書下載審閱日期";
      break;
    default:
      break;
  }
};

watch(
  () => [userInfoStore.applyDetails.loanMonthsList],
  () => validation("loanMonthsList")
);
watch(
  () => [userInfoStore.applyDetails.debtdollar],
  () => validation("debtdollar")
);
watch(
  () => [userInfoStore.applyDetails.bankAccountData],
  () => validation("bankAccountData")
);
watch(
  () => [userInfoStore.applyDetails.downloadDateData],
  () => validation("downloadDateData")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  if (userInfoStore.applyDetails[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

// 取得透支台幣帳戶
const getOverdraftAcctList = async () => {
  const request = {
    custId: personalData.value.personalId,
    prdCode: productParam === "creditLoanApply" ? "6C" : "6D",
  };

  try {
    const response = await loanService.overdraftAcctList(request);
    if (response.status !== 9999) {
      if (response.status === 200 && response.body?.length > 0) {
        let arr = [];
        response.body.forEach((e) => {
          let item = {
            value: e["acctNo"],
            label: e["acctNo"],
            branchCode: e["branchCode"],
            hasFlagComprehensiveAcct: e["hasFlagComprehensiveAcct"],
          };
          arr.push(item);
        });
        setOverdraftAccount({ twdAcctInfoList: arr });
      } else {
        handleLoanErrorCode("NCL_0012");
      }
    } else {
      handleLoanErrorCode(response.body?.code);
    }
  } catch (error) {
    handleLoanErrorCode(error?.body?.code);
  }
};

// 元氣貸更新申辦資料
const genkiUpdateApplyData = async () => {
  setGlobalLoading(true);
  const request = {
    type: "1",
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
    debtdollar: +applyDetails.value.debtdollar,
    branchCode: applyDetails.value.branchCode,
    bankAccount: applyDetails.value.bankAccount,
    saleseId: applyDetails.value.saleseId,
    recommender: applyDetails.value.recommender,
    downloadDate: applyDetails.value.downloadDate,
    noticeMethod: applyDetails.value.noticeMethod,
    prdCode: productParam === "creditLoanApply" ? "6C" : "6D",
    loanMonths: applyDetails.value.loanMonths,
    purposeCode: "422",
    hasFlagComprehensiveAcct:
      applyDetails.value.bankAccountData.hasFlagComprehensiveAcct || "N",
    onlineApplyFinanceVeasion: "10701",
    personCreditLoanVeasion:
      productParam === "creditLoanApply" ? "11210_1" : "11502_1",
    personInfoVeasion: "1.0.1",
    dataSharedVeasion: productParam === "creditLoanApply" ? "202502" : "202602",
    applyVersionPage: "809.112.11",
    applyPersonFinanceVersion: "LNP822011211",
    agreeterms: "202311",
    notification: "202311",
    declaration: "202311",
  };

  try {
    const response = await loanService.genkiUpdateApplyData(request);
    if (response.status !== 200 || response.body?.code !== "0000") {
      handleLoanErrorCode(response.body?.code);
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_AgreeToTheTerms" });
};

const nextStep = async () => {
  if (
    productParam === "creditLoanApply" &&
    pickOverdraftAccount.value &&
    statusCheckBox.value.length === 0
  ) {
    // 如果沒勾選就按下一步，跳出彈窗
    confirmPopupStore.showDialog({
      title: "提醒",
      content:
        "請同意將綜合活儲、活期帳戶轉換為一般活儲、活期帳戶，方可進行流程",
      buttonText2: "我知道了",
      buttonAction2: () => {},
    });
    return;
  }
  if (!validateInputs()) {
    await nextTick();
    scrollToFirstError();
    return;
  } else {
    applyDetails.value.loanMonths = applyDetails.value.loanMonthsList.value;
    applyDetails.value.bankAccount = applyDetails.value.bankAccountData.value;
    applyDetails.value.branchCode = overdraftAccount.value.twdAcctInfoList.find(
      (item) => item.value === applyDetails.value.bankAccount
    ).branchCode;
    applyDetails.value.downloadDate = applyDetails.value.downloadDateData.value;

    if (!isFormConfirmPage.value) {
      await genkiUpdateApplyData();

      router.push({ name: "CreditLoanApply_C3DataInput1" });
    } else {
      router.push({ name: "CreditLoanApply_DataInput4" });
    }
  }
};

onMounted(async () => {
  // 載入帳戶往來暨相關服務總約定書
  loadPdf(pdfSrc, "pdf-canvas-container1");
  // 重組資料
  if (overdraftAccount.value.twdAcctInfoList.length <= 0) {
    await getOverdraftAcctList();
    if (applyDetails.value.bankAccount) {
      applyDetails.value.bankAccountData =
        overdraftAccount.value.twdAcctInfoList.find(
          (item) => item.value === applyDetails.value.bankAccount
        );
    }
  }
  if (applyDetails.value.downloadDate && !applyDetails.value.downloadDateData) {
    applyDetails.value.downloadDateData = getDownloadDateList().find(
      (item) => item.value === applyDetails.value.downloadDate
    );
  }
  if (!applyDetails.value.startDate) {
    // 契約起日
    if (productParam === "creditLoanApply") {
      applyDetails.value.startDate = `預計額度開通日：${getNewROCDate.value}（依本行實際額度開通日期為準）`;
    } else {
      applyDetails.value.startDate = `預計撥款日：${getNewROCDate.value}（依本行實際撥款日期為準）`;
    }
  }
  if (!applyDetails.value.payDate) {
    // 繳款日
    applyDetails.value.payDate =
      "自實際動用日起，按日計息，每月二十日結算利息乙次";
  }
  if (
    productParam === "creditLoanApply" &&
    !applyDetails.value.loanMonthsList
  ) {
    // 循環貸 申貸期數
    applyDetails.value.loanMonthsList = loanMonthsList.value;
  }
});
</script>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.left {
  color: #005bac;
  font-size: 16px;
}

.right {
  font-size: 16px;
}

.content {
  color: #737373;
  font-size: 16px;
}

.color-blue {
  color: var(--primary-color);
}

.notice {
  background-color: #f4faff;
  border-radius: 10px;
  padding: 10px;
  padding-top: 0px;
  padding-bottom: 0px;
  font-size: 0.95em;
  color: var(--text-color);
}

.dialog-container {
  text-align: center;
  padding: 0 32px;
}

.button {
  max-width: 100%;
}
</style>
