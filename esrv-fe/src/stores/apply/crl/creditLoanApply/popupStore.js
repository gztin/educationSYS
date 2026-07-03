import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

import { isBoolean } from "@/utils/helperUtils";
import {
  needRedirectToHighQuality,
  premiumLoanMessages,
  isForeigner,
  isWarningAccount,
  isExpired,
  isConfirmError,
  hasOtherApplicationCases,
  hasNoApplicationCases,
} from "@/utils/errorHandler";
import errorMsgJoinCode from "@/utils/errorMsgJoinCode";

import { defineStore, storeToRefs } from "pinia";
import { useUserInfoStore } from "./userInfoStore";
import { useUserInfoStore as useOnlineComfirmUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

import esrvService from "@/apis/esrv.js";

export const useLoanPopupStore = defineStore("loanPopup", () => {
  // 申請個人資料
  const userInfoStore = useUserInfoStore();
  const { setCustInfo, resetAll } = userInfoStore;
  const { custInfo, personalData, idVerification } = storeToRefs(userInfoStore);
  // 對保個人資料
  const onlineComfirmUserInfoStore = useOnlineComfirmUserInfoStore();
  const onlineComfirmState = storeToRefs(onlineComfirmUserInfoStore);
  const confirmPopupStore = useConfirmPopupStore();

  const showDialogBeforeLeave = ref(true);

  const route = useRoute();
  const router = useRouter();

  /** 判斷是否為對保流程 */
  const isOnlineConfirm = computed(() => route.path.includes("onlineComfirm"));

  const routeMainTitle = computed(() => {
    return route.meta?.mainTitle || "";
  });

  function spacialRedirect() {
    window.location.assign(
      "https://www.yuantabank.com.tw/bank/loan/application/list.do?source=1"
    );
  }

  function resetAndPushHome() {
    resetAll();
    onlineComfirmUserInfoStore.resetAll();
    router.push({ name: "LoanHomepage" });
  }

  function specialDialog() {
    confirmPopupStore.showDialog({
      title: "已申請專人連繫",
      content: "謝謝你的詢問，我們將盡快與你聯繫並處理你的案件。",
      cancelAble: true,
      buttonText2: "我知道了",
      buttonAction2: resetAndPushHome,
    });
  }

  function getPhone() {
    const onlineConfirmCustInfo = onlineComfirmState.custInfo;
    const onlineConfirmPersonalData = onlineComfirmState.personalData;
    if (!onlineConfirmPersonalData.value?.useCifPhone) {
      return onlineConfirmPersonalData.value?.otherPhone || "";
    }
    if (!personalData.value?.useCifPhone) {
      return personalData.value?.otherPhone || "";
    }
    return (
      custInfo.value?.mobileNo || onlineConfirmCustInfo.value?.mobileNo || ""
    );
  }

  /** 專人聯繫後續資料傳遞 */
  const specialContactHandler = (specialParams = {}) => {
    const { code, msg, content, verified = false } = specialParams;
    const onlineConfirmCustInfo = onlineComfirmState.custInfo;
    const name =
      custInfo.value?.name || onlineConfirmCustInfo.value?.name || "";
    const mobile = getPhone();
    const gender = personalData.value?.gender || "";
    const contactAddr =
      custInfo.value?.contactAddr ||
      onlineConfirmCustInfo.value?.contactAddr ||
      "";

    const verifyStatus =
      verified ||
      onlineComfirmState?.idVerification?.value ||
      idVerification?.value;

    // console.log(verifyStatus, name, mobile, gender, contactAddr);

    if (verifyStatus && name && mobile && gender && contactAddr) {
      const request = {
        name,
        mobile,
        gender,
        contactAddr,
        productType: "4",
        description: content
          ? `${routeMainTitle.value}&${content}`
          : `${routeMainTitle.value}&${msg ?? "API 未回應"}(${code ?? 9999})`,
        isErrorHandle: true,
      };
      esrvService
        .doPersonalContact(request)
        .then(() => {
          specialDialog();
        })
        .catch(() => {
          specialDialog();
        });
    } else {
      spacialRedirect();
    }
  };

  /** 元氣貸專用預設專人聯繫按鈕 Dialog */
  const showLoanDialog = ({
    title: dialogTitle,
    content: dialogContent,
    image: dialogImage,
    buttonText2: btnText2,
    buttonAction2: btnAction2,
    cancelAble: btnCancelAble,
    specialParams,
    hideSpecialContact,
    autoClose = true,
  }) => {
    confirmPopupStore.title = dialogTitle;
    confirmPopupStore.content = dialogContent;
    confirmPopupStore.image = dialogImage;
    confirmPopupStore.buttonText1 = hideSpecialContact ? null : "專人聯繫";
    confirmPopupStore.buttonAction1 = () => {
      if (autoClose) confirmPopupStore.isVisible = false;
      hideSpecialContact ? null : specialContactHandler(specialParams);
    };
    confirmPopupStore.buttonText2 = btnText2;
    confirmPopupStore.buttonAction2 = () => {
      if (autoClose) confirmPopupStore.isVisible = false;
      if (typeof btnAction2 === "function") btnAction2();
    };
    confirmPopupStore.isVisible = true;
    confirmPopupStore.cancelAble = isBoolean(btnCancelAble)
      ? btnCancelAble
      : true;
  };

  /** 全域特定 error code 檢查 */
  function handleLoanErrorCode(errorCode, specialParams = {}) {
    if (needRedirectToHighQuality(errorCode, isOnlineConfirm.value)) {
      setCustInfo({ hascif: "N" });
      confirmPopupStore.showDialog({
        title: errorCode === "NCL_0001" ? "先等等" : "很抱歉",
        content: `${premiumLoanMessages(errorCode)}`,
        cancelAble: false,
        buttonText2: "進入優質信貸方案",
        buttonAction2: () => {
          window.location.href =
            "https://ebank.yuantabank.com.tw/ecntr/tx/creditloanapply?method=login&openExternalBrowser=1";
        },
      });
      return;
    }
    if (isForeigner(errorCode)) {
      confirmPopupStore.showDialog({
        title: "很抱歉",
        content: errorMsgJoinCode({
          msg: "本專案限本國國民申請。若有任何問題，請洽臨櫃辦理或本行客服專線：02-21821988、0800-688168。",
          code: errorCode,
        }),
        cancelAble: false,
        buttonText2: "回首頁",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
      return;
    }
    if (isWarningAccount(errorCode)) {
      confirmPopupStore.showDialog({
        title: "很抱歉",
        content: errorMsgJoinCode({
          msg: isOnlineConfirm.value
            ? "您暫時無法申請。若有問題，請洽本行各分行或撥打客服專線：(02)2182-1968、0800-688168。"
            : "您暫時無法申請。若有任何問題，請洽臨櫃辦理或本行客服專線：02-21821988、0800-688168。",
          code: errorCode,
        }),
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
      return;
    }
    if (hasOtherApplicationCases(errorCode)) {
      confirmPopupStore.showDialog({
        title: "很抱歉",
        content: errorMsgJoinCode({
          msg: "您尚有其他申請案件。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。",
          code: errorCode,
        }),
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
      return;
    }
    if (hasNoApplicationCases(errorCode)) {
      // 這裡有客製化NCL_0001
      confirmPopupStore.showDialog({
        title: "先等等",
        content: errorMsgJoinCode({
          msg: "查無申請案件。若有問題，請洽本行各分行或撥打客服專線：(02)2182-1968、0800-688168。",
          code: errorCode,
        }),
        cancelAble: false,
        buttonText2: "回首頁",
        buttonAction2: () => {
          if (isOnlineConfirm.value) {
            router.push({ name: "LoanHomepage" });
          } else {
            window.location.href =
              "https://ebank.yuantabank.com.tw/ecntr/tx/creditloanapply?method=login&openExternalBrowser=1";
          }
        },
      });
      return;
    }
    if (isExpired(errorCode)) {
      showLoanDialog({
        title: "先等等",
        content: errorMsgJoinCode({
          msg: "您的案件已超過可撥款時效。若有問題，請洽本行各分行或撥打客服專線：(02)2182-1968、0800-688168。",
          code: errorCode,
        }),
        cancelAble: false,
        specialParams,
        buttonText2: "我知道了",
        buttonAction2: () => {
          window.location.href =
            "https://ebank.yuantabank.com.tw/ecntr/tx/creditloanapply?method=login&openExternalBrowser=1";
        },
      });
      return;
    }
    if (isConfirmError(errorCode)) {
      confirmPopupStore.showDialog({
        title: "很抱歉",
        content: errorMsgJoinCode({
          msg: "目前沒有您的線上貸款條件確認資訊。若有任何問題，請洽臨櫃辦理或本行客服專線：02-21821988、0800-688168。",
          code: errorCode,
        }),
        cancelAble: false,
        buttonText2: "回首頁",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
      return;
    }
    showLoanDialog({
      title: "先等等",
      content: errorMsgJoinCode({ code: errorCode }),
      cancelAble: false,
      specialParams,
      buttonText2: "我知道了",
      buttonAction2: () => {
        // router.push({ name: "LoanHomepage" });
      },
    });
  }

  return {
    showDialogBeforeLeave,
    showLoanDialog,
    handleLoanErrorCode,
    specialContactHandler,
  };
});
