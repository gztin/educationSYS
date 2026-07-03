<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">使用元大信用卡登入</div>
    </div>
    <div class="heading-h5">
      請輸入您於本行的信用卡正卡卡號，並以「簡訊驗證碼」驗證後進行線上申辦作業
    </div>
    <div class="item-group-24">
      <FieldInput
        title="身分證字號"
        placeholder="請輸入身分證字號"
        :type="errors.custId.type"
        :message="errors.custId.message"
        inputType="text"
        v-model="userInfo.custIdMask"
        @focus="handleIDFocus"
        @input="custIdHandler"
        @onBlur="maskCustId"
        @clear="handleIDClear"
      />
      <FieldInput
        title="信用卡號碼"
        placeholder="0000-0000-0000-0000"
        :type="errors.creditCardCode.type"
        :message="errors.creditCardCode.message"
        v-model="userInfo.creditCardCode"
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
          v-model="userInfo.creditCardValidDate"
          inputmode="numeric"
          @input="creditCardValidDateHandler"
        />
        <FieldInput
          title="安全碼"
          placeholder="簽名欄位末三碼"
          :type="errors.creditCardSecurityCode.type"
          :message="errors.creditCardSecurityCode.message"
          v-model="userInfo.creditCardSecurityCode"
          maxLength="3"
          inputmode="numeric"
          @input="transNumber('creditCardSecurityCode')"
        />
      </div>
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">選擇其他方式</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>
<script setup>
import { reactive, inject } from "vue";
import userService from "@/apis/user";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";

import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
import { validDateCheck, isValidIDorRCNumber } from "@/utils/verificationUtils";
import {
  formatCreditDate,
  formatCreditNumber,
  formatNumber,
  formatIDMask,
  formatIDInput,
} from "@/utils/formatUtils";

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
const { showDialog } = useConfirmPopupStore();

const { setGlobalLoading } = useGlobalStore();
const userStore = useLoginInfoStore();
const router = useRouter();
const userInfo = userStore.userInfo;

const maskCustId = () => {
  userInfo.custIdMask = formatIDMask(userInfo.custId.toUpperCase());
  updateError(errors, "custId");
};
const handleIDFocus = () => {
  userInfo.custIdMask = userInfo.custId;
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
const goBack = () => {
  router.push({ name: props.loginType });
};

const saveData = inject("saveData", () => {});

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
  creditCardCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.creditCardCode) || "請輸入信用卡號碼",
      () =>
        userInfo.creditCardCode.length === 19 || "請輸入正確的信用卡號碼長度",
    ],
  },
  creditCardValidDate: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.creditCardValidDate) || "請輸入有效日期",
      () => validDateCheck(userInfo.creditCardValidDate),
    ],
  },
  creditCardSecurityCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.creditCardSecurityCode) || "請輸入安全碼",
      () =>
        userInfo.creditCardSecurityCode.length === 3 ||
        "請輸入正確的安全碼長度",
    ],
  },
});

const creditCardHandler = () => {
  const inputValue = userInfo.creditCardCode;
  const formatted = formatCreditNumber(inputValue);
  userInfo.creditCardCode = formatted;
  updateError(errors, "creditCardCode");
};

const creditCardValidDateHandler = () => {
  const inputValue = userInfo.creditCardValidDate;
  const formatted = formatCreditDate(inputValue);
  userInfo.creditCardValidDate = formatted;
  updateError(errors, "creditCardValidDate");
};

const transNumber = (type) => {
  userInfo[type] = formatNumber(userInfo[type]);
  updateError(errors, type);
};
// 身分證字號驗證
const validatePersonalId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(userInfo.custId, 1);

  return errorStr.length ? errorStr : true;
};

const nextStep = () => {
  if (validateInputs(errors)) {
    getCustData();
  }
};
const getCustData = async () => {
  const request = {
    custId: userInfo.custId,
  };
  setGlobalLoading(true);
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
      //檢核有無手機號碼
      if (response.body.hasCif === "Y") {
        await verifyCreditCard();
      } else {
        emit("verified"); // 無手機號碼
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
const verifyCreditCard = async () => {
  const cardNo = userInfo.creditCardCode.replace(/-/g, "");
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
  const request = {
    rules: ["CRED"],
    payload: {
      custId: userInfo.custId,
      cardNo,
      expiryDate: userInfo.creditCardValidDate.replace("/", ""),
      cvv: userInfo.creditCardSecurityCode,
      ecpgType: "1",
      mobile: userInfo.mobileNo,
      birthday: userInfo.birthDay.replaceAll("-", ""),
      mainCardOnly: "Y",
      ytbCardOnly: "Y",
      isErrorHandle: true,
    },
  };
  const config = { meta: { isErrorHandle: true } };
  try {
    const response = await userService.validCustByItems(request, config);
    if (response.status === 200) {
      const authType = isYuanta ? "6" : "7";
      saveData(authType);
      emit("verified");
    } else {
      let message = response.body.message
        ? response.body.message
        : "帳戶資料不符，請改以其他帳戶驗證。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。";

      if (response.body.code === "V0006") {
        message = "信用卡未開卡或持有期間未逾183天，請重新選擇驗證方式。";
      } else if (
        response.body.code === "V0005" ||
        response.body.code === "V0014" ||
        response.body.code === "9917"
      ) {
        message = "信用卡資訊有誤，請再次確認。";
      }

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
  }
};
</script>
