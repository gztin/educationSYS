<template>
  <router-view />
</template>

<script setup>
import { ref, provide, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConstantsStore } from "@/stores/constantsStore";
import {
  aoaDataUpload,
  acctFinishApply,
} from "@/stores/open/aoa/digitalApply/aoaDataUpload";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";
import aoaService from "@/apis/aoa.js";
import zipcode from "@/utils/zipcodeUtils";
import { toHalfWidth, toFullWidth } from "@/utils/commonUtils";
import { upJsonFormat } from "@/utils/commonUtils";
import esrvService from "@/apis/esrv";

const router = useRouter();

// Pinia
const userInfoStore = useUserInfoStore();
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const { setGlobalLoading } = useGlobalStore();
const userInfo = userVerificationStore.userInfo;

const {
  getOpenAnAccountCodeList,
  getFundsCodeList,
  getWealthCodeList,
  getTransactionAmountCodeList,
  getMonthTransactionAmountCodeList,
  getTransactionFrequencyCodeList,
  getIndustryCategoryList,
  getJobCategoriesList,
  getJobCategoryList,
  updateIndustryCategoryList,
  updateJobCategoriesList,
  updateJobCategoryList,
} = useConstantsStore();

onMounted(async () => {
  await getNamingFileByApName();
  await getDigAcctFillInDataQuery();
  router.push({ name: componentList[0].path });
});

// 目前是哪一步驟
const currentStep = ref(0);

// 模式 'normal', 'modify'
const pageType = ref("normal");

// 步驟
const componentList = [
  { name: "基本資料", path: "BasicInfoForm", saveData: true, step: 1 },
  { name: "通訊資料", path: "ContactInfoForm", saveData: true, step: 2 },
  { name: "職業資料", path: "OccupationInfoForm", saveData: true, step: 3 },
  { name: "開戶目的", path: "AccountPurposeForm", saveData: true, step: 4 },
  { name: "服務功能", path: "ServiceFunctionForm", saveData: true, step: 5 },
  // { name: '同意約定事項', path: TermsAgreementForm },
  { name: "確認開戶資料", path: "AccountConfirm", saveData: false },
  {
    name: "未滿18歲需由法定代理人進行身分驗證",
    path: "LegalRepresentativeForm",
    saveData: true,
    step: 6,
  },
];

const saveCurrentStepIfNeeded = async (nextIndex) => {
  if (!componentList[currentStep.value].saveData) return true;

  setGlobalLoading(true);
  try {
    const apiStep = componentList[currentStep.value].step;

    const res = await aoaDataUpload(apiStep);

    // --- 第二層保險：比對後端回應是否真的存的是預期的步驟 ---
    const savedStep = res?.body?.savedStep ?? apiStep;

    if (savedStep) userInfoStore.setSavedStepList(savedStep);

    if (nextIndex === 5) {
      await aoaDataUpload(0);
    }

    return true;
  } catch (error) {
    console.error("aoaDataUpload failed:", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const goNext = async (nextIndex) => {
  const ok = await saveCurrentStepIfNeeded(nextIndex);
  if (!ok) return;

  // 跳頁
  if (nextIndex > 6) {
    goToResultPage();
  } else {
    currentStep.value = nextIndex;
    router.push({ name: componentList[currentStep.value].path });
  }
};

const goPrev = (step) => {
  if (currentStep.value > 0) {
    currentStep.value = step;
    router.push({ name: componentList[currentStep.value].path });
  }
};

const goToStep = async (stepIndex, newPageType) => {
  if (
    stepIndex === 5 &&
    newPageType === "normal" &&
    componentList[currentStep.value].saveData
  ) {
    setGlobalLoading(true);
    try {
      const apiStep = componentList[currentStep.value].step;
      const res = await aoaDataUpload(apiStep);

      // --- 第二層保險：比對後端回應是否真的存的是預期的步驟 ---
      const savedStep = res?.body?.savedStep ?? apiStep;

      if (savedStep) userInfoStore.setSavedStepList(savedStep);
    } catch (error) {
      console.error("aoaDataUpload failed:", error);
      // API 失敗時停在當前頁面，不繼續跳頁
      return;
    } finally {
      setGlobalLoading(false);
    }
  }
  if (stepIndex >= 0 && stepIndex < componentList.length) {
    currentStep.value = stepIndex;
    router.push({ name: componentList[currentStep.value].path });
    pageType.value = newPageType;
  }
};

watch(currentStep, () => {
  // 切換頁面滾動到最上方
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 取列表
const getNamingFileByApName = async () => {
  try {
    const request1 = {
      apNames: ["INDUSTRYCODE_TYPE"],
    };
    const request2 = {
      types: ["OccupationCategory", "JobTitle"],
    };
    const [namingFileRes, optionListRes] = await Promise.all([
      esrvService.getNamingFileByApName(request1),
      esrvService.getOptionListByType(request2),
    ]);
    if (
      namingFileRes.status === 200 &&
      optionListRes.status === 200 &&
      namingFileRes.body &&
      optionListRes.body
    ) {
      namingFileRes.body.forEach((item) => {
        switch (item.apName) {
          case "INDUSTRYCODE_TYPE": {
            updateIndustryCategoryList(
              upJsonFormat(item.namingFileInRs, "name", "value")
            );
            break;
          }

          default:
            break;
        }
      });
      optionListRes.body.forEach((item) => {
        switch (item.type) {
          case "OccupationCategory": {
            updateJobCategoriesList(
              upJsonFormat(item.optionList, "value", "cnname")
            );
            break;
          }
          case "JobTitle": {
            updateJobCategoryList(
              upJsonFormat(item.optionList, "value", "cnname")
            );
            break;
          }

          default:
            break;
        }
      });
    } else {
      console.error("getNamingFileByApName error");
    }
  } catch (error) {
    console.error(error);
  }
};

/** 查詢數存開戶資料填寫 */
const getDigAcctFillInDataQuery = async () => {
  const request = {
    custId: userInfo.custId,
  };
  try {
    const response = await aoaService.digAcctFillInDataQuery(request);
    if (response.status === 200 && response.body.step0.hasFilledForm) {
      openAccountOpeningStatus(response);
    } else if (response.status === 200 && response.body) {
      updatePageData(response);
    }
  } catch (error) {
    console.error(error);
  }
};

/**
 * 更新頁面資料 - 全部資料都跟後端拿，包含用戶之前填寫的所有內容
 * @param {Object} response 後端回傳的完整資料
 */
const updatePageData = (response) => {
  // 解構後端回傳參數
  const { step0, step1, step2, step3, step4, step5, step6, cifCheckData } =
    response.body;
  const personalData = {
    custId: response.body?.custId ?? "", //身分證字號檢核
    caseNo: response.body.caseNo ?? "",
    applyCaseNo: response.body.applyCaseNo ?? "",
    projectType: response.body.projectType ?? "",
    branchName: step0?.branchName ?? "", //分行名稱
    branchAddr: step0?.branchAddr ?? "", //分行地址
    lineConfirm: step0?.lineConfirm ?? "N", // 是否同意元大銀行LINE個人化服務
    lineAddUrl: step3?.lineAddUrl ?? "",
    email: step0.email ?? "", //email檢核
    birthday: step0.birthday ?? "", //生日
    hasCif: step0?.hasCif ?? "N",
    trace: step0?.trace ?? "",
    displayTrustAct: step0?.displayTrustAct ?? "Y",
    chineseName: step1?.userCName ?? "", //中文姓名
    englishName: (step1?.englishName || "").slice(0, 50), //英文姓名
    indigenousName: step1?.nameRoma ?? "", //原住民姓名
    hasIndigenousName: step1?.nameRomaFlag ?? "N", //是否有原住民姓名
    birthPlace: step1?.birthPlace ?? "", //出生地
    legalGuardianFlag: step6?.reptFlag ?? true,
    legalGuardianParent: step6?.reptFlag ? step6?.reptFlag === "1" : true,
    legalGuardianOther: step6?.reptFlag ? step6?.reptFlag === "2" : false,
  };
  const registeredAddressData = zipcode(
    toHalfWidth(step2?.houseHoldAddr) ?? ""
  ).getUserInfoStoreContactData();
  const mailingAddressData = zipcode(
    toHalfWidth(step2?.contactAddr) ?? ""
  ).getUserInfoStoreContactMailingData();
  const contactData = {
    mobile: step2?.mobile ?? "", // 手機(遮罩)/手機檢核
    cifCheckData: cifCheckData, // cif 資料
    // areaCode: step2?.ctPhoneH, // 連絡電話(區碼)
    // telephone: step2?.ctPhone, // 連絡電話
    // extensionNumber: step2?.ctPhoneE, // 連絡電話(分機)
    ...registeredAddressData,
    ...mailingAddressData,
  };
  const occupationUpdateData = updateOccupationData(step3);
  const accountPurposeUpdateData = updateAccountPurposeData(step4);
  const serviceFunctionData = {
    debitCard: step5?.isApplyCard === "1" ? "Y" : "N", //金融卡
    nonAgreedTransfer: step5?.isApplyCardNoTfr === "1" ? "Y" : "N", //非約定轉帳功能
    phoneBank: step5?.isIvft === "1" ? "Y" : "N", //電話銀行
    isCoupon: step5?.isCoupon === "1" ? "Y" : "N", //是否有優惠代碼
    couponCode: step5?.couponCode ?? "", //優惠代碼
    showCoupon: step5?.showCoupon ?? true, //是否顯示優惠代碼
    showUser: step5?.showUser ?? true, //是否顯示網銀使用者代號密碼
    showTel: step5?.showTel ?? true, //是否顯示電話語音
    acctTypeThree: step5?.acctTypeThree ?? false, //是否為三類帳戶
    showSecurities: step0?.secShow === "Y" ?? false, //是否顯示加開證劵
    applySecuritiesAccount: step0?.secApply ?? "N", //加開證劵帳戶
    referrerId: step5?.secProjectPromoter ?? "", // 專案推廣人ID
  };

  // 寫入資料到 pinia store
  userInfoStore.setPersonalData(personalData);
  userInfoStore.setContactData(contactData);
  userInfoStore.setOccupationData(occupationUpdateData);
  userInfoStore.setAccountPurpose(accountPurposeUpdateData);
  userInfoStore.setServiceFunction(serviceFunctionData);
};

/**
 * 更新基本頁面資料 - 只提取必要的基本資訊，不載入用戶之前的填寫內容
 * @param {Object} response 後端回傳的資料
 */
const updateBasicPageData = (response) => {
  // 解構後端回傳參數
  const { step0, step1, step2, step3, step5, step6, cifCheckData } =
    response.body;
  const personalData = {
    custId: response.body?.custId ?? "", //身分證字號檢核
    caseNo: response.body.caseNo ?? "",
    projectType: response.body.projectType ?? "",
    applyCaseNo: response.body.applyCaseNo ?? "",
    branchName: step0?.branchName ?? "", //分行名稱
    branchAddr: step0?.branchAddr ?? "", //分行地址
    lineConfirm: step0?.lineConfirm ?? "N", // 是否同意元大銀行LINE個人化服務
    lineAddUrl: step3?.lineAddUrl ?? "",
    email: step0.email ?? "", //email檢核
    birthday: step0.birthday ?? "", //生日
    hasCif: step0?.hasCif ?? "N",
    chineseName: step1?.userCName ?? "", //中文姓名
    birthPlace: step1?.birthPlace ?? "", //出生地
    legalGuardianFlag: step6?.reptFlag ?? true,
    legalGuardianParent: step6?.reptFlag ? step6?.reptFlag === "1" : true,
    legalGuardianOther: step6?.reptFlag ? step6?.reptFlag === "2" : false,
  };
  // OCR地址
  const contactAddressData = zipcode(
    step2.houseHoldAddr
  ).getUserInfoStoreContactData();
  const contactData = {
    mobile: step2?.mobile ?? "", // 手機(遮罩)/手機檢核
    cifCheckData,
    ...contactAddressData,
  };
  // 服務功能
  const serviceFunctionData = {
    showCoupon: step5?.showCoupon ?? true, //是否顯示優惠代碼
    showUser: step5?.showUser ?? true, //是否顯示網銀使用者代號密碼
    showTel: step5?.showTel ?? true, //是否顯示電話語音
    showSecurities: step5?.showSecurities ?? true, //是否顯示加開證劵
    acctTypeThree: step5?.acctTypeThree ?? false, //是否為三類帳戶
  };

  // 寫入資料到 pinia store
  userInfoStore.setPersonalData(personalData);
  userInfoStore.setContactData(contactData);
  userInfoStore.setServiceFunction(serviceFunctionData);
};

// 轉換職業資料 選單資料
const updateOccupationData = (step3) => {
  const occupationMap = {
    subSector: {
      listFn: () => getIndustryCategoryList(),
      targetKey: "industryCode",
    },
    occupation: {
      listFn: () => getJobCategoriesList(),
      targetKey: "jobCategory",
    },
    jobType: {
      listFn: () => getJobCategoryList(),
      targetKey: "jobType",
    },
  };
  const method = (listFn, value) =>
    listFn()?.find((item) => item.value === value) || "";
  const occupationData = {
    employer: toFullWidth(step3?.company),
    jobOtherDesc: step3?.jobOtherDesc,
    cifOccupation: step3?.jobCategory,
    cifSubSector: step3?.industryCode,
    ...Object.fromEntries(
      Object.entries(occupationMap).map(([key, { listFn, targetKey }]) => [
        key,
        method(listFn, step3[targetKey]),
      ])
    ),
  };
  return occupationData;
};

// 轉換開戶目的 選單資料
const updateAccountPurposeData = (step4) => {
  const accountPurposeMap = {
    // 開戶目的
    accountPurpose: {
      listFn: () => getOpenAnAccountCodeList(),
      targetKey: "openAcTarget",
    },
    // 每月預期交易金額
    expectedTransactionAmountByMonth: {
      listFn: () => getMonthTransactionAmountCodeList(),
      targetKey: "expTransAmtMonth",
    },
    // 預期交易金額
    expectedTransactionAmount: {
      listFn: () => getTransactionAmountCodeList(),
      targetKey: "expTransAmt",
    },
    // 預期交易頻率
    expectedTransactionFrequency: {
      listFn: () => getTransactionFrequencyCodeList(),
      targetKey: "expTransTimes",
    },
    // 存款資金來源
    wealthSource: {
      listFn: () => getFundsCodeList(),
      targetKey: "amtFrom",
    },
    // 資產財富的來源
    fundsSourcePurpose: {
      listFn: () => getWealthCodeList(),
      targetKey: "assetsFrom",
    },
  };
  const method = (listFn, value) =>
    listFn()?.find((item) => item.value === value) || "";
  const accountPurposeData = {
    otherInformation: step4.amtFromOther ?? "",
    unifiedBusinessNumber: step4.companyId ?? "",
    accountPurposeReason: step4?.openAcTargetText ?? "",
    ...Object.fromEntries(
      Object.entries(accountPurposeMap).map(([key, { listFn, targetKey }]) => [
        key,
        method(listFn, step4[targetKey]),
      ])
    ),
  };
  return accountPurposeData;
};

// 跳轉結果頁
const goToResultPage = async () => {
  setGlobalLoading(true);
  try {
    await acctFinishApply();
    router.push({ name: "AccountResult" });
  } catch (error) {
    console.error(error);
    // API 失敗時停在當前頁面，不繼續跳頁
    return;
  } finally {
    setGlobalLoading(false);
  }
};

// 前次預約尚未完成
const openAccountOpeningStatus = (response) => {
  const contentHtml = "歡迎回來，是否用先前資料接續申辦?";
  confirmPopupStore.showDialog({
    title: "前次開戶作業尚未完成",
    content: contentHtml,
    buttonText1: "否",
    buttonText2: "是",
    // 否
    buttonAction1: () => {
      updateBasicPageData(response);
    },
    // 是
    buttonAction2: () => {
      updatePageData(response);
    },
  });
};

provide("currentStep", currentStep);
provide("pageType", pageType);
provide("goNext", goNext);
provide("goPrev", goPrev);
provide("goToStep", goToStep);
provide("goToResultPage", goToResultPage);
</script>

<style scoped></style>
