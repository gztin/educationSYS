import { reactive, ref } from "vue";
import { defineStore } from "pinia";

// 負責儲存客戶基本資料的 (step3)

export const useUserInfoStore = defineStore("digitalApply_userInfo", () => {
  // step 狀態確認
  const initialStepStatus = [
    { key: "BasicInfoForm", value: "N", step: 0 },
    { key: "ContactInfoForm", value: "N", step: 1 },
    { key: "OccupationInfoForm", value: "N", step: 2 },
    { key: "AccountPurposeForm", value: "N", step: 3 },
    { key: "ServiceFunctionForm", value: "N", step: 4 },
  ];
  const stepStatus = reactive([...initialStepStatus]);

  const savedStepList = ref([]);

  // 個人資料
  const initialPersonalData = {
    custId: "", //身分證字號
    chineseName: "", //中文姓名
    englishName: "", //英文姓名
    indigenousName: "", //原住民姓名
    hasIndigenousName: "N", //是否有原住民姓名
    checkbox: "",
    birthPlace: "",
    legalGuardianParent: true,
    legalGuardianOther: false,
    birthday: "",
    email: "",
    projectType: "",
    branchName: "",
    branchAddr: "",
    hasCif: "N",
    trace: "", // 判斷從哪裡來
    displayTrustAct: "Y", // 如果是N就表示是從信託來的
    applyCaseNo: "",
    caseNo: "",
    lineConfirm: false, // 是否同意元大銀行LINE個人化服務
    lineAddUrl: "",
  };

  const personalData = reactive({ ...initialPersonalData });

  // 通訊資料
  const initialContactData = {
    mobile: "",
    areaCode: "", //電話區碼
    telephone: "", //市話號碼
    extensionNumber: "", //分機號碼
    registeredZipCode: "", //戶藉郵遞區號
    registeredCity: "", //戶藉城市
    registeredDistrict: "", //戶藉行政區
    registeredLocalUnitsName: "", //戶藉里鄉鎮名稱
    registeredLocalUnits: "", //戶藉里鄉鎮單位
    registeredNeighborhood: "", //戶藉鄰
    registeredAddress: "", //戶藉地址
    registeredFullAddress: "", //完整戶藉地址

    mailingZipCode: "", //通訊郵遞區號
    mailingCity: "", //通訊城市
    mailingDistrict: "", //通訊行政區
    mailingLocalUnitsName: "", //通訊里鄉鎮名稱
    mailingLocalUnits: "", //通訊里鄉鎮單位
    mailingNeighborhood: "", //通訊鄰
    mailingAddress: "", //通訊地址
    mailingFullAddress: "", //完整通訊地址

    isSameAddr: [],
    cifCheckData: "",
  };
  const contactData = reactive({ ...initialContactData });

  // 職業資料
  const initialOccupationData = {
    subSector: "", //行業類別
    cifSubSector: "", //行業類別(cif)
    occupation: "", //職業類別
    cifOccupation: "", //職業類別(cif)
    jobOtherDesc: "", //請敘明職業
    jobType: "", //職務類別
    employer: "", //任職公司
  };

  const occupationData = reactive({ ...initialOccupationData });

  // 開戶目的
  const initialAccountPurpose = reactive({
    accountPurpose: "", //開戶目的
    accountPurposeReason: "", //開戶原因
    unifiedBusinessNumber: "", //任職公司統一編號
    expectedTransactionAmountByMonth: "", //每月預期交易金額
    expectedTransactionAmount: "", //預期交易金額
    expectedTransactionFrequency: "", //預期交易頻率
    wealthSource: "", //存款資金來源
    otherInformation: "", //其他說明
    fundsSourcePurpose: "", //資產財富來源
  });

  const accountPurpose = reactive({ ...initialAccountPurpose });

  // 服務功能
  const initialServiceFunction = reactive({
    debitCard: "N", //金融卡
    nonAgreedTransfer: "N", //非約定轉帳功能
    usePay: "N", //晶片金融卡繳費功能
    phoneBank: "N", //電話銀行
    phoneBankPassword: "", //電話銀行密碼
    encPhoneBankPassword: "", //加密後的電話銀行密碼
    phoneBankPassword2: "", //再次確認電話銀行密碼
    networkUsername: "", //網銀使用者代號
    networkPassword: "", //網銀密碼
    encNetworkPassword: "", //加密後的網銀密碼
    networkPassword2: "", //再次確認網銀密碼
    applySecuritiesAccount: "N", //加開證劵帳戶
    referrerId: "", // 專案推廣人ID
    isCoupon: "N", //是否有優惠代碼
    couponCode: "", //優惠代碼
    showCoupon: true, //是否顯示優惠代碼
    showSecurities: true, //是否顯示加開證券帳戶
    showUser: true, //是否顯示網銀使用者代號密碼
    showTel: true, //是否顯示電話語音
    acctTypeThree: false, //是否三類帳戶
    encSessionKey: "",
    selectedOptions: [],
    disableApplySecurities: false, //是否關閉選擇加開證券帳戶
  });

  const serviceFunction = reactive({ ...initialServiceFunction });

  const initialResult = reactive({
    txnDate: "", // 預約完成交易日期
    txnTime: "", // 預約完成交易時間
    txnVerifyDate: "", // 法代驗證日期
    txnResult: "S", // 預約交易結果S:成功:F:失敗 IDF:辨識失敗
    txnErrorCode: "", // error code
    txnErrorMessage: "", //error message
    preKycLevel: "",
    nowKycLevel: "",
    secUrl: "", //元大證券開戶Url
  });

  const result = reactive({ ...initialResult });

  const kycQuestions = ref([]);

  const setKycQuestions = (newKycQuestions) => {
    kycQuestions.value = newKycQuestions;
  };

  const setStepStatus = (newStatusObj) => {
    for (const [key, newValue] of Object.entries(newStatusObj)) {
      const target = stepStatus.find((item) => item.key === key);
      if (target) {
        target.value = newValue;
      }
    }
  };
  const setPersonalData = (newPersonalData) => {
    Object.assign(personalData, newPersonalData);
  };
  const setSavedStepList = (newSavedStep) => {
    // 僅接受 number，且去重
    if (typeof newSavedStep !== "number") return;
    if (!savedStepList.value.includes(newSavedStep)) {
      savedStepList.value.push(newSavedStep);
      // 可選：照數字小到大排序，方便 debug
      savedStepList.value.sort((a, b) => a - b);
    }
  };

  const setContactData = (newContactData) => {
    Object.assign(contactData, newContactData);
  };

  const setAccountPurpose = (newAccountPurpose) => {
    Object.assign(accountPurpose, newAccountPurpose);
  };

  const setOccupationData = (newOccupationData) => {
    Object.assign(occupationData, newOccupationData);
  };

  const setServiceFunction = (newServiceFunction) => {
    Object.assign(serviceFunction, newServiceFunction);
  };

  const setResult = (newResult) => {
    Object.assign(result, newResult);
  };

  const resetStepStatus = () => {
    Object.assign(stepStatus, initialStepStatus);
  };
  const resetSavedStepList = () => {
    savedStepList.value = [];
  };

  const resetPersonalData = () => {
    Object.assign(personalData, initialPersonalData);
  };

  const resetOccupationData = () => {
    Object.assign(occupationData, initialOccupationData);
  };

  const resetContactData = () => {
    Object.assign(contactData, initialContactData);
  };

  const resetAccountPurpose = () => {
    Object.assign(accountPurpose, initialAccountPurpose);
  };

  const resetServiceFunction = () => {
    Object.assign(contactData, initialServiceFunction);
  };

  const resetResult = () => {
    Object.assign(result, initialResult);
  };

  const resetKycQuestions = () => {
    kycQuestions.value = [];
  };

  const resetAll = () => {
    resetStepStatus();
    resetSavedStepList();
    resetPersonalData();
    resetOccupationData();
    resetContactData();
    resetAccountPurpose();
    resetServiceFunction();
    resetResult();
    resetKycQuestions();
  };

  const resetAllWithoutAPIData = () => {
    resetPersonalData();
  };

  return {
    stepStatus,
    savedStepList,
    personalData,
    occupationData,
    accountPurpose,
    contactData,
    serviceFunction,
    result,
    kycQuestions,
    setStepStatus,
    setSavedStepList,
    setPersonalData,
    setOccupationData,
    setAccountPurpose,
    setContactData,
    setServiceFunction,
    setResult,
    setKycQuestions,
    resetStepStatus,
    resetSavedStepList,
    resetPersonalData,
    resetOccupationData,
    resetAccountPurpose,
    resetAll,
    resetAllWithoutAPIData,
  };
});
