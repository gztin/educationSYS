<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">自動分期設定</div>
      </div>
      <div class="item-group-20">
        <!--最低分期金額start-->
        <div>
          <FieldInput
            inputmode="numeric"
            title="最低分期金額"
            placeholder="請輸入"
            maxLength="6"
            suffix="元"
            v-model="pageInfo.minInstallmentAmount"
            :type="errors.minInstallmentAmount.type"
            :message="errors.minInstallmentAmount.message"
            @update:modelValue="updateError(errors, 'minInstallmentAmount')"
          />
          <div class="paragraph-body2" style="color: var(--highlight-color)">
            單筆簽單金額達此金額以上即會自動幫您分期，可設定之最低金額為NT$500。<br />
            若您設定的金額超過最終核卡額度，系統將自動調整為NT$3,000。
          </div>
        </div>
        <div>
          <div class="heading-h6">分期期數</div>
          <ul class="paragraph-body1">
            <li>非指定商店及海外交易：8期</li>
            <li>本行指定國內商店：12期</li>
          </ul>
        </div>
        <div>
          <div class="heading-h6">分期利率</div>
          <div class="paragraph-body1">0%</div>
        </div>
        <div>
          <div class="heading-h6">總費用年百分率</div>
          <div class="paragraph-body1">0%</div>
        </div>

        <!--最低分期金額end-->
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="pageType !== 'modify'">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
    <div class="item-group-16" v-else>
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">完成</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, inject, nextTick, onMounted } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { toHalfWidth } from "@/utils/commonUtils";
import { isOnlyNumber } from "@/utils/verificationUtils";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";

import apptService from "@/apis/appt.js";

const confirmPopupStore = useConfirmPopupStore();

// Pinia
const userInfoStore = useUserInfoStore();
const reservationUser = userInfoStore.reservationUser;

const { setGlobalLoading } = useGlobalStore();

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});
const pageType = inject("pageType");

// --- state ---
// State
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  minInstallmentAmt: "", //最低分期金額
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
    const response = await apptService.nCardAutoInst(payload);
    return response;
  } catch (error) {
    console.error("nCardAutoInst error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    minInstallmentAmt: pageInfo.minInstallmentAmount ?? "", //最低分期金額
  };

  setGlobalLoading(true);
  try {
    await apptService.nCardAutoInstNext(payload);
    return true;
  } catch (error) {
    console.error("nCardAutoInstNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const errors = reactive({
  minInstallmentAmount: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.minInstallmentAmount) || "請輸入最低分期金額",
      () => validationNumber("minInstallmentAmount") || "請輸入數字",
    ],
  },
});

// --- methods ---
/** 限數字驗證 */
const validationNumber = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return isOnlyNumber(halfStr);
};

/** 自動分期金額最低需設定NT$500(含)以上。 Popup */
const openAmountNoticePopup = () => {
  const contentHtml = "自動分期金額最低需設定NT$500(含)以上。";
  confirmPopupStore.showDialog({
    title: "提醒您",
    content: contentHtml,
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
};

/** 上一步 */
const goBack = () => {
  goPrev();
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  // 自動分期金額最低需設定NT$500 Popup
  if (Number(pageInfo.minInstallmentAmount) < 500) {
    openAmountNoticePopup();
    return;
  }

  if (formValid) {
    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;

    if (pageType.value === "modify") {
      goToStep(3, "normal");
    } else {
      goNext(2);
    }
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { cardAutoInst } = response.body;
  const creditCardData = {
    // cardAutoInst
    minInstallmentAmount: String(cardAutoInst?.minInstallmentAmt ?? ""),
  };
  setPageInfo(creditCardData);
};

// --- lifecycle ---
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();

  // 初始化頁面
  initPage(response);
});
</script>

<style scoped>
.button {
  max-width: 100%;
}

.heading-h6 {
  text-align: left;
}

.paragraph-body1 {
  text-align: left;
}
</style>
