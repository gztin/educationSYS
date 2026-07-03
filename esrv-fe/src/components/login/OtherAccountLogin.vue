<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">元大銀行新戶登入</div>
    </div>
    <div v-if="!isPhone" class="heading-h5">
      <div class="item-group-4">
        <div class="heading-h6">選擇你的金融驗證方式</div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="typeInfo.accountType"
            type="single"
            :required="true"
            :options="toggleGroupList"
            @update:model-value="toggleUpdate(typeInfo.accountType)"
          />
        </div>
      </div>
    </div>
    <div v-if="!isPhone" class="divider"></div>
    <div v-if="typeInfo.accountType === 'a'" class="heading-h5">
      請輸入您於他行開立之臺幣存款帳號與本人手機號碼進行驗證
    </div>
    <div v-if="typeInfo.accountType === 'b'" class="heading-h5">
      驗證前，請先
      <a
        class="link-text"
        href="https://superatm.tw/jwss/superatmqa/page05.htm"
        target="_blank"
        rel="noopener noreferrer"
      >
        點擊連結
      </a>
      下載最新版元件
    </div>

    <div class="item-group-24">
      <FieldInput
        title="身分證字號"
        placeholder="請輸入"
        :type="errors.custId.type"
        :message="errors.custId.message"
        inputType="text"
        v-model="userInfo.custIdMask"
        @focus="handleIDFocus"
        @input="custIdHandler"
        @onBlur="maskCustId"
        @clear="handleIDClear"
      />
      <Dropdown
        v-if="typeInfo.accountType === 'a'"
        title="銀行代碼"
        placeholder="請選擇"
        :options="getBankList()"
        :type="errors_a.bankCode.type"
        :message="errors_a.bankCode.message"
        :filter="true"
        v-model="userInfo.bankCode"
        @update:modelValue="updateBankCode"
      />
      <div v-if="typeInfo.accountType === 'a'" class="item-group-4">
        <FieldInput
          title="存款帳號"
          placeholder="請輸入存款帳號"
          :type="errors_a.bankAccount.type"
          :message="errors_a.bankAccount.message"
          v-model="userInfo.bankAccount"
          maxLength="14"
          inputmode="numeric"
          @onBlur="pad0()"
        />
        <div class="paragraph-body2">
          <span>限輸入臨櫃開立之存款帳號</span>
        </div>
      </div>
      <FieldInput
        v-if="typeInfo.accountType === 'b'"
        v-model="userInfo.birthDay"
        title="出生年月日"
        placeholder="民國年月日(例:0800101)"
        :type="errors_b.birthDay.type"
        :message="errors_b.birthDay.message"
        maxLength="7"
        inputmode="numeric"
        @onBlur="blurHandler"
      />
      <FieldInput
        v-if="typeInfo.accountType === 'b'"
        v-model="userInfo.registrationDate"
        title="身分證發證日期"
        placeholder="民國年月日(例:0800101)"
        :type="errors_b.registrationDate.type"
        :message="errors_b.registrationDate.message"
        maxLength="7"
        inputmode="numeric"
        @onBlur="transNumber('registrationDate')"
      />
      <div v-if="typeInfo.accountType === 'b'">
        <div class="item-group-landscape">
          <Dropdown
            title="發證地點"
            placeholder="請選擇地點"
            :type="errors_b.registrationPlace.type"
            :message="errors_b.registrationPlace.message"
            :options="getIssuingCityList()"
            v-model="userInfo.registrationPlace"
            @update:modelValue="updateRegistrationPlace"
          />
          <Dropdown
            title="補換發狀態"
            placeholder="請選擇狀態"
            :type="errors_b.idStatus.type"
            :message="errors_b.idStatus.message"
            :options="getIdCardStatusList()"
            v-model="userInfo.idStatus"
            @update:modelValue="updateIdStatus"
          />
        </div>
      </div>
      <FieldInput
        v-model="userInfo.mobileNo"
        title="手機號碼"
        placeholder="請輸入手機號碼"
        :type="errors.mobileNo.type"
        :message="errors.mobileNo.message"
        maxLength="10"
        inputmode="numeric"
        @onBlur="transNumber('mobileNo')"
      />

      <Checkbox
        v-if="typeInfo.accountType === 'a'"
        v-model="checkbox_a.selectedOptions"
        :options="checkbox_a.checkboxList"
        :showError="!errors_a.checkbox.valid"
        :keepBlack="true"
        @link-clicked="handleSelectedCheckbox"
      />
      <Checkbox
        v-if="typeInfo.accountType === 'b'"
        v-model="checkbox_b.selectedOptions"
        :options="checkbox_b.checkboxList"
        :showError="!errors_b.checkbox.valid"
        :keepBlack="true"
        @link-clicked="handleSelectedCheckbox"
      />
    </div>
    <div v-if="typeInfo.accountType === 'b'" class="divider"></div>
    <div v-if="typeInfo.accountType === 'b'" class="item-group-24 warning-text">
      請將自然人憑證插入讀卡機，點選下一步進行驗證
    </div>
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">選擇其他方式</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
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
        <component :is="currentDialog"></component>
      </template>
    </ConsentDialog>
  </teleport>
</template>

<script setup>
import { reactive, onMounted, inject, ref, watch, computed } from "vue";

import userService from "@/apis/user";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import Dropdown from "@/components/Dropdown.vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { useStorage } from "@/utils/useStorage";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useConstantsStore } from "@/stores/constantsStore";
import Private from "@/components/consent/Private.vue";
import {
  isEmpty,
  validateInputs,
  updateError,
  clearErrors,
} from "@/utils/helperUtils";
import {
  ensureInit,
  DetectGPKICard,
  GPKISignData,
  getGPKIErrCode,
  getGPKIErrDesc,
} from "@/utils/cardReader/GPKICtrl";
import { formatNumber, formatIDMask, formatIDInput } from "@/utils/formatUtils";
import {
  isPastRocDate,
  isValidRocDate,
  isValidIDorRCNumber,
} from "@/utils/verificationUtils";
// import { isPastRocDate, isValidRocDate } from "@/utils/verificationUtils";

const props = defineProps({
  custId: {
    type: String,
    required: false,
  },
  loginType: {
    type: String,
    required: true,
  },
});
const emit = defineEmits([
  // 驗證成功事件，回傳 body 丟給父層
  "verified",
]);
const { setGlobalLoading } = useGlobalStore();
const { setSession } = useStorage();
const { showDialog } = useConfirmPopupStore();
const {
  getBankList,
  getFetchBankList,
  getIssuingCityList,
  getIdCardStatusList,
} = useConstantsStore();
const mq = window.matchMedia("(max-width: 1024px)");
const isPhone = ref(mq.matches);
const userStore = useLoginInfoStore();
const confirmPopupStore = useConfirmPopupStore();
const userInfo = userStore.userInfo;
const typeInfo = userStore.typeInfo;
const router = useRouter();

typeInfo.accountType = "a";
onMounted(() => {
  toggleGroupList.value = [
    { value: "a", label: "銀行帳戶" },
    { value: "b", label: "自然人憑證" },
  ];
});
const toggleGroupList = ref([]);

watch(
  () => typeInfo.accountType,
  () => {
    if (typeInfo.accountType) {
      userInfo.accountTitle = toggleGroupList.value.find(
        (item) => item.value === typeInfo.accountType
      ).label;
    } else {
      userInfo.accountTitle = "";
    }
  }
);

const toggleUpdate = () => {
  userStore.resetUserInfo();
  if (typeInfo.accountType === "a") {
    checkbox_a.selectedOptions = [];
    checkbox_a.checkboxList.forEach((keyName) => {
      keyName.confirmed = false;
    });
  } else if (typeInfo.accountType === "b") {
    checkbox_b.selectedOptions = [];
    checkbox_b.checkboxList.forEach((keyName) => {
      keyName.confirmed = false;
    });
  }

  clearErrors(errors);
  clearErrors(errors_a);
  clearErrors(errors_b);
};
const handleIDFocus = () => {
  userInfo.custIdMask = userInfo.custId;
};
const maskCustId = () => {
  userInfo.custIdMask = formatIDMask(userInfo.custId.toUpperCase());
  updateError(errors, "custId");
};
const custIdHandler = (e) => {
  const inputValue = e.target.value;
  const formatted = formatIDInput(inputValue);
  userInfo.custId = formatted;
  userInfo.custIdMask = formatted;
};
const handleIDClear = () => {
  userInfo.custIdMask = "";
  userInfo.custId = "";
  updateError(errors, "custId");
};
const blurHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) {
    rawData = "0" + rawData;
  }
  userInfo.birthDay = rawData;
  // updateError(errors_b, "birthDay");
  transNumber("birthDay");
};
const pad0 = () => {
  if (userInfo.bankAccount.length < 14 && userInfo.bankAccount.length > 0) {
    userInfo.bankAccount = userInfo.bankAccount.padStart(14, "0");
  }
  transNumber("bankAccount");
};
const goBack = () => {
  router.push({ name: props.loginType });
};
const saveData = inject("saveData", () => {});

onMounted(async () => {
  await getFetchBankList();
  // 初始值元大銀行
  // userInfo.bankCode = getBankList().find((item) => item.value === "806");
});

const checkbox_a = reactive({
  selectedOptions: [],
  checkboxList: [
    {
      key: "checkbox01",
      text: "我同意元大銀行於本人線上申辦業務之目的範圍內得透過財金資訊股份有限公司「跨行金融帳戶資訊核驗」平台驗證資料。",
      linkText: null,
      confirmed: false,
      required: true,
    },
    {
      key: "checkbox02",
      text: "我已閱讀並同意",
      linkText: "隱私權保護聲明",
      confirmed: false,
      required: true,
    },
  ],
});
const checkbox_b = reactive({
  selectedOptions: [],
  checkboxList: [
    {
      key: "checkbox01",
      text: "我同意元大銀行於本人線上申辦業務之目的範圍內得透過內政部「自然人憑證系統」驗證資料。",
      linkText: null,
      confirmed: false,
      required: true,
    },
    {
      key: "checkbox02",
      text: "我已閱讀並同意",
      linkText: "隱私權保護聲明",
      confirmed: false,
      required: true,
    },
  ],
});

const errors = reactive({
  custId: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.custId) || "請輸入身分證字號",
      () => validatePersonalId(),
    ],
  },
  mobileNo: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(userInfo.mobileNo) || "請輸入手機號碼"],
  },
});

const errors_a = reactive({
  bankCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.bankCode?.code) || "請選擇銀行代碼",
      () => userInfo.bankCode?.code !== "806" || "本行帳戶請使用元大帳號登入",
    ],
  },
  bankAccount: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(userInfo.bankAccount) || "請輸入存款帳號"],
  },
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      // 如果有選單，就驗證每個都要勾選，沒有就直接通過
      (checkbox_a.checkboxList || []).every(
        (item) => !item.required || item.confirmed
      ),
  },
});

const errors_b = reactive({
  birthDay: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.birthDay) || "請輸入出生年月日",
      () => userInfo.birthDay.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(userInfo.birthDay) || "請輸入正確的日期格式",
      () => isPastRocDate(userInfo.birthDay) || "出生年月日不可大於今天",
    ],
  },
  registrationDate: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.registrationDate) || "請輸入身分證發證日期",
      () => userInfo.registrationDate.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(userInfo.registrationDate) || "請輸入正確的日期格式",
      () =>
        isPastRocDate(userInfo.registrationDate) ||
        "身分證發證日期不可大於今天",
    ],
  },
  registrationPlace: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(userInfo.registrationPlace) || "請選擇發證地點"],
  },
  idStatus: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(userInfo.idStatus) || "請選擇補換發狀態"],
  },
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      // 如果有選單，就驗證每個都要勾選，沒有就直接通過
      (checkbox_b.checkboxList || []).every(
        (item) => !item.required || item.confirmed
      ),
  },
});

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.type = checkbox.key;
  dialog.value.open = true;
  dialog.value.isPdf = false;
};

const consentDialogRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false, // 判斷是否 loadPdf
  btn: [], // {type :"close會回傳的值", text :"按鈕名稱", }
  type: "",
  agreeBtn: {},
};

const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};
const currentDialog = computed(() => {
  return dialogComponents[dialog.value.type];
});
const dialogComponents = {
  checkbox02: Private,
};
const closeDialog = async (type) => {
  if (typeInfo.accountType === "a") {
    // 如果同意就打勾
    if (type.status === "Y") {
      // 先找到要打勾的項目
      const item = checkbox_a.checkboxList.find(
        (i) => i.key === dialog.value.type
      );

      // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
      if (item && !item.confirmed) {
        item.confirmed = true;
        checkbox_a.selectedOptions = [...checkbox_a.selectedOptions, item];
      }
    }
  } else if (typeInfo.accountType === "b") {
    // 如果同意就打勾
    if (type.status === "Y") {
      // 先找到要打勾的項目
      const item = checkbox_b.checkboxList.find(
        (i) => i.key === dialog.value.type
      );

      // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
      if (item && !item.confirmed) {
        item.confirmed = true;
        checkbox_b.selectedOptions = [...checkbox_b.selectedOptions, item];
      }
    }
  }
  resetDialog();
};
const transNumber = (type) => {
  userInfo[type] = formatNumber(userInfo[type]);
  switch (type) {
    case "mobileNo":
      updateError(errors, type);
      break;
    case "bankAccount":
      updateError(errors_a, type);
      break;
    case "birthDay":
      updateError(errors_b, type);
      break;
    case "registrationDate":
      updateError(errors_b, type);
      break;
  }
};

const nextStep = () => {
  if (
    typeInfo.accountType === "a" &&
    validateInputs(Object.assign(errors, errors_a))
  ) {
    getCustData();
  } else if (
    typeInfo.accountType === "b" &&
    validateInputs(Object.assign(errors, errors_b))
  ) {
    verifyNID();
  } else {
    console.log("errors", Object.assign(errors, errors_a, errors_b));
  }
};
//他行帳戶驗證
const getCustData = async () => {
  const request = {
    custId: userInfo.custId,
  };

  try {
    const response = await userService.getCustData(request);
    if (response.status === 200) {
      const userData = {
        custId: response.body.custId,
        hasCif: response.body.hasCif,
        maskMobileNo: response.body.maskMobileNo,
        mobileNo: response.body.mobileNo,
        birthDay: response.body.birthDay,
      };
      userStore.setUserInfo(userData);
      if (response.body.hasCif === "Y") {
        checkBank();
      }
    } else {
      const message =
        response.body?.message ??
        "帳戶資料不符，請改以其他帳戶驗證。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。";
      const code = response.body?.code ? "(" + response.body.code + ")" : "";
      showDialog({
        title: "貼心提醒",
        content: message + code,
        hideSpecialContact: true,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
    }
  } catch (error) {
    console.error("Error fetching date:", error);
  } finally {
    setGlobalLoading(false);
  }
};
// 身分證字號驗證
const validatePersonalId = () => {
  let errorStr = isValidIDorRCNumber(userInfo.custId, 1);
  return errorStr.length ? errorStr : true;
};

const updateBankCode = () => {
  updateError(errors_a, "bankCode");
};
const updateRegistrationPlace = () => {
  updateError(errors_b, "registrationPlace");
};
const updateIdStatus = () => {
  updateError(errors_b, "idStatus");
};

/**
 * 驗證銀行帳號
 */
const checkBank = async () => {
  setGlobalLoading(true);
  let bankAccount = userInfo.bankAccount;
  if (userInfo.bankAccount.length < 14) {
    bankAccount = userInfo.bankAccount.padStart(14, "0");
  }
  const request = {
    rules: ["BANK"],
    payload: {
      custId: userInfo.custId,
      bankNo: userInfo.bankCode.value,
      account: bankAccount,
      mobile: userInfo.mobileNo,
    },
  };
  try {
    const response = await userService.validCustByItems(request);
    if (response.status === 200) {
      //加取token
      setSession("token", response.body.token);
      const authType = userInfo.bankCode.value === "806" ? "4" : "5";
      saveData(authType, {
        vbankBankno: userInfo?.bankCode?.value,
        vbankAccount: userInfo?.bankAccount,
      });
      emit("verified");
    }
  } catch (error) {
    console.error("Error fetching bank data:", error);
  } finally {
    setGlobalLoading(false);
  }
};

// 自然人憑證+銀行帳戶驗證
const verifyNID = async () => {
  try {
    // Step 1: 初始化自然人憑證元件
    ensureInit();

    // Step 2: 偵測卡片是否插入
    const cardType = DetectGPKICard(); // eslint-disable-line

    // Step 3: 執行簽章
    const signedData = await GPKISignData(userInfo.custId); // 或 userInfo.value.custId

    // 檢查簽章是否成功
    if (!signedData) {
      showAlert("自然人憑證PIN碼錯誤，請重新輸入");
      return;
    }

    // Step 4: 檢查是否有錯誤
    const errCode = getGPKIErrCode();

    if (errCode !== 0) {
      const errMsg = getGPKIErrDesc(errCode);
      showAlert(errMsg || `簽章錯誤 (錯誤代碼: ${errCode})`);
      return;
    }

    // Step 5: 送出 API 檢核
    await checkNID(signedData);
  } catch (error) {
    console.error("GPKI 驗證錯誤：", error);
    showAlert(error?.message || "自然人憑證驗證過程發生錯誤，請重新嘗試");
  }
};

/**
 * 打 api 驗證自然人憑證
 * @param {自然人憑證簽章} signedDataB64
 */
const checkNID = async (signedDataB64) => {
  setGlobalLoading(true);
  const request = {
    rules: ["CDC"],
    payload: {
      custId: userInfo.custId,
      signedDataB64,
    },
  };
  try {
    const response = await userService.validCustByItems(request);
    if (response.status === 200) {
      checkBank();
    } else {
      // API 回應錯誤
      const message = response.body?.message || "自然人憑證驗證失敗";
      const code = response.body?.code ? ` (${response.body.code})` : "";
      showAlert(message + code);
    }
  } catch (error) {
    console.error("Error fetching NID data:", error);
    showAlert(error?.message || "自然人憑證驗證發生網路錯誤，請重新嘗試");
  } finally {
    setGlobalLoading(false);
  }
};
function showAlert(message) {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: message || "回傳資料有誤",
    cancelAble: false,
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
}
</script>

<style scoped>
.warning-text {
  display: flex;
  align-items: center;
  color: var(--highlight-color);
  font-weight: bold;
}
.paragraph-body2 {
  color: var(--neutral-500-color);
}
.link-text {
  color: var(--primary-color);
  font-weight: 500;
  text-decoration: none;
  pointer-events: auto;
}

.link-text:hover {
  text-decoration: underline;
}
</style>
