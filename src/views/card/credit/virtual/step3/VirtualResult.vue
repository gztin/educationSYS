<template>
  <ResultPage
    :resultType="viewResultType"
    :headTitle="headTitle"
    :primaryButtonText="primaryButtonText"
    :secondaryButtonText="secondaryButtonText"
    :showLine="pageInfo.uiResult === true"
    :showDefaultImage="isSuccess && (isApply || isQuery)"
    @primary-click="handlePrimaryClick"
    @secondary-click="handleSecondaryClick"
    @click-line="handleClickLine"
  >
    <!-- 副標：日期 / 時間 -->
    <template #subtitle>
      <span>{{ formattedTxnTime }}</span>
    </template>
    <!-- 主要文案（依情境切） -->
    <template #main>
      <!-- 失敗 -->
      <template v-if="!isSuccess">
        <div class="paragraph-body1 errorMessageStyle">
          {{ pageInfo.errorMessage }}
          <span v-if="pageInfo.errorCode">
            (錯誤代碼：{{ pageInfo.errorCode }})
          </span>
        </div>
      </template>

      <!-- 成功情境 -->
      <div v-if="isSuccess && isReissue" class="mtb5">
        {{ selectCard.label }}
      </div>

      <!-- 成功情境 虛擬卡開卡/虛擬卡查詢 -->
      <template v-if="isSuccess && (isApply || isQuery)">
        <div class="cardInfo item-group-16">
          <div class="heading-h5">元大虛擬卡</div>
          <div class="item-group">
            <div class="paragraph-body1-EN">開卡日期</div>
            <div class="paragraph-body1">
              {{ pageInfo.activationDate }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">信用卡卡號</div>
            <div class="paragraph-body1">
              <span>{{ pageInfo.cardNo }} </span>
              <button class="action-btn">
                <div
                  class="item-group-landscape-4"
                  @click="copyToClipboard(pageInfo.cardNo)"
                >
                  <img :src="copyAltOutlineIcon" alt="複製" />
                </div>
              </button>
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">有效月年</div>
            <div class="paragraph-body1">
              {{ pageInfo.carDedt }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">安全碼(末三碼)</div>
            <div class="paragraph-body1">
              {{ pageInfo.cvv }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">信用卡額度</div>
            <div class="paragraph-body1">
              {{ pageInfo.creditLimit }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">持卡人姓名</div>
            <div class="paragraph-body1">
              {{ pageInfo.cardholderName }}
            </div>
          </div>
          <div class="warning">
            信用卡限本人使用，請勿將信用卡資訊提供予他人使用，以維護自身權益。
          </div>
        </div>
      </template>
    </template>

    <!-- 擷取畫面 -->
    <template #extra v-if="isSuccess && (isApply || isQuery)">
      <div class="item-group-16 section">
        <button
          class="action-btn item-group-landscape"
          @click="screenshot"
          v-if="isSuccess"
        >
          <div class="item-group-landscape-4">
            <img :src="vectorIcon" alt="擷取畫面" />
            <span class="heading-h6" style="color: var(--primary-color)"
              >擷取畫面</span
            >
          </div>
        </button>
      </div>
    </template>

    <!-- 貼心提醒 / 特別說明 -->
    <template #notice>
      <div v-if="isSuccess && isReissue" class="item-group-20">
        <!-- 成功且有訊息提示 -->
        <div v-if="isSuccess && pageInfo.errorCode" class="warning-text">
          {{ pageInfo.errorMessage }}(錯誤代碼：{{ pageInfo.errorCode }})
        </div>
        <div class="mt10">貼心提醒</div>
        <div class="custom-list">
          <span
            >如您尚有其他問題，請洽智能客服「元先生」全年無休，為您解決用卡問題
          </span>
          <a href="https://ytbk.tw/fYBzqi">https://ytbk.tw/fYBzqi</a>
        </div>
      </div>
    </template>
  </ResultPage>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useToastStore } from "@/stores/toast";
import ResultPage from "@/components/ResultPage.vue";
import html2canvas from "html2canvas";
import creditVirtualService from "@/apis/creditVirtual";
import { useGlobalStore } from "@/stores/globalStore";
import { formatThousands } from "@/utils/formatUtils";

// 左旋轉圖標的路徑
const copyAltOutlineIcon = require("@/assets/images/btns/copy-alt_outline.svg");
const vectorIcon = require("@/assets/images/btns/Vector.svg");

// Pinia
const userVerificationStore = useUserVerificationStore();
const { otpInfo, userInfo, resultInfo } = userVerificationStore;
const { custId, serviceType, birthday, selectCard } = userInfo;

const { setGlobalLoading } = useGlobalStore();
const confirmPopupStore = useConfirmPopupStore();
const toast = useToastStore();
confirmPopupStore.showDialogBeforeLeave = false;

// 頁面資料
const initialPageInfo = {
  uiResult: resultInfo.uiResult,
  txnTime: "",
  cardNo: "",
  carDedt: "",
  activationDate: "",
  creditLimit: "",
  cardholderName: "",
  cvv: "",
  errorMessage: "請洽客服人員 02-2182-1968",
  errorCode: "",
  lineAddUrl: "",
};

// 頁面資料
const pageInfo = ref({ ...initialPageInfo });

// 狀態簡化判斷
const isSuccess = computed(() => pageInfo.value.uiResult === true);
const isApply = computed(() => serviceType === "apply");
const isQuery = computed(() => serviceType === "query");
const isReissue = computed(() => serviceType === "reissue");

// S / F (IDF 在這裡視覺上也當作 F)
const viewResultType = computed(() => {
  return isSuccess.value ? "S" : "F";
});

// 標題依情境決定
const headTitle = computed(() => {
  const showUiResult = pageInfo.value.uiResult || false;
  if (showUiResult === true && isApply.value) {
    return "開卡成功";
  } else if (showUiResult === true && isQuery.value) {
    return "查詢結果";
  } else if (showUiResult === true && isReissue.value) {
    return "核卡驗證碼已補發";
  }
  if (showUiResult === false) {
    if (isApply.value) {
      return "開卡失敗";
    } else if (isQuery.value) {
      return "查詢失敗";
    } else {
      return "補發核卡驗證碼失敗";
    }
  }
  return "";
});

const formattedTxnTime = computed(() => {
  const time = pageInfo.value.activationDate
    ? pageInfo.value.activationDate.replace(/(\d{2})(\d{2})(\d{2})/, "$1:$2:$3")
    : "";
  return time;
});

// 按鈕文字：依情境決定
const primaryButtonText = computed(() => {
  if (isSuccess.value && isReissue.value) {
    return "完成";
  }
  return "回首頁";
});

const secondaryButtonText = computed(() => {
  return isSuccess.value && isReissue.value ? "還想辦卡" : "";
});

//複製驗證連結
function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast.add({
          type: "success",
          message: "已複製卡號",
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
  window.location.href = "https://www.education.example.com";
};

const handleSecondaryClick = () => {
  if (isSuccess.value && isReissue.value) {
    window.location.href = "https://ebank.education.example.com/ecntr/tx/cdapply";
  }
};

// LINE 按鈕事件：由這裡決定要不要開連結
const handleClickLine = () => {
  const url = pageInfo.value?.lineAddUrl ?? "";
  if (url) {
    window.open(url, "_blank");
  }
};

const handleVirtualQuery = async () => {
  try {
    setGlobalLoading(true);
    const data = {
      custId,
      birthday,
      verificationCode: otpInfo.verificationCode,
      cardProduct: selectCard.value,
      actionType: "query",
    };

    const res = await creditVirtualService.virtualQuery(data);
    if (res.status === 200) {
      pageInfo.value = {
        uiResult: true,
        ...res.body.cardInfo,
        creditLimit: formatThousands(res.body.cardInfo.creditLimit),
      };
    } else {
      throw res;
    }
  } catch (error) {
    pageInfo.value = {
      ...initialPageInfo,
      uiResult: false,
      errorMessage: error.body?.message || "請洽客服人員 02-2182-1968",
      errorCode: error.body?.code || "",
    };
  } finally {
    setGlobalLoading(false);
  }
};

// --- lifecycle ---
onMounted(() => {
  if (isSuccess.value && (isApply.value || isQuery.value)) {
    handleVirtualQuery();
  } else if (isReissue.value) {
    pageInfo.value = {
      uiResult: resultInfo.uiResult,
    };
  } else {
    // 失敗
    setGlobalLoading(true);
    pageInfo.value = {
      ...initialPageInfo,
      uiResult: false,
      errorMessage: "請洽客服人員 02-2182-1968",
    };
    setGlobalLoading(false);
  }
});
</script>

<style scoped>
.cardInfo {
  background-color: var(--white-color);
  border-radius: 16px;
  padding: 20px;
  margin: 20px;
}

.paragraph-body1 {
  color: var(--text-color);
}

.paragraph-body1-EN {
  color: var(--neutral-500-color);
}

.heading-h5 {
  text-align: center;
}

.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.item-group-landscape {
  justify-content: center;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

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

.errorMessageStyle {
  color: var(--white-color);
  margin: 5px 0;
}
.mtb5 {
  margin: 5px 0;
}
.mt10 {
  margin-top: 10px;
}

/* 678px ~ 1023px */
@media (min-width: 768px) and (max-width: 1023px) {
  .section {
    padding: 32px 112px;
  }
}

/* < 768px */
@media (max-width: 767px) {
  .section {
    padding: 0 16px;
  }
}
</style>
