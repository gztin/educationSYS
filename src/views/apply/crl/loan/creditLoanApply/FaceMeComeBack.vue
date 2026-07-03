<template>
  <div class="body-container" v-show="doneFAuthRes.rsCode !== ''">
    <div class="card">
      <div class="imageArea">
        <template v-if="faceMeResSuccess">
          <img
            src="@/assets/images/account/face-me-success-m.svg"
            alt="Logo"
            class="image"
          />
        </template>
        <template v-else>
          <img
            src="@/assets/images/account/face-me-fail-m.svg"
            alt="Logo"
            class="image-fail"
          />
        </template>
        <div class="paragraph-body1-EN timestamp">
          {{ getNewDateTimeFormat() }}
        </div>
      </div>
      <template v-if="isDesktop">
        <template v-if="faceMeResSuccess">
          <div class="item-group-64 section">
            <div class="item-group-24">
              <div class="paragraph-body1">
                身分辨識通過，請於電腦按掃描完成按鈕，接續填寫個人基本資料
              </div>
            </div>
            <div class="item-group-landscape">
              <Button outlined @click="backHome" style="max-width: 100%"
                >我知道了</Button
              >
            </div>
          </div>
        </template>
        <template v-else>
          <div class="item-group-64 section">
            <div class="item-group-24">
              <div class="paragraph-body1">
                {{ doneFAuthRes.rsMessage }}<br />
                ({{ doneFAuthRes.rsCode }})
              </div>
            </div>
            <div class="item-group-landscape">
              <template v-if="isFromQRCodePage">
                <Button outlined @click="specialContact">專人聯繫</Button>
                <template v-if="'FACEME_6002' !== doneFAuthRes.rsCode">
                  <Button @click="retryQR">再試一次</Button>
                </template>
                <template v-else>
                  <Button @click="backHome">回首頁</Button>
                </template>
              </template>
              <template v-else>
                <Button @click="backHome">回首頁</Button>
              </template>
            </div>
          </div>
        </template>
      </template>
      <template v-else>
        <div class="item-group-64 section">
          <div class="item-group-24">
            <div class="paragraph-body1">
              <template v-if="faceMeResSuccess">身分辨識通過</template>
              <template v-else>
                {{ doneFAuthRes.rsMessage }}<br />
                ({{ doneFAuthRes.rsCode }})
              </template>
            </div>
          </div>
          <div class="item-group-landscape">
            <template v-if="faceMeResSuccess">
              <Button outlined @click="nextStep" style="max-width: 100%"
                >下一步</Button
              >
            </template>
            <template v-else>
              <Button outlined @click="specialContact">專人聯繫</Button>
              <template v-if="'FACEME_6002' === doneFAuthRes.rsCode">
                <Button @click="backHome">回首頁</Button>
              </template>
              <template v-else>
                <Button @click="retryMobile">再試一次</Button>
              </template>
            </template>
          </div>
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, reactive } from "vue";
import { useRouter, useRoute } from "vue-router";
import { previousRoute } from "@/router";
import { useStorage } from "@/utils/useStorage";
import Button from "@/components/Button.vue";
import userService from "@/apis/user.js";
import loanService from "@/apis/loan.js";
import facemeService from "@/apis/faceme.js";
import handleError from "@/utils/errorHandler";
import { isProduction } from "@/utils/commonUtils";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { getNewDateTimeFormat } from "@/utils/dateUtils";

const router = useRouter();
const route = useRoute();
const { setSession } = useStorage();
const confirmPopupStore = useConfirmPopupStore();
const loanPopupStore = useLoanPopupStore();
const userInfoStore = useUserInfoStore();
const {
  setCustInfo,
  setFaceMeInfo,
  setPersonalData,
  setApplyDetails,
  setEmploymentInformation,
  resetAll,
} = userInfoStore;
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const applyDetails = computed(() => userInfoStore.applyDetails);
const faceMeInfo = computed(() => userInfoStore.faceMeInfo);
const { specialContactHandler } = loanPopupStore;

// --- States ---
const historyParams = history.state.params ?? {};
const isFromQRCodePage = computed(
  () => previousRoute.name === "CreditLoanApply_Qrcode"
);
const uuid = isFromQRCodePage.value ? historyParams.uuid : route.query.taskUuid;
const applyCaseNo = route.query.applyCaseNo;

userInfoStore.faceMeInfo.taskUuid = uuid;

const doneFAuthRes = reactive({
  rsCode: "",
  rsMessage: "",
});
const setDoneFAuthRes = (code, message) => {
  doneFAuthRes.rsCode = code;
  doneFAuthRes.rsMessage = message;
};
// const errorPage = ref("CreditLoanApply_Result"); // 引導錯誤頁
const faceMeResSuccess = ref(false);
const isDesktop = computed(() => faceMeInfo.value.isDesktop === "Y");

// --- Methods ---
/**
 * face me返回，QRCode結果頁
 * url params [taskUuid]、[applyCaseNo]
 *
 * 若客戶使用電腦操作：
 *   (1)顯示結果，若成功，引導客戶回[電腦]畫面按掃描完成按鈕，並前往個人資料輸入頁
 *   (2)顯示結果，若失敗第一次，引導客戶回[電腦]按更新QRCode按鈕，更新QRCode
 *   (3)顯示結果，若失敗第二次，引導客戶回[電腦]按更新QRCode按鈕，顯示客戶已錯誤3次並引導至E櫃台
 *
 * 若客戶使用手機/平板操作：
 *   (1)顯示結果，若成功，取回token，並引導客戶前往個人資料輸入頁
 *   (2)顯示結果，若失敗第一次，顯示再試一次按紐
 *   (3)顯示結果，若失敗第二次，顯示專人聯繫或回首頁按鈕
 */

// 取得FAuth前狀態（客戶使用電腦或手機/平板）
const getPreFAuthStatus = async () => {
  const request = {
    taskUuid: uuid,
  };
  try {
    const response = await facemeService.getPreFAuthStatus(request);
    if (response.status === 200 && response.body?.isDesktop) {
      faceMeInfo.value.isDesktop = response.body.isDesktop; // 客戶原先流程使用電腦或手機/平板
      if (faceMeInfo.value.isDesktop !== "Y") {
        // 存入基本資料
        personalData.value.personalId = response.body?.custId;
        setSession("id", response.body?.custId);
        refreshToken(response.body?.custId);
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// 檢查FAuth task狀態
const checkFAuthTask = async () => {
  const request = {
    taskUuid: uuid,
  };
  try {
    const response = await facemeService.checkFAuthTask(request);
    if (response.status === 200 && response.body) {
      await doneFAuth();
      if (response.body === "COMPLETED") {
        // FAuth完成
        faceMeInfo.value.fAuthTaskstatus = "COMPLETED";
        if (!isDesktop.value) {
          // 取回因前往C3頁面導致遺失的資料
          await getUserInfo();
          await genkiSelectApplyData();
          if (isProduction) {
            await checkCif();
          }
        }
      } else {
        // FAuth失敗
        faceMeInfo.value.fAuthTaskstatus = "FAILED";
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// function redirectHome(page = "") {
//   if (page === "") return;
//   router.push({ name: page });
// }

// 接收FAuth結果
const doneFAuth = async () => {
  const request = {
    caseType: "CRL",
    applyCaseNo: applyCaseNo,
    taskUuid: uuid,
  };

  try {
    const response = await facemeService.doneFAuth(request);
    const { code } = response.body;

    if (response.status !== 9999 && response.status === 200) {
      if (code && code.includes("CIF")) {
        setDoneFAuthRes(
          code,
          "請確認身分辨識結果是否與本行留存的資料相符。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。(CIF)"
        );
      } else if (response.body) {
        const data = response.body;
        // 存入FaceMe辨識結果資料
        setFaceMeInfo(data ?? {});
        setPersonalData({
          birthPlace: data.birthPlace,
          birthPlaceCode: data.birthPlaceCode,
          gender: data.gender === "女" ? "F" : "M",
          marriage: data.marriage === "" ? "1" : "2",
          householdAddrOther: data.householdAddrOther,
        });
        faceMeResSuccess.value = true;
        setDoneFAuthRes(response.status);
      } else {
        setDoneFAuthRes(code, response.body.message);
      }
    } else {
      switch (code) {
        case "FACEME_6001":
          setDoneFAuthRes(
            code,
            "身分辨識未完成，請點擊下方按鈕，由專人聯繫或再試一次"
          );
          break;
        case "FACEME_6002":
          setDoneFAuthRes(
            code,
            "身分辨識未完成，請點擊下方按鈕由專人聯繫，或請洽臨櫃或本行客服專線：02-21821988、0800-688-168"
          );
          break;
        default:
          setDoneFAuthRes(code, "身份辨識未完成");
          break;
      }
    }
  } catch (error) {
    console.error(error);
  }
};

// 檢核判斷與CIF資料不符
const checkCif = async () => {
  try {
    // 判斷與CIF資料不符【ID、生日 不相符】
    const faceMeADBirthday = faceMeInfo.value.birthday.replace(
      /民國(\d+)年(\d+)月(\d+)日/,
      (_, year, month, day) =>
        `${parseInt(year, 10) + 1911}-${month.padStart(2, "0")}-${day.padStart(
          2,
          "0"
        )}`
    );
    if (personalData.value.personalId !== faceMeInfo.value.custId) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `請確認身分辨識結果是否與本行留存的資料相符。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。(ID)`,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
    } else if (custInfo.value.birthday !== faceMeADBirthday) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `請確認身分辨識結果是否與本行留存的資料相符。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。(BD)`,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {
          router.push({ name: "LoanHomepage" });
        },
      });
    }
  } catch (e) {
    console.log(e, "checkCifData Error");
  }
};

// 查主機客戶資料
const getUserInfo = async () => {
  const request = {
    custId: personalData.value.personalId,
  };

  try {
    const response = await userService.userInfo(request);
    if (response.status === 200 && response.body) {
      setCustInfo(response.body ?? {});
      setPersonalData({
        romanNameFlag: custInfo.value.nameroma50 ? "Y" : "N", // 是否具原住民身分
        romanName: custInfo.value.nameroma50 + custInfo.value.nameroma100, // 原住民姓名
      });
      setEmploymentInformation({
        company: custInfo.value.employerName, // 公司名稱
        companyTel: custInfo.value.companyPhoneNo, // 公司電話號碼
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 元氣貸查詢申辦資料
const genkiSelectApplyData = async () => {
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
  };

  try {
    const response = await loanService.genkiSelectApplyData(request);
    if (response.status !== 9999 && response.status === 200 && response.body) {
      const data = response.body;
      setApplyDetails({
        agrPro1: data.agrPro1,
        agrPro2: data.agrPro2,
        agrPro3: data.agrPro3,
        agrPro4: data.agrPro4,
        agrPro5: data.agrPro5,
        agrPro6: data.agrPro6,
        agrPro7: data.agrPro7,
        agrPro8: data.agrPro8,
        agrPro9: data.agrPro9,
        debtdollar: data.debtdollar,
        branchCode: data.brankchCode,
        brankchName: data.brankchName,
        bankAccount: data.bankAccount,
        saleseId: data.saleseId,
        downloadDate: data.downloadDate,
        noticeMethod: data.noticeMethod,
        prdCode: data.prdCode,
        loanMonths: data.loanMonths,
      });

      /** 處理判斷本行或他行電話邏輯 */
      const assignData = {};
      const useCifPhone = data.mobileTel === custInfo.value.mobileNo;
      assignData.useCifPhone = useCifPhone;
      if (useCifPhone) {
        assignData.mobile = data.mobileTel;
      } else {
        assignData.otherPhone = data.mobileTel;
      }
      setPersonalData(assignData);
    } else {
      handleError({ error: response.body || {}, verified: true });
    }
  } catch (error) {
    console.error(error);
  }
};

// 重取Token
const refreshToken = (id) => {
  userService
    .refreshToken({ custId: id }, { meta: { isErrorHandle: true } })
    .then((response) => {
      if (response.status !== 9999) {
        if (response.body) {
          setSession("token", response.body?.token);
        }
      } else {
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content:
            "你於本系統已閒置超過一段時間，為保障你的帳戶資料安全，已自動結束流程，請選擇重新申辦或結束申辦。",
          cancelAble: false,
          buttonText1: "重新申辦",
          buttonText2: "結束申辦",
          buttonAction1: async () => {
            resetAll();
            router.push({ name: "CreditLoanApply_Reservation" });
          },
          buttonAction2: () => {
            router.push({ name: "LoanHomepage" });
          },
        });
      }
    })
    .catch((error) => {
      console.error(error);
    });
};

const specialContact = () => {
  if (doneFAuthRes.rsCode === "NCL_0004") {
    router.push({ name: "LoanHomepage" });
    return;
  }
  specialContactHandler({
    code: doneFAuthRes.rsCode,
    msg: doneFAuthRes.rsMessage,
    verified: true,
  });
};

const nextStep = () => {
  router.push({ name: "CreditLoanApply_BrowseIdCardPage" });
};

const retryQR = () => {
  router.push({ name: "CreditLoanApply_Qrcode" });
};

const retryMobile = () => {
  router.push({ name: "CreditLoanApply_Ekyc" });
};

const backHome = () => {
  router.push({ name: "LoanHomepage" });
};

onMounted(async () => {
  try {
    applyDetails.value.applyCaseNo = applyCaseNo;
    await getPreFAuthStatus();
    await checkFAuthTask();
  } catch (e) {
    console.log(e, "onMountedError");
  }
});
</script>

<style scoped>
.body-container {
  align-items: center;
  background-color: var(--field-color);
  display: flex;
  flex-direction: column;
}

.card {
  background-color: var(--white-color);
  border-radius: 16px;
}

.description {
  align-items: center;
  background-color: var(--active-color);
  border-radius: 100px;
  color: var(--white-color);
  display: inline-flex;
  font-family: Roboto;
  height: 32px;
  justify-content: center;
  width: 80px;
}

.image {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.image-fail {
  border-radius: 16px 16px 0 0;
  height: auto;
  width: 100%;
}

.item-group {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.item-group-landscape {
  justify-content: center;
}

.paragraph-body1 {
  color: var(--text-color);
  text-align: center;
}

.paragraph-body1 li {
  text-align: justify;
}

.paragraph-body1-EN {
  color: var(--neutral-500-color);
}

.imageArea {
  position: relative;
}

.timestamp {
  position: absolute;
  bottom: 13%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
}

.timestamp-fail {
  position: absolute;
  bottom: 13%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: var(--white-color);
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .card {
    margin: 32px auto;
    width: 960px;
  }

  .image {
    content: url("@/assets/images/account/face-me-success-w.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/face-me-fail-w.svg");
  }

  .section {
    padding: 40px 240px;
  }
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  .card {
    margin: 32px auto;
    width: 704px;
  }

  .image {
    content: url("@/assets/images/account/face-me-success-p.svg");
  }

  .image-fail {
    content: url("@/assets/images/account/face-me-fail-p.svg");
  }

  .section {
    padding: 32px 112px 32px 112px;
  }

  .timestamp {
    bottom: 13%;
  }

  .timestamp-fail {
    bottom: 13%;
  }
}

/* For screens below 768px */
@media (max-width: 767px) {
  .card {
    border-radius: 0;
    width: 100%;
  }

  .image {
    border-radius: 0;
    content: url("@/assets/images/account/face-me-success-m.svg");
  }

  .image-fail {
    border-radius: 0;
    content: url("@/assets/images/account/face-me-fail-m.svg");
  }

  .section {
    padding: 24px 16px;
  }

  .item-group-64 {
    gap: 40px;
  }

  .timestamp {
    bottom: 8%;
  }

  .timestamp-fail {
    bottom: 8%;
  }
}
</style>
