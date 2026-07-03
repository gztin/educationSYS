import { defineStore } from "pinia";
import { reactive } from "vue";

export const useUserInfoStore = defineStore("personalAccount_userInfo", () => {
  // --- initial data ---
  // 個人戶預約起始流程表單資料
  const initialReservation = {
    custId: "", // 身分證字號
    custIdMask: "", // 身分證字號Mask
    birthday: "", // 出生年月日
    isForeigner: false, // 是否為外國人
    age: 20, //年齡
    phoneOtpId: "",
    applyCaseNo: "", // 案件編號

    radioResult: "",
    phoneNumber: "", //手機號碼
    mobileNoSuccessTime: "", //手機號碼驗證成功時間
    email: "", //email
    emailSuccessTime: "", //電子信箱驗證成功時間
    emailDupCode: "", //email重複原因
    emailDupDesc: "", //EMAIL重複說明
    otpId: "", //otp id from createOtp API
    bank: "",

    crsIdentity: "", //稅務身份(Y:是 N:否)
  };

  // CIF
  const initialCustInfo = {
    hascif: "N", // 有CIF(Y:是 N:否)
    mobileNoCif: "", // 行動電話(CIF)
    emailCif: "", // EMAIL(CIF)
    englishName: "", // 英文姓名
    contactAddr: "",
    contactAddr1: "", // 通訊地址1
    contactAddr2: "", // 通訊地址2
    contactPhoneNo: "", // 通訊電話
    companyPhoneNo: "", // 公司電話
    mobileNo: "", // 行動電話號碼
    emailAddress: "", // EMAIL
    name: "", // 姓名(個人)
    birthday: "", // 生日及設立日期
    cusNational: "", // 客戶國籍別(三碼)
    nametype: "", // 稱謂X(02)+姓名登記態樣X(01)
    registerAdd: "", // 戶籍地址1
    postcodeRegister: "", // 戶籍地址郵遞區號
    employerName: "", // 就職公司/單位
    companySize: "", // 個人職業別
    nameroma50: "", // 羅馬拼音戶第1-50位
    nameroma100: "", // 羅馬拼音戶第51-100位
    fundSource: "", // 資金來源
    fortuneSource: "", // 財富來源
    expectedTxAmt: "", // 預期交易金額
    expectedTxfReq: "", // 預期交易頻率
    dutyType: "", // 個人戶職務類別/法人戶特定行業別
    maskMobileNo: "", // 手機(遮罩)
    maskEmailAddr: "", // 電子信箱(遮罩)
    trustAccount: false, //信託戶
    subSector: "", //行業別
    occupation: "", //職業類別
    jobType: "", //職務類別
  };

  const initialAccountType = {
    applyTrustAccount: true, //申辦信託帳戶
    applyCreditCard: true, //申辦信用卡
    selectedOptions: [], //同意書
    agreeApplyTerm1: "", //口我已閱讀並同意帳戶往來暨相關服務約定書
    agreeApplyTerm2: "", //口我已閱讀並同意隱私權保護聲明
    agreeApplyTerm3: "", //口我已閱讀共同行銷客戶基本資料使用聲明連動與數存一致條款
    agreeApplyTerm3Agree: "", //同意共同行銷客戶基本資料使用聲明連動與數存一致條款
    openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
    accountType: "", //帳戶類別: 2002 活期存款帳戶/ 2004 綜合存款帳戶
    productType: "", //開戶類別: 0001 一般戶/0002 證券戶
  };

  // 身分驗證-填寫證件資料
  const initialUserInfo = {
    chineseName: "", //中文姓名
    registrationYear: "", //發證年
    registrationMonth: "", //發證月
    registrationDay: "", //發證日
    issueDate: "", //發證日期
    registrationPlace: "", //發證地點
    idStatus: "", //補換發狀態
  };

  // 個人資料
  const initialPersonalData = {
    chineseName: "",
    englishName: "",
    countryName: "",
    birthplace: "",
    subSector: "", //行業別
    occupation: "", //職業類別
    jobType: "", //職務類別
    employer: "", //任職公司
  };

  // 通訊資料
  const initialContactData = {
    countryCode: { value: "886", label: "+886", country: "台灣" }, //電話國碼
    areaCode: "", //電話區碼
    telephone: "", //市話號碼
    extensionNumber: "", //分機號碼

    registeredZipCode: "", //戶籍郵遞區號
    registeredCity: "", //戶籍城市
    registeredDistrict: "", //戶籍行政區
    registeredLocalUnitsName: "", //戶籍里鄉鎮名稱
    registeredLocalUnits: "", //戶籍里鄉鎮單位
    registeredNeighborhood: "", //戶籍鄰
    registeredAddress: "", //戶籍地址
    registeredFullAddress: "", //完整戶籍地址

    mailingSamRegistered: [], //和戶籍地址一樣資料
    mailingZipCode: "", //通訊郵遞區號
    mailingCity: "", //通訊城市
    mailingDistrict: "", //通訊行政區
    mailingLocalUnitsName: "", //通訊里鄉鎮名稱
    mailingLocalUnits: "", //通訊里鄉鎮單位
    mailingNeighborhood: "", //通訊鄰
    mailingAddress: "", //通訊地址
    mailingFullAddress: "", //完整通訊地址

    engZipCode: "", //英文郵遞區號
    engCity: "", //英文城市
    engAddressLine1: "", //英文地址1
    engAddressLine2: "", //英文地址2
    checkbox: [],
  };

  // 法人代理人資料1
  const initialLegalGuardian1 = {
    representatives: [],
    skipStep: false,
    nationality: { value: "TW", label: "中華民國" },
    custId: "",
    userCName: "",
    englishName: "",
    YOB: "",
    MOB: "",
    DOB: "",
    checkbox: [],
  };

  // 法人代理人資料2
  const initialLegalGuardian2 = {
    nationality: "",
    custId: "",
    userCName: "",
    englishName: "",
    YOB: "",
    MOB: "",
    DOB: "",
  };

  // 開戶目的
  const initialAccountPurpose = {
    twAccountPurpose: "", //臺幣帳戶開戶目的
    forexAccountPurpose: "", //外幣帳戶開戶目的
    wealthSource: "", //存款資金來源
    fundsSourcePurpose: "", //資產財富來源
    expectedTransactionAmount: "", //預期交易金額
    expectedTransactionFrequency: "", //預期交易頻率
  };

  // 服務開通
  const initialAccountServiceInfo = {
    passbook: "", //是否需要臺幣存摺
    foreignCurrencyPassbook: "", //是否需要外幣存摺
    billType: "", //帳單格式
    debitCard: "", //金融卡
    agreedTransfer: "Y", //約定轉帳功能
    nonAgreedTransfer: "Y", //非約定轉帳功能
    domesticConsumption: "Y", //國內消費扣款功能
    internationalConsumption: "Y", //國外消費刷卡功能
    internationalWithdrawal: "Y", //國外提款功能
    networkUsername: "", //使用者代號
    networkTransfer: "Y", //本人本行轉帳功能
    networkAgreedTransfer: "", //網路約定轉帳功能
    networkOTPService: "Y", //OTP簡訊密碼服務
    networkVoiceService: "N", //語音服務
    isNnbApply: "N", //是否開通網路銀行
    accountList: [], // 約定轉入帳號清單
  };

  // 申辦信用卡
  const initialCreditCardInfo = {
    cardName: "", //信用卡名
    cardOption: "", //信用卡下拉選單
    highestEducation: "", //最高學歷
    graduationSchool: "", //畢業國小
    maritalStatus: "", //婚姻狀況
    houseStatus: "", //住宅狀況
    industryType: "", //行業別
    jobTitle: "", //職稱
    onboardingDate: "", //到職日
    annualSalary: "", //年收入金額
    city: "", //公司地址-城市
    district: "", //公司地址-區
    address: "", // 公司地址
    contactType: "", //聯絡或帳單寄送地址
    deliveryType: "", //卡片領取方式
    email: "", //電子信箱
    billCheckbox: [], //同意申請電子帳單，但不寄送實體帳單
    billSelectedOptions: [],
    creditCardYN: false, //是否有信用卡
    showInput: true, //儲存隱藏顯示狀態
    minInstallmentAmount: "", // 最低分期金額
    checkboxList: [],
    selectedOptions: [],
  };

  // 分行預約
  const initialBookBankInfo = {
    city: "", //城市
    district: "", //區
    bank: "", // 分行
    date: "", //預約日期
    other: "", //其它服務
    txnDate: "2024-12-13 09:00:00", // 預約完成交易日期
    // txnTime: "09:00:00", // 預約完成交易時間
    txnResult: "S", // 預約交易結果S:成功:F:失敗
    bookDateTime: "",
  };

  // --- reactive data ---
  // 個人戶預約起始流程表單資料
  const reservationUser = reactive({
    ...initialReservation,
  });

  // CIF api data
  const custInfo = reactive({ ...initialCustInfo });

  // 申辦的項目
  const accountType = reactive({
    ...initialAccountType,
  });

  // 身分驗證-填寫證件資料
  const userInfo = reactive({ ...initialUserInfo });

  // 個人資料
  const personalData = reactive({
    ...initialPersonalData,
  });

  // 通訊資料
  const contactData = reactive({
    ...initialContactData,
  });

  // 法人代理人資料1
  const legalGuardian1 = reactive({
    ...initialLegalGuardian1,
  });

  // 法人代理人資料2
  const legalGuardian2 = reactive({
    ...initialLegalGuardian2,
  });

  // 開戶目的
  const accountPurpose = reactive({
    ...initialAccountPurpose,
  });

  // 服務開通
  const accountServiceInfo = reactive({
    ...initialAccountServiceInfo,
  });

  // 申辦信用卡
  const creditCardInfo = reactive({
    ...initialCreditCardInfo,
  });

  // 分行預約
  const bookBankInfo = reactive({
    ...initialBookBankInfo,
  });

  // --- methods ---
  const setReservationUser = (newReservationUser) => {
    Object.assign(reservationUser, newReservationUser);
  };

  const setCustInfo = (newCustInfo) => {
    Object.assign(custInfo, newCustInfo);
  };

  const setUserInfo = (newUserInfo) => {
    Object.assign(userInfo, newUserInfo);
  };

  const setPersonalData = (newPersonalData) => {
    Object.assign(personalData, newPersonalData);
  };

  const setContactData = (newContactData) => {
    Object.assign(contactData, newContactData);
  };

  const setLegalGuardian1 = (newLegalGuardian1) => {
    Object.assign(legalGuardian1, newLegalGuardian1);
  };

  const setLegalGuardian2 = (newLegalGuardian1) => {
    Object.assign(legalGuardian2, newLegalGuardian1);
  };

  const setAccountPurpose = (newAccountPurpose) => {
    Object.assign(accountPurpose, newAccountPurpose);
  };

  const setAccountServiceInfo = (newAccountServiceInfo) => {
    Object.assign(accountServiceInfo, newAccountServiceInfo);
  };

  const setCreditCardInfo = (newCreditCardInfo) => {
    Object.assign(creditCardInfo, newCreditCardInfo);
  };

  const setBookBankInfo = (newBookBankInfo) => {
    Object.assign(bookBankInfo, newBookBankInfo);
  };

  const addAccountInfo = (accountInfo) => {
    accountServiceInfo.accountList.push(accountInfo);
  };

  const updateAccountInfo = (index, updatedInfo) => {
    Object.assign(accountServiceInfo.accountList[index], updatedInfo);
  };

  const setAccountType = (newAccountType) => {
    Object.assign(accountType, newAccountType);
  };

  const resetReservationUser = () => {
    Object.assign(reservationUser, initialReservation);
  };

  const resetCustInfo = () => {
    Object.assign(custInfo, initialCustInfo);
  };

  const resetAccountType = () => {
    Object.assign(accountType, initialAccountType);
  };

  const resetUserInfo = () => {
    Object.assign(userInfo, initialUserInfo);
  };

  const resetPersonalData = () => {
    Object.assign(personalData, initialPersonalData);
  };

  const resetContactData = () => {
    Object.assign(contactData, initialContactData);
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

  const resetAccountServiceInfo = () => {
    Object.assign(accountServiceInfo, initialAccountServiceInfo);
  };

  const resetCreditCardInfo = () => {
    Object.assign(creditCardInfo, initialCreditCardInfo);
  };

  const resetBookBankInfo = () => {
    Object.assign(bookBankInfo, initialBookBankInfo);
  };

  const resetAll = () => {
    resetReservationUser();
    resetCustInfo();
    resetAccountType();
    resetUserInfo();
    resetPersonalData();
    resetContactData();
    resetLegalGuardian1();
    resetLegalGuardian2();
    resetAccountPurpose();
    resetAccountServiceInfo();
    resetCreditCardInfo();
    resetBookBankInfo();
  };

  const resetAllWithoutAPIData = () => {
    resetReservationUser();
    resetPersonalData();
    resetUserInfo();
    resetContactData();
    resetLegalGuardian1();
    resetLegalGuardian2();
    resetAccountPurpose();
    resetAccountServiceInfo();
    resetCreditCardInfo();
    resetBookBankInfo();
  };

  return {
    reservationUser,
    custInfo,
    accountType,
    userInfo,
    personalData,
    contactData,
    legalGuardian1,
    legalGuardian2,
    accountPurpose,
    accountServiceInfo,
    creditCardInfo,
    bookBankInfo,
    setReservationUser,
    setCustInfo,
    setAccountType,
    setUserInfo,
    setBookBankInfo,
    setPersonalData,
    setContactData,
    setLegalGuardian1,
    setLegalGuardian2,
    setAccountPurpose,
    setAccountServiceInfo,
    setCreditCardInfo,
    addAccountInfo,
    updateAccountInfo,
    resetReservationUser,
    resetCustInfo,
    resetAccountType,
    resetUserInfo,
    resetPersonalData,
    resetContactData,
    resetLegalGuardian1,
    resetLegalGuardian2,
    resetAccountPurpose,
    resetAccountServiceInfo,
    resetCreditCardInfo,
    resetBookBankInfo,
    resetAll,
    resetAllWithoutAPIData,
  };
});
