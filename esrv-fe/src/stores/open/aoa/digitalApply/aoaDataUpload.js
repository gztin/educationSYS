import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import aoaService from "@/apis/aoa.js";
import { defaultErrorMsg } from "@/utils/errorHandler";

const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const userVerificationStore = useUserVerificationStore();
const personalData = userInfoStore.personalData;
const faceMeInfo = userVerificationStore.faceMeInfo;

export async function aoaDataUpload(stepNo) {
  const userInfoStore = useUserInfoStore();
  const personalData = userInfoStore.personalData;
  const contactData = userInfoStore.contactData;
  const occupationData = userInfoStore.occupationData;
  const accountPurpose = userInfoStore.accountPurpose;
  const serviceFunction = userInfoStore.serviceFunction;

  const fullRegisteredAddress =
    (contactData.registeredCity.label || "") +
    (contactData.registeredDistrict?.label || "") +
    (contactData.registeredLocalUnitsName || "") +
    (contactData.registeredLocalUnits?.label || "") +
    (contactData.registeredNeighborhood || "") +
    (contactData.registeredNeighborhood ? "鄰" : "") +
    (contactData.registeredAddress || "");

  const fullMailingAddress =
    (contactData.mailingCity.label || "") +
    (contactData.mailingDistrict?.label || "") +
    (contactData.mailingAddress || "");

  const data = {
    custId: personalData.custId, //身分證字號
    applyCaseNo: personalData.applyCaseNo,
    step: stepNo ?? 1,
    currentStep: stepNo ?? 1,
    projectType: personalData.projectType,
    caseNo: personalData.caseNo,

    ...(serviceFunction.secShow !== "N" && {
      step0: {
        secApply: serviceFunction.applySecuritiesAccount,
      },
    }),

    step1: {
      userCName: personalData.chineseName, //中文姓名
      englishName: personalData.englishName, //英文姓名
      nameRomaFlag: personalData.hasIndigenousName, //是否有原住民姓名
      nameRoma: personalData.indigenousName, //原住民姓名
    },
    step2: {
      mobile: contactData.mobile,
      ctPhoneH: contactData.areaCode?.value ?? "",
      ctPhone: contactData.telephone,
      ctPhoneE: contactData.extensionNumber,
      houseHoldZipCode: contactData.registeredZipCode,
      houseHoldAddr: fullRegisteredAddress,
      isSameAddr: contactData.isSameAddr ? "Y" : "N",
      contactZipCode: contactData.mailingZipCode,
      contactAddr: fullMailingAddress,
    },
    step3: {
      industryCode: occupationData.subSector.value,
      jobCategory: occupationData.occupation.value,
      jobType: occupationData.jobType.value,
      company: occupationData?.employer ?? "",
      jobOtherDesc: occupationData.jobOtherDesc,
    },
    step4: {
      openAcTarget: accountPurpose.accountPurpose.value ?? "",
      openAcTargetText: accountPurpose.accountPurposeReason ?? "",
      companyId:
        accountPurpose.accountPurpose.value === "02"
          ? accountPurpose.unifiedBusinessNumber
          : "",
      expTransAmtMonth:
        accountPurpose.expectedTransactionAmountByMonth.value ?? "",
      expTransAmt: accountPurpose.expectedTransactionAmount.value ?? "",
      expTransTimes: accountPurpose.expectedTransactionFrequency.value ?? "",
      amtFrom: accountPurpose.wealthSource.value ?? "",
      amtFromOther:
        accountPurpose.wealthSource.value === "99"
          ? accountPurpose.otherInformation
          : "",
      assetsFrom: accountPurpose.fundsSourcePurpose.value ?? "",
    },
    step5: {
      isApplyCard: serviceFunction.debitCard === "N" ? "0" : "1",
      isApplyCardNoTfr: serviceFunction.acctTypeThree
        ? "0"
        : serviceFunction.nonAgreedTransfer === "N"
        ? "0"
        : "1",
      usePay: serviceFunction.usePay === "N" ? "0" : "1",
      isIvft: serviceFunction.phoneBank === "N" ? "0" : "1",
      nnbUserId: serviceFunction.networkUsername,
      isOpenStock: "0",
      secProjectPromoter: serviceFunction.referrerId,
      isCoupon: serviceFunction.isCoupon === "N" ? "0" : "1",
      showCoupon: serviceFunction.showCoupon,
      couponCode: serviceFunction.couponCode,
      showUser: serviceFunction.showUser,
      showTel: serviceFunction.showTel,
      encSessionKey: serviceFunction.encSessionKey,
      ivfPwd: serviceFunction.encPhoneBankPassword ?? "",
      nnbPwd: serviceFunction.encNetworkPassword ?? "",
    },
    step6: {
      reptFlag: personalData.legalGuardianParent ? "1" : "2",
    },
  };

  const config = { meta: { isErrorHandle: true } };
  try {
    const response = await aoaService.digAcctFillInDataSave(data, config);
    if (response.status === 9999) {
      const message = response?.body?.message || defaultErrorMsg;
      const code = response?.body?.code ? `(${response?.body?.code})` : "";
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: message + code,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
      // 拋出錯誤，讓調用方知道 API 失敗
      throw new Error(`API failed with status 9999: ${message}${code}`);
    }
    // 成功的情況，返回 response
    return response;
  } catch (error) {
    console.error("Error fetching users:", error);
    // 重新拋出錯誤，讓調用方能捕獲
    throw error;
  }
}

export async function acctFinishApply() {
  const applyData = {
    custName: personalData.chineseName,
    custID: personalData.custId ?? faceMeInfo.custId,
    applyCaseNo: personalData.applyCaseNo ?? faceMeInfo.applyCaseNo,
    email: personalData.email,
    nameRoma: personalData.indigenousName,
  };
  try {
    const response = await aoaService.digAcctFinishApply(applyData);
    if (response.status === 200 && response.body) {
      const resultData = {
        txnDate: response.body?.completeDate, // 預約完成交易日期
        txnVerifyDate: response.body?.verifyDate, // 預約完成交易日期
        txnTime: response.body?.completeTime, // 預約完成交易時間
        txnResult:
          !response.body?.errorCode || response.body?.errorCode === "V0104"
            ? "S"
            : "F", // 預約交易結果S:成功:F:失敗 IDF:辨識失敗
        txnErrorCode: response.body?.errorCode, // ekyc error code
        txnErrorMessage: response.body?.errMessage,
        secUrl: response.body?.secUrl,
      };
      userInfoStore.setResult(resultData);
      // 成功的情況，返回 response
      return response;
    }
  } catch (error) {
    console.error(error);
    // 重新拋出錯誤，讓調用方能捕獲
    throw error;
  }
}
