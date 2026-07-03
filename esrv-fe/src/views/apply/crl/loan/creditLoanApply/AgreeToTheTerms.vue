<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">服務條款</div>
      </div>
    </div>
    <Checkbox
      v-model="selectedConsentOptions"
      :options="checkboxItems"
      :showError="!errors.consentOptions.valid"
      :keepBlack="true"
      @link-clicked="handleSelectedCheckbox"
    />

    <div class="item-group-20">
      <div class="item-group-4" v-for="detail in toggleItems" :key="detail.key">
        <div class="heading-h6">{{ detail.text }}</div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="applyDetails[detail.key]"
            type="single"
            :options="detail.options ?? []"
            @update:model-value="updateError(detail.key)"
          >
          </ToggleGroup>
        </div>
        <ErrorMessage :message="errors[detail.key]?.message" />
      </div>
    </div>

    <div class="item-group-landscape">
      <Button outlined @click="goBack">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>

    <!--同意書對話框1 -->
    <ConsentDialog
      :visible="openConsentForm1"
      :title="'同意書'"
      :isPdf="false"
      @close="handleClose1"
      @scrolledToBottom="handleScrolledToBottom1"
      @whitoutScrollButton="handleWhitoutScrollButton1"
    >
      <template #content>
        <CreditLoanApply1 v-model="agrPro1Flag"></CreditLoanApply1>
      </template>
      <template #footer>
        <div class="dialog-container">
          <Button
            class="button"
            :disabled="isReadAndAgree1"
            @click="handleConfirm1"
            >我已閱讀並同意</Button
          >
        </div>
      </template>
    </ConsentDialog>
    <!--同意書對話框2 -->
    <ConsentDialog
      :visible="openConsentForm2"
      :title="'同意書'"
      :isPdf="false"
      @close="handleClose2"
      @scrolledToBottom="handleScrolledToBottom2"
      @whitoutScrollButton="handleWhitoutScrollButton2"
    >
      <template #content>
        <CreditLoanApply2></CreditLoanApply2>
      </template>
      <template #footer>
        <div class="dialog-container">
          <Button
            class="button"
            :disabled="isReadAndAgree2"
            @click="handleConfirm2"
            >我已閱讀並同意</Button
          >
        </div>
      </template>
    </ConsentDialog>
    <!--同意書對話框3 -->
    <ConsentDialog
      :visible="openConsentForm3"
      :title="'同意書'"
      :isPdf="false"
      @close="handleClose3"
      @scrolledToBottom="handleScrolledToBottom3"
      @whitoutScrollButton="handleWhitoutScrollButton3"
    >
      <template #content>
        <CreditLoanApply3 :agrPro3Data="agrPro3Data"></CreditLoanApply3>
      </template>
      <template #footer>
        <div class="dialog-container">
          <Button
            class="button"
            :disabled="isReadAndAgree3"
            @click="handleConfirm3"
            >我已閱讀並同意</Button
          >
        </div>
      </template>
    </ConsentDialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

import Button from "@/components/Button.vue";
import Checkbox from "@/components/Checkbox.vue";
import ConsentDialog from "@/components/ConsentDialog.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import CreditLoanApply1 from "@/components/consent/CreditLoanApply1.vue";
import CreditLoanApply2 from "@/components/consent/CreditLoanApply2.vue";
import CreditLoanApply3 from "@/components/consent/CreditLoanApply3.vue";

import ToggleGroup from "@/components/ToggleGroup";

import { useGlobalStore } from "@/stores/globalStore";
import { isString, validateExecuter } from "@/utils/helperUtils";
import { getNewDay, convertADtoROCYear } from "@/utils/dateUtils";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import loanService from "@/apis/loan.js";

const router = useRouter();
const route = useRoute();

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode, showLoanDialog } = loanPopupStore;
const { setGlobalLoading } = useGlobalStore();
const userInfoStore = useUserInfoStore();
const { resetAll } = userInfoStore;
const custInfo = computed(() => userInfoStore.custInfo);
const applyDetails = computed(() => userInfoStore.applyDetails);
const personalData = computed(() => userInfoStore.personalData);
const productParam = route.params.product;

// 子公司間資料運用同意條款
const agrPro1Flag = ref("");

// --- States ---
const openConsentForm1 = ref(false);
const openConsentForm2 = ref(false);
const openConsentForm3 = ref(false);
const isReadAndAgree1 = ref(true);
const isReadAndAgree2 = ref(true);
const isReadAndAgree3 = ref(true);
const selectedConsentOptions = ref([]);

const checkboxItems = ref([
  {
    key: "checkbox1",
    text: "我已詳閱並同意「金融控股公司暨各子公司間資料運用同意條款」、「聲明事項」、「元大銀行響應聯合國永續發展目標聲明事項」。",
    linkText:
      "「金融控股公司暨各子公司間資料運用同意條款」、「聲明事項」、「元大銀行響應聯合國永續發展目標聲明事項」",
    disabled: false,
    confirmed: false,
  },
  {
    key: "checkbox2",
    text: "我已詳閱並同意「元大銀行線上申辦金融服務約定條款」、「個資同意條款」。",
    linkText: "「元大銀行線上申辦金融服務約定條款」、「個資同意條款」",
    disabled: false,
    confirmed: false,
  },
  {
    key: "checkbox3",
    text: "我已詳閱並同意「資料共享同意書」。",
    linkText: "「資料共享同意書」",
    disabled: false,
    confirmed: false,
  },
  {
    key: "checkbox4",
    text: "我同意於核准前進行對保。",
    linkText: null,
    disabled: false,
    confirmed: true,
  },
  {
    key: "checkbox5",
    text: "我同意若未完成本次線上申請，貴行得基於本業務及行銷目的範圍內，以本次留存之手機號碼或電子郵件與我聯繫。",
    linkText: null,
    disabled: false,
    confirmed: true,
  },
]);

// --- Methods ---
/** 開啟同意書連結 */
const handleSelectedCheckbox = (checkbox) => {
  switch (checkbox.key) {
    case "checkbox1":
      openConsentForm1.value = true;
      break;
    case "checkbox2":
      openConsentForm2.value = true;
      break;
    case "checkbox3":
      openConsentForm3.value = true;
      break;
    default:
      console.log("Unknown checkbox selected");
  }
};

// 同意書1
const handleClose1 = () => {
  openConsentForm1.value = false;
};
const handleScrolledToBottom1 = () => {
  isReadAndAgree1.value = false;
};
const handleConfirm1 = () => {
  openConsentForm1.value = false;
  checkboxItems.value[0].confirmed = true;
  selectedConsentOptions.value = [
    ...selectedConsentOptions.value,
    checkboxItems.value[0],
  ];
};
const handleWhitoutScrollButton1 = () => {
  isReadAndAgree1.value = false;
};

// 同意書2
const handleClose2 = () => {
  openConsentForm2.value = false;
};
const handleScrolledToBottom2 = () => {
  isReadAndAgree2.value = false;
};
const handleConfirm2 = () => {
  openConsentForm2.value = false;
  checkboxItems.value[1].confirmed = true;
  selectedConsentOptions.value = [
    ...selectedConsentOptions.value,
    checkboxItems.value[1],
  ];
};
const handleWhitoutScrollButton2 = () => {
  isReadAndAgree2.value = false;
};

// 同意書3
const handleClose3 = () => {
  openConsentForm3.value = false;
};
const handleScrolledToBottom3 = () => {
  isReadAndAgree3.value = false;
};
const handleConfirm3 = () => {
  openConsentForm3.value = false;
  checkboxItems.value[2].confirmed = true;
  selectedConsentOptions.value = [
    ...selectedConsentOptions.value,
    checkboxItems.value[2],
  ];
};
const handleWhitoutScrollButton3 = () => {
  isReadAndAgree3.value = false;
};

/** KYC 四項提問 */
const toggleItems = [
  {
    key: "agrPro5",
    text: "申請人是否透過代辦業者至本行辦理貸款？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "agrPro6",
    text: "申請人除支付本行貸款契約書所載費用外，是否支付額外費用或報酬給任何人？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "agrPro7",
    text: "本次申貸本行人員是否勸誘或不當招攬以貸款投資、購買金融商品？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "agrPro8",
    text: "申請人本次申貸用途是否用於投資購置不動產？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
];

/** 檢查KYC 四項提問 */
const checkKycQuestions = () => {
  const qs = [
    applyDetails.value.agrPro5,
    applyDetails.value.agrPro6,
    applyDetails.value.agrPro7,
    applyDetails.value.agrPro8,
  ];
  let isAll_N = qs.every((flag) => flag === "N");
  return isAll_N; // 全為N = true
};

/** 錯誤驗證 */
const errors = reactive({
  consentOptions: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      checkboxItems.value.every((item) =>
        selectedConsentOptions.value.some(
          (selected) => selected.key === item.key
        )
      ),
  },
  agrPro5: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.agrPro5) || "請選擇",
  },
  agrPro6: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.agrPro6) || "請選擇",
  },
  agrPro7: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.agrPro7) || "請選擇",
  },
  agrPro8: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.agrPro8) || "請選擇",
  },
});

/** 檢核表單 */
const validateInputs = () => {
  Object.keys(errors).forEach((keyName) => {
    updateError(keyName);
  });

  // 有error進入下一步
  return Object.keys(errors).every((field) => errors[field].valid === true);
};

/** 更新錯誤訊息 */
const updateError = (keyName) => {
  const target = errors[keyName];

  if (target) {
    const validateResult = validateExecuter(target);
    target.type = validateResult.type;
    target.message = validateResult.message;
    target.valid = validateResult.valid;
  }
};

// 取今日日期(民國年月日)
const getNewROCDate = computed(() => {
  const date = new Date();
  const year = convertADtoROCYear(date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
});

const agrPro3Data = computed(() => {
  const isCreditLoanApply = productParam === "creditLoanApply";
  return {
    title: "資料共享同意書",
    content1: [
      "立同意書人",
      custInfo.value.name,
      isCreditLoanApply
        ? "(以下簡稱「本人」)因向元大商業銀行股份有限公司(以下簡稱「元大銀行」)申辦「元氣循環貸」信用貸款(以下簡稱「本貸款」)，謹此聲明已充分瞭解、知悉並同意如下事項："
        : "(以下簡稱「本人」) 因向元大商業銀行股份有限公司(以下簡稱「元大銀行」)申辦信用貸款(以下簡稱「本貸款」)，謹此聲明已充分瞭解、知悉並同意如下事項：",
    ],
    content2: isCreditLoanApply
      ? [
          "元大銀行為提升客戶向元大銀行申辦貸款之便利性，減少客戶重複填寫，或減省客戶因申辦本貸款應另提供元大銀行審核本貸款所需財力證明資料，及辨識風險、貸後管理等目的，將與元大證券股份有限公司(以下簡稱「元大證券」)依個人資料保護法及金融機構間資料共享指引相關規定，合作辦理客戶資料共享業務(以下簡稱「客戶資料共享」)。",
          "本人瞭解本人得自由選擇是否同意客戶資料共享，惟本人知悉若拒絕客戶資料共享，將無法申辦本貸款。",
          "本人已充分閱讀並理解前開事項，茲此同意元大銀行基於前述目的，得將本人身分證字號及出生年月日等身分檢核所需資料提供予元大證券作為身分檢核使用。本人並同意元大證券基於前述目的，得將本人於元大證券所開立證券交易帳戶已完成交割之最新「台股現股」庫存資料(包含市值及市值計算基準日)及每日最新之證券帳戶狀態，提供予元大銀行以供本貸款徵審評估及辨識風險、貸後管理相關作業使用。",
        ]
      : [
          "元大銀行為提升客戶向元大銀行申辦貸款之便利性，減少客戶重複填寫，或減省客戶因申辦本貸款應另提供元大銀行審核本貸款所需財力證明資料，以及為收入驗算、辨識風險及貸後管理等目的，將與元大證券股份有限公司(以下簡稱「元大證券」)依個人資料保護法及金融機構間資料共享指引相關規定，合作辦理客戶資料共享業務(以下簡稱「客戶資料共享」)。",
          "本人瞭解本人得自由選擇是否同意客戶資料共享，惟本人知悉若拒絕客戶資料共享，將無法申辦本貸款。",
          "本人已充分閱讀並理解前開事項，茲此同意元大銀行基於前述目的，得將本人身分證字號及出生年月日等身分檢核所需資料提供予元大證券作為身分檢核使用。本人並同意元大證券基於前述目的，得將本人於元大證券所開立證券交易帳戶已完成交割之最新「台股現股」庫存資料(包含市值及市值計算基準日)及每日最新之證券帳戶狀態，提供予元大銀行以供本貸款徵審評估、收入驗算、辨識風險及貸後管理相關作業使用。",
        ],
    content3: [
      "此致",
      "元大商業銀行股份有限公司、元大證券股份有限公司",
      "立同意書人：" + custInfo.value.name,
      "身分證統一編號：" + personalData.value.personalId,
      `中華民國${getNewROCDate.value}`,
    ],
  };
});

function joinAllContent([...contentList]) {
  let result = "";
  for (let content of [...contentList]) {
    result = result + content.join("");
  }
  // console.log(result);
  return result;
}

// 查主機客戶資料
const genkiInsertApplyData = () => {
  setGlobalLoading(true);
  const request = {
    custId: personalData.value.personalId,
    clientName: custInfo.value.name,
    birthday: custInfo.value.birthday.replace(/-/g, ""),
    mobileTel: personalData.value.useCifPhone
      ? custInfo.value.mobileNo
      : personalData.value.otherPhone,
    email: personalData.value.email,
    agrPro1: applyDetails.value.agrPro1,
    agrPro1Flag: agrPro1Flag.value === "radio1" ? "Y" : "N",
    agrPro2: applyDetails.value.agrPro2,
    agrPro3: applyDetails.value.agrPro3,
    agrPro4: applyDetails.value.agrPro4,
    agrPro5: applyDetails.value.agrPro5,
    agrPro6: applyDetails.value.agrPro6,
    agrPro7: applyDetails.value.agrPro7,
    agrPro8: applyDetails.value.agrPro8,
    agrPro9: applyDetails.value.agrPro9,
    agrProTitle3: agrPro3Data.value.title,
    agrProContent3: joinAllContent([
      agrPro3Data.value.content1,
      agrPro3Data.value.content2,
      agrPro3Data.value.content3,
    ]),
    agreeOrNot: "Y",
    authTermDate: getNewDay(),
    applyCaseNo: userInfoStore.applyDetails.applyCaseNo,
  };

  loanService
    .genkiInsertApplyData(request)
    .then((response) => {
      if (response.status !== 9999) {
        if (response.status === 200 && response.body?.applyCaseNo) {
          applyDetails.value.applyCaseNo = response.body.applyCaseNo;
          router.push({ name: "CreditLoanApply_DataInput1" });
          return;
        }
      }
      handleLoanErrorCode(response.body?.code, {
        verified: true,
        code: response.body?.code,
        msg: response.body?.message,
      });
    })
    .catch((error) => {
      handleLoanErrorCode(error.body?.code, {
        verified: true,
        code: error.body?.code,
        msg: error.body?.message,
      });
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

/** 上一步 */
const goBack = () => {
  resetAll();
  router.push({ name: "CreditLoanApply_Reservation" });
};

/** 下一步 */
const nextStep = () => {
  let isPass = checkKycQuestions();
  if (validateInputs()) {
    if (isPass) {
      applyDetails.value.agrPro1 = "Y";
      applyDetails.value.agrPro2 = "Y";
      applyDetails.value.agrPro3 = "Y";
      applyDetails.value.agrPro4 = "Y";
      applyDetails.value.agrPro9 = "Y";
      genkiInsertApplyData();
    } else {
      showLoanDialog({
        title: "貼心提醒",
        content: `請確認提問事項是否選擇正確。`,
        hideSpecialContact: true,
        buttonText2: "我知道了",
        buttonAction2: () => {
          // 關閉
        },
      });
    }
  }
};

onMounted(() => {
  const checkItemToSelected = [
    applyDetails.value.agrPro1 === "Y" && checkboxItems.value[0],
    applyDetails.value.agrPro2 === "Y" && checkboxItems.value[1],
    applyDetails.value.agrPro3 === "Y" && checkboxItems.value[2],
    applyDetails.value.agrPro4 === "Y" && checkboxItems.value[3],
    applyDetails.value.agrPro9 === "Y" && checkboxItems.value[4],
  ].filter(Boolean);

  selectedConsentOptions.value = [...checkItemToSelected];
});
</script>

<style scoped>
.content {
  color: var(--neutral-500-color);
  margin: 4px 0;
  text-align: left;
}

.icon {
  display: block;
  margin-right: 16px;
}

.info-container {
  align-items: start;
  display: flex;
}

.warning {
  color: var(--highlight-color);
}

.dialog-container {
  padding: 0 32px;
}

.button {
  max-width: 100%;
}

.dialog-footer {
  padding: 0 32px;
}
</style>
