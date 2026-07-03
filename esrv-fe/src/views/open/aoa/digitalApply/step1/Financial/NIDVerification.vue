<template>
  <div class="item-group-24">
    <div class="heading-h5">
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
    <FieldInput
      title="身分證換發日期"
      placeholder="民國年月日(例:0800101)"
      v-model="custInfo.idChangeDate"
      :type="errors.idChangeDate.type"
      :message="errors.idChangeDate.message"
      maxLength="7"
      inputmode="numeric"
      @input="transNumber('idChangeDate')"
      @onBlur="blurHandler"
    />
    <Dropdown
      title="銀行代碼"
      placeholder="請輸入銀行代碼/名稱"
      :options="getBankList()"
      :type="errors.NIDbankCode.type"
      :message="errors.NIDbankCode.message"
      v-model="custInfo.NIDbankCode"
      :filter="true"
      @update:modelValue="updateError(errors, 'NIDbankCode')"
    />
    <div class="item-group-4">
      <FieldInput
        title="銀行帳號"
        placeholder="請輸入存款帳號"
        :type="errors.NIDbankAccount.type"
        :message="errors.NIDbankAccount.message"
        v-model="custInfo.NIDbankAccount"
        maxLength="16"
        inputmode="numeric"
        @input="transNumber('NIDbankAccount')"
      />
      <div class="paragraph-body2">
        <span>限輸入臨櫃開立之存款帳號</span>
      </div>
    </div>
    <Checkbox
      v-model="checkbox.selectedOptions"
      :options="checkbox.checkboxList"
      :showError="!errors.checkbox.valid"
      :keepBlack="true"
    />
  </div>
  <div class="item-group-24 warning-text">
    請將自然人憑證插入讀卡機，點選下一步進行驗證
  </div>
  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button outlined @click="goPrev">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>
<script setup>
import { reactive, inject, onMounted } from "vue";

import userService from "@/apis/user";

import { useGlobalStore } from "@/stores/globalStore";
// import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

import {
  isEmpty,
  validateInputs,
  updateError,
  clearError,
} from "@/utils/helperUtils";
import {
  ensureInit,
  DetectGPKICard,
  GPKISignData,
  getGPKIErrCode,
  getGPKIErrDesc,
} from "@/utils/cardReader/GPKICtrl";
import { isValidRocDate } from "@/utils/verificationUtils";
import { formatNumber } from "@/utils/formatUtils";

// const { showDialog } = useConfirmPopupStore();

const { setGlobalLoading } = useGlobalStore();
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const { getBankList, getFetchBankList } = useConstantsStore();

const userInfo = userVerificationStore.userInfo;
const custInfo = userVerificationStore.custInfo;

const goPrev = inject("goPrev", () => {});
const saveData = inject("saveData", () => {});

onMounted(async () => {
  await getFetchBankList();
  // 初始值元大銀行
  custInfo.NIDbankCode = getBankList().find((item) => item.code === "806");
});
const checkbox = reactive({
  selectedOptions: [],
  checkboxList: [
    {
      key: "checkbox01",
      text: "我同意元大銀行於本人開立「數位存款帳戶」業務之目的範圍內得透過財金資訊股份有限公司「跨行金融帳戶資訊核驗」平臺驗證資料。",
      linkText: null,
      confirmed: false,
      required: true,
    },
  ],
});

const errors = reactive({
  idChangeDate: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(custInfo.idChangeDate) || "請輸入身分證換發日期",
      () => custInfo.idChangeDate.length === 7 || "請輸入正確的民國年月日長度",
      () =>
        isValidRocDate(custInfo.idChangeDate) || "請輸入正確的民國年月日格式",
    ],
  },
  NIDbankCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(custInfo.NIDbankCode) || "請選擇銀行代碼",
  },
  NIDbankAccount: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(custInfo.NIDbankAccount) || "請輸入存款帳號"],
  },
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      (checkbox.checkboxList || []).every(
        (item) => !item.required || item.confirmed
      ),
  },
});

const transNumber = (type) => {
  const maxLengthMap = {
    idChangeDate: 7,
    NIDbankAccount: 16,
  };
  const maxLength = maxLengthMap[type] || 20;
  custInfo[type] = formatNumber(custInfo[type]).slice(0, maxLength);

  type === "idChangeDate"
    ? clearError(errors, type)
    : updateError(errors, type);
};

const blurHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) {
    rawData = "0" + rawData;
  }

  custInfo.idChangeDate = rawData;
  updateError(errors, "idChangeDate");
};

const nextStep = () => {
  if (validateInputs(errors)) {
    verifyNID();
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
    const signedData = await GPKISignData(custInfo.custId); // 或 userInfo.value.custId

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
  const config = { meta: { isErrorHandle: true } };

  try {
    const response = await userService.validCustByItems(request, config);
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

/**
 * 驗證銀行帳號
 */
const checkBank = async () => {
  setGlobalLoading(true);
  let NIDbankAccount = custInfo.NIDbankAccount;
  if (custInfo.NIDbankAccount.length < 14) {
    NIDbankAccount = custInfo.NIDbankAccount.padStart(14, "0");
  }
  const request = {
    rules: ["BANK"],
    payload: {
      custId: userInfo.custId,
      bankNo: custInfo.NIDbankCode.value,
      account: NIDbankAccount,
      mobile: custInfo.mobileNo,
    },
  };
  const config = { meta: { isErrorHandle: true } };

  try {
    const response = await userService.validCustByItems(request, config);
    if (response.status === 200) {
      saveData("1");
    } else {
      // API 回應錯誤
      const message = response.body?.message || "銀行帳號驗證失敗";
      const code = response.body?.code ? ` (${response.body.code})` : "";
      showAlert(message + code);
    }
  } catch (error) {
    console.error("Error fetching bank data:", error);
    showAlert("銀行帳號驗證發生網路錯誤，請重新嘗試");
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
