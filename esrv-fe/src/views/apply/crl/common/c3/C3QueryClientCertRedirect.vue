<template>
  <LoadingMask />
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import c3Service from "@/apis/c3";
import { useC3Store } from "@/stores/twid/c3/c3Store";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useRouter } from "vue-router";
import LoadingMask from "@/components/RedirectLoading.vue";
import { defaultErrorMsg } from "@/utils/errorHandler";

const router = useRouter();
const c3Store = useC3Store();
const confirmPopupStore = useConfirmPopupStore();
const memberNo = ref(null);

const params = new URLSearchParams(window.location.search);

const queryClientCertInfo = reactive({
  returnCode: params.get("ReturnCode"),
  returnCodeDesc: params.get("ReturnCodeDesc"),
  returnParams: params.get("ReturnParams"),
  cn: params.get("cn"),
  serial: params.get("serial"),
  notBefore: params.get("notBefore"),
  notAfter: params.get("notAfter"),
});

onMounted(async () => {
  memberNo.value = await getCustId();
  nextStep();
});

/**
 * 下一步
 */
const nextStep = async () => {
  let hasCert =
    queryClientCertInfo.returnCode == 0 && queryClientCertInfo.cn != "";
  if (hasCert) {
    // QueryCert
    const result = await twidQueryCert();

    /* 有C3憑證 */
    if (result === false) {
      // 比對不到有效憑證
      showError();
    }

    /* Login JWS */
    // Login + DO
    c3Store.setDoAction("JWS");

    // 憑證資料
    const certInfo = {
      serial: queryClientCertInfo.serial,
      notBefore: queryClientCertInfo.notBefore,
      notAfter: queryClientCertInfo.notAfter,
    };
    router.push({ name: "C3LoginDo", state: { certInfo } });
  } else {
    /* 無C3憑證 */
    // Login (CERT)
    c3Store.setDoAction("CERT");

    // Login + DO
    router.push({ name: "C3LoginDo" });
  }
};

const twidQueryCert = async () => {
  const request = { memberNo: memberNo.value, cn: params.get("cn") };
  try {
    const response = await c3Service.c3QueryCert(request);
    const res = response.body;
    return res.result;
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
