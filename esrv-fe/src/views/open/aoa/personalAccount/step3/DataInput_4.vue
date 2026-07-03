<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">開戶目的</div>
      </div>

      <div class="item-group-20">
        <Dropdown
          placeholder="請選擇"
          title="臺幣帳戶開戶目的"
          :options="purposeList"
          :type="securitiesPurpose ? 'disabled' : errors.twAccountPurpose.type"
          :message="errors.twAccountPurpose.message"
          v-model="pageInfo.twAccountPurpose"
          @update:modelValue="updateError(errors, 'twAccountPurpose')"
        />
        <Dropdown
          placeholder="請選擇"
          title="外幣帳戶開戶目的"
          :options="getOpenAnForeignCurrencyAccountCodeList()"
          v-if="pageInfo.openAccountType === '1'"
          :type="errors.forexAccountPurpose.type"
          :message="errors.forexAccountPurpose.message"
          v-model="pageInfo.forexAccountPurpose"
          @update:modelValue="updateError(errors, 'forexAccountPurpose')"
        />
        <Dropdown
          placeholder="請選擇"
          title="存款資金來源"
          :options="showData.fundsCodeList"
          :type="errors.wealthSource.type"
          :message="errors.wealthSource.message"
          v-model="pageInfo.wealthSource"
          @update:modelValue="updateError(errors, 'wealthSource')"
        />
        <Dropdown
          placeholder="請選擇"
          title="資產財富來源"
          :options="getWealthCodeList()"
          :type="errors.fundsSourcePurpose.type"
          :message="errors.fundsSourcePurpose.message"
          v-model="pageInfo.fundsSourcePurpose"
          @update:modelValue="updateError(errors, 'fundsSourcePurpose')"
        />
        <Dropdown
          placeholder="請選擇"
          title="預期交易金額"
          :options="getTransactionAmountCodeList()"
          :type="errors.expectedTransactionAmount.type"
          :message="errors.expectedTransactionAmount.message"
          v-model="pageInfo.expectedTransactionAmount"
          @update:modelValue="updateError(errors, 'expectedTransactionAmount')"
        />
        <Dropdown
          placeholder="請選擇"
          title="預期交易頻率"
          :options="getTransactionFrequencyCodeList()"
          :type="errors.expectedTransactionFrequency.type"
          :message="errors.expectedTransactionFrequency.message"
          v-model="pageInfo.expectedTransactionFrequency"
          @update:modelValue="
            updateError(errors, 'expectedTransactionFrequency')
          "
        />
        <div></div>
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
import { computed, ref, reactive, onMounted, nextTick, inject } from "vue";

import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { upJsonFormat } from "@/utils/commonUtils";
import apptService from "@/apis/appt.js";

// Pinia
const {
  getOpenAnAccountCodeList,
  getOpenAnForeignCurrencyAccountCodeList,
  getFundsCodeList,
  getWealthCodeList,
  getTransactionAmountCodeList,
  getTransactionFrequencyCodeList,
  setOpenAnAccountCodeList,
  setNewExptranstims,
  setAssetsfrom,
  setOpenAnForeignCurrencyAccountCodeList,
  setExpintransamt,
  setNewAmtfrom,
} = useConstantsStore();

const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const reservationUser = userInfoStore.reservationUser;

// inject
const goNext = inject("goNext", () => {});
const prevStep = inject("prevStep", () => {});
const goToStep = inject("goToStep", () => {});
const pageType = inject("pageType");

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  twAccountPurpose: "", //臺幣帳戶開戶目的
  forexAccountPurpose: "", //外幣帳戶開戶目的
  wealthSource: "", //存款資金來源
  fundsSourcePurpose: "", //資產財富來源
  expectedTransactionAmount: "", //預期交易金額
  expectedTransactionFrequency: "", //預期交易頻率
  productType: "", //開戶類別: 0001 一般戶/0002 證券戶
  occupation: "", //職業類別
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
    const response = await apptService.nInfoPurpose(payload);
    return response;
  } catch (error) {
    console.error("nInfoPurpose error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    openAcTarget: pageInfo.twAccountPurpose.value ?? "", //台幣開戶目的
    openFcTarget: pageInfo.forexAccountPurpose.value ?? "", //外幣開戶目的
    amtFrom: pageInfo.wealthSource.value ?? "", //存款資金來源
    assetsFrom: pageInfo.fundsSourcePurpose.value ?? "", //      資產財富來源
    expTransAmt: pageInfo.expectedTransactionAmount.value ?? "", //預期交易金額
    expTransTimes: pageInfo.expectedTransactionFrequency.value ?? "", //預期交易頻率
  };

  setGlobalLoading(true);
  try {
    await apptService.nInfoPurposeNext(payload);
    return true;
  } catch (error) {
    console.error("nInfoPurposeNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const securitiesPurpose = computed(
  () => pageInfo.productType === '0002'
);

const showData = ref({
  fundsCodeList: getFundsCodeList(),
});

const errors = reactive({
  twAccountPurpose: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(pageInfo.twAccountPurpose) ||
      "請選擇臺幣帳戶開戶目的",
  },
  forexAccountPurpose: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
    pageInfo.openAccountType === "0"  ||
      !isEmpty(pageInfo.forexAccountPurpose) ||
      "請選擇外幣帳戶開戶目的",
  },
  wealthSource: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(pageInfo.wealthSource) || "請選擇存款資金來源",
  },
  fundsSourcePurpose: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(pageInfo.fundsSourcePurpose) || "請請選擇資產財富來源",
  },
  expectedTransactionAmount: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(pageInfo.expectedTransactionAmount) ||
      "請選擇預期交易金額",
  },
  expectedTransactionFrequency: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(pageInfo.expectedTransactionFrequency) ||
      "請選擇預期交易頻率",
  },
});

const purposeList = computed(() => {
  if (securitiesPurpose.value) {
    return getOpenAnAccountCodeList().filter((item) => item.value === "3");
  }
  return getOpenAnAccountCodeList();
});

/** 上一步 */
const goBack = () => {
  // 通訊資料
  prevStep(1);
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證

  const formValid = validateInputs(errors);
console.log(errors)
  if (formValid) {
    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;

    pageType.value === "modify" ? goToStep(1, "normal") : goNext(1);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

// 轉換開戶目的 選單資料
const updateAccountPurposeData = (infoPurpose) => {
  const accountPurposeMap = {
    // 臺幣開戶目的
    twAccountPurpose: {
      listFn: () => getOpenAnAccountCodeList(),
      targetKey: "openAcTarget",
    },
    // 外幣開戶目的
    forexAccountPurpose: {
      listFn: () => getOpenAnForeignCurrencyAccountCodeList(),
      targetKey: "openFcTarget",
    },
    // 存款資金來源
    wealthSource: {
      listFn: () => getFundsCodeList(),
      targetKey: "amtFrom",
    },
    // 資產財富的來源
    fundsSourcePurpose: {
      listFn: () => getWealthCodeList(),
      targetKey: "assetsFrom",
    },
    // 預期交易金額
    expectedTransactionAmount: {
      listFn: () => getTransactionAmountCodeList(),
      targetKey: "expTransAmt",
    },
    // 預期交易頻率
    expectedTransactionFrequency: {
      listFn: () => getTransactionFrequencyCodeList(),
      targetKey: "expTransTimes",
    },
  };
  const method = (listFn, value) =>
    listFn()?.find((item) => item.value === value) || "";
  const accountPurposeData = {
    ...Object.fromEntries(
      Object.entries(accountPurposeMap).map(([key, { listFn, targetKey }]) => [
        key,
        method(listFn, infoPurpose[targetKey]),
      ])
    ),
  };
  return accountPurposeData;
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { applyProject, infoPurpose, infoPersonal, optionMap } = response.body;
  setNewExptranstims(upJsonFormat(optionMap.new_exptranstimes, "key", "value")); ////預期交易頻率
  setOpenAnAccountCodeList(
    upJsonFormat(optionMap.openactarget, "key", "value")
  ); //台幣開戶目的
  setOpenAnForeignCurrencyAccountCodeList(
    upJsonFormat(optionMap.openactaml, "key", "value") //外幣開戶目的
  );
  setExpintransamt(upJsonFormat(optionMap.expintransamt, "key", "value")); //預期交易金額
  setAssetsfrom(upJsonFormat(optionMap.assetsfrom, "key", "value")); //資產財富來源
  setNewAmtfrom(upJsonFormat(optionMap.new_amtfrom, "key", "value")); // 新版存款資金來源

  const accountPurposeUpdateData = updateAccountPurposeData(infoPurpose);
  if (applyProject.oaKind === "0002") {
    accountPurposeUpdateData.twAccountPurpose = purposeList.value.find(
      (e) => e.value === "3"
    );
  }
  accountPurposeUpdateData.productType = applyProject.oaKind;
  accountPurposeUpdateData.openAccountType = applyProject.needOpenAccount;
  accountPurposeUpdateData.occupation = infoPersonal.jobCat;
  setPageInfo(accountPurposeUpdateData);
  // 更新下拉選單
  if (pageInfo.occupation === "12") {
    showData.value.fundsCodeList = getFundsCodeList().filter(
      (e) => e.value != "01" && e.value != "07"
    );
  }
  if (pageInfo.occupation === "13") {
    showData.value.fundsCodeList = getFundsCodeList().filter(
      (e) => e.value != "01" && e.value != "03" && e.value != "06" && e.value != "07"
    );
  }
};

// --- lifecycle ---
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();

  // 初始化頁面
  initPage(response);
});
</script>

<style scoped></style>
