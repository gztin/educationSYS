<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">您即將完成申請</div>
    </div>

    <div class="item-group-24">
      <div class="heading-h5">貼心提醒</div>
      <div class="paragraph-body1">
        <ul>
          <li>已依據你填寫的欄位生成合約，點選下一步將送出您的申請資料。</li>
          <li>{{ noticeText }}</li>
        </ul>
      </div>
    </div>

    <div class="pdf-container">
      <div class="pdf-pages" ref="pdfPages">
        <span class="heading-h5">合約預覽產生中...</span>
      </div>
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="downloadPdf">下載合約</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

import loadingPdf from "@/utils/pdfUtils";
import loanService from "@/apis/loan.js";
import documentService from "@/apis/document.js";

import Button from "@/components/Button.vue";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { getNewDateTimeFormat } from "@/utils/dateUtils";

const router = useRouter();
const route = useRoute();

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode, showLoanDialog } = loanPopupStore;

const { setGlobalLoading } = useGlobalStore();
const userInfoStore = useUserInfoStore();
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const employmentInformation = computed(
  () => userInfoStore.employmentInformation
);
const applyDetails = computed(() => userInfoStore.applyDetails);
const faceMeInfo = computed(() => userInfoStore.faceMeInfo);
const productParam = route.params.product;

const noticeText = computed(() =>
  productParam === "creditLoanApply"
    ? "可用額度和利率條件，會等進行線上對保時，一起通知喔，目前合約不會顯示！"
    : "有關您申辦貸款之可用額度及利率等條件，依下方所示合約預覽內容尚不會顯示，本行將於線上對保時一併通知。"
);

// --- States ---
const pdfByteArray = ref(null);
const pdfPages = ref(null);

// --- Methods ---
// PDF 發生錯誤
function handlePdfError() {
  showLoanDialog({
    title: "貼心提醒",
    content: `PDF發生錯誤請稍後再試，謝謝。`,
    hideSpecialContact: true,
    buttonText2: "我知道了",
    buttonAction2: () => {
      // 關閉
    },
  });
}
// 產生Pdf
const loadPdf = async () => {
  setGlobalLoading(true);
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
    debtdollar: applyDetails.value.debtdollar,
    bankAccount: applyDetails.value.bankAccount,
    downloadDate: applyDetails.value.downloadDate,
    noticeMethod: applyDetails.value.noticeMethod,
    householdAddrCity: personalData.value.householdAddrCity.label,
    householdAddrRegion: personalData.value.householdAddrRegion.label,
    householdAddrOther: personalData.value.householdAddrOther,
    clientName: custInfo.value.name,
    pdfTemplate:
      productParam === "creditLoanApply"
        ? "genkiTermFilename"
        : "genkiInstTermFilename",
    grantBranchName: applyDetails.value.brankchName,
  };

  try {
    const response = await documentService.pdfGenki(request);
    if (response) {
      pdfByteArray.value = new Uint8Array(response);
      const byteArrayCopy = new Uint8Array(pdfByteArray.value.slice()); // 避免 PDF 無法下載, 需複製一份
      await loadingPdf(byteArrayCopy, pdfPages);
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

const downloadPdf = () => {
  if (pdfByteArray.value) {
    const blob = new Blob([pdfByteArray.value], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const filename = "個人金融信用貸款契約書.pdf"; // 檔案名稱

    // 是否為iOS系統
    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);

    if (isIOS) {
      // iOS Safari：優先使用Web Share(分享檔案到「檔案」/ 其他 App)避免導頁
      (async () => {
        try {
          const file = new File([blob], filename, { type: "application/pdf" });
          if (
            navigator.share &&
            (!navigator.canShare || navigator.canShare({ files: [file] }))
          ) {
            await navigator.share({
              files: [file],
              title: filename,
              text: "合約 PDF",
            });
            return;
          }

          // fallback：改在「新分頁」開啟，避免目前頁面被導轉
          const newWin = window.open(url, "_blank", "noopener,noreferrer");
          if (!newWin) {
            // 若被阻擋改提示使用者允許彈出視窗，或再點一次下載
            showLoanDialog({
              title: "貼心提醒",
              content:
                "系統無法開啟新分頁（可能被瀏覽器阻擋彈出視窗）。\n請允許彈出視窗後，再點一次「下載合約」。",
              hideSpecialContact: true,
              buttonText2: "我知道了",
              buttonAction2: () => {
                // 關閉
              },
            });
          }
        } finally {
          setTimeout(() => URL.revokeObjectURL(url), 120000);
        }
      })();
    } else {
      // 其他瀏覽器：直接下載
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }
  } else {
    console.error("無法下載，byte array 不存在");
    handlePdfError();
  }
};

const nextStep = () => {
  setGlobalLoading(true);
  // 申辦元氣貸
  const request = {
    type: "2",
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
    debtdollar: +applyDetails.value.debtdollar, // int
    branchCode: applyDetails.value.branchCode,
    bankAccount: applyDetails.value.bankAccount,
    saleseId: applyDetails.value.saleseId,
    downloadDate: applyDetails.value.downloadDate,
    noticeMethod: applyDetails.value.noticeMethod,
    romanNameFlag: personalData.value.romanNameFlag,
    romanName: personalData.value.romanName,
    birthPlace: faceMeInfo.value.birthPlaceCode,
    issueDate: personalData.value.issueDate,
    issuePlace: personalData.value.issuePlace.value,
    cardStatus: personalData.value.cardStatus.value,
    gender: personalData.value.gender,
    marriage: personalData.value.marriage,
    education: personalData.value.education.value,
    householdNo: personalData.value.householdNo,
    // householdAddr: personalData.value.householdAddr,
    householdAddrCity: personalData.value.householdAddrCity.label,
    householdAddrRegion: personalData.value.householdAddrRegion.label,
    householdAddrOther: personalData.value.householdAddrOther,
    householdZip: personalData.value.householdZip,
    householdTel: personalData.value.householdTel,
    contactNo: personalData.value.contactNo,
    // contactAddr: personalData.value.contactAddr,
    contactAddrCity: personalData.value.contactAddrCity.label,
    contactAddrRegion: personalData.value.contactAddrRegion.label,
    contactAddrOther: personalData.value.contactAddrOther,
    currentZip: personalData.value.currentZip,
    currentTel: personalData.value.currentTel,
    company: employmentInformation.value.company,
    companyId: employmentInformation.value.companyId,
    industryCode: employmentInformation.value.industryCode.value,
    jobType: employmentInformation.value.jobType.value,
    companyNo: employmentInformation.value.companyNo,
    // companyAddr: employmentInformation.value.companyAddr,
    companyAddrCity: employmentInformation.value.companyAddrCity.label,
    companyAddrRegion: employmentInformation.value.companyAddrRegion.label,
    companyAddrOther: employmentInformation.value.companyAddrOther,
    companyZip: employmentInformation.value.companyZip,
    companyTel: employmentInformation.value.companyTel,
    companyExt: employmentInformation.value.companyExt,
    jobTitle: employmentInformation.value.jobTitle,
    arrivalDate: employmentInformation.value.arrivalDate,
    employeeType: employmentInformation.value.employeeType.value,
    monthIncome: +employmentInformation.value.monthIncome, // int
    careQ1: personalData.value.careQ1 ? personalData.value.careQ1 : "N",
    careQ2: personalData.value.careQ2 ? personalData.value.careQ2 : "N",
    careQ3: personalData.value.careQ3 ? personalData.value.careQ3 : "N",
    careQ4: personalData.value.careQ4 ? personalData.value.careQ4 : "N",
    careQ5: personalData.value.careQ5 ? personalData.value.careQ5 : "N",
    careQ6: personalData.value.careQ6 ? personalData.value.careQ6 : "N",
    prdCode: productParam === "creditLoanApply" ? "6C" : "6D",
    loanMonths: applyDetails.value.loanMonths,
    isAgreeCld: "N",
    purposeCode: "422",
    isSameAddr: personalData.value.contactSameHousehold === true ? "Y" : "N",
    isSamePhone: personalData.value.phoneSame === true ? "Y" : "N",
    onlineApplyFinanceVeasion: "10701",
    personCreditLoanVeasion:
      productParam === "creditLoanApply" ? "11210_1" : "11408",
    personInfoVeasion: "1.0.1",
    dataSharedVeasion: productParam === "creditLoanApply" ? "202502" : "202602",
    applyVersionPage: "809.112.11",
    applyPersonFinanceVersion: "LNP822011211",
    agreeterms: "202311",
    notification: "202311",
    declaration: "202311",
  };

  // 同一關係人資料表
  if (+applyDetails.value.debtdollar > 200 && personalData.value.relationFlag) {
    const relationData = {
      applicantName: faceMeInfo.value.clientName, // 申請人姓名
      applicantIdNo: personalData.value.personalId, // 申請人身分證字號
      spouseName: personalData.value.relation.spouseName, // 配偶姓名（若有配偶）
      spouseIdNo: personalData.value.relation.spouseIdNo, // 配偶身分證字號
      otherPerson:
        personalData.value.relation.checkboxState.otherPerson.length === 0
          ? personalData.value.relation.otherPerson
          : [],
      applicantCompany:
        personalData.value.relation.checkboxState.applicantCompany.length === 0
          ? personalData.value.relation.applicantCompany
          : [],
      spouseCompany:
        personalData.value.relation.checkboxState.spouseCompany.length === 0
          ? personalData.value.relation.spouseCompany
          : [],
    };
    request.relation = relationData;
  }

  loanService
    .genkiUpdateApplyData(request)
    .then((response) => {
      if (response.status !== 9999) {
        let params = {
          txnDate: getNewDateTimeFormat(),
          txnCode: "",
          verified: true,
        };
        if (response.status === 200 && response.body?.code === "0000") {
          params = {
            ...params,
            txnResult: "success",
          };
        } else {
          params = {
            ...params,
            txnResult: "error",
            txnCode: response.body.code ? response.body.code : "",
          };
        }
        router.push({ name: "CreditLoanApply_Result", state: { params } });
      } else {
        handleLoanErrorCode(response.body?.code, {
          verified: true,
          code: response.body?.code,
          msg: response.body?.message,
        });
      }
    })
    .catch((error) => {
      handleLoanErrorCode(error.body?.code, {
        verified: true,
        code: error.body?.code,
        msg: error.body?.message,
      });
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

onMounted(async () => {
  try {
    await loadPdf();
  } catch (e) {
    console.log(e, "onMountedError");
  }
});
</script>

<style scoped>
.paragraph-body1 {
  color: var(--text-color);
  text-align: left;
}

.paragraph-body1 li {
  text-align: justify;
}

.pdf-container {
  width: 100%;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.pdf-pages {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
}

canvas {
  width: 100% !important;
  height: auto !important;
  margin-bottom: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}
</style>
