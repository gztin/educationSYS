<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">使用元大帳號登入</div>
    </div>
    <div class="heading-h5">
      請輸入您於本行開立之臺幣帳號，並以「簡訊驗證碼」驗證後進行線上申辦作業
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
      <div class="item-group-4">
        <FieldInput
          title="銀行帳號"
          placeholder="請輸入存款帳號"
          :type="errors.bankAccount.type"
          :message="errors.bankAccount.message"
          v-model="userInfo.bankAccount"
          maxLength="14"
          inputmode="numeric"
          @input="transNumber('bankAccount')"
          @onBlur="updateError(errors, 'bankAccount')"
        />
      </div>
      <FieldInput
        v-model="userInfo.birthDay"
        title="出生年月日"
        placeholder="民國年月日(例:0800101)"
        :type="errors.birthDay.type"
        :message="errors.birthDay.message"
        maxLength="7"
        inputmode="numeric"
        @input="transNumber('birthDay')"
        @onBlur="birthDayHandler"
      />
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
import { reactive, onMounted, inject } from "vue";

import userService from "@/apis/user";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useConstantsStore } from "@/stores/constantsStore";
import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
import { formatNumber, formatIDMask, formatIDInput } from "@/utils/formatUtils";
import { convertROCtoAD, formatDate } from "@/utils/dateUtils";
import {
  isPastRocDate,
  isValidRocDate,
  isValidIDorRCNumber,
} from "@/utils/verificationUtils";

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
const { showDialog } = useConfirmPopupStore();
const { getBankList, getFetchBankList } = useConstantsStore();
const userStore = useLoginInfoStore();

const userInfo = userStore.userInfo;
const router = useRouter();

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
  // updateError(errors, "custId");
};
const handleIDClear = () => {
  userInfo.custIdMask = "";
  userInfo.custId = "";
  updateError(errors, "custId");
};
const birthDayHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) {
    rawData = "0" + rawData;
  }
  userInfo.birthDay = rawData;
  updateError(errors, "birthDay");
};

const goBack = () => {
  router.push({ name: props.loginType });
};
const saveData = inject("saveData", () => {});

onMounted(async () => {
  await getFetchBankList();
  // 初始值元大銀行
  userInfo.bankCode = getBankList().find((item) => item.value === "806");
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
  bankAccount: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(userInfo.bankAccount) || "請輸入存款帳號"],
  },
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
});

const transNumber = (type) => {
  userInfo[type] = formatNumber(userInfo[type]);
  // updateError(errors, type);
};

const nextStep = () => {
  if (validateInputs(errors)) {
    getCustData();
  } else {
    console.log("errors", errors);
  }
};
const getCustData = async () => {
  const request = {
    custId: userInfo.custId,
  };

  try {
    setGlobalLoading(true);
    const config = { meta: { isErrorHandle: true } };
    const response = await userService.getCustData(request, config);
    if (response.status === 200) {
      const userData = {
        custId: response.body.custId,
        hasCif: response.body.hasCif,
        maskMobileNo: response.body.maskMobileNo,
        mobileNo: response.body.mobileNo,
        // birthDay: response.body.birthDay,
      };
      if (
        formatDate(response.body.birthDay) !== convertROCtoAD(userInfo.birthDay)
      ) {
        showDialog({
          title: "貼心提醒",
          content:
            "你與本行曾有業務往來但比對出生年月日資料不一致。為保障你的帳戶安全，請先至臨櫃確認身分後變更出生年月日。",
          hideSpecialContact: true,
          buttonText2: "我知道了",
          buttonAction2: () => {},
        });
      } else {
        userStore.setUserInfo(userData);
        //檢核有無手機號碼
        if (response.body.hasCif === "Y") {
          await checkBank();
        } else {
          setGlobalLoading(false);
          emit("verified"); // 無手機號碼
        }
      }
    } else if (response.body.code === "V0025") {
      const data = {
        hasCif: "N",
      };
      userStore.setUserInfo(data);
      emit("verified"); // 無手機號碼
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
/**
 * 驗證銀行帳號
 */
const checkBank = async () => {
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
      isIncludeDigital: "Y",
    },
  };
  try {
    const response = await userService.validCustByItems(request);
    if (response.status === 200) {
      const authType = userInfo.bankCode.value === "806" ? "4" : "5";
      saveData(authType, {
        vbankBankno: userInfo?.bankCode?.value,
        vbankAccount: userInfo?.bankAccount,
      });
      emit("verified");
    }
  } catch (error) {
    let msg = error.body.message;
    if (error.body.code === "0108") {
      msg = "非本人名下帳號，請使用本人帳號進行驗證。";
    } else if (error.body.code === "0169") {
      msg = "你的帳號有誤，請再次確認。";
    }
    showDialog({
      title: "貼心提醒",
      content: msg + "(" + error.body.code + ")",
      hideSpecialContact: true,
      buttonText2: "我知道了",
      buttonAction2: () => {},
    });
    console.error("Error fetching bank data:", error);
  }
};
</script>

<style scoped>
.paragraph-body2 {
  color: var(--neutral-500-color);
}
</style>
