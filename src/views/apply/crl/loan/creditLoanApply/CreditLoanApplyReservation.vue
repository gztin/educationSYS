<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">{{ loanTitle }}</div>
      </div>
      <div class="heading-h5">請準備好</div>
      <div class="info-container">
        <div>
          <img
            src="@/assets/images/account/idcard.svg"
            alt="id card icon"
            class="icon"
          />
        </div>
        <div>
          <div class="heading-h6">身分證</div>
          <div class="paragraph-body1 content">
            證件需為彩色、清晰可辨且有照片
          </div>
        </div>
      </div>
      <div class="info-container">
        <div>
          <img
            src="@/assets/images/account/phone.svg"
            alt="phone icon"
            class="icon"
          />
        </div>
        <div>
          <div class="heading-h6">可收驗證碼的手機</div>
          <div class="paragraph-body1 content">身分核驗需接收簡訊驗證碼</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="item-group-20">
        <FieldInput
          title="身分證字號"
          placeholder="請輸入身分證字號"
          v-model="data.personalIdMask"
          maxLength="10"
          :type="errors.personalId.type"
          :message="errors.personalId.message"
          @focus="handleIDFocus"
          @input="handleInput"
          @onBlur="handleIDBlur"
          @clear="handleIDClear"
        />
        <DateTextInput
          title="出生年月日"
          placeholder="YYYY/MM/DD"
          v-model="data.birthdayFull"
          :type="errors.birthdayFull.type"
          :message="errors.birthdayFull.message"
        />
      </div>
    </div>

    <Checkbox
      v-model="selectedConsentOptions"
      :options="checkboxItems"
      :showError="!errors.consentOptions.valid"
      :keepBlack="true"
      @link-clicked="handleSelectedCheckbox"
    />

    <!-- <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
    </div> -->
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">下一步</Button>
      </div>
    </div>
  </div>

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
        <component v-else :is="currentDialog"></component>
      </template>
    </ConsentDialog>
  </teleport>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import DateTextInput from "@/components/DateTextInput.vue";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import CreditLoanApply4 from "@/components/consent/CreditLoanApply4.vue";
import loanService from "@/apis/loan.js";
import esrvService from "@/apis/esrv.js";
import loadPdf, { closePdf } from "@/utils/pdfUtils";
import { isProduction } from "@/utils/commonUtils";

import { useGlobalStore } from "@/stores/globalStore";

import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useStorage } from "@/utils/useStorage";
import { isValidDate, isValidIDorRCNumber } from "@/utils/verificationUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { formatIDInput, formatIDMask } from "@/utils/formatUtils";

onMounted(async () => {
  setGlobalLoading(true);
  try {
    await Promise.all([getNibFile(), checkPausePeriod()]);
  } catch (e) {
    console.error("onMountedError:", e);
  } finally {
    setGlobalLoading(false);
  }
});

const { setGlobalLoading } = useGlobalStore();

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode } = loanPopupStore;

const userInfoStore = useUserInfoStore();
const { setCustInfo, setPersonalData } = userInfoStore;

const route = useRoute();
const router = useRouter();
const { setSession } = useStorage();
const personalData = computed(() => userInfoStore.personalData);

userInfoStore.applyDetails.saleseId = route.query?.empid
  ? route.query?.empid.padStart(7, "0")
  : "";
userInfoStore.applyDetails.recommender = route.query?.Recommender
  ? route.query?.Recommender.padStart(7, "0")
  : "";

const productParam = route.params.product;
const loanTitle = computed(() =>
  productParam === "creditLoanApply"
    ? "元氣循環貸線上申請"
    : "元氣馬上貸線上申請"
);

// States
const data = ref({
  personalId: "",
  personalIdMask: "",
  birthdayFull: "",
});
const selectedConsentOptions = ref([]);

const checkboxItems = ref([
  {
    key: "PDFCRL01",
    text: "我已詳閱並同意「元大銀行蒐集個人資料應告知事項」。",
    linkText: "「元大銀行蒐集個人資料應告知事項」",
    required: true,
    confirmed: false,
  },
  {
    key: productParam === "creditLoanApply" ? "PDFCRL03" : "PDFCRL02",
    text: "契約內容本人已於5天前詳細審閱並充分了解，同意所列各項條款。",
    linkText: "預覽契約書",
    required: true,
    confirmed: false,
  },
]);

const errors = reactive({
  personalId: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(data.value.personalId) || "請輸入身分證",
      () => validatePersonalId(),
    ],
  },
  birthdayFull: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(data.value.birthdayFull) || "請輸入出生年月日",
      () => data.value.birthdayFull.length === 10 || "請輸入正確的日期長度",
      () => isValidDate(data.value.birthdayFull) || "請輸入正確的日期格式",
    ],
  },
  consentOptions: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      checkboxItems.value.every((item) => !item.required || item.confirmed),
  },
});

// #region -------- onMounted helpers --------
const getNibFile = async () => {
  try {
    const fileKeys =
      productParam === "creditLoanApply"
        ? ["PDFCRL01", "PDFCRL03"]
        : ["PDFCRL01", "PDFCRL02"];

    const request = { fileKeys };
    const response = await esrvService.getNibFile(request);
    if (response.status !== 200) {
      throw new Error(`${response.body.message}(${response.body.code})`);
    }
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : JSON.stringify(error);
    throw new Error(`getNibFile: ${msg}`);
  }
};

const checkPausePeriod = async () => {
  const switchKey =
    productParam === "creditLoanApply"
      ? "genkiRev_pausePriod"
      : "genkiInst_pausePriod";
  const relationSwitchKey = "Loan_Relation_Open";
  const request = { payload: [switchKey, relationSwitchKey] };
  const res = await esrvService.getSwitch(request);

  if (res.status === 200) {
    // 判斷是否啟用填寫同一關係人資料表
    const relationSwitchValue = res.body?.[relationSwitchKey];
    setPersonalData({
      relationFlag: relationSwitchValue === "Y",
    });

    // 沒有設定維護時間，直接返回
    if (!res.body?.[switchKey]) return;

    const pausePeriod = res.body[switchKey];
    const [startStr, endStr] = pausePeriod.split("-");

    const parseToTaiwanDate = (str) => {
      const year = str.slice(0, 4);
      const month = str.slice(4, 6);
      const day = str.slice(6, 8);
      const hour = str.slice(8, 10);
      const minute = str.slice(10, 12);
      return new Date(`${year}-${month}-${day}T${hour}:${minute}:00+08:00`);
    };

    const startTime = parseToTaiwanDate(startStr);
    const endTime = parseToTaiwanDate(endStr);
    const nowTaiwan = new Date(
      new Date().toLocaleString("en-US", { timeZone: "Asia/Taipei" })
    );

    if (nowTaiwan >= startTime && nowTaiwan <= endTime) {
      const confirmPopupStore = useConfirmPopupStore();
      confirmPopupStore.showDialog({
        title: "很抱歉",
        content: "系統維護中，請詳本行官網公告。",
        cancelAble: false,
        buttonText1: "前往察看",
        buttonText2: "我知道了",
        buttonAction1: () => {
          window.open(
            "https://www.education.example.com/bank/bulletin/latestNews/list.do",
            "_blank"
          );
          router.push({ name: "LoanHomepage" });
        },
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
    }
  }
};
//#endregion

// #region -------- 身分證 --------
const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  data.value.personalId = formatted;
  data.value.personalIdMask = formatted;

  updateError(errors, "personalId");
};

const handleIDFocus = () => {
  data.value.personalIdMask = data.value.personalId;
};

const handleIDBlur = () => {
  data.value.personalIdMask = formatIDMask(data.value.personalId);
};

const handleIDClear = () => {
  data.value.personalIdMask = "";
  data.value.personalId = "";
  updateError(errors, "personalId");
};

// 身分證字號驗證
const validatePersonalId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(data.value.personalId, 1);

  return errorStr.length ? errorStr : true;
};
//#endregion

// #region -------- Dialog --------
const consentDialogRef = ref(null);
const pdfRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false,
  btn: [],
  key: "",
  data: {},
};
const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};

const dialogComponents = {
  checkbox1: CreditLoanApply4,
};

const currentDialog = computed(() => dialogComponents[dialog.value.key]);

const oringin_dialogPdfs = {
  PDFCRL01: () => import("@/assets/pdf/Personal_Information.pdf"),
  PDFCRL03: () =>
    import("@/assets/pdf/Personal_Credit_Loan_ContractV11404.pdf"),
  PDFCRL02: () =>
    import("@/assets/pdf/Personal_CreditInstallment_Loan_ContractV11404.pdf"),
};
const dialogPdfs = ref({
  PDFCRL01: {},
  PDFCRL02: {},
  PDFCRL03: {},
});

/** 開啟同意書連結 */
const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;

  if (!checkbox.key.startsWith("checkbox")) {
    // PDF 類型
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
      const src = pdfModule.default;
      await loadPdf(src, pdfRef);
      consentDialogRef.value?.checkScroll();
    } finally {
      setGlobalLoading(false);
    }
  }
};

const closeDialog = async (dialogObj) => {
  if (dialogObj.status === "Y") {
    const item = checkboxItems.value.find((i) => i.key === dialog.value.key);
    if (item && !item.confirmed) {
      item.confirmed = true;
      selectedConsentOptions.value = [...selectedConsentOptions.value, item];
    }
  }

  await closePdf(pdfRef);
  resetDialog();
};
//#endregion

// 帳號驗證
const verifyNCLUser = () => {
  setGlobalLoading(true);
  const data = {
    custId: personalData.value.personalId,
    birthday: personalData.value.birthday,
    prdCode: productParam === "creditLoanApply" ? "6C" : "6D",
  };
  loanService
    .verifyNCLUser(data)
    .then((response) => {
      if (response.status !== 9999) {
        setPersonalData({
          maskMobileNo: response.body.mobile,
          email: response.body.email,
        });
        setCustInfo({ hascif: "Y" });
        setSession("id", personalData.value.personalId);
        router.push({ name: "CreditLoanApply_PhoneOTP" });
      } else {
        handleLoanErrorCode(response.body?.code);
      }
    })
    .catch((error) => {
      // console.error('Error fetching users:', error);
      handleLoanErrorCode(error?.body?.code);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

// // 回首頁
// const goToHome = () => {
//   router.push({ name: "LoanHomepage" });
// };

// 下一步
const nextStep = async () => {
  const formValid = validateInputs(errors);

  if (!formValid) {
    await nextTick();
    scrollToFirstError();
  } else {
    setPersonalData({
      personalId: data.value.personalId,
      birthday: data.value.birthdayFull,
    });
    setPersonalData({
      birthYear: parseInt(data.value.birthdayFull.slice(0, 4)) - 1911,
      birthMonth: data.value.birthdayFull.slice(5, 7),
      birthDay: data.value.birthdayFull.slice(8, 10),
    });
    // router.push({ name: "CreditLoanApply_PhoneOTP" });
    verifyNCLUser();
  }
};

watch(
  () => [data.value.birthdayFull],
  () => updateError(errors, "birthdayFull")
);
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
