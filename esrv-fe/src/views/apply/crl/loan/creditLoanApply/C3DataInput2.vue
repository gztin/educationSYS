<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">申請/使用金融憑證</div>
    </div>
    <div class="heading-h5">請先進行網路銀行登入</div>

    <div class="item-group-24">
      <div class="item-group-8">
        <div class="heading-h6">身分證字號</div>
        <div class="content">{{ maskPersonalId }}</div>
      </div>
      <FieldInput
        title="使用者代號"
        placeholder="請輸入使用者代號"
        :type="errors.userCode.type"
        :message="errors.userCode.message"
        inputType="password"
        v-model="c3Info.userCode"
      />
      <FieldInput
        title="網銀密碼"
        placeholder="請輸入網銀密碼"
        :type="errors.userPwd.type"
        :message="errors.userPwd.message"
        inputType="password"
        v-model="c3Info.userPwd"
      />
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { getEncUserId } from "@/utils/commonUtils";
import { formatIDMask } from "@/utils/formatUtils";
import { defaultErrorMsg } from "@/utils/errorHandler";
import userService from "@/apis/user";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode, showLoanDialog } = loanPopupStore;

const router = useRouter();

const userInfoStore = useUserInfoStore();

const personalData = computed(() => userInfoStore.personalData);
const c3Info = computed(() => userInfoStore.c3Info);

const maskPersonalId = computed(() => {
  const personalId = personalData.value.personalId;
  return formatIDMask(personalId);
});

const errors = ref({
  userCode: { type: "default", message: "" },
  userPwd: { type: "default", message: "" },
});

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    { name: "userCode", field: userInfoStore.c3Info.userCode },
    { name: "userPwd", field: userInfoStore.c3Info.userPwd },
  ];

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

/** 下一步的資料驗證  */
const upErrorType = (item) => {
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
  () => [userInfoStore.c3Info.userCode],
  () => validation("userCode")
);
watch(
  () => [userInfoStore.c3Info.userPwd],
  () => validation("userPwd")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  if (userInfoStore.c3Info[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_C3DataInput1" });
};

const nextStep = async () => {
  if (!validateInputs()) {
    return;
  }
  let data = {
    custId: personalData.value.personalId,
    userId: userInfoStore.c3Info.userCode,
    userPwd: userInfoStore.c3Info.userPwd,
  };
  let resp = await ecntrLoginVerify(data);
  if (resp.status === 200) {
    router.push({ name: "CreditLoanApply_C3DataInput4" });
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
    custId,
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
    showLoanDialog({
      title: "貼心提醒",
      content: msg,
      cancelAble: false,
      specialParams: { verified: true, code, msg },
      buttonText2: "我知道了",
      buttonAction2: () => {
        userInfoStore.c3Info.userCode = "";
        userInfoStore.c3Info.userPwd = "";
        if (code === "LOGIN_0004") {
          router.push({ name: "LoanHomepage" });
        }
      },
    });
  }

  function errorHandle(resp) {
    if (!resp.body) {
      errorDialog(9999, "");
      return;
    }
    let code = resp?.body?.code;
    let message = resp.body.message || defaultErrorMsg;
    message += code ? `(${resp.body.code})` : "";
    let isLogin0003 = code === "LOGIN_0003";
    let isLogin0004 = code === "LOGIN_0004";
    if (isLogin0003) {
      message = `提醒您，若您連續登入密碼錯誤3次，請依照以下方式處理:請持本行晶片金融卡於Super ATM進行網銀密碼重置或本人攜帶身分證、原留印鑑親洽各營業單位重新辦理申請。若您有申請本行電話語音服務，您可透過電話語音將密碼錯誤次數歸0，並再次進行登入。如有任何疑問，歡迎與本行客服 專線 (02)2182-1988 或 0800-688-168 連絡，謝謝!`;
    }
    if (isLogin0004) {
      message = `提醒您，您連續登入密碼錯誤已達3次，請依照以下方式處理:請持本行晶片金融卡於Super ATM進行網銀密碼重置或本人攜帶身分證、原留印鑑親洽各營業單位重新辦理申請。若您有申請本行電話語音服務，您可透過電話語音將密碼錯誤次數歸0，並再次進行登入。如有任何疑問，歡迎與本行客服 專線 (02)2182-1988 或 0800-688-168 連絡，謝謝!`;
    }
    errorDialog(code, message);
  }
};

onMounted(() => {
  userInfoStore.c3Info.userCode = "";
  userInfoStore.c3Info.userPwd = "";
});
</script>

<style scoped>
.content {
  color: #737373;
  font-size: 16px;
}
</style>
