<template>
  <LoadingMask />
  <TwidDoForm
    id="doForm"
    :action="doParam.action"
    :businessNo="doParam.businessNo"
    :apiVersion="doParam.apiVersion"
    :hashKeyNo="doParam.hashKeyNo"
    :verifyNo="doParam.verifyNo"
    :token="doParam.token"
    :identifyNo="doParam.identifyNo"
    :cid="doParam.cid"
  />
</template>
<script setup>
import { ref, reactive, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import { useC3Store } from "@/stores/twid/c3/c3Store";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import c3Service from "@/apis/c3";
import TwidDoForm from "@/components/TwidDoForm.vue";
import LoadingMask from "@/components/RedirectLoading.vue";
import { defaultErrorMsg } from "@/utils/errorHandler";

const c3Store = useC3Store();
const router = useRouter();
const memberNo = ref(null);
const urls = ref(null);
const returnUrl = ref(null);
const twidPortalUrl = ref(null);
const confirmPopupStore = useConfirmPopupStore();

const certInfo = reactive({
  serial: "",
  notBefore: "",
  notAfter: "",
});

const doParam = reactive({
  businessNo: "",
  apiVersion: "",
  hashKeyNo: "",
  verifyNo: "",
  token: "",
  identifyNo: "",
  cid: "",
});

onMounted(async () => {
  memberNo.value = await getCustId();
  urls.value = await getAllUrls();
  returnUrl.value = urls.value.bffUrl + c3Store.doRedirectUrl;
  twidPortalUrl.value = urls.value.twidUrl;
  await twidLogin();
});

const twidLogin = async () => {
  const request = {
    memberNo: memberNo.value,
    action: c3Store.doAction,
    returnUrl: returnUrl.value,
  };

  if ("JWS" == c3Store.doAction) {
    getCertInfo();
    request.c3Uuid = c3Store.c3Uuid;
    request.serial = certInfo.serial;
    request.notBefore = certInfo.notBefore;
    request.notAfter = certInfo.notAfter;
  }

  try {
    const response = await c3Service.c3Login(request);
    const res = response.body;
    (doParam.businessNo = res.businessNo),
      (doParam.apiVersion = res.apiVersion),
      (doParam.hashKeyNo = res.hashKeyNo),
      (doParam.verifyNo = res.verifyNo),
      (doParam.token = res.outputParams.token),
      (doParam.identifyNo = res.identifyNo),
      (doParam.cid = request.memberNo);
    submitToTwid("doForm", "DO");
  } catch (error) {
    showError();
  }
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

/* getAllUrls */
const getAllUrls = async () => {
  try {
    const response = await c3Service.getAllUrls();
    return response.body;
  } catch (error) {
    showError();
  }
};

// 從history取得憑證資料
const getCertInfo = () => {
  const historyParams = history.state.certInfo;
  certInfo.serial = historyParams.serial;
  certInfo.notBefore = historyParams.notBefore;
  certInfo.notAfter = historyParams.notAfter;
};

// submit TWID
const submitToTwid = async (formID, url) => {
  await nextTick(); // 確保 vue 的數據已經同步到 DOM
  window.onbeforeunload = null;
  const mform = document.getElementById(formID);
  try {
    mform.action = twidPortalUrl.value + url; // 設定 form action
    // mform.target = '_top';
    mform.submit();
  } catch (err) {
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
