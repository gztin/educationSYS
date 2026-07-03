import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useUserInfoStore = defineStore("onlineComfirm_userInfo", () => {
  // --- initial data ---
  // 核身狀態
  const idVerification = ref(false);

  // CIF
  const initialCustInfo = {
    hascif: "N", // 有CIF(Y:是 N:否)
    englishName: "",
    contactAddr: "",
    contactAddr1: "",
    contactAddr2: "",
    contactPhoneNo: "",
    companyPhoneNo: "",
    mobileNo: "",
    emailAddress: "",
    name: "",
    birthday: "",
    cusNational: "",
    nametype: "",
    registerAdd: "",
    postcodeRegister: "",
    employerName: "",
    companySize: "",
    nameroma50: "",
    nameroma100: "",
    fundSource: "",
    fortuneSource: "",
    expectedTxAmt: "",
    expectedTxfReq: "",
    dutyType: "",
  };

  // 個人資料
  const initialPersonalData = {
    personalId: "", // 身分證字號
    mobile: "", // 行動電話號碼
    birthday: "", // 生日

    maskMobileNo: "", // 手機(遮罩)(NCL帳號驗證取回)

    otherBankCode: "", // 他行驗證-銀行代碼
    otherAccount: "", // 他行驗證-存款帳號
    otherPhone: "", // 他行驗證-留存於他行的手機號碼
    useCifPhone: true, // 是否使用CIF手機驗證
  };

  // 對保明細資料
  const initialComfirmlData = {
    applyCaseNo: "", // 案件編號
    //公司名稱
    examAmt3: "", // 貸款金額
    grantBank: "", // 貸款交付方式-銀行
    custName: "", // 貸款交付方式-戶名
    grantAccount: "", // 貸款交付方式-帳號
    backupCheck1: "", // 貸款期限
    app1IntX: "", // 貸款利率
    searchFee: "", // 查詢費
    handFee: "", // 貸款手續費
    isExchangeFee: "", // 匯費
    otherFee: "", // 其他費用
    prdCode: "", // 貸款類型
  };

  // --- reactive data ---
  // CIF
  const custInfo = reactive({
    ...initialCustInfo,
  });

  // 個人資料
  const personalData = reactive({
    ...initialPersonalData,
  });

  // 對保資料
  const comfirmlData = reactive({
    ...initialComfirmlData,
  });

  const setCustInfo = (newCustInfo) => {
    Object.assign(custInfo, newCustInfo);
  };

  const setPersonalData = (newPersonalData) => {
    Object.assign(personalData, newPersonalData);
  };

  const setComfirmlData = (newComfirmlData) => {
    Object.assign(comfirmlData, newComfirmlData);
  };

  const resetCustInfo = () => {
    Object.assign(custInfo, initialCustInfo);
  };

  const resetPersonalData = () => {
    Object.assign(personalData, initialPersonalData);
  };

  const resetComfirmlData = () => {
    Object.assign(comfirmlData, initialComfirmlData);
  };

  const resetAll = () => {
    resetCustInfo();
    resetPersonalData();
    resetComfirmlData();
  };

  const resetAllWithoutAPIData = () => {
    resetPersonalData();
  };

  /** 修改核身狀態 */
  const setIdVerification = (status) => {
    idVerification.value = status;
  };

  return {
    custInfo,
    personalData,
    comfirmlData,
    idVerification,
    setCustInfo,
    setPersonalData,
    setComfirmlData,
    resetCustInfo,
    resetPersonalData,
    resetComfirmlData,
    resetAll,
    resetAllWithoutAPIData,
    setIdVerification,
  };
});
