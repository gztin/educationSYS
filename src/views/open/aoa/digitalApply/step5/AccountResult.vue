<template>
  <ResultPage
    :resultType="viewResultType"
    :headTitle="headTitle"
    :isAdult="isAdult"
    :primaryButtonText="primaryButtonText"
    :secondaryButtonText="secondaryButtonText"
    @primary-click="handlePrimaryClick"
    @secondary-click="handleSecondaryClick"
    @click-line="handleClickLine"
  >
    <!-- 副標：日期 / 時間 -->
    <template #subtitle>
      <!-- 未成年成功時原本只顯示日期，其他情境顯示日期 + 時間 -->
      <span>{{ formattedTxnDate }}</span>
      <span v-if="showTime">{{ formattedTxnTime }}</span>
    </template>

    <!-- 主要文案（依情境切） -->
    <template #main>
      <!-- 成功情境（含成人 / 未成年 / 開證券） -->
      <template v-if="result.txnResult === 'S'">
        <div v-if="result.nowKycLevel && result.preKycLevel && isAdult">
          你的投資風險屬性：前次 {{ result.preKycLevel }}，本次
          {{ result.nowKycLevel }}
        </div>
        <div v-else-if="result.nowKycLevel && isAdult">
          你的投資風險屬性：{{ result.nowKycLevel }}
        </div>

        <!-- 成人成功：沒有錯誤碼時顯示審查中 -->
        <div v-if="isAdult && !result.txnErrorCode">
          資料細心審查中，開戶成功將EMAIL通知你
        </div>
      </template>

      <!-- 開戶申請失敗 -->
      <template v-else-if="result.txnResult === 'F'">
        <div class="paragraph-body1">你的開戶申請未成功送出，請稍後再試</div>
        <div class="paragraph-body2 txt">
          錯誤代碼：{{ result.txnErrorCode }}
        </div>
      </template>

      <!-- 辨識失敗（IDF） -->
      <template v-else-if="result.txnResult === 'IDF'">
        <div class="paragraph-body1">{{ result.txnErrorMessage }}</div>
        <div class="paragraph-body2 txt">
          (錯誤代碼：{{ result.txnErrorCode }})
        </div>
      </template>
    </template>

    <!-- 貼心提醒 / 特別說明 -->
    <template #notice>
      <!-- 成人 & 成功 or 失敗：通用貼心提醒 -->
      <div v-if="isAdult && result.txnResult !== 'IDF'" class="item-group-20">
        <!-- 成功且有訊息提示 -->
        <div
          v-if="result.txnResult === 'S' && result.txnErrorCode"
          class="warning-text"
        >
          {{ result.txnErrorMessage }}(錯誤代碼：{{ result.txnErrorCode }})
        </div>
        <div>
          <div>貼心提醒</div>
          <ul class="custom-list">
            <li>為確保你的交易安全，建議你不定期變更並妥善保管密碼。</li>
            <li>
              為保障你的登入與交易安全，請先完成「行動裝置設備綁定」再進行「指紋/臉部辨識設定」、「行動支付」、「無卡提款」等交易。
            </li>
          </ul>
        </div>
      </div>

      <!-- 未成年 & 成功：法代驗證提醒 -->
      <template v-else-if="!isAdult && result.txnResult === 'S'">
        <div>貼心提醒</div>
        <ul>
          <li>請準備以下資料進行驗證：</li>
          <ul class="custom-list">
            <li>法定代理人雙方身分證正本。</li>
            <li>法定代理人雙方的銀行帳號或信用卡。</li>
            <li>新式戶口名簿或電子戶籍謄本。</li>
          </ul>
          <li>驗證連結已寄至你留存的email，或可由下方進行連結複製。</li>
          <li>
            請法定代理人於
            {{ result.txnVerifyDate?.replace(/-/g, "/") }}
            前點選元大e櫃台完成身分驗證。
          </li>
          <li>你的帳戶類別將以法定代理人中驗證強度較弱者為主。</li>
        </ul>
      </template>
    </template>
  </ResultPage>

  <!-- 元大證券開戶 Dialog（只有成人成功 + 開證券情境會用到） -->
  <Dialog :disableHeader="true" v-if="openSecuritiesDialog">
    <template #image>
      <div style="display: inline-flex; justify-content: center">
        <img
          style="padding: 16px"
          src="@/assets/images/logo/yuantaSecurities_logo.svg"
          alt="Custom Image"
        />
      </div>
    </template>
    <template #content>
      <div class="dialog-container">
        <div class="heading-h4">您即將前往元大證劵專屬開戶頁面</div>
      </div>
    </template>
    <template #footer>
      <div class="item-group-landscape dialog-container">
        <Button outlined @click="cancel">取消</Button>
        <Button @click="createSecuritiesAccount"> 繼續 </Button>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import ResultPage from "@/components/ResultPage.vue";
import { isProduction } from "@/utils/commonUtils";

const router = useRouter();
const userInfoStore = useUserInfoStore();
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();

const serviceFunction = userInfoStore.serviceFunction;
const personalData = userInfoStore.personalData;
const result = userInfoStore.result;
const faceMeInfo = userVerificationStore.faceMeInfo;

confirmPopupStore.showDialogBeforeLeave = false;

const openSecuritiesDialog = ref(false);

// 成人判斷
const isAdult = computed(() => {
  return faceMeInfo.ageRange !== "1";
});

// 顯示時間的情境：除未成年成功外，其餘都有時間
const showTime = computed(() => {
  return !(result.txnResult === "S" && !isAdult.value);
});

// S / F (IDF 在這裡視覺上也當作 F)
const viewResultType = computed(() => {
  return result.txnResult === "S" ? "S" : "F";
});

// 標題依情境決定
const headTitle = computed(() => {
  if (result.txnResult === "S") {
    if (!isAdult.value) {
      return "開戶申請尚需法代驗證";
    }
    if (serviceFunction.applySecuritiesAccount === "Y") {
      return "銀行開戶申請審核中";
    }
    return "開戶申請審核中";
  }

  if (result.txnResult === "F") {
    return "開戶申請失敗";
  }

  if (result.txnResult === "IDF") {
    return "辨識失敗";
  }

  return "";
});

// 交易時間格式
const formattedTxnDate = computed(() =>
  result.txnDate ? result.txnDate.replace(/-/g, "/") : ""
);
const formattedTxnTime = computed(() =>
  result.txnTime
    ? result.txnTime.replace(/(\d{2})(\d{2})(\d{2})/, "$1:$2:$3")
    : ""
);

// 法代驗證連結 (prod / uat)
const verifyPath = computed(() => {
  let prefix = isProduction
    ? "https://ebank.education.example.com/ecntr"
    : "https://www.yuantauat.com.tw/ecntr";

  return `${prefix}/tx/openacctLegalReptVerify?method=home`;
});

// 按鈕文字：依情境決定
const primaryButtonText = computed(() => {
  if (result.txnResult === "S") {
    if (!isAdult.value) {
      // 未成年成功
      return "立即驗證";
    }
    if (
      serviceFunction.applySecuritiesAccount === "Y" &&
      result.secUrl &&
      result.txnErrorCode !== "V0104"
    ) {
      // 成人 + 加開證券
      return "前往元大證券接續開戶";
    }
    // 成人成功
    return "完成";
  }

  if (result.txnResult === "F") {
    return "重新申請";
  }

  if (result.txnResult === "IDF") {
    return "再試一次";
  }

  return "";
});

const secondaryButtonText = computed(() => {
  // 只有成功情境才有次要按鈕
  if (result.txnResult !== "S") {
    return "";
  }

  // 未成年成功情境
  if (!isAdult.value) {
    return serviceFunction.applySecuritiesAccount === "N" ? "複製驗證連結" : "";
  }

  // 成人成功情境
  if (serviceFunction.applySecuritiesAccount === "N") {
    return "還想辦卡"; // 成人成功 + 未加開證券
  } else {
    return "複製證券開戶連結"; // 成人成功 + 加開證券
  }
});

// 複製驗證連結
function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content: "已複製到剪貼簿!",
          cancelAble: false,
          buttonText2: "我知道了",
          buttonAction2: () => {},
        });
      })
      .catch((err) => {
        console.error("Clipboard API 複製失敗，使用 fallback", err);
        copyTextFallback(text);
      });
  } else {
    copyTextFallback(text);
  }
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";

  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();

  try {
    const successful = document.execCommand("copy");

    if (successful) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "已複製到剪貼簿!",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
    } else {
      console.warn("複製失敗");
    }
  } catch (err) {
    console.error("複製失敗", err);
  }

  document.body.removeChild(textarea);
}

// === 按鈕事件 ===
const handlePrimaryClick = () => {
  // 依情境處理主要按鈕
  if (result.txnResult === "S") {
    if (!isAdult.value) {
      // 未成年成功：立即驗證
      window.location.href = verifyPath.value;
      return;
    }

    if (serviceFunction.applySecuritiesAccount === "Y") {
      // 成人 + 開證券：開 dialog
      openSecuritiesDialog.value = true;
      return;
    }

    // 成人成功：完成 -> 元大官網
    window.location.href = "https://www.education.example.com";
    return;
  }

  if (result.txnResult === "F") {
    // 失敗：重新申請
    router.push({ name: "ProductSelection" });
    return;
  }

  if (result.txnResult === "IDF") {
    // 辨識失敗：再試一次
    router.push({ name: "EKYCVerification" });
    return;
  }
};

const handleSecondaryClick = () => {
  // 只有成功情境才有次要按鈕
  if (result.txnResult !== "S") return;

  // 未成年成功 + 未加開證券：複製法代驗證連結
  if (!isAdult.value && serviceFunction.applySecuritiesAccount === "N") {
    copyToClipboard(verifyPath.value);
    return;
  }

  // 成人成功
  if (isAdult.value) {
    // 未加開證券：前往辦卡
    if (serviceFunction.applySecuritiesAccount === "N") {
      window.location.href = "https://ebank.education.example.com/ecntr/tx/cdapply";
      return;
    }
    // 加開證券：複製證券開戶連結
    if (serviceFunction.applySecuritiesAccount === "Y") {
      copyToClipboard(result.secUrl);
      return;
    }
  }
};

// LINE 按鈕事件：由這裡決定要不要開連結
const handleClickLine = () => {
  const url = personalData?.lineAddUrl ?? "";
  if (url) {
    window.open(url, "_blank");
  }
};

// Dialog 動作
const cancel = () => {
  openSecuritiesDialog.value = false;
};

const createSecuritiesAccount = () => {
  window.location.href = result.secUrl; // 元大證券接續開戶
};
</script>

<style scoped>
.custom-list {
  list-style-type: decimal;
}

.paragraph-body2.txt {
  text-align: center;
}

.dialog-container {
  padding: 16px 24px;
}

.warning-text {
  color: #0f0f0f;
  font-weight: 600;
  font-size: 16px;
}
</style>
