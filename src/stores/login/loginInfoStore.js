import { reactive } from "vue";
import { defineStore } from "pinia";
import { useConfirmPopupStore } from "@/stores/confirmPopup";

export const useLoginInfoStore = defineStore("login_info", () => {
  // --- initial data ---
  const initialUserInfo = {
    hasCif: "",
    maskMobileNo: "",
    mobileNo: "",
    // phoneOtpId: "",
    custId: "", // 身分證
    custIdMask: "", // 身分證
    birthDay: "", // 生日
    userCode: "", // 使用者代號
    userPwd: "", // 網銀密碼
    creditCardCode: "", // 信用卡號碼
    creditCardValidDate: "", // 信用卡有效日期
    creditCardSecurityCode: "", // 信用卡安全碼
    bankCode: "", //銀行代碼
    bankAccount: "", //銀行帳號
    NIDbankCode: "", //晶片卡-銀行代碼
    NIDbankAccount: "", //晶片卡-銀行帳號
    registrationDate: "", // 身分證發證日期
    registrationPlace: "", // 發證地點
    idStatus: "", // 補換發狀態
  };

  const initialTypeInfo = {
    accountType: "", // 金融驗證方式
    accountTitle: "", // 金融驗證方式
  };

  // 身分驗證方式
  const initialLoginInfo = {
    loginType: "", // 身分驗證方式
  };

  // --- reactive data ---
  const userInfo = reactive({ ...initialUserInfo });

  const typeInfo = reactive({ ...initialTypeInfo });

  const loginInfo = reactive({ ...initialLoginInfo });

  const setUserInfo = (newUserInfo) => {
    Object.assign(userInfo, newUserInfo);
  };

  const setLoginInfo = (newLoginInfo) => {
    Object.assign(loginInfo, newLoginInfo);
  };

  const resetUserInfo = () => {
    Object.assign(userInfo, initialUserInfo);
  };

  const resetLoginInfo = () => {
    Object.assign(loginInfo, initialLoginInfo);
  };

  const resetAll = () => {
    resetUserInfo();
    resetLoginInfo();
  };

  return {
    userInfo,
    typeInfo,
    loginInfo,
    setUserInfo,
    setLoginInfo,
    resetUserInfo,
    resetLoginInfo,
    resetAll,
  };
});

export function showAlert() {
  const confirmPopupStore = useConfirmPopupStore();
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: "目前系統忙碌，請稍後再嘗試或洽就近分行辦理。",
    cancelAble: false,
    buttonText1: "我知道了",
    buttonText2: "查看分行據點",
    buttonAction1: () => {
      window.location.href = "https://ebank.education.example.com/ecntr/";
    },
    buttonAction2: () => {
      window.location.href =
        "https://www.education.example.com/bank/spotMap/list.do";
    },
  });
}
