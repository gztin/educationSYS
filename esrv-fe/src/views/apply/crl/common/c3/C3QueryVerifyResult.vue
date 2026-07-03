<template>
  <LoadingMask />
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import { useStorage } from "@/utils/useStorage";
import { useC3Store } from "@/stores/twid/c3/c3Store";
import { SplitDateTime } from "@/utils/dateUtils";
import { defaultErrorMsg } from "@/utils/errorHandler";

import LoadingMask from "@/components/RedirectLoading.vue";
import userService from "@/apis/user.js";
import loanService from "@/apis/loan.js";
import c3Service from "@/apis/c3";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

const router = useRouter();

const { setSession } = useStorage();
const c3Store = useC3Store();
const loanPopupStore = useLoanPopupStore();
const confirmPopupStore = useConfirmPopupStore();
const { handleLoanErrorCode, showLoanDialog } = loanPopupStore;

const userInfoStore = useUserInfoStore();
const {
  setCustInfo,
  setPersonalData,
  setEmploymentInformation,
  setApplyDetails,
  resetAll,
} = userInfoStore;
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const applyDetails = computed(() => userInfoStore.applyDetails);

// --- States ---
const memberNo = ref(null);
const historyParams = history.state.params;
const token = ref(historyParams.token);
const verifyNo = ref(historyParams.verifyNo);
const c3Info = {
  serial: "",
  notBeforeDate: "",
  notBeforeTime: "",
  notAfterDate: "",
  notAfterTime: "",
};

const getCustId = async () => {
  try {
    const request = { c3Uuid: c3Store.c3Uuid };
    const response = await c3Service.getCustId(request);
    return response.body.memberNo;
  } catch (error) {
    showError();
  }
};

const twidQueryVerifyResult = async () => {
  const request = {
    memberNo: memberNo.value,
    token: token.value,
    verifyNo: verifyNo.value,
    c3Uuid: c3Store.c3Uuid,
  };

  try {
    const response = await c3Service.c3QueryVerifyResult(request);
    const res = response.body;

    if (Boolean(res) === true) {
      /* 改為本頁取回因前往C3頁面導致遺失的資料，判斷案件類別 */
      // 取得憑證序號
      getC3CertSerial(c3Store.c3Uuid);
      c3Store.resetAllC3Data();
    } else {
      showError();
    }
  } catch (error) {
    showError();
  }
};

// 查主機客戶資料
const getUserInfo = async () => {
  const request = {
    custId: personalData.value.personalId,
  };

  try {
    const response = await userService.userInfo(request);
    if (response.status === 200 && response.body) {
      setCustInfo(response.body ?? {});
      setPersonalData({
        romanNameFlag: custInfo.value.nameroma50 ? "Y" : "N", // 是否具原住民身分
        romanName: custInfo.value.nameroma50 + custInfo.value.nameroma100, // 原住民姓名
      });
      setEmploymentInformation({
        company: custInfo.value.employerName, // 公司名稱
        companyTel: custInfo.value.companyPhoneNo, // 公司電話號碼
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 元氣貸查詢申辦資料
const genkiSelectApplyData = async () => {
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
  };

  try {
    const response = await loanService.genkiSelectApplyData(request);
    if (response.status !== 9999) {
      if (response.status === 200 && response.body) {
        const data = response.body;
        setApplyDetails({
          agrPro1: data.agrPro1,
          agrPro2: data.agrPro2,
          agrPro3: data.agrPro3,
          agrPro4: data.agrPro4,
          agrPro5: data.agrPro5,
          agrPro6: data.agrPro6,
          agrPro7: data.agrPro7,
          agrPro8: data.agrPro8,
          agrPro9: data.agrPro9,
          debtdollar: data.debtdollar,
          branchCode: data.brankchCode,
          brankchName: data.brankchName,
          bankAccount: data.bankAccount,
          saleseId: data.saleseId,
          downloadDate: data.downloadDate,
          noticeMethod: data.noticeMethod,
          prdCode: data.prdCode,
          loanMonths: data.loanMonths,
        });

        /** 處理判斷本行或他行電話邏輯 */
        const assignData = {};
        const useCifPhone = data.mobileTel === custInfo.value.mobileNo;
        assignData.useCifPhone = useCifPhone;
        if (useCifPhone) {
          assignData.mobile = data.mobileTel;
        } else {
          assignData.otherPhone = data.mobileTel;
        }
        setPersonalData(assignData);
      } else {
        showLoanDialog({
          title: "貼心提醒",
          content: defaultErrorMsg,
          cancelAble: false,
          specialParams: {
            verified: true,
            code: response.body?.code,
            msg: response.body?.message,
          },
          buttonText2: "我知道了",
          buttonAction2: () => {
            router.push({ name: "LoanHomepage" });
          },
        });
      }
    } else {
      handleLoanErrorCode(response.body?.code, {
        verified: true,
        code: response.body?.code,
        msg: response.body?.message,
      });
    }
  } catch (error) {
    handleLoanErrorCode(error.body?.code, {
      verified: true,
      code: error.body?.code,
      msg: error.body?.message,
    });
  }
};

// 取得憑證序號
const getC3CertSerial = async (uuid) => {
  const request = {
    c3Uuid: uuid || "",
  };
  try {
    const response = await c3Service.getC3CertSerial(request);
    if (response.status === 200 && response.body) {
      personalData.value.personalId = response.body?.custId || "";
      applyDetails.value.applyCaseNo = response.body?.applyCaseNo || "";

      c3Info.serial = response.body?.serial || "";
      const { notBefore, notAfter } = response.body;
      if (notBefore) {
        // 直接用後端給的格式
        const { date, time } = SplitDateTime(notBefore);
        c3Info.notBeforeDate = date;
        c3Info.notBeforeTime = time;
      }
      if (notAfter) {
        // 直接用後端給的格式
        const { date, time } = SplitDateTime(notAfter);
        c3Info.notAfterDate = date;
        c3Info.notAfterTime = time;
      }

      // 存入基本資料
      setSession("id", personalData.value.personalId);
      refreshToken(personalData.value.personalId);

      // 取回因前往C3頁面導致遺失的資料
      await getUserInfo();
      await genkiSelectApplyData();

      /* 導頁 C3step5 */
      router.push({
        name: "CreditLoanApply_C3DataInput5",
        state: { c3Info },
        params: {
          product:
            applyDetails.value.prdCode === "6C"
              ? "creditLoanApply"
              : "creditInstallmentApply",
        },
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 重取Token
const refreshToken = (id) => {
  userService
    .refreshToken({ custId: id }, { meta: { isErrorHandle: true } })
    .then((response) => {
      if (response.status !== 9999) {
        if (response.body) {
          setSession("token", response.body?.token);
        }
      } else {
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content:
            "你於本系統已閒置超過一段時間，為保障你的帳戶資料安全，已自動結束流程，請選擇重新申辦或結束申辦。",
          cancelAble: false,
          buttonText1: "重新申辦",
          buttonText2: "結束申辦",
          buttonAction1: async () => {
            resetAll();
            router.push({ name: "CreditLoanApply_Reservation" });
          },
          buttonAction2: () => {
            router.push({ name: "LoanHomepage" });
          },
        });
      }
    })
    .catch((error) => {
      console.error(error);
    });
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

onMounted(async () => {
  memberNo.value = await getCustId();
  await twidQueryVerifyResult();
});
</script>
