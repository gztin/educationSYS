<template>
  <div class="item-group-24">
    <FieldInput
      title="信用卡號碼"
      placeholder="0000-0000-0000-0000"
      :type="errors.creditCardCode.type"
      :message="errors.creditCardCode.message"
      v-model="custInfo.creditCardCode"
      maxLength="19"
      inputmode="numeric"
      @input="creditCardHandler"
    />
    <div class="item-group-landscape">
      <FieldInput
        title="有效日期"
        placeholder="MM/YY"
        :type="errors.creditCardValidDate.type"
        :message="errors.creditCardValidDate.message"
        v-model="custInfo.creditCardValidDate"
        maxLength="5"
        inputmode="numeric"
        @input="creditCardValidDateHandler"
      />
      <FieldInput
        title="安全碼"
        placeholder="簽名欄位末三碼"
        :type="errors.creditCardSecurityCode.type"
        :message="errors.creditCardSecurityCode.message"
        v-model="custInfo.creditCardSecurityCode"
        maxLength="3"
        inputmode="numeric"
        @input="transNumber('creditCardSecurityCode')"
      />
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
import { reactive, inject } from "vue";
// import { useRouter } from "vue-router";

import userService from "@/apis/user";

import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";

import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
import { validDateCheck } from "@/utils/verificationUtils";
import {
  formatCreditDate,
  formatCreditNumber,
  formatNumber,
} from "@/utils/formatUtils";
import { rocToDateString } from "@/utils/dateUtils";

// const router = useRouter();

const { showDialog } = useConfirmPopupStore();

const { setGlobalLoading } = useGlobalStore();
const userVerificationStore = useUserVerificationStore();

const userInfo = userVerificationStore.userInfo;
const custInfo = userVerificationStore.custInfo;

const goPrev = inject("goPrev", () => {});
const saveData = inject("saveData", () => {});

const checkbox = reactive({
  selectedOptions: [],
  checkboxList: [
    {
      key: "checkbox01",
      text: "我同意元大銀行於本人開立「數位存款帳戶」業務之目的範圍內得透過聯合信用卡處理中心「身分驗證平台」驗證資料。",
      linkText: null,
      confirmed: false,
      required: true,
    },
  ],
});

const errors = reactive({
  creditCardCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(custInfo.creditCardCode) || "請輸入信用卡號碼",
      () =>
        custInfo.creditCardCode.length === 19 || "請輸入正確的信用卡號碼長度",
    ],
  },
  creditCardValidDate: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(custInfo.creditCardValidDate) || "請輸入有效日期",
      () => validDateCheck(custInfo.creditCardValidDate),
    ],
  },
  creditCardSecurityCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(custInfo.creditCardSecurityCode) || "請輸入安全碼",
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

const creditCardHandler = () => {
  const inputValue = custInfo.creditCardCode;
  const formatted = formatCreditNumber(inputValue);
  custInfo.creditCardCode = formatted;
  updateError(errors, "creditCardCode");
};

const creditCardValidDateHandler = () => {
  const inputValue = custInfo.creditCardValidDate;
  const formatted = formatCreditDate(inputValue);
  custInfo.creditCardValidDate = formatted;
  updateError(errors, "creditCardValidDate");
};

const transNumber = (type) => {
  custInfo[type] = formatNumber(custInfo[type]);
  updateError(errors, type);
};

const nextStep = () => {
  if (validateInputs(errors)) {
    // router.push({ name: "EKYCVerification" });

    verifyCreditCard();
  }
};

const verifyCreditCard = async () => {
  const cardNo = custInfo.creditCardCode.replace(/-/g, "");
  const prefixes = [
    "522857",
    "533749",
    "451848",
    "484813",
    "402750",
    "400211",
    "515711",
    "524229",
    "487023",
    "437757",
    "461158",
    "543492",
    "543456",
    "356063",
    "356563",
    "356663",
    "356363",
    "461158998",
    "470609880",
    "461158102",
    "540109660",
    "515711885",
    "400211000",
    "400211841",
    "451849001",
    "451849300",
    "400201000",
    "400201831",
    "451848001",
    "451848300",
    "402750000",
    "487023001",
    "487023300",
    "515711886",
    "515711988",
    "515711888",
    "461158101",
    "461158886",
    "461158888",
    "461158556",
    "543456000",
    "545402001",
    "545411001",
    "543492000",
    "514875000",
    "514861200",
    "515711227",
    "515711100",
    "515711200",
    "515711209",
    "515711105",
    "515711203",
    "515711211",
    "515711110",
    "515711206",
    "515711213",
    "356663711",
    "356663712",
    "356652300",
    "515711666",
    "514875806",
    "356363806",
    "484813500",
    "533749500",
    "522857500",
    "402750666",
    "524229700",
    "487023800",
    "484813000",
    "437757688",
    "356563990",
    "437757888",
    "514875666",
    "470609899",
    "400201599",
    "356663888",
    "356663555",
    "356063000",
    "356363000",
    "356663688",
    "356663700",
    "356663668",
    "515711711",
    "461158711",
    "356963168",
    "533749600",
    "356652100",
    "533749100",
    "356652200",
    "356652000",
    "487023400",
    "451849400",
    "451848400",
    "514861400",
    "545411400",
    "545402400",
    "533749605",
    "484813100",
    "514861800",
    "461158770",
    "461158780",
    "515711777",
    "515711225",
  ];
  const isYuanta = prefixes.some((prefix) => cardNo.startsWith(prefix));
  setGlobalLoading(true);
  const request = {
    rules: ["CRED"],
    payload: {
      custId: userInfo.custId,
      cardNo,
      expiryDate: custInfo.creditCardValidDate.replace("/", ""),
      cvv: custInfo.creditCardSecurityCode,
      ecpgType: "1",
      mobile: custInfo.mobileNo,
      birthday: rocToDateString(userInfo.birthday),
    },
  };
  const config = { meta: { isErrorHandle: true } };

  try {
    const response = await userService.validCustByItems(request, config);
    if (response.status === 200) {
      const authType = isYuanta ? "6" : "7";
      saveData(authType);
    } else {
      const message =
        response.body?.message ??
        "帳戶資料不符，請改以其他帳戶驗證。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。";
      const code = response.body?.code ? "(" + response.body.code + ")" : "";
      showDialog({
        title: "貼心提醒",
        content: message + code,
        cancelAble: false,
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
</script>
