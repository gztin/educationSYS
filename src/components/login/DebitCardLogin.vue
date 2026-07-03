<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">使用晶片金融卡登入</div>
    </div>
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
    <div class="item-group-24">
      <FieldInput
        title="身分證字號"
        placeholder="請輸入身分證字號"
        :type="errors.custId.type"
        :message="errors.custId.message"
        inputType="text"
        v-model="userInfo.custIdMask"
        @focus="handleIDFocus"
        @onBlur="custIdMask"
        @input="handleInput"
        @clear="handleIDClear"
      />
      <FieldInput
        v-model="userInfo.birthDay"
        title="出生年月日"
        placeholder="民國年月日(例:0800101)"
        :type="errors.birthDay.type"
        :message="errors.birthDay.message"
        maxLength="7"
        inputmode="numeric"
        @input="transNumber('birthDay')"
        @onBlur="blurHandler"
      />
    </div>
    <div class="item-group-24 warning-text">
      請將元大晶片金融卡插入讀卡機後，點選登入進行驗證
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
import { reactive, inject, onMounted, ref } from "vue";

import userService from "@/apis/user";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { useStorage } from "@/utils/useStorage";
// import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
// import {
//   ensureInit,
//   DetectGPKICard,
//   GPKISignData,
//   getGPKIErrCode,
//   getGPKIErrDesc,
// } from "@/utils/cardReader/GPKICtrl";
import {
  ensureInit,
  runTacFlowAndSubmit,
} from "@/utils/cardReader/ServisignCtrl";
import { formatNumber, formatIDMask, formatIDInput } from "@/utils/formatUtils";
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
const { setSession } = useStorage();
const { setGlobalLoading } = useGlobalStore();
// const userVerificationStore = useUserVerificationStore();
const userInfoStore = useLoginInfoStore();
const confirmPopupStore = useConfirmPopupStore();
const { getBankList, getFetchBankList } = useConstantsStore();

const userInfo = userInfoStore.userInfo;
// const custInfo = userVerificationStore.custInfo;
const router = useRouter();

const handleIDFocus = () => {
  userInfo.custIdMask = userInfo.custId;
};
const custIdMask = () => {
  userInfo.custIdMask = formatIDMask(userInfo.custId.toUpperCase());
  updateError(errors, "custId");
};
const handleInput = (e) => {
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
  updateError(errors, "birthDay");
};
const goBack = () => {
  router.push({ name: props.loginType });
};
const saveData = inject("saveData", () => {});

onMounted(async () => {
  await getFetchBankList();
  // 初始值元大銀行
  userInfo.NIDbankCode = getBankList().find((item) => item.code === "806");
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
  updateError(errors, type);
};

const nextStep = () => {
  if (validateInputs(errors)) {
    verifyYuantaAccount();
  }
};
// 身分證字號驗證
const validatePersonalId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(userInfo.custId, 1);

  return errorStr.length ? errorStr : true;
};
/* ---------------------------
 * 單次執行鎖，避免連點
 * -------------------------*/
const _verifying = ref(false);
/* ======================================================
 * 本行金融卡驗證（整體流程）
 * 1) ensureInit() 確認啟動讀卡機元件
 * 2) runTacFlowAndSubmit() 驗證卡片
 * 3) 成功則進行下一步 verifyDebit()
 * ====================================================*/
const verifyYuantaAccount = async () => {
  if (_verifying.value) return; // 避免連點
  _verifying.value = true;
  try {
    ensureInit();

    let result = await runTacFlowAndSubmit();
    if (result.ok) {
      await verifyDebit(result.data);
    } else {
      showAlert(
        "晶片卡驗證失敗：" +
          (result.msg
            ? result.code
              ? `${result.msg}(${result.code})`
              : result.msg
            : "未知錯誤")
      );
    }
    return result;
  } catch (error) {
    const msg = error?.message || "未知錯誤";
    showAlert("晶片卡驗證失敗：" + msg);
    console.error("Servisign 驗證錯誤：", error);
  } finally {
    _verifying.value = false;
  }
};
/* ---------------------------
 * 下一步動作（導頁）
 * -------------------------*/
/**
 * 打 api 驗證金融卡
 * @param {來自AfterAX的資料} result
 */
const verifyDebit = async (data) => {
  setGlobalLoading(true);
  if (data.txProperty.icBank.slice(0, 3) !== "806") {
    showAlert("非元大銀行晶片卡!");
    return;
  }

  const request = {
    rules: ["ATM_CARD"],
    payload: {
      custId: userInfo.custId,
      packet: data.packet,
      account: data.txProperty.icAcno,
      defaultAccount: data.txProperty.icAcno,
      issuerBankid: data.txProperty.icBank,
      sourceId: "",
      ctype: "",
    },
  };
  try {
    const response = await userService.validCustByItems(request);
    if (response.status === 200) {
      //加取token
      setSession("token", response.body.token);
      await getCustData();
      emit("verified");
      saveData("3");
    }
  } catch (error) {
    console.error("Error fetching Debit data:", error);
  } finally {
    setGlobalLoading(false);
  }
};

const getCustData = async () => {
  setGlobalLoading(true);
  const request = {
    custId: userInfo.custId,
  };
  try {
    const response = await userService.getCustData(request);
    if (response.status === 200 && response.body) {
      const userData = {
        custId: response.body.custId,
        hasCif: response.body.hasCif,
        maskMobileNo: response.body.maskMobileNo,
        mobileNo: response.body.mobileNo,
        birthDay: response.body.birthDay,
      };
      userInfoStore.setUserInfo(userData);
    }
  } catch (error) {
    console.error("Error fetching date:", error);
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
