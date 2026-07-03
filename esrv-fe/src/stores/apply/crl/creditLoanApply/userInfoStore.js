import { defineStore } from "pinia";
import { reactive, ref } from "vue";

export const useUserInfoStore = defineStore("creditLoanApply_userInfo", () => {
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
    rejm: "",
    statementFreq: "",
    deliveryMethod: "",
    educationLevel: "",
    educationLevelValue: "",
    contryOfRisk: "",
    camlinfo: "",
  };

  // 個人資料
  const initialPersonalData = {
    chineseName: "", // 中文姓名
    englishName: "", // 英文姓名
    personalId: "", // 身分證字號
    mobile: "", // 行動電話號碼
    email: "", // 電子郵件
    birthday: "", // 生日
    birthYear: "", // 出生年
    birthMonth: "", // 出生月
    birthDay: "", // 出生日

    romanNameFlag: "", // 是否具原住民身分?(是：Y, 否：N)
    romanName: "", // 原住民姓名
    birthPlace: "", // 出生地
    birthPlaceCode: "", // *出生地代碼
    issueDate: "", // 發證日期(YYYYMMDD)
    issueYear: "", // *發證年
    issueMonth: "", // *發證月
    issueDay: "", // *發證日
    issuePlace: "", // 發證地點
    cardStatus: "", // 身分證換發狀態(1：初發,2：補發,3：換發)
    gender: "M", // 性別 M:男 F:女
    marriage: "2", // 婚姻狀況 2:已婚 1:未婚
    education: "", // 學歷 1:博士 2:碩士 3:大學 4:專科 5:高中職 6:其他
    householdNo: "", // 戶籍郵遞區號
    householdAddr: "", // *戶籍地址-完整
    householdAddrCity: "", // 戶籍地址-城市
    householdAddrRegion: "", // 戶籍地址-區域
    householdAddrOther: "", // 戶籍地址-其他
    householdZip: "", // 戶籍電話區碼
    householdTel: "", // 戶籍電話號碼
    contactNo: "", // 通訊郵遞區號
    contactAddr: "", // *通訊地址-完整
    contactAddrCity: "", // 通訊地址-城市
    contactAddrRegion: "", // 通訊地址-區域
    contactAddrOther: "", // 通訊地址-其他
    currentZip: "", // 現居電話區碼
    currentTel: "", // 現居電話號碼

    contactSameHousehold: false, // 和戶籍地址一樣資料
    phoneSame: false, // 電話是否相同
    maskMobileNo: "", // 手機(遮罩)(NCL帳號驗證取回)

    otherBankCode: "", // 他行驗證-銀行代碼
    otherAccount: "", // 他行驗證-存款帳號
    otherPhone: "", // 他行驗證-留存於他行的手機號碼
    useCifPhone: true, // 是否使用CIF手機驗證
    relation: {
      applicantName: "", // 申請人姓名
      applicantIdNo: "", // 申請人身分證字號
      spouseName: "", // 配偶姓名（若有配偶）
      spouseIdNo: "", // 配偶身分證字號
      checkboxState: {
        otherPerson: [],
        applicantCompany: [],
        spouseCompany: [],
      },
      otherPerson: [
        // 二等親關係人
        // {
        //   id: "",
        //   title: "", // 稱謂
        //   name: "", // 姓名
        //   idNo: "", // 身分證字號
        // },
      ],
      applicantCompany: [
        // 申請人企業資料
        // {
        //   company: "", // 公司名稱
        //   companyId: "", // 公司統編
        //   jobTitle: "", // 職稱
        //   remark: "", // 備註
        // },
      ],
      spouseCompany: [
        // 配偶企業資料
        // {
        //   company: "", // 公司名稱
        //   companyId: "", // 公司統編
        //   jobTitle: "", // 職稱
        //   remark: "", // 備註
        // },
      ],
    }, // 同一關係人資料表
    relationFlag: false, // 是否啟用填寫同一關係人資料表(是：Y；否：N)
  };

  // C3資料
  const initialC3Info = {
    addFinancialDoc: true, // 需要增加其他財力證明文件嗎？
    updateType: "", // 財力證明上傳方式
    userCode: "", // 使用者代號
    userPwd: "", // 網銀密碼
    bankCode: "", // 銀行代碼
    bankAccount: "", // 銀行帳號
  };

  // FaceMe資料
  const initialFaceMeInfo = {
    custId: "",
    applyCaseNo: "",
    clientName: "",
    birthday: "",
    birthPlace: "",
    birthPlaceCode: "",
    issueDate: "",
    issuePlace: "",
    cardStatus: "",
    gender: "",
    marriage: "",
    householdAddrCity: "",
    householdAddrRegion: "",
    householdAddrOther: "",

    isDesktop: "",
    fAuthTaskstatus: "", // checkFAuthTask,
    taskUuid: "",
  };

  // 申請項目
  const initialApplyDetails = {
    agrPro1: "", // 我已詳閱並同意 金融控股公司暨各子公司間資料運用同意條款 、聲明事項
    agrPro2: "", // 我已詳閱並同意 元大銀行線上申辦金融服務約定條款 、個資同意條款 、信用貸款契約書
    agrPro3: "", // 我已詳閱並同意「資料共享同意書」。
    agrPro4: "", // 我同意於核准前進行對保。
    agrPro5: null, // 申請人是否透過代辦業者至本行辦理貸款?
    agrPro6: null, // 申請人除支付本行貸款契約書所載費用外，是否支付額外費用或報酬給任何人?
    agrPro7: null, // 本行申貸本行人員是否勸誘或不當招攬以貸款投資，購買金商品?
    agrPro8: null, // 申請人本次貸款用途是否用投資購置不動產?
    agrPro9: "", // 我同意若未完成線上申請，本行依本次留存的手機號碼或電子郵件與你聯繫

    // loanType: "循環型", // 貸款類型
    prdCode: "", // 貸款類型
    loanMonths: "", // 申貸期數
    loanMonthsList: "", // *申貸期數
    usageOfFunds: "投資理財", // 資金用途
    debtdollar: "", // 貸款金額
    branchCode: "", // 撥款帳戶分行代碼
    brankchName: "", // 撥款帳戶名稱
    bankAccount: "", // 撥款帳戶
    bankAccountData: "", // *撥款帳戶
    saleseId: "", // 業務人員編號
    recommender: "", // 引薦人員編(行員員編)
    downloadDate: "", // 契約書下載審閱日期
    downloadDateData: "", // *契約書下載審閱日期
    startDate: "", // *契約起日
    payDate: "", // *繳款日
    noticeMethod: "1", // 利率調整通知方式(1:簡訊 2:元大e櫃檯 3:網銀)

    applyCaseNo: "", // 案件編號

    careQ1: null, // 請問申請人是否受他人的指示、要求、利誘或脅迫等非出於自由意志下而決定申請本貸款?
    careQ2: null, // 請問申請人貸款申請書的資金用途是否由他人幫忙而非本人親自勾選?
    careQ3: null, // 請問申請人在申請本貸款過程中，是否經本行人員勸誘以貸款方式取得資金投資金融商品?
    careQ4: null, // 請問申請人在申請本貸款過程中，是否有本行人員以本貸款以外之金融商品作為預售條件，或以其他不當得利的方式為勸誘或招攬本貸款?
    careQ5: null, // 請問申請人申辦此貸款是否透過民間貸款公司協助辦理或送件?
    careQ6: null, // 以上問題是否由他人指示進行回答?
  };

  // 職業資料
  const initialEmploymentInformation = {
    company: "", // 公司名稱
    companyId: "", // 公司統編
    industryCode: "", // 行業類別
    jobType: "", // 職務類別
    companyNo: "", // 公司郵遞區號
    companyAddr: "", // *公司地址
    companyAddrCity: "", // 公司地址-城市
    companyAddrRegion: "", // 公司地址-區域
    companyAddrOther: "", // 公司地址-其他
    companyZip: "", // 公司電話區碼
    companyTel: "", // 公司電話號碼
    companyExt: "", // 公司電話分機號碼
    jobTitle: "", // 職稱
    arrivalDate: "", // 到職日
    arrivalDateYear: "", // *到職年
    arrivalDateMonth: "", // *到職月
    employeeType: "", // 雇用型態
    monthIncome: "", // 月收入
  };

  // 透支台幣帳戶
  const initialOverdraftAccount = {
    twdAcctInfoList: [],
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

  // C3資料
  const c3Info = reactive({
    ...initialC3Info,
  });

  // OCR資料
  const faceMeInfo = reactive({
    ...initialFaceMeInfo,
  });

  // 申請項目
  const applyDetails = reactive({
    ...initialApplyDetails,
  });

  // 職業資料
  const employmentInformation = reactive({
    ...initialEmploymentInformation,
  });

  // 透支台幣帳戶
  const overdraftAccount = reactive({
    ...initialOverdraftAccount,
  });

  const setCustInfo = (newCustInfo) => {
    Object.assign(custInfo, newCustInfo);
  };

  const setPersonalData = (newPersonalData) => {
    Object.assign(personalData, newPersonalData);
  };

  const setC3Info = (newC3Info) => {
    Object.assign(c3Info, newC3Info);
  };

  const setFaceMeInfo = (newFaceMeInfo) => {
    Object.assign(faceMeInfo, newFaceMeInfo);
  };

  const setApplyDetails = (newApplyDetails) => {
    Object.assign(applyDetails, newApplyDetails);
  };

  const setEmploymentInformation = (newEmploymentInformation) => {
    Object.assign(employmentInformation, newEmploymentInformation);
  };

  const setOverdraftAccount = (newOverdraftAccount) => {
    Object.assign(overdraftAccount, newOverdraftAccount);
  };

  const resetCustInfo = () => {
    Object.assign(custInfo, initialCustInfo);
  };

  const resetPersonalData = () => {
    Object.assign(personalData, initialPersonalData);
  };

  const resetC3Info = () => {
    Object.assign(c3Info, initialC3Info);
  };

  const resetFaceMeInfo = () => {
    Object.assign(faceMeInfo, initialFaceMeInfo);
  };

  const resetApplyDetails = () => {
    Object.assign(applyDetails, initialApplyDetails);
  };

  const resetEmploymentInformation = () => {
    Object.assign(employmentInformation, initialEmploymentInformation);
  };

  const resetOverdraftAccount = () => {
    Object.assign(overdraftAccount, initialOverdraftAccount);
  };

  const resetAll = () => {
    resetCustInfo();
    resetPersonalData();
    resetC3Info();
    resetFaceMeInfo();
    resetApplyDetails();
    resetEmploymentInformation();
    resetOverdraftAccount();
  };

  const resetAllWithoutAPIData = () => {
    resetPersonalData();
    resetC3Info();
    resetFaceMeInfo();
    resetApplyDetails();
    resetEmploymentInformation();
    resetOverdraftAccount();
  };

  /** 修改核身狀態 */
  const setIdVerification = (status) => {
    idVerification.value = status;
  };

  return {
    custInfo,
    personalData,
    c3Info,
    faceMeInfo,
    applyDetails,
    employmentInformation,
    overdraftAccount,
    idVerification,
    setCustInfo,
    setPersonalData,
    setC3Info,
    setFaceMeInfo,
    setApplyDetails,
    setEmploymentInformation,
    setOverdraftAccount,
    resetCustInfo,
    resetPersonalData,
    resetC3Info,
    resetFaceMeInfo,
    resetApplyDetails,
    resetEmploymentInformation,
    resetOverdraftAccount,
    resetAll,
    resetAllWithoutAPIData,
    setIdVerification,
  };
});
