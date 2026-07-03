import router from "@/router/index.js";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { computed } from "vue";
import {
  convertToROCDateString,
  convertToADDateString,
} from "@/utils/dateUtils";
import aoaService from "@/apis/aoa.js";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { defaultErrorMsg } from "@/utils/errorHandler";

const confirmPopupStore = useConfirmPopupStore();

export function aoaDataUpload(flag) {
  const userInfoStore = useUserInfoStore();
  const { setResponse } = userInfoStore;
  const response = computed(() => userInfoStore.response);
  const custInfo = computed(() => userInfoStore.custInfo);
  const userInfo = computed(() => userInfoStore.userInfo);
  const personalData = computed(() => userInfoStore.personalData);
  const legalGuardian1 = computed(() => userInfoStore.legalGuardian1);
  const legalGuardian2 = computed(() => userInfoStore.legalGuardian2);
  const accountUpgrade = computed(() => userInfoStore.accountUpgrade);
  const selectedAccountUpgrade = computed(() => {
    if (
      accountUpgrade.value.accountList &&
      accountUpgrade.value.accountList.length > 0
    ) {
      return accountUpgrade.value.accountList.find(
        (item) => item.upgradeTwAccount
      );
    } else {
      return "";
    }
  });
  const fcAccountUpgrade = computed(() => userInfoStore.fcAccountUpgrade);
  const selectedFcAccountUpgrade = computed(() => {
    if (
      fcAccountUpgrade.value.accountList &&
      fcAccountUpgrade.value.accountList.length > 0
    ) {
      return fcAccountUpgrade.value.accountList.find(
        (item) => item.upgradeFceAccount
      );
    } else {
      return "";
    }
  });
  const accountPurpose = computed(() => userInfoStore.accountPurpose);
  const bookBankInfo = computed(() => userInfoStore.bookBankInfo);
  const idcertifyCHValue = userInfo.value.registrationYear.value
    ? convertToROCDateString(
        userInfo.value.registrationYear.value,
        userInfo.value.registrationMonth.value,
        userInfo.value.registrationDay.value
      )
    : "";
  const reptBirthday1Value = legalGuardian1.value.YOB.value
    ? convertToADDateString(
        legalGuardian1.value.YOB.value,
        legalGuardian1.value.MOB.value,
        legalGuardian1.value.DOB.value
      )
    : "";
  const reptBirthday2Value = legalGuardian2.value.YOB.value
    ? convertToADDateString(
        legalGuardian2.value.YOB.value,
        legalGuardian2.value.MOB.value,
        legalGuardian2.value.DOB.value
      )
    : "";
  const data = {
    custId: userInfo.value.personalId ?? "",
    birthday: userInfo.value.birthdayFull ?? "",
    flowStep: flag ?? "",
    userCName: userInfo.value.personalName ?? "",
    idcertifyCH: idcertifyCHValue,
    idIssueCity: userInfo.value.registrationPlace?.value ?? "",
    idIssueType: userInfo.value.idStatus?.value ?? "",
    englishName: personalData.value.englishName ?? "",
    reptOnlyone: "Y",
    reptCustid1: legalGuardian1.value.id ?? "",
    reptName1: legalGuardian1.value.chineseName ?? "",
    reptEngName1: legalGuardian1.value.engName ?? "",
    reptBirthday1: reptBirthday1Value,
    reptNationality1:
      userInfo.value?.age > 18 ? "" : legalGuardian1.value.isROC ? "TW" : "USA",
    reptCustid2: legalGuardian2.value.id ?? "",
    reptName2: legalGuardian2.value.chineseName ?? "",
    reptEngname2: legalGuardian2.value.engName ?? "",
    reptBirthday2: reptBirthday2Value,
    reptNationality2:
      userInfo.value?.age > 18
        ? ""
        : legalGuardian1.value.checkbox.length === 0
        ? legalGuardian2.value.isROC
          ? "TW"
          : "USA"
        : "",
    jobCatNew: personalData.value.occupation?.value ?? "",
    employerNew: personalData.value.employer ?? "",
    jobTitleNew: personalData.value.jobType?.value ?? "",
    amtFromNew: accountPurpose.value.wealthSource?.value ?? "",
    assetsFromNew: accountPurpose.value.fundsSourcePurpose?.value ?? "",
    exptransAmtNew: accountPurpose.value.expectedTransactionAmount?.value ?? "",
    exptransTimesCew:
      accountPurpose.value.expectedTransactionFrequency?.value ?? "",
    account: selectedAccountUpgrade.value
      ? selectedAccountUpgrade.value?.account
      : "",
    booktype: selectedAccountUpgrade.value
      ? selectedAccountUpgrade.value?.booktype
      : "",
    productType: selectedAccountUpgrade.value
      ? selectedAccountUpgrade.value?.productType
      : "",
    // oaKind: 如果 prodCate 是 0074、0076、0077 任一個，則轉換為 0001
    oaKind:
      selectedAccountUpgrade.value &&
      ["0074", "0076", "0077"].includes(selectedAccountUpgrade.value?.prodCate)
        ? "0001" // 特定產品代碼轉換為 0001
        : selectedAccountUpgrade.value?.prodCate ?? "", // 其他情況保持原值
    fcAccount: selectedFcAccountUpgrade.value
      ? selectedFcAccountUpgrade.value?.fcAccount
      : "",
    fcBookType: selectedFcAccountUpgrade.value
      ? selectedFcAccountUpgrade.value?.fcBookType
      : "",
    servBranch: bookBankInfo.value.bank.code ?? "",
    dueDate: bookBankInfo.value.date?.value ?? "",
    expireDueDate: bookBankInfo.value.expireDueDate ?? "",
    otherDesc: bookBankInfo.value.other ?? "",
    bookStartTime: bookBankInfo.value.bookStartTime ?? "",
    bookEndTime: bookBankInfo.value.bookEndTime ?? "",
    txnDate: bookBankInfo.value.txnDate ?? "",
    txnTime: bookBankInfo.value.txnTime ?? "",
    txnResult: bookBankInfo.value.txnResult ?? "",
    bookNum: bookBankInfo.value.bookNum ?? "",
    errMsg: "",
    idCardCategory: "",
    idProdDate: "",
    idGetCardDate: "",
    idSerialNumber: "",
    neweIdDataList: "",
    employerCif: custInfo.value.employerName,
    jobCatCif: custInfo.value.companySize,
    jobTitleCif: custInfo.value.dutyType,
    amtFromCif: custInfo.value.fundSource,
    assetsFromCif: custInfo.value.fortuneSource,
    exptransAmtCif: custInfo.value.expectedTxAmt,
    exptransTimesCif: custInfo.value.expectedTxfReq,
    mobileNo: custInfo.value.mobileNo,
  };
  setResponse(data);
  const sendData = response.value;
  return aoaService
    .digAcctUpgradeSave(sendData)
    .then((response) => {
      // console.log(response);
      if (response.status === 9999) {
        const message = response?.body?.message || defaultErrorMsg;
        const code = response?.body?.code ? `(${response?.body?.code})` : "";
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content: message + code,
          cancelAble: false,
          buttonText2: "我知道了",
          buttonAction2: () => {
            router.push({ name: "Homepage" });
          },
        });
      }
    })
    .catch((error) => {
      console.error("Error fetching users:", error);
    });
}
