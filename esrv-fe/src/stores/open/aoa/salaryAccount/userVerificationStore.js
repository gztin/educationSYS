import { reactive } from "vue";
import { defineStore } from "pinia";
import { useUserInfoStore } from "./userInfoStore";

// 負責身分驗證的 store
export const useUserVerificationStore = defineStore(
  "digitalApply_userVerification",
  () => {
    // eslint-disable-next-line
    const userInfoStore = useUserInfoStore();

    // step0
    const initialUserInfo = {
      projectType: "", // 帳戶類型
      custId: "", // 身分證
      custIdMask: "", // 身分證
      birthday: "", // 生日
      age: "", // 年齡
      ageRange: "", // 1. 0-17 2.18-39 3.40-54 4.55-64 5.65up
      city: "", //城市
      district: "", //區
      bank: "", // 分行資訊
      checkboxList: [],
      selectedOptions: [],
      isCheckbox9Agree: {}, //{ key: "", (Y: 同意 N:不同意) name: "" }
      nation: "", // 國家
    };

    const userInfo = reactive({ ...initialUserInfo });

    const setUserInfo = (newUserInfo) => {
      Object.assign(userInfo, newUserInfo);
    };

    const resetUserInfo = () => {
      Object.assign(userInfo, initialUserInfo);
    };

    // step1 手機驗證、信箱驗證、金融驗證
    const initialCustInfo = {
      // 來自 api
      hasCif: "", // 新舊戶
      isAdult: "", // 成年人
      hasTwAct: "N", // 台幣一般
      hasStockAct: "N", // 證券一般
      hasFcAct: "N", // 外幣綜存
      hasTrustAct: "N", // 信託帳戶
      emailAddress: "", // 舊戶信箱
      maskMobileNo: "", // 舊戶手機

      phoneOtpId: "",
      emailOtpId: "",
      seqNo: "",
      // 畫面參數
      mobileNo: "", // 手機驗證
      email: "", // email驗證
      emailDupCode: "", // email重複原因
      emailDupDesc: "", // email重複說明
      accountType: "", // 金融驗證方式
      accountTitle: "", // 金融驗證方式
      bankCode: "", // 銀行帳戶代碼
      bankAccount: "", // 銀行帳戶帳號
      creditCardCode: "", // 信用卡號碼
      creditCardValidDate: "", // 信用卡有效日期
      creditCardSecurityCode: "", // 信用卡安全碼
      idChangeDate: "", // 身分證換發日期
      NIDbankCode: "", // 自然人憑證的銀行代碼
      NIDbankAccount: "", // 自然人憑證的銀行帳號
      yuantaAccount: "", // 元大金融帳號
      fastID: {
        fastIDCode: "", // Fast-ID 銀行
        checkboxList: [
          {
            key: "PDFOAC04",
            text: "我已閱讀並同意",
            linkText: "元大銀行「金融Fast-ID跨機構身分驗證服務」約定事項",
            required: true,
            confirmed: false,
          },
          {
            key: "checkbox2",
            text: "我已了解並同意本行取得金融Fast-ID銀行提供之本人訊息包括",
            highlightText: "",
            required: true,
            confirmed: false,
          },
        ], // Fast-ID 條款選項
        selectedOptions: [], // fast-ID 的條款閱讀
        stan: "",
        txDateTime: "",
        idpURLScheme: "", // fast-ID QRCodeUrl
      },
    };

    const custInfo = reactive({ ...initialCustInfo });

    const setCustInfo = (newCustInfo) => {
      Object.assign(custInfo, newCustInfo);
    };

    const resetCustInfoAccount = () => {
      const resetAccountObj = {
        accountType: "", // 金融驗證方式
        accountTitle: "", // 金融驗證方式
        bankCode: "", // 銀行帳戶代碼
        bankAccount: "", // 銀行帳戶帳號
        creditCardCode: "", // 信用卡號碼
        creditCardValidDate: "", // 信用卡有效日期
        creditCardSecurityCode: "", // 信用卡安全碼
        idChangeDate: "", // 身分證換發日期
        NIDbankCode: "", // 自然人憑證的銀行代碼
        NIDbankAccount: "", // 自然人憑證的銀行帳號
        yuantaAccount: "", // 元大金融帳號
        fastID: {
          fastIDCode: "", // Fast-ID 銀行
          checkboxList: [
            {
              key: "PDFOAC04",
              text: "我已閱讀並同意",
              linkText: "元大銀行「金融Fast-ID跨機構身分驗證服務」約定事項",
              required: true,
              confirmed: false,
            },
            {
              key: "checkbox2",
              text: "我已了解並同意本行取得金融Fast-ID銀行提供之本人訊息包括",
              highlightText: "",
              required: true,
              confirmed: false,
            },
          ], // Fast-ID 條款選項
          selectedOptions: [], // fast-ID 的條款閱讀
          stan: "",
          txDateTime: "",
          idpURLScheme: "", // fast-ID QRCodeUrl
        },
      };
      Object.assign(custInfo, resetAccountObj);
    };

    const resetCustInfo = () => {
      Object.assign(custInfo, initialCustInfo);
    };

    // step2 eKYC
    const initialFaceMeInfo = {
      fastPass: false,
      applyCaseNo: "", // 案編
      url: "",
      isDesktop: "", // 判斷是桌機還是手機
      fAuthTaskstatus: "", // checkFAuthTask,
      taskUuid: "", // 用這個去取得身分證
      // 從 query 取得資料
      age: "", // 年齡
      ageRange: "", // 1. 0-17 2.18-39 3.40-54 4.55-64 5.65up
      custId: "", // 身分證字號
      birthday: "", // 出生年月日
      kycVersion: "", // kyc 問卷的版本
      branchNumber: "",
      // FaceMe 畫面上的下拉選單
      issueYear: "", // 發證日期-年
      optionIssueYear: {},
      issueMonth: "", // 發證日期-月
      optionIssueMonth: {},
      issueDay: "", // 發證日期-日
      optionIssueDay: {},
      issuePlace: "", // 發證地點
      optionIssuePlace: {},
      cardStatus: "", // 補換發狀態
      optionCardStatus: {},
      birthPlace: "", // 出生地
      birthPlaceCode: "TW", // 出生地代碼(後端給固定TW)
      issueDate: "", // 發證年月日組合成西元年
      // OCR
      // custId: "",
      // applyCaseNo: "",
      // clientName: "",
      // birthday: "",
      // birthPlace: "",
      // birthPlaceCode: "",
      // issueDate: "",
      // issuePlace: "",
      // issuePlaceCode: "",
      // cardStatus: "",
      clientName: "", // 中文姓名
      gender: "",
      marriage: "",
      householdAddrCity: "",
      householdAddrRegion: "",
      householdAddrOther: "",
      houseHoldAddr: "",
      hasCif: "N", // 決定要不要比對 cifCheckData
      cifCheckData: {
        mobileNo: "",
        contactPhoneNo: "",
        emailAddress: "",
        registerAdd1: "",
        contactAddr1: "",
        name: "",
      },
    };

    const faceMeInfo = reactive({ ...initialFaceMeInfo });

    const setFaceMeInfo = (newFaceMeInfo) => {
      Object.assign(faceMeInfo, newFaceMeInfo);
    };

    const resetFaceMeInfo = () => {
      Object.assign(faceMeInfo, initialFaceMeInfo);
    };

    const resetAll = () => {
      resetCustInfo();
      resetUserInfo();
      resetFaceMeInfo();
    };

    return {
      userInfo,
      custInfo,
      faceMeInfo,

      setUserInfo,
      setCustInfo,
      setFaceMeInfo,

      resetUserInfo,
      resetCustInfo,
      resetCustInfoAccount,
      resetFaceMeInfo,
      resetAll,
    };
  }
);
