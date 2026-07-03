<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">使用個人網路銀行登入</div>
    </div>
    <div class="heading-h5">請輸入您於本行設定的個人網銀使用者代號與密碼</div>

    <div class="item-group-24">
      <FieldInput
        title="身分證字號"
        placeholder="請輸入"
        :type="errors.custId.type"
        :message="errors.custId.message"
        inputType="text"
        v-model="userInfo.custIdMask"
        @focus="handleIDFocus"
        @input="handleInput"
        @onBlur="custIdMask"
        @clear="handleIDClear"
      />
      <FieldInput
        title="使用者代號"
        placeholder="至多12位英數字"
        :type="errors.userCode.type"
        :message="errors.userCode.message"
        maxLength="12"
        inputType="password"
        v-model="userInfo.userCode"
      />
      <FieldInput
        title="網銀密碼"
        placeholder="至多16位英數字"
        :type="errors.userPwd.type"
        :message="errors.userPwd.message"
        :ebankLogin="true"
        maxLength="16"
        inputType="password"
        v-model="userInfo.userPwd"
      />
    </div>
    <div class="item-group-24 warning-text">
      如密碼錯誤達3次，即鎖定不可登入
    </div>
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">選擇其他方式</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
      <div class="item-group-24" style="align-items: center">
        <span
          type="button"
          class="link-text"
          @click="applybank"
          aria-label="立即申請網銀"
        >
          立即申請網銀
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getEncUserId } from "@/utils/commonUtils";
import { useStorage } from "@/utils/useStorage";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import userService from "@/apis/user";
import { formatIDMask, formatIDInput } from "@/utils/formatUtils";
import { isValidIDorRCNumber } from "@/utils/verificationUtils";

const props = defineProps({
  loginType: {
    type: String,
    required: true,
  },
});
const emit = defineEmits([
  // 驗證成功事件，回傳 body 丟給父層
  "verified",
]);
const confirmPopupStore = useConfirmPopupStore();
const { handleLoanErrorCode, showDialog } = confirmPopupStore;
const router = useRouter();
const { setGlobalLoading } = useGlobalStore();
const userInfoStore = useLoginInfoStore();
const userInfo = computed(() => userInfoStore.userInfo);
const { setSession } = useStorage();
const errors = ref({
  custId: { type: "default", message: "" },
  userCode: { type: "default", message: "" },
  userPwd: { type: "default", message: "" },
});
const custIdMask = () => {
  userInfo.value.custIdMask = formatIDMask(userInfo.value.custId.toUpperCase());
  // 檢查台灣身分證
  let errorStr = isValidIDorRCNumber(userInfoStore.userInfo.custId, 1);
  if (errorStr.length && userInfoStore.userInfo.custId.length > 0) {
    errors.value.custId.type = "error";
    errors.value.custId.message = errorStr;
  }
};
const handleIDFocus = () => {
  userInfo.value.custIdMask = userInfo.value.custId;
};
const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);
  userInfo.value.custIdMask = formatted;
  userInfo.value.custId = formatted;
};
const handleIDClear = () => {
  userInfo.value.custIdMask = "";
  userInfo.value.custId = "";
};

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    { name: "custId", field: userInfoStore.userInfo.custId },
    { name: "userCode", field: userInfoStore.userInfo.userCode },
    { name: "userPwd", field: userInfoStore.userInfo.userPwd },
  ];

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

/** 下一步的資料驗證  */
const upErrorType = (item) => {
  let errorStr = isValidIDorRCNumber(userInfoStore.userInfo.custId, 1);
  if (errorStr.length) {
    errors.value.custId.type = "error";
    errors.value.custId.message = errorStr;
  }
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
    case "custId":
      errors.value[item].message = "請輸入身分證字號";
      break;
    case "userCode":
      errors.value[item].message = "請輸入使用者代號";
      break;
    case "userPwd":
      errors.value[item].message = "請輸入網銀密碼";
      break;
    default:
      break;
  }
};

watch(
  () => [userInfoStore.userInfo.custId],
  () => validation("custId")
);
watch(
  () => [userInfoStore.userInfo.userCode],
  () => validation("userCode")
);
watch(
  () => [userInfoStore.userInfo.userPwd],
  () => validation("userPwd")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  if (userInfoStore.userInfo[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

const applybank = () => {
  window.location.href =
    "https://ebank.education.example.com/ecntr/tx/applyibquery";
};

const goBack = () => {
  router.push({ name: props.loginType });
};

const nextStep = async () => {
  if (!validateInputs()) {
    return;
  }

  let data = {
    custId: userInfoStore.userInfo.custId,
    userId: userInfoStore.userInfo.userCode,
    userPwd: userInfoStore.userInfo.userPwd,
  };
  let resp = await ecntrLoginVerify(data);

  if (resp.status === 200) {
    await getCustData();
    emit("verified");
  }
};

const ecntrLoginVerify = async (data) => {
  let { custId, userId, userPwd } = data;
  let resp = { status: 200 };
  let e2eeConfig = {};
  await userService
    .e2eeConfig(data)
    .then((response) => {
      if (response.status === 200 && response.body) {
        e2eeConfig = response.body;
      } else {
        resp.status = 500;
        handleLoanErrorCode(response.body?.code, {
          verified: true,
          code: response.body?.code,
          msg: response.body?.message,
        });
      }
    })
    .catch((error) => {
      console.error(error);
      resp.status = 500;
    });
  let e2eeUtils = Object.create(e2eeObject); // eslint-disable-line
  let { publicKey, sysCurrTimeMillis } = e2eeConfig;
  let e2eeResp = {
    encSessionKey: e2eeUtils.genAesKey(publicKey, 256, sysCurrTimeMillis),
    verifyEncData: e2eeUtils.encryptData(userPwd, 1),
  };
  let request = {
    custId: custId,
    userId: getEncUserId(userId),
    encSessionKey: e2eeResp.encSessionKey,
    verifyEncData: e2eeResp.verifyEncData,
    pubKey: publicKey,
    comfirm: "N",
  };
  await userService
    .ecntrLoginVerify(request)
    .then((response) => {
      if (response.status === 200 && response.body) {
        setSession("token", response.body.token);
        resp = response;
      } else {
        resp.status = 500;
        errorHandle(resp);
      }
    })
    .catch((error) => {
      console.error(error);
      resp.status = 500;
      errorHandle(error);
    });
  return resp;

  function errorDialog(code, msg) {
    showDialog({
      title: "貼心提醒",
      content: msg,
      cancelAble: true,
      buttonText2: "我知道了",
      buttonAction2: () => {
        // userInfoStore.userInfo.userCode = "";
        // userInfoStore.userInfo.userPwd = "";
      },
    });
  }

  function errorHandle(resp) {
    if (!resp.body) {
      errorDialog(9999, "");
      return;
    }
    let code = resp?.body?.code;
    let message =
      resp.body.message ||
      `系統錯誤。請稍後再試，或聯繫客服02-21821988、0800-688-168協助你。`;
    message += code ? `(${resp.body.code})` : "";
    let isLoginFail =
      code === "LOGIN_0001" || code === "LOGIN_0002" || code === "LOGIN_0003";
    let isLogin0004 = code === "LOGIN_0004";
    if (isLoginFail) {
      message = `你的使用者代號或網銀密碼輸入錯誤`;
    }
    if (isLogin0004) {
      message = `提醒您，您連續登入密碼錯誤已達3次，請依照以下方式處理:請持本行晶片金融卡於Super ATM進行網銀密碼重置或本人攜帶身分證、原留印鑑親洽各營業單位重新辦理申請。若您有申請本行電話語音服務，您可透過電話語音將密碼錯誤次數歸0，並再次進行登入。如有任何疑問，歡迎與本行客服 專線 (02)2182-1988 或 0800-688-168 連絡，謝謝!`;
    }
    errorDialog(code, message);
  }
};

const getCustData = async () => {
  setGlobalLoading(true);
  const request = {
    custId: userInfo.value.custId,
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

onMounted(() => {
  userInfoStore.userInfo.userCode = "";
  userInfoStore.userInfo.userPwd = "";
});
</script>

<style scoped>
.content {
  color: #737373;
  font-size: 16px;
}
.warning-text {
  display: flex;
  align-items: center;
  color: var(--highlight-color);
}
.link-text {
  color: var(--primary-color);
  font-weight: 500;
  cursor: pointer;
}
</style>
