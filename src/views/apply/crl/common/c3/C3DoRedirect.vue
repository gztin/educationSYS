<template>
  <LoadingMask />
</template>

<script setup>
import { useC3Store } from "@/stores/twid/c3/c3Store";
import { useRoute, useRouter } from "vue-router";
import { ref, onMounted } from "vue";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import LoadingMask from "@/components/RedirectLoading.vue";
import c3Service from "@/apis/c3";
import { defaultErrorMsg } from "@/utils/errorHandler";

const confirmPopupStore = useConfirmPopupStore();

const c3Store = useC3Store();
const router = useRouter();
const route = useRoute();

const result = ref(false);
const token = ref(null);
const verifyNo = ref(null);
const message = ref(null);
const doAction = c3Store.doAction;

const custId = ref(null);
const caseNo = ref(null);

onMounted(async () => {
  custId.value = await getCustId();
  caseNo.value = await getCaseNo();
  getParams();
  nextStep();
});

const getParams = () => {
  result.value = route.params.result;
  token.value = route.params.token;
  verifyNo.value = route.params.verifyNo;
  message.value = route.params.msg;
};

/* getCustId */
const getCustId = async () => {
  try {
    const request = { c3Uuid: c3Store.c3Uuid };
    const response = await c3Service.getCustId(request);
    return response.body.memberNo;
  } catch (error) {
    showError();
  }
};

/* getCaseNo */
const getCaseNo = async () => {
  try {
    const request = { c3Uuid: c3Store.c3Uuid };
    const response = await c3Service.getCaseNo(request);
    return response.body.caseNo;
  } catch (error) {
    showError();
  }
};

const nextStep = () => {
  function errorCallback() {
    const params = { custId: custId.value, caseNo: caseNo.value };
    c3Store.resetAllC3Data(); // 重製所有c3資料
    router.push({ name: "CreditLoanApply_C3DataInput1", state: { params } });
  }

  // CANCEL -> 註冊憑證、驗證憑證 按下取消
  // SIGN_FAIL 簽署失敗
  // TIME_OUT 請求超時
  if (
    message.value == "SIGN_FAILED" ||
    message.value == "TIME_OUT" ||
    message.value == "CANCEL"
  ) {
    confirmPopupStore.showLoanDialog({
      title: "很抱歉",
      content: "文件簽署失敗，請重新申請憑證或改用其他方式上傳檔案。",
      cancelAble: false,
      specialParams: {
        verified: true,
        code: message.value,
        msg: "文件簽署失敗，請重新申請憑證或改用其他方式上傳檔案。",
      },
      buttonText2: "關閉分頁",
      buttonAction2: () => {
        errorCallback();
      },
    });
    return;
  }

  if (JSON.parse(result.value) === true) {
    /* DO 回傳成功 */
    if ("CERT" == doAction) {
      /* CERT 回傳 */
      /* 直接打JWS Login */
      c3Store.setDoAction("JWS");
      // Login + DO
      router.push({ name: "C3QueryClientCert" });
    } else {
      /* JWS 回傳 */
      /* QueryVerifyResult */
      const params = { token: token.value, verifyNo: verifyNo.value };
      router.push({ name: "C3QueryVerifyResult", state: { params } });
    }
  } else {
    /* DO 回傳失敗 */
    showError();
  }
};

const showError = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: defaultErrorMsg,
    cancelAble: false,
    buttonText2: "我知道了",
    buttonAction2: () => {
      router.push({ name: "LoanHomepage" });
    },
  });
};
</script>
