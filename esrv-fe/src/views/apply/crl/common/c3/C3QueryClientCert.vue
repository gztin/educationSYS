<template>
  <LoadingMask />
  <TwidQueryClientCertForm
    id="queryClientCertForm"
    :businessNo="queryClientCertParam.businessNo"
    :memberNo="queryClientCertParam.memberNo"
    :returnURL="queryClientCertParam.returnURL"
    :returnParams="queryClientCertParam.returnParams"
    :timevalue="queryClientCertParam.timevalue"
    :cid="queryClientCertParam.cid"
  />
</template>

<script setup>
import { ref, reactive, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";

import { useC3Store } from "@/stores/twid/c3/c3Store";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

import c3Service from "@/apis/c3";

import { defaultErrorMsg } from "@/utils/errorHandler";

import TwidQueryClientCertForm from "@/components/TwidQueryClientCertForm.vue";
import LoadingMask from "@/components/RedirectLoading.vue";

const c3Store = useC3Store();
const router = useRouter();
const confirmPopupStore = useConfirmPopupStore();
const memberNo = ref(null);

// API 參數
const BusinessNo = c3Store.businessNo;
const urls = ref(null);
const returnUrl = ref(null);
const twidPortalUrl = ref(null);

onMounted(async () => {
  memberNo.value = await getCustId();
  urls.value = await getAllUrls();
  returnUrl.value = urls.value.feUrl + c3Store.queryRedirectUrl;
  twidPortalUrl.value = urls.value.twidUrl;
  twidQueryClientCert();
});

// TWID QueryClientCert
const queryClientCertParam = reactive({
  businessNo: BusinessNo, // 應用平台代號
  memberNo: memberNo, // 顧客身分證號或統一編號
  returnURL: returnUrl, // 網頁拋轉
  returnParams: "", //  應用平台自訂字串
  timevalue: "0",
  cid: memberNo,
});

const twidQueryClientCert = async () => {
  try {
    const request = { memberNo: memberNo.value };
    const response = await c3Service.c3QueryClientCert(request);
    const res = response.body;
    queryClientCertParam.businessNo = res.businessNo;
    queryClientCertParam.returnURL = res.returnURL;
    queryClientCertParam.returnParams = res.returnParams;
    submitToTwid("queryClientCertForm", "QueryClientCert");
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
