<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">開戶目的</div>
      </div>
      <div class="item-group-20">
        <!--開戶目的start-->
        <Dropdown
          placeholder="請選擇"
          title="開戶目的"
          :options="getOpenAnAccountCodeList()"
          :type="errors.accountPurpose.type"
          :message="errors.accountPurpose.message"
          v-model="accountPurpose.accountPurpose"
          @update:modelValue="
            accountPurpose.accountPurposeReason = '';
            updateError(errors, 'accountPurpose');
          "
        />
        <FieldInput
          v-show="accountPurpose.accountPurpose.value === '99'"
          title="開戶原因"
          placeholder="請輸入"
          :type="errors.accountPurposeReason.type"
          :message="errors.accountPurposeReason.message"
          v-model="accountPurpose.accountPurposeReason"
          maxLength="20"
          @update:modelValue="formatToFull"
        />
        <!--開戶目的end-->
        <!--任職公司統一編號start-->
        <FieldInput
          v-show="showData.unifiedBusinessNumber"
          title="任職公司統一編號"
          placeholder="請輸入"
          :type="errors.unifiedBusinessNumber.type"
          :message="errors.unifiedBusinessNumber.message"
          v-model="accountPurpose.unifiedBusinessNumber"
          maxLength="8"
          inputmode="numeric"
          @input="
            accountPurpose.unifiedBusinessNumber =
              accountPurpose.unifiedBusinessNumber.replace(/[^0-9]/g, '')
          "
          @update:modelValue="updateError(errors, 'unifiedBusinessNumber')"
        />
        <!--任職公司統一編號end-->
        <!--每月預期交易金額start-->
        <Dropdown
          placeholder="請選擇"
          title="每月預期交易金額"
          :options="getMonthTransactionAmountCodeList()"
          :type="errors.expectedTransactionAmountByMonth.type"
          :message="errors.expectedTransactionAmountByMonth.message"
          v-model="accountPurpose.expectedTransactionAmountByMonth"
          @update:modelValue="
            updateError(errors, 'expectedTransactionAmountByMonth')
          "
        />
        <!--每月預期交易金額start-->
        <!--預期交易金額start-->
        <Dropdown
          placeholder="請選擇"
          title="預期交易金額"
          :options="getTransactionAmountCodeList()"
          :type="errors.expectedTransactionAmount.type"
          :message="errors.expectedTransactionAmount.message"
          v-model="accountPurpose.expectedTransactionAmount"
          @update:modelValue="updateError(errors, 'expectedTransactionAmount')"
        />
        <!--預期交易金額end-->
        <!--預期交易頻率start-->
        <Dropdown
          placeholder="請選擇"
          title="預期交易頻率"
          :options="getTransactionFrequencyCodeList()"
          :type="errors.expectedTransactionFrequency.type"
          :message="errors.expectedTransactionFrequency.message"
          v-model="accountPurpose.expectedTransactionFrequency"
          @update:modelValue="
            updateError(errors, 'expectedTransactionFrequency')
          "
        />
        <!--預期交易頻率end-->
        <!--存款資金來源start-->
        <Dropdown
          placeholder="請選擇"
          title="存款資金來源"
          :options="showData.fundsCodeList"
          :type="errors.wealthSource.type"
          :message="errors.wealthSource.message"
          v-model="accountPurpose.wealthSource"
          @update:modelValue="updateError(errors, 'wealthSource')"
        />
        <!--存款資金來源end-->
        <!--其他說明start-->
        <FieldInput
          v-show="showData.otherInformation"
          title="其他說明"
          placeholder="請輸入"
          :type="errors.otherInformation.type"
          :message="errors.otherInformation.message"
          v-model="accountPurpose.otherInformation"
          maxLength="10"
          @update:modelValue="updateError(errors, 'otherInformation')"
        />
        <!--其他說明end-->
        <!--資產財富來源start-->
        <Dropdown
          placeholder="請選擇"
          title="資產財富來源"
          :options="getWealthCodeList()"
          :type="errors.fundsSourcePurpose.type"
          :message="errors.fundsSourcePurpose.message"
          v-model="accountPurpose.fundsSourcePurpose"
          @update:modelValue="updateError(errors, 'fundsSourcePurpose')"
        />
        <!--資產財富來源end-->
      </div>
    </div>

    <div>
      <div v-show="pageType === 'normal'" class="item-group-landscape">
        <Button outlined @click="goPrev(2)">上一步</Button>
        <Button @click="handleSubmit">下一步</Button>
      </div>
      <div v-show="pageType === 'modify'">
        <Button class="button" @click="handleSubmit">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, inject, computed, nextTick } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { toFullWidth } from "@/utils/commonUtils";

// Pinia
const userInfoStore = useUserInfoStore();
const accountPurpose = userInfoStore.accountPurpose;
const occupationData = userInfoStore.occupationData;

// inject
const pageType = inject("pageType");
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});

const {
  getOpenAnAccountCodeList,
  getFundsCodeList,
  getWealthCodeList,
  getTransactionAmountCodeList,
  getMonthTransactionAmountCodeList,
  getTransactionFrequencyCodeList,
} = useConstantsStore();

const filteredFundsCodeList = computed(() => {
  if (occupationData.occupation.value === "13") {
    return getFundsCodeList().filter((item) =>
      fundsCodeMap[occupationData.occupation.value]?.includes(item.value)
    );
  } else {
    return getFundsCodeList();
  }
  //
});

// 若客戶開戶目的選擇02，需顯示此"任職公司統一編號"欄位，否則隱藏。
const unifiedBusinessNumberVisible = computed(() => {
  return accountPurpose.accountPurpose.value === "02";
});

// 若客戶存款資金來源99，需顯示此"其他說明"欄位，否則隱藏。
const otherInformationVisible = computed(() => {
  return accountPurpose.wealthSource.value === "99";
});

const showData = ref({
  fundsCodeList: filteredFundsCodeList,
  unifiedBusinessNumber: unifiedBusinessNumberVisible,
  otherInformation: otherInformationVisible,
});

//存款資金Map 對應職業類別選項
const fundsCodeMap = {
  13: ["02", "04", "99"], // 學生13
};

const errors = reactive({
  accountPurpose: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(accountPurpose.accountPurpose) || "請選擇開戶目的",
  },
  accountPurposeReason: {
    type: "default",
    message: "",
    valid: true,
    validator: () => {
      if (accountPurpose.accountPurpose?.value !== "99") return true;
      return !isEmpty(accountPurpose.accountPurposeReason) || "請填寫開戶原因";
    },
  },
  unifiedBusinessNumber: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        accountPurpose.accountPurpose.value !== "02" ||
        !isEmpty(accountPurpose.unifiedBusinessNumber) ||
        "請輸入任職公司統一編號",
      () =>
        accountPurpose.accountPurpose.value !== "02" ||
        accountPurpose.unifiedBusinessNumber.length === 8 ||
        "請輸入8碼數字",
    ],
  },
  expectedTransactionAmountByMonth: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(accountPurpose.expectedTransactionAmountByMonth) ||
      "請選擇每月預期交易金額",
  },
  expectedTransactionAmount: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(accountPurpose.expectedTransactionAmount) ||
      "請選擇預期交易金額",
  },
  expectedTransactionFrequency: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(accountPurpose.expectedTransactionFrequency) ||
      "請選擇預期交易頻率",
  },
  wealthSource: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(accountPurpose.wealthSource) || "請選擇存款資金來源",
  },
  otherInformation: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      accountPurpose.wealthSource.value !== "99" ||
      !isEmpty(accountPurpose.otherInformation) ||
      "請輸入其他說明",
  },
  fundsSourcePurpose: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(accountPurpose.fundsSourcePurpose) || "請請選擇資產財富來源",
  },
});

// 轉全形字元
const formatToFull = () => {
  updateError(errors, "accountPurposeReason");
  accountPurpose.accountPurposeReason = toFullWidth(
    accountPurpose.accountPurposeReason
  );
};

const handleSubmit = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    userInfoStore.setStepStatus({ AccountPurposeForm: "Y" });
    pageType.value === "modify" ? goToStep(5, "normal") : goNext(4);
  } else {
    userInfoStore.setStepStatus({ AccountPurposeForm: "N" });
    await nextTick();
    scrollToFirstError();
  }
};
</script>

<style scoped>
.button {
  max-width: 100%;
}
</style>
