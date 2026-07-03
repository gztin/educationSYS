<template>
  <div class="item-group-24">
    <Dropdown
      title="銀行代碼"
      placeholder="請輸入銀行代碼/名稱"
      :options="getBankList()"
      :type="errors.bankCode.type"
      :message="errors.bankCode.message"
      :filter="true"
      v-model="custInfo.bankCode"
      @update:modelValue="updateError(errors, 'bankCode')"
    />
    <div class="item-group-4">
      <FieldInput
        title="銀行帳號"
        placeholder="請輸入存款帳號"
        :type="errors.bankAccount.type"
        :message="errors.bankAccount.message"
        v-model="custInfo.bankAccount"
        maxLength="16"
        inputmode="numeric"
        @input="transNumber('bankAccount')"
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

  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button outlined @click="goPrev">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { reactive, onMounted, inject } from "vue";

import userService from "@/apis/user";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConstantsStore } from "@/stores/constantsStore";

import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
import { formatNumber } from "@/utils/formatUtils";

const { setGlobalLoading } = useGlobalStore();
const { getBankList, getFetchBankList } = useConstantsStore();
const userVerificationStore = useUserVerificationStore();

const userInfo = userVerificationStore.userInfo;
const custInfo = userVerificationStore.custInfo;

const goPrev = inject("goPrev", () => {});
const saveData = inject("saveData", () => {});

onMounted(async () => {
  await getFetchBankList();
  // 初始值元大銀行
  custInfo.bankCode = getBankList().find((item) => item.value === "806");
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
  bankCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(custInfo.bankCode?.code) || "請選擇銀行代碼",
  },
  bankAccount: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(custInfo.bankAccount) || "請輸入存款帳號"],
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
  custInfo[type] = formatNumber(custInfo[type]);
  updateError(errors, type);
};

const nextStep = () => {
  if (validateInputs(errors)) {
    checkBank();
  } else {
    console.log("errors", errors);
  }
};

/**
 * 驗證銀行帳號
 */
const checkBank = async () => {
  setGlobalLoading(true);
  let bankAccount = custInfo.bankAccount;
  if (custInfo.bankAccount.length < 14) {
    bankAccount = custInfo.bankAccount.padStart(14, "0");
  }
  const request = {
    rules: ["BANK"],
    payload: {
      custId: userInfo.custId,
      bankNo: custInfo.bankCode.value,
      account: bankAccount,
      mobile: custInfo.mobileNo,
    },
  };
  try {
    const response = await userService.validCustByItems(request);
    if (response.status === 200) {
      const authType = custInfo.bankCode.value === "806" ? "4" : "5";
      saveData(authType, {
        vbankBankno: custInfo?.bankCode?.value,
        vbankAccount: custInfo?.bankAccount,
      });
    }
  } catch (error) {
    console.error("Error fetching bank data:", error);
  } finally {
    setGlobalLoading(false);
  }
};
</script>

<style scoped>
.paragraph-body2 {
  color: var(--neutral-500-color);
}
</style>
