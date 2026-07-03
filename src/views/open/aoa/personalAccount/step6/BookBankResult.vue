<template>
  <ResultPage
    :resultType="viewResultType"
    :headTitle="headTitle"
    :isAdult="adult"
    :primaryButtonText="primaryButtonText"
    :secondaryButtonText="secondaryButtonText"
    :showLine="false"
    @primary-click="handlePrimaryClick"
    @secondary-click="handleSecondaryClick"
    @click-line="handleClickLine"
  >
    <!-- 副標：日期 / 時間 -->
    <template #subtitle>
      {{ pageInfo.txnDate }}
      {{ pageInfo.txnTime }}
    </template>

    <!-- 主要文案（依情境切） -->
    <template #main>
      <!-- 開戶申請失敗 -->
      <template v-if="pageInfo.txnResult === 'N'">
        <div class="paragraph-body1">你的開戶申請未成功送出，請稍後再試</div>
        <div class="paragraph-body2 txt">
          錯誤代碼：{{ result.txnErrorCode }}
        </div>
      </template>

      <!-- 辨識失敗（IDF） -->
      <template v-if="result.txnResult === 'IDF'">
        <div class="paragraph-body1">{{ result.txnErrorMessage }}</div>
        <div class="paragraph-body2 txt">
          (錯誤代碼：{{ result.txnErrorCode }})
        </div>
      </template>
    </template>

    <!-- 貼心提醒 / 特別說明 -->
    <template #notice>
      <div class="item-group-20" v-if="pageInfo.txnResult === 'Y'">
        <div class="item-group-20">
          <div class="item-group-20">
            <div class="item-group">
              <div class="paragraph-body1-EN">預約分行</div>
              <div class="paragraph-body1">
                {{ pageInfo?.bookBranchInfoName }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">分行地址</div>
              <div class="paragraph-body1">
                {{ pageInfo?.bookBranchInfoZipCode }}
                {{ pageInfo?.bookBranchInfoAddress }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">開戶期限</div>
              <div class="paragraph-body1">{{ pageInfo.apptPeriodDate }}</div>
            </div>
          </div>
        </div>
        <div class="divider"></div>
        <div class="paragraph-body1">
          <ol>
            <li>
              完成預約開戶資料填寫後，將無法再於本系統/網頁提供查詢或變更服務，如欲修改資料，請洽開戶當日服務人員或親至分行辦理即可。
            </li>
            <li>開戶當日請攜帶身分證明文件、第二證件及開戶印鑑。</li>
            <li v-if="pageInfo.mailingSamRegistered === 'N'">
              當通訊地址與戶籍地址不同，對保當日請帶相關證明文件，例如帳單或信件等。
            </li>
            <li v-if="!pageInfo.adult">
              未成年開戶請法定代理人/監護人共同至臨櫃辦理，如法定代理人其中一方無法陪同來行，請由另一位法定代理人持「未成年開戶暨往來事項法定代理人同意書」及雙方雙重身分證明文件代理。
            </li>
            <li v-if="!pageInfo.taiwanese">
              「非本國籍之外國人」開戶當日請攜帶居留證、第二證件護照(皆正本)及開戶印鑑。
            </li>
            <li v-if="pageInfo.applyCreditCard === 'Y'">
              申辦信用卡請攜帶收入證明文件(擇一提供)：近三個月薪資單、近三個月含封面薪轉存摺或所得扣繳憑單影本。
            </li>
            <li>
              預約開戶申請之保留期限為自預約開戶日起10日(遇假日則保留至下一個營業日)止，若本人於該期限結束前仍未至臨櫃完成開戶手續，則該預約開戶將自動取消並刪除預約資料。如本人仍有需要，需重新申請預約開戶。
            </li>
            <li>對於開戶申請本行保留准駁與否之權利。</li>
          </ol>
        </div>
      </div>
    </template>
  </ResultPage>
</template>

<script setup>
import { reactive, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import html2canvas from "html2canvas";

import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useToastStore } from "@/stores/toast";
import { useGlobalStore } from "@/stores/globalStore";
import apptService from "@/apis/appt.js";

const router = useRouter();
const userInfoStore = useUserInfoStore();
const toast = useToastStore();

const { setGlobalLoading } = useGlobalStore();

// Pinia
const reservationUser = userInfoStore.reservationUser;
const result = userInfoStore.bookBankInfo;

// --- States ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  txnDate: "", // 預約完成交易日期
  txnTime: "", // 預約完成交易時間
  txnResult: "", // 預約交易結果Y:成功:N:失敗
  bank: "",
  txnErrorCode: "", // error code
  txnErrorMessage: "", //error message
  bookBranchInfoName: "", // 分行name
  bookBranchInfoAddress: "", // 分行address
  bookBranchInfoCode: "", // 分行code
  bookBranchInfoTel: "", // 分行tel
  bookBranchInfoGoTel: "", // 分行tel
  applyCreditCard: "",
  mailingSamRegistered: "",
  taiwanese: "",
  apptPeriodDate: "", //開戶期限
  adult: "", // 是否成年
};

const pageInfo = reactive({
  ...initialPageInfo,
});

const setPageInfo = (newPageInfo) => {
  Object.assign(pageInfo, newPageInfo);
};

/** 取得頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.nResult(payload);
    return response;
  } catch (error) {
    console.error("nResult error", error);
  } finally {
    setGlobalLoading(false);
  }
};

// Y / N (IDF 在這裡視覺上也當作 N)
const viewResultType = computed(() => {
  if (result.txnResult === "IDF") {
    return "F";
  } else {
    return pageInfo.txnResult === "Y" ? "S" : "F";
  }
});

// 標題依情境決定
const headTitle = computed(() => {
  if (pageInfo.txnResult === "Y") {
    return "預約成功";
  }

  if (pageInfo.txnResult === "N") {
    return "預約失敗";
  }

  if (result.txnResult === "IDF") {
    return "辨識失敗";
  }

  return "";
});

// 按鈕文字：依情境決定
const primaryButtonText = computed(() => {
  if (pageInfo.txnResult === "Y") {
    return "截圖保存";
  }

  if (pageInfo.txnResult === "N") {
    return "重新申請";
  }

  if (result.txnResult === "IDF") {
    return "再試一次";
  }

  return "";
});

const secondaryButtonText = computed(() => {
  // 只有成功情境才有次要按鈕
  if (pageInfo.txnResult === "Y") {
    return "我知道了";
  }

  if (pageInfo.txnResult === "N") {
    return "返回首頁";
  }

  return "";
});

// === 按鈕事件 ===
const handlePrimaryClick = () => {
  // 依情境處理主要按鈕
  if (pageInfo.txnResult === "Y") {
    screenshot();
  }

  if (pageInfo.txnResult === "N") {
    // 失敗：重新申請
    router.push({ name: "AccountReservation_salary" });
    return;
  }

  if (result.txnResult === "IDF") {
    // 辨識失敗：再試一次
    router.push({ name: "EKYCVerification_salary" });
    return;
  }
};

const handleSecondaryClick = () => {
  if (pageInfo.txnResult === "Y") {
    router.push({ name: "Homepage" });
    return;
  }

  if (pageInfo.txnResult === "N") {
    window.location.href = "https://ebank.education.example.com/ecntr/";
  }
};

// 截圖保存
const screenshot = () => {
  const cardElement = document.querySelector(".body-container");
  if (cardElement) {
    html2canvas(cardElement).then((canvas) => {
      // Convert canvas to image
      const img = canvas.toDataURL("image/png");

      // Create a link element
      const link = document.createElement("a");
      link.href = img;
      link.download = "screenshot.png";

      // Append link to body, click it, then remove it
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.add({
        type: "success",
        message: "儲存成功",
      });
    });
  }
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;

  const { applyProject, infoContact, apptBranch, adult, taiwanese } =
    response.body;
  const bookResultData = {
    txnResult: apptBranch.apptSuccess,
    txnDate: apptBranch.apptSuccessTime?.split(" ")[0].replace(/-/g, "/"), // 預約完成交易日期
    txnTime: apptBranch.apptSuccessTime?.split(" ")[1], // 預約完成交易時間
    adult: adult,
    mailingSamRegistered: infoContact.sameRegAddr,
    taiwanese: taiwanese,
    applyCreditCard: applyProject.needOpenCreditCard,
    bookBranchInfoName: apptBranch.apptBranchName,
    bookBranchInfoAddress: apptBranch.apptBranchAddr,
    apptPeriodDate: apptBranch.apptPeriodDate.replace(/-/g, "/"),
  };
  setPageInfo(bookResultData);
};

// --- lifecycle ---
onMounted(async () => {
  if (result.txnResult === "IDF") return;
  // 取得預約開戶資料
  const response = await getPageData();

  // 初始化頁面
  initPage(response);
});
</script>

<style scoped>
ol {
  padding-left: 20px;
}

.item-group {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.paragraph-body1 {
  color: var(--text-color);
  text-align: left;
}
.paragraph-body2 {
  text-align: center;
}
</style>
