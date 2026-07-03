<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <div class="item-group">
      <div class="item-group-8">
        <div class="heading-h5">將傳送簡訊驗證碼到 {{ phoneNumber }}</div>
        <div class="item-group-landscape hover-pointer">
          <div>這不是我的手機號碼</div>
          <img
            src="@/assets/images/icon/info.svg"
            alt="info icon"
            @click="openAddModifyPhonePopup"
          />
        </div>
      </div>
      <!-- 進度條 -->
      <div class="progress-bar">
        <ProgressBar
          title="重新發送"
          :disabled="progressDisabled"
          :duration="90"
          @startProgress="resend"
        />
      </div>
    </div>

    <div class="divider"></div>

    <!-- 驗證碼輸入區域 -->
    <div class="item-group-24">
      <div class="heading-h5">請輸入驗證碼</div>
      <div class="item-group-24">
        <div class="item-group-8">
          <div class="paragraph-body2-EN">{{ verificationCode }} -</div>
          <VerificationInput
            ref="verificationInputRef"
            v-model="otpCode"
            @update:complete="(val) => (verifyBtnStatus = !val)"
            @enterSubmit="goVerificationCode"
          />
          <TimeoutMessage ref="timeoutMessageRef" />
          <div class="paragraph-body2">
            <span>系統已發送驗證碼，請於</span>
            <span style="color: red">{{ verificationTime }}</span>
            <span>秒內驗證完成</span>
          </div>
        </div>
      </div>
      <Button
        class="button"
        :disabled="verifyBtnStatus"
        @click="goVerificationCode"
      >
        確認，進行驗證
      </Button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";

import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";

import { generateRandomOTPCode } from "@/utils/commonUtils";
import {
  parseDateStringToCustomFormat,
  convertROCtoAD,
} from "@/utils/dateUtils";
import { useStorage } from "@/utils/useStorage";
import { isEmpty } from "@/utils/helperUtils";
import { defaultErrorMsg } from "@/utils/errorHandler";
import { upJsonFormat } from "@/utils/commonUtils";
import { errorMsg } from "@/apis/utils.js";

import otpService from "@/apis/otp.js";
import aoaService from "@/apis/aoa.js";
import bankService from "@/apis/bank.js";
import fecService from "@/apis/fec.js";
import twdService from "@/apis/twd.js";
import userService from "@/apis/user.js";

import ProgressBar from "@/components/ProgressBar.vue";
import Button from "@/components/Button.vue";
import VerificationInput from "@/components/VerificationInput.vue";
import TimeoutMessage from "@/components/TimeoutMessage.vue";

// Pinia
const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();

const router = useRouter();
const personalData = computed(() => userInfoStore.personalData);
const userInfo = computed(() => userInfoStore.userInfo);
const custInfo = computed(() => userInfoStore.custInfo);
const accountUpgrade = computed(() => userInfoStore.accountUpgrade);
const fcAccountUpgrade = computed(() => userInfoStore.fcAccountUpgrade);
const {
  setCustInfo,
  setResponse,
  setUserInfo,
  setBookBankInfo,
  setPersonalData,
  setLegalGuardian1,
  setLegalGuardian2,
  setAccountPurpose,
  setAccountUpgrade,
  setFcAccountUpgrade,
  resetAllWithoutAPIData,
} = userInfoStore;
const {
  getIdCardStatusList,
  getIssuingCityList,
  getJobCategoriesList,
  getJobCategoryList,
  getFundsCodeList,
  getWealthCodeList,
  getTransactionAmountCodeList,
  getTransactionFrequencyCodeList,
  getDigitalAccountRoutes,
  getReservationTimeList,
  setIssuingCityList,
  setExpintransamt,
  setAssetsfrom,
  setNewAmtfrom,
  updateJobCategoriesList,
  setNewExptranstims,
  updateJobCategoryList,
} = useConstantsStore();
const { setSession, getSession } = useStorage();
const phoneNumber = ref(personalData?.value.maskMobileNo);
const verificationCode = ref("");
const countdownInterval = ref(null);
const resendStatus = ref(true);
const verifyBtnStatus = ref(true);
const seqNo = ref("");
const otpId = ref("");
const otpCode = ref("");
const verificationTime = ref(0);
const otpFailTimes = ref(0);
const verificationInputRef = ref(null);
const timeoutMessageRef = ref(null);
const progressDisabled = ref(false); // 是否開放請求 OTP

// 倒數秒數
const startCountdown = () => {
  // Ensure previous timer is cleared
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }

  countdownInterval.value = setInterval(() => {
    if (verificationTime.value > 0) {
      verificationTime.value--;
      if (verificationTime.value === 211) {
        resendStatus.value = false;
      }
    } else {
      resendStatus.value = false;
      verifyBtnStatus.value = true;
      clearInterval(countdownInterval.value);
    }
  }, 1000);
};

// 確認，進行驗證
const goVerificationCode = () => {
  if (otpCode.value.length < 6) {
    timeoutMessageRef.value.showMessage("請輸入正確驗證碼");
    return;
  }
  verifyOtp(otpCode.value);
};

// const handleClose = () => {
//   clearInterval(countdownInterval.value);
// };

// 重設秒數 解鎖按鍵
const resend = () => {
  verificationCode.value = generateRandomOTPCode();
  queryOtpStatus();
};

// 檢查是否可發OTP
const queryOtpStatus = () => {
  const data = {
    custId: userInfo.value.personalId,
  };

  otpService
    .queryOtpStatus(data)
    .then((response) => {
      if (response.body.status === "0") {
        otpFailTimes.value = Number(response.body.failTimes);
        // 產生動態簡訊密碼
        createOtp();
      } else {
        progressDisabled.value = true;
        openOtpErrorPopup();
      }
    })
    .catch((error) => {
      console.error(error);
    });
};

// 產生動態簡訊密碼
const createOtp = () => {
  const data = {
    custId: userInfo.value.personalId,
    identifier: verificationCode.value,
    msgId: "digitalUpgradeBooking",
  };
  otpService
    .createOtp(data)
    .then((response) => {
      if (response.body) {
        const data = response.body;
        verificationTime.value = Number(data.timeOut) * 60;
        seqNo.value = data.seqNo;
        otpId.value = data.id;
        startCountdown(); // 倒數
      }
    })
    .catch((error) => {
      console.error(error);
    });
};

// 驗證動態簡訊密碼
const verifyOtp = async (password) => {
  const data = {
    id: otpId.value,
    custId: userInfo.value.personalId,
    pw: password,
    seqNo: seqNo.value,
    msgId: "digitalUpgradeBooking",
  };
  try {
    const response = await otpService.verifyOtp(data);
    if (response.body.status === "0") {
      setSession("token", response.body?.token);
      // 取台幣數存帳號資訊
      await getTwdDigitalAccounts();
      // 取外幣帳號資訊
      await getFceDigitalAccounts();

      // 台外幣皆無帳戶資料
      if (
        isEmpty(fcAccountUpgrade.value.accountList) &&
        isEmpty(accountUpgrade.value.accountList)
      ) {
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content: "你尚未持有數位存款帳戶，無法辦理帳戶升級。",
          cancelAble: false,
          buttonText2: "前往線上開戶",
          buttonAction2: () => {
            window.location.href =
              "https://www.education.example.com/bankwebIMG/event/Bank_Act2021/openacct/index.html";
          },
        });

        return;
      }

      // 取數存轉一般戶開戶目的問題  共用資料
      await getDigAcctUpgradeQuestion();
      // 查主機客戶資料
      await getUserInfo();
      // 取得數存轉一般戶
      await digAcctUpgradeQuery();
    } else {
      openOtpErrorPopup3();
    }
  } catch (error) {
    console.error(error);
  }
};

// 取得數存轉一般戶
const digAcctUpgradeQuery = async () => {
  const data = {
    custId: userInfo.value.personalId,
    birthday: userInfo.value.birthdayFull,
  };
  try {
    const response = await aoaService.digAcctUpgradeQuery(data);
    if (response.status !== 9999 && response.body) {
      const data = {
        ...response.body,
        englishName: custInfo.value.englishName,
        employerCif: custInfo.value.employerName,
        jobCatCif: custInfo.value.companySize,
        jobTitleCif: custInfo.value.dutyType,
        amtFromCif: custInfo.value.fundSource,
        assetsFromCif: custInfo.value.fortuneSource,
        exptransAmtCif: custInfo.value.expectedTxAmt,
        exptransTimesCif: custInfo.value.expectedTxfReq,
      };

      setResponse(response.body);
      setAoaData(data);
      if (response.body.txnResult === "S") {
        setBookBranchInfo(response.body.servBranch);
      } else if (
        response.body.flowStep === "1" ||
        response.body.flowStep === null ||
        Object.keys(response.body).length === 0
      ) {
        router.push({ name: "DataInput_0_digital" });
      } else {
        openAccountOpeningStatus(response.body.flowStep);
      }
    } else {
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
  } catch (error) {
    console.error(error);
  }
};

const setBookBranchInfo = (code) => {
  const data = {
    code: code,
  };
  bankService.branch(data).then((response) => {
    if (response.body) {
      setBookBankInfo({
        bank: response.body?.[0] ?? {},
      });
      router.push({ name: "BookBankResult_digital" });
    }
  });
};

// 取台幣數存帳號資訊
const getTwdDigitalAccounts = async () => {
  const data = {
    custId: userInfo.value.personalId,
  };
  await twdService
    .digitalAccounts(data)
    .then((response) => {
      if (response.body) {
        // accountType 遺失直接回首頁
        const missingAccountType = response.body.some(
          (item) => !item.accountType
        );

        if (missingAccountType) {
          const message = {
            title: "Network Error",
            content: defaultErrorMsg,
            image: "error.svg",
            buttonText2: "我知道了",
            buttonAction2: () => {
              router.push({ name: "Homepage" });
            },
          };

          errorMsg(message);
        }

        const newArr = response.body.map((item) => {
          // 寫 booktype, productType 預設值
          let { accountType, booktype, productType } = item;

          if (["2002", "2004"].includes(accountType)) {
            booktype = "Y";
          }

          if (["2102", "2104"].includes(accountType)) {
            booktype = "N";
          }

          try {
            productType = [...accountType]
              .map((char, index) => {
                if (index === 1) {
                  return booktype === "Y" ? "0" : booktype === "N" ? "1" : char;
                } else {
                  return char;
                }
              })
              .join("");
          } catch {
            productType = "";
          }

          return {
            ...item,
            upgradeTwAccount: false,
            account: item?.acctNo,
            booktype,
            productType,
          };
        });
        setAccountUpgrade({ accountList: newArr });
      }
    })
    .catch((error) => {
      console.error(error);
    });
};

// 取外幣帳號資訊
const getFceDigitalAccounts = async () => {
  const data = {
    custId: userInfo.value.personalId,
  };
  await fecService
    .digitalAccounts(data)
    .then((response) => {
      if (response.body) {
        // const newArr = response.body[0].map((item) => ({
        //   ...item,
        //   upgradeFceAccount: false,
        //   fcAccount: item.acctNo.replace(/[A-Za-z]/g, ""),
        //   fcProductType: "04",
        //   fcBookType: "N",
        // }));
        if (response.body.length > 0) {
          const newArr = [
            {
              ...response.body[0],
              upgradeFceAccount: false,
              fcAccount: response.body[0]?.acctNo.replace(/[A-Za-z]/g, ""),
              fcProductType: "04",
              fcBookType: "N",
            },
          ];
          setFcAccountUpgrade({ accountList: newArr });
        }
      }
    })
    .catch((error) => {
      console.error(error);
    });
};

// 查主機客戶資料
const getUserInfo = async () => {
  const data = {
    custId: userInfo.value.personalId,
  };
  try {
    const response = await userService.userInfo(data);
    if (response.body) {
      setCustInfo(response.body);
    }
  } catch (error) {
    console.error(error);
  }
};

// 路由跳頁
const goToFlowStep = (id) => {
  router.push({ name: getDigitalAccountRoutes()[id] });
};

// 寫入資料到pinia store
const setAoaData = (data) => {
  const idIssueCity =
    getIssuingCityList().find((item) => item.value === data.idIssueCity) || "";
  const idIssueType =
    getIdCardStatusList().find((item) => item.value === data.idIssueType) || "";
  setUserInfo({
    // personalId: data.custId, //身分證字號
    personalName: data.userCName, //中文姓名
    birthYear: parseDateStringToCustomFormat(data.birthday).year, //出生年
    birthMonth: parseDateStringToCustomFormat(data.birthday).month, //出生月
    birthDay: parseDateStringToCustomFormat(data.birthday).day, //出生日
    registrationYear: parseDateStringToCustomFormat(
      convertROCtoAD(data.idcertifyCH)
    )?.year, //發證年
    registrationMonth: parseDateStringToCustomFormat(
      convertROCtoAD(data.idcertifyCH)
    )?.month, //發證月
    registrationDay: parseDateStringToCustomFormat(
      convertROCtoAD(data.idcertifyCH)
    )?.day, //發證日
    registrationPlace: idIssueCity, //發證地點
    idStatus: idIssueType, //補換發狀態
    idCardPhoto1: "", //身分證正面
    idCardPhoto2: "", //身分證反面
    secondIdCardPhoto: "", //第2證件
  });
  const jobCat = data.jobCatNew ? data.jobCatNew : data.jobCatCif;
  const jobCatItem = getJobCategoriesList().find(
    (item) => item.value === jobCat
  );
  const jobTitle = data.jobTitleNew ? data.jobTitleNew : data.jobTitleCif;
  const jobTitleItem = getJobCategoryList().find(
    (item) => item.value === jobTitle
  );
  const employerItem = data.employerNew ? data.employerNew : data.employerCif;
  setPersonalData({
    chineseName: data.userCName,
    englishName: data.englishName,
    occupation: jobCatItem, //職業類別
    jobType: jobTitleItem, //職務類別
    employer: employerItem,
    areaCode: "", //電話區碼
    telephone: "", //市話號碼
    extensionNumber: "", //分機號碼
    mobileNumber: data.mobilenoCif, //手機號碼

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
  });

  setLegalGuardian1({
    jobType: "",
    isROC: isEmpty(data.reptNationality1)
      ? true
      : data.reptNationality1 === "TW"
      ? true
      : false,
    id: data.reptCustid1,
    chineseName: data.reptName1,
    engName: data.reptEngName1,
    YOB: parseDateStringToCustomFormat(data.reptBirthday1).year, //出生年,
    MOB: parseDateStringToCustomFormat(data.reptBirthday1).month, //出生月,
    DOB: parseDateStringToCustomFormat(data.reptBirthday1).day, //出生日,
  });

  setLegalGuardian2({
    jobType: "",
    isROC: isEmpty(data.reptNationality2)
      ? true
      : data.reptNationality2 === "TW"
      ? true
      : false,
    id: data.reptCustid2,
    chineseName: data.reptName2,
    engName: data.reptEngName2,
    YOB: parseDateStringToCustomFormat(data.reptBirthday2).year, //出生年,
    MOB: parseDateStringToCustomFormat(data.reptBirthday2).month, //出生月,
    DOB: parseDateStringToCustomFormat(data.reptBirthday2).day, //出生日,
  });

  const amtFromItem = data.amtFromNew
    ? getFundsCodeList().find((item) => item.value === data.amtFromNew)
    : getFundsCodeList().find((item) => item.value === data.amtFromCif);
  const assetsFromItem = data.assetsFromNew
    ? getWealthCodeList().find((item) => item.value === data.assetsFromNew)
    : getWealthCodeList().find((item) => item.value === data.assetsFromCif);
  const exptransAmtItem = data.exptransAmtNew
    ? getTransactionAmountCodeList().find(
        (item) => item.value === data.exptransAmtNew
      )
    : getTransactionAmountCodeList().find(
        (item) => item.value === data.exptransAmtCif
      );
  const exptransTimesItem = data.exptransTimesCew
    ? getTransactionFrequencyCodeList().find(
        (item) => item.value === data.exptransTimesCew
      )
    : getTransactionFrequencyCodeList().find(
        (item) => item.value === data.exptransTimesCif
      );
  const bookBankInfoTime = data.dueTimezone
    ? getReservationTimeList().find((item) => item.value === data.dueTimezone)
    : "";
  setAccountPurpose({
    wealthSource: amtFromItem, //存款資金來源
    fundsSourcePurpose: assetsFromItem, //資產財富來源
    expectedTransactionAmount: exptransAmtItem, //預期交易金額
    expectedTransactionFrequency: exptransTimesItem, //預期交易頻率
  });
  setBookBankInfo({
    date: data.dueDate,
    expireDueDate: data.expireDueDate,
    time: bookBankInfoTime,
    other: data.otherDesc,
    txnDate: data.txnDate,
    txnTime: data.txnTime,
    txnResult: data.txnResult,
    bookNum: data.bookNum,
  });
  if (data.account) {
    let twdArray = accountUpgrade.value.accountList;
    const twdIndex = twdArray.findIndex((item) => item.acctNo === data.account);
    if (twdIndex !== -1) {
      twdArray[twdIndex] = {
        ...twdArray[twdIndex],
        booktype: data.booktype,
        upgradeTwAccount: true,
      };
      setAccountUpgrade({ accountList: twdArray });
    }
  }
  if (data.fcAccount) {
    let fceArray = fcAccountUpgrade.value.accountList;
    const fceIndex = fceArray.findIndex(
      (item) => item.acctNo === data.fcAccount
    );
    if (fceIndex !== -1) {
      fceArray[fceIndex] = {
        ...fceArray[fceIndex],
        fcBookType: data.fcBookType,
        upgradeFceAccount: true,
      };
      setFcAccountUpgrade({ accountList: fceArray });
    }
  }
};

// 如何新增/變更手機號碼
const openAddModifyPhonePopup = () => {
  const contentHtml = `<ol>
                             <li>若要新增/變更手機號碼，請備妥晶片卡與讀卡機至網銀進行變更，或洽本行臨櫃辦理。</li>
                             <li>請確認手機為可接收簡訊的狀態，以利簡訊收發。</li>
                             <li>若您連續取得認證密碼但未輸入或輸入錯誤達3次，將停止認證密碼功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。</li>
                         </ol>`;
  confirmPopupStore.showDialog({
    title: "如何新增/變更手機號碼",
    content: contentHtml,
    buttonText2: "我知道了",
    buttonAction2: () => {
      // console.log('Button clicked!');
    },
  });
};

//前次預約尚未完成
const openAccountOpeningStatus = (data) => {
  const contentHtml = "你的預約尚未完成，是否載入前次作業繼續填寫資料?";
  confirmPopupStore.showDialog({
    title: "前次預約作業尚未完成",
    content: contentHtml,
    buttonText1: "重新預約",
    buttonText2: "繼續填寫",
    buttonAction1: () => {
      const age = userInfo.value.age; // 獲取 age
      const id = getSession("id"); // 獲取 id
      const birthdayFull = userInfo.value.birthdayFull; // 獲取生日
      resetAllWithoutAPIData();

      // 清空後重新寫回id/CIF資料
      userInfo.value.age = age;
      userInfo.value.personalId = id;
      userInfo.value.birthdayFull = birthdayFull;
      const data = {
        englishName: custInfo.value.englishName,
        employerCif: custInfo.value.employerName,
        jobCatCif: custInfo.value.companySize,
        jobTitleCif: custInfo.value.dutyType,
        amtFromCif: custInfo.value.fundSource,
        assetsFromCif: custInfo.value.fortuneSource,
        exptransAmtCif: custInfo.value.expectedTxAmt,
        exptransTimesCif: custInfo.value.expectedTxfReq,
      };
      setAoaData(data);

      router.push({ name: "DataInput_0_digital" });
    },
    buttonAction2: () => {
      goToFlowStep(data);
    },
  });
};

// 驗證碼未輸入或輸入錯誤達3次 Popup
const openOtpErrorPopup = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content:
      "你連續取得驗證碼但未輸入或輸入錯誤達3次，已停止簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。",
    buttonText2: "我知道了",
    buttonAction2: () => {
      window.location.href = "https://ebank.education.example.com/ecntr/";
    },
  });
};

// 驗證碼錯誤，請重新輸入 Popup
const openOtpErrorPopup3 = () => {
  otpFailTimes.value += 1;
  if (otpFailTimes.value === 3) {
    progressDisabled.value = true;
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: `你驗證碼輸入錯誤已累積${otpFailTimes.value}次，達3次將暫停簡訊認證功能。如欲重新申請，請本人持身分證及原留印鑑至鄰近分行重新辦理，或電洽客服專線02-21821988、0800688168，由專人為您服務。`,
      buttonText2: "我知道了",
      buttonAction2: () => {
        window.location.href = "https://ebank.education.example.com/ecntr/";
      },
    });
  } else {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: `你驗證碼輸入錯誤已累積${otpFailTimes.value}次，達3次將暫停簡訊認證功能。<br />OTP簡訊已重新發送，請於有效時間內完成驗證。`,
      buttonText2: "我知道了",
      buttonAction2: () => {
        clearVerificationInput();
        createOtp();
      },
    });
  }
};

// 清空 VerificationInput
const clearVerificationInput = () => {
  if (verificationInputRef.value) {
    verificationInputRef.value.clearInputs();
  }
};

//取數存轉一般戶開戶目的問題  共用資料
const getDigAcctUpgradeQuestion = async () => {
  await aoaService
    .digAcctUpgradeQuestion()
    .then((response) => {
      if (response.status === 200) {
        response.body.forEach((e) => {
          switch (e.apName) {
            case "IDISSUECITY": //身分證發證地點
              setIssuingCityList(upJsonFormat(e.optionType, "name", "value"));
              break;
            case "EXPINTRANSAMT": //預期交易金額
              setExpintransamt(upJsonFormat(e.optionType, "name", "value"));
              break;
            case "ASSETSFROM": //資產財富來源
              setAssetsfrom(upJsonFormat(e.optionType, "name", "value"));
              break;
            case "NEW_AMTFROM": //存款資金來源
              setNewAmtfrom(upJsonFormat(e.optionType, "name", "value"));
              break;
            case "INDUSTRY_TYPE": //職業類別
              updateJobCategoriesList(
                upJsonFormat(e.optionType, "name", "value")
              );
              break;
            case "NEW_EXPTRANSTIMES": //預期交易頻率
              setNewExptranstims(upJsonFormat(e.optionType, "name", "value"));
              break;
            case "JOBTITLE": //職務類別
              updateJobCategoryList(
                upJsonFormat(e.optionType, "name", "value")
              );
              break;
            default:
              break;
          }
        });
      }
    })
    .catch((error) => {
      console.error("Error fetching users:", error);
    });
};

onMounted(() => {
  verificationCode.value = generateRandomOTPCode();
  queryOtpStatus();
});
</script>

<style scoped>
.button {
  max-width: 100%;
}

.field-input-container {
  width: 100%;
}

.item-group {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  justify-content: space-between;
}

.paragraph-body1-EN {
  text-align: left;
}

.paragraph-body2-EN {
  color: var(--text-color);
}

.paragraph-body2 {
  color: var(--neutral-500-color);
}

.progress-bar {
  width: 112px;
}

@media (max-width: 768px) {
  .item-group {
    align-items: flex-start;
    flex-direction: column;
    /* Vertical layout */
  }

  .progress-bar {
    width: 100%;
  }
}
</style>
