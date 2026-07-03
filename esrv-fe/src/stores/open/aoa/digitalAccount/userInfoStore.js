import { defineStore } from "pinia";
import { reactive } from "vue";

export const useUserInfoStore = defineStore("digitalAccount_userInfo", () => {
  // api data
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

  const custInfo = reactive({ ...initialCustInfo });

  const initialResponse = {
    account: "",
    amtFromCif: "",
    amtFromNew: "",
    assetsFromCif: "",
    assetsFromNew: "",
    birthday: "",
    booktype: "",
    bookEndTime: "",
    bookStartTime: "",
    bookNum: "",
    custId: "",
    dueDate: "",
    employerCif: "",
    employerNew: "",
    englishName: "",
    errMsg: "",
    expireDueDate: "",
    exptransAmtCif: "",
    exptransAmtNew: "",
    exptransTimesCif: "",
    exptransTimesCew: "",
    fcAccount: "",
    fcBookType: "",
    flowStep: "",
    idcertifyCH: "",
    idCardCategory: "",
    idProdDate: "",
    idGetCardDate: "",
    idSerialNumber: "",
    idIssueCity: "",
    idIssueType: "",
    jobCatCif: "",
    jobCatNew: "",
    jobTitleCif: "",
    jobTitleNew: "",
    neweIdDataList: "",
    oaKind: "",
    otherDesc: "",
    productType: "",
    reptOnlyone: "",
    reptCustid1: "",
    reptName1: "",
    reptEngName1: "",
    reptBirthday1: "",
    reptNationality1: "",
    reptCustid2: "",
    reptName2: "",
    reptEngname2: "",
    reptBirthday2: "",
    reptNationality2: "",
    servBranch: "",
    txnDate: "",
    txnTime: "",
    txnResult: "",
    userCName: "",
  };

  const response = reactive({ ...initialResponse });

  //證件上傳
  const initialUserInfo = {
    personalId: "", //身分證字號
    personalIdMask: "", //身分證字號(隱碼)
    birthdayFull: "", //出生年月日
    personalName: "", //中文姓名
    birthYear: "", //出生年
    birthMonth: "", //出生月
    birthDay: "", //出生日
    registrationYear: "", //發證年
    registrationMonth: "", //發證月
    registrationDay: "", //發證日
    registrationPlace: "", //發證地點
    idStatus: "", //補換發狀態
    idCardPhoto1: "", //身分證正面
    idCardPhoto2: "", //身分證反面
    secondIdCardPhoto: "", //第2證件
    age: "", //年齡
  };

  const userInfo = reactive({ ...initialUserInfo });

  // OCR資料
  const initialOcrInfo = {
    message: "",
    custId: "",
    userCName: "",
    birthYear: "",
    birthMoon: "",
    birthDay: "",
    gender: "",
    idIssueYear: "",
    idIssueMoon: "",
    idIssueDay: "",
    idIssueCity: "",
    idIssueType: "",
    father: "",
    mother: "",
    spouse: "",
    farewell: "",
    born: "",
    address: "",
  };

  const ocrInfo = reactive({ ...initialOcrInfo });

  // 個人資料
  const initialPersonalData = {
    chineseName: "",
    englishName: "",
    occupation: "", //職業類別
    jobType: "",
    employer: "",
    areaCode: "", //電話區碼
    telephone: "", //市話號碼
    extensionNumber: "", //分機號碼
    mobileNumber: "", //手機號碼
    maskMobileNo: "", // 手機(遮罩)
    registeredZipCode: "", //戶籍郵遞區號
    registeredCity: "", //戶籍城市
    registeredDistrict: "", //戶籍行政區
    registeredLocalUnitsName: "", //戶籍里鄉鎮名稱
    registeredLocalUnits: "", //戶籍里鄉鎮單位
    registeredNeighborhood: "", //戶籍鄰
    registeredAddress: "", //戶籍地址

    mailingSamRegistered: false, //和戶籍地址一樣資料
    mailingZipCode: "", //通訊郵遞區號
    mailingCity: "", //通訊城市
    mailingDistrict: "", //通訊行政區
    mailingLocalUnitsName: "", //通訊里鄉鎮名稱
    mailingLocalUnits: "", //通訊里鄉鎮單位
    mailingNeighborhood: "", //通訊鄰
    mailingAddress: "", //通訊地址

    engZipCode: "", //英文郵遞區號
    engCity: "", //英文城市
    engAddressLine1: "", //英文地址1
    engAddressLine2: "", //英文地址2
  };

  const personalData = reactive({ ...initialPersonalData });

  // 法人代理人資料1
  const initialLegalGuardian1 = {
    isROC: true,
    id: "",
    chineseName: "",
    engName: "",
    YOB: "",
    MOB: "",
    DOB: "",
    checkbox: [],
  };

  const legalGuardian1 = reactive({ ...initialLegalGuardian1 });

  // 法人代理人資料2
  const initialLegalGuardian2 = {
    isROC: true,
    id: "",
    chineseName: "",
    engName: "",
    YOB: "",
    MOB: "",
    DOB: "",
  };

  const legalGuardian2 = reactive({ ...initialLegalGuardian2 });

  //台幣帳戶升級
  const initialAccountUpgrade = {
    //數位台幣帳戶
    accountList: [],
  };

  const accountUpgrade = reactive({ ...initialAccountUpgrade });

  //外幣帳戶升級
  const initialFcAccountUpgrade = {
    accountList: [],
  };

  const fcAccountUpgrade = reactive({ ...initialFcAccountUpgrade });

  // 開戶目的
  const initialAccountPurpose = reactive({
    wealthSource: "", //存款資金來源
    fundsSource: "", //資產財富來源
    expectedTransactionAmount: "", //預期交易金額
    expectedTransactionFrequency: "", //預期交易頻率
  });

  const accountPurpose = reactive({ ...initialAccountPurpose });

  // 分行預約
  const initialBookBankInfo = reactive({
    city: "", //城市
    district: "", //區
    bank: "", // 分行資訊
    date: "", //預約日期
    expireDueDate: "", // 預約開戶到期日
    time: "", //預約時間

    bookDateTime: "",
    bookStartTime: "", //預約開戶起始時段(迎賓系統)
    bookEndTime: "", //預約開戶結束時段(迎賓系統)
    bookNum: "", // 取號號碼

    other: "", //其它服務
    txnDate: "", // 預約完成交易日期
    txnTime: "", // 預約完成交易時間
    txnResult: "", // 預約交易結果S:成功:F:失敗

    resCode: "",
    resMsg: "",
    txnDateTime: "",
    txSeq: "",
    branchCode: "",
    serviceCode: "",
  });

  const bookBankInfo = reactive({ ...initialBookBankInfo });

  const setCustInfo = (newCustInfo) => {
    Object.assign(custInfo, newCustInfo);
  };

  const setResponse = (newResponse) => {
    Object.assign(response, newResponse);
  };

  const setUserInfo = (newUserInfo) => {
    Object.assign(userInfo, newUserInfo);
  };

  const setPersonalData = (newPersonalData) => {
    Object.assign(personalData, newPersonalData);
  };

  const setLegalGuardian1 = (newLegalGuardian1) => {
    Object.assign(legalGuardian1, newLegalGuardian1);
  };

  const setLegalGuardian2 = (newLegalGuardian2) => {
    Object.assign(legalGuardian2, newLegalGuardian2);
  };

  const setAccountPurpose = (newAccountPurpose) => {
    Object.assign(accountPurpose, newAccountPurpose);
  };

  const setAccountUpgrade = (newAccountUpgrade) => {
    Object.assign(accountUpgrade, newAccountUpgrade);
  };

  const setFcAccountUpgrade = (newFcAccountUpgrade) => {
    Object.assign(fcAccountUpgrade, newFcAccountUpgrade);
  };

  const setBookBankInfo = (newBookBankInfo) => {
    Object.assign(bookBankInfo, newBookBankInfo);
  };

  const setOcrInfo = (newOcrInfo) => {
    Object.assign(ocrInfo, newOcrInfo);
  };

  const resetCustInfo = () => {
    Object.assign(custInfo, initialCustInfo);
  };

  const resetResponse = () => {
    Object.assign(response, initialResponse);
  };

  const resetUserInfo = () => {
    Object.assign(userInfo, initialUserInfo);
  };

  const resetPersonalData = () => {
    Object.assign(personalData, initialPersonalData);
  };

  const resetLegalGuardian1 = () => {
    Object.assign(legalGuardian1, initialLegalGuardian1);
  };

  const resetLegalGuardian2 = () => {
    Object.assign(legalGuardian2, initialLegalGuardian2);
  };

  const resetAccountPurpose = () => {
    Object.assign(accountPurpose, initialAccountPurpose);
  };

  const resetAccountUpgrade = () => {
    Object.assign(accountUpgrade, initialAccountUpgrade);
  };

  const resetFcAccountUpgrade = () => {
    Object.assign(fcAccountUpgrade, initialFcAccountUpgrade);
  };

  const resetBookBankInfo = () => {
    Object.assign(bookBankInfo, initialBookBankInfo);
  };

  const resetOcrInfo = () => {
    Object.assign(ocrInfo, initialOcrInfo);
  };

  const resetAll = () => {
    resetCustInfo();
    resetResponse();
    resetUserInfo();
    resetPersonalData();
    resetLegalGuardian1();
    resetLegalGuardian2();
    resetAccountPurpose();
    resetAccountUpgrade();
    resetFcAccountUpgrade();
    resetBookBankInfo();
    resetOcrInfo();
  };

  const resetAllWithoutAPIData = () => {
    resetUserInfo();
    resetPersonalData();
    resetLegalGuardian1();
    resetLegalGuardian2();
    resetBookBankInfo();
    resetOcrInfo();
  };

  return {
    userInfo,
    custInfo,
    ocrInfo,
    personalData,
    legalGuardian1,
    legalGuardian2,
    accountPurpose,
    accountUpgrade,
    fcAccountUpgrade,
    bookBankInfo,
    response,
    setCustInfo,
    setOcrInfo,
    setBookBankInfo,
    setPersonalData,
    setLegalGuardian1,
    setLegalGuardian2,
    setAccountPurpose,
    setAccountUpgrade,
    setFcAccountUpgrade,
    setUserInfo,
    setResponse,
    resetCustInfo,
    resetResponse,
    resetUserInfo,
    resetPersonalData,
    resetLegalGuardian1,
    resetLegalGuardian2,
    resetAccountPurpose,
    resetAccountUpgrade,
    resetFcAccountUpgrade,
    resetBookBankInfo,
    resetOcrInfo,
    resetAll,
    resetAllWithoutAPIData,
  };
});
