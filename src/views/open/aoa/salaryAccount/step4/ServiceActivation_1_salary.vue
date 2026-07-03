<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">服務開通</div>
      </div>
      <div class="item-group-20">
        <div class="item-group-4">
          <div class="heading-h6">是否需要存摺</div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.passbook"
              type="single"
              :options="toggleGroupList.necessary"
              @toggleChange="handleToggle('passbook')"
            />
          </div>
          <ErrorMessage :message="errorSchema.passbook.message" />
        </div>
        <div class="paragraph-body1" v-if="pageInfo.passbook === 'N'">
          本行將以電郵方式寄送電子對帳單
        </div>
        <div class="divider"></div>
        <div class="item-group-4" v-if="hasPassbook">
          <span class="heading-h6">帳單寄送方式</span>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.billType"
              type="single"
              :options="toggleGroupList.billType"
              @toggleChange="handleToggle('billType')"
            />
          </div>
          <ErrorMessage :message="errorSchema.billType.message" />
        </div>
        <div class="item-group-4" v-if="existPassbookOption">
          <div class="item-group-landscape">
            <span class="heading-h6">金融卡</span>
            <!-- 含國內刷卡消費功能，僅年滿15歲可申請。 -->
            <Tooltip text="Visa金融卡含國內刷卡消費功能，僅年滿15歲可申請">
              <img src="@/assets/images/icon/info.svg" alt="info icon" />
            </Tooltip>
          </div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.debitCard"
              type="single"
              :disabled="pageInfo.atmCardLock === 'Y'"
              :options="toggleGroupList.debitCard"
              @toggleChange="handleToggle('debitCard')"
            />
          </div>
          <ErrorMessage :message="errorSchema.debitCard.message" />
        </div>
        <div class="item-group-4" v-if="hasDebitCard">
          <div class="item-group-landscape">
            <span class="heading-h6">約定轉帳功能</span>
            <Tooltip text="約定轉入帳號限額為200萬/筆，300萬/日。">
              <img src="@/assets/images/icon/info.svg" alt="info icon" />
            </Tooltip>
          </div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.agreedTransfer"
              type="single"
              :options="toggleGroupList.enable"
              @toggleChange="handleToggle('agreedTransfer')"
            />
          </div>
          <ErrorMessage :message="errorSchema.agreedTransfer.message" />
        </div>
        <div class="item-group-4" v-if="hasDebitCard">
          <div class="item-group-landscape">
            <span class="heading-h6">非約定轉帳功能</span>
            <Tooltip text="非約定轉帳「金融卡」限額為3萬/筆，3萬/日。">
              <img src="@/assets/images/icon/info.svg" alt="info icon" />
            </Tooltip>
          </div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.nonAgreedTransfer"
              type="single"
              :options="toggleGroupList.enable"
              @toggleChange="handleToggle('nonAgreedTransfer')"
            />
          </div>
          <ErrorMessage :message="errorSchema.nonAgreedTransfer.message" />
        </div>
        <div class="item-group-4" v-if="pageInfo.debitCard === '1'">
          <span class="heading-h6">國內消費扣款功能</span>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.domesticConsumption"
              type="single"
              :options="toggleGroupList.enable"
              @toggleChange="handleToggle('domesticConsumption')"
            />
          </div>
          <ErrorMessage :message="errorSchema.domesticConsumption.message" />
        </div>
        <div
          class="item-group-4"
          v-if="pageInfo.debitCard === '1' && pageInfo.adult"
        >
          <span class="heading-h6">國外消費刷卡功能</span>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.internationalConsumption"
              type="single"
              :options="toggleGroupList.enable"
              @toggleChange="handleToggle('internationalConsumption')"
            />
          </div>
          <ErrorMessage
            :message="errorSchema.internationalConsumption.message"
          />
        </div>
        <div
          class="item-group-4"
          v-if="
            (pageInfo.debitCard === '1' || pageInfo.debitCard === '2') &&
            pageInfo.adult
          "
        >
          <span class="heading-h6">國外提款功能</span>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.internationalWithdrawal"
              type="single"
              :options="toggleGroupList.enable"
              @toggleChange="handleToggle('internationalWithdrawal')"
            />
          </div>
          <ErrorMessage
            :message="errorSchema.internationalWithdrawal.message"
          />
        </div>
        <!-- <div
          class="item-group-4"
          v-if="
            (pageInfo.debitCard === '1' || pageInfo.debitCard === '2') &&
            pageInfo.canSetPayTheFees
          "
        >
          <span class="heading-h6">繳費功能</span>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo.enablePayTheFees"
              type="single"
              :options="toggleGroupList.enable"
              @toggleChange="handleToggle('enablePayTheFees')"
            />
          </div>
          <ErrorMessage :message="errorSchema.enablePayTheFees.message" />
        </div> -->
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
import { reactive, computed, onMounted, watch, inject } from "vue";

import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";
import { isEmpty, isString } from "@/utils/helperUtils";
import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const reservationUser = userInfoStore.reservationUser;

// inject
const goNext = inject("goNext", () => {});
const prevStep = inject("prevStep", () => {});
const goToStep = inject("goToStep", () => {});
const pageType = inject("pageType");

// --- states ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  adult: true, // true=成年
  canApplyVisaCashCard: true, // true=可申請VISA金融卡
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  passbook: "", //是否需要存摺
  billType: "", //帳單格式
  debitCard: "", //金融卡
  atmCardLock: "", // 金融卡鎖定(Y=鎖定)
  agreedTransfer: "", //約定轉帳功能
  nonAgreedTransfer: "Y", //非約定轉帳功能  年滿18歲預設開啟、未滿18歲預設不開啟
  domesticConsumption: "Y", //國內消費扣款功能
  internationalConsumption: "Y", //國外消費刷卡功能 年滿18歲預設開啟、未滿18歲不顯示此欄位
  internationalWithdrawal: "Y", //國外提款功能 年滿18歲預設開啟、未滿18歲不顯示此欄位
  enablePayTheFees: "N", //繳費功能  65歲以上:不顯示此欄位 帶否、 65歲以下:顯示此欄位、預設不開啟
  canSetPayTheFees: true, //繳費功能  65歲以上為false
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
    const response = await apptService.sActService(payload);
    return response;
  } catch (error) {
    console.error("sActService error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    needPassbook: pageInfo.passbook ?? "N", //需要存摺(Y=有摺,N=無摺)
    billSendWay: pageInfo.billType ?? "", //帳單寄送方式(0=電子帳單,1=紙本帳單)
    atmCard: pageInfo.debitCard ?? "", //金融卡(2=VISA金融卡,1=晶片金融卡,0=不申請)
    enableSchdTrans: pageInfo.agreedTransfer ?? "N", //啟用約定轉帳功能(Y:是 N:否)
    enableUnschdTrans: pageInfo.nonAgreedTransfer ?? "N", //啟用非約定轉帳功能(Y:是 N:否)
    enableDmscDebit: pageInfo.domesticConsumption ?? "N", //國內消費扣款功能(Y:是 N:否)
    enableIntlCardPayment: pageInfo.internationalConsumption ?? "N", //國外消費刷卡功能(Y:是 N:否)
    enableIntlWithdrawal: pageInfo.internationalWithdrawal ?? "N", //國外提款功能(Y:是 N:否)
    enablePayTheFees: "N", //繳費功能(Y:是 N:否)
  };

  setGlobalLoading(true);
  try {
    await apptService.sActServiceNext(payload);
    return true;
  } catch (error) {
    console.error("sActServiceNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const errorSchema = reactive({
  passbook: {
    message: "",
    valid: true,
    validator: () => validatePassbookRule(),
  },
  billType: {
    message: "",
    valid: true,
    validator: () => validateBillTypeRule(),
  },
  debitCard: {
    message: "",
    valid: true,
    validator: () => validateDebitCardRule(),
  },
  agreedTransfer: {
    message: "",
    valid: true,
    validator: () => validateAgreedTransferRule(),
  },
  nonAgreedTransfer: {
    message: "",
    valid: true,
    validator: () => validateNonAgreedTransferRule(),
  },
  domesticConsumption: {
    message: "",
    valid: true,
    validator: () => validateDomesticConsumptionRule(),
  },
  internationalConsumption: {
    message: "",
    valid: true,
    validator: () => validateInternationalConsumptionRule(),
  },
  internationalWithdrawal: {
    message: "",
    valid: true,
    validator: () => validateInternationalWithdrawalRule(),
  },
  // enablePayTheFees: {
  //   message: "",
  //   valid: true,
  //   validator: () => validateEnablePayTheFeesRule(),
  // },
});

// 有申請臺/外幣存摺
const hasPassbook = computed(() => pageInfo.passbook === "Y");
// 臺外幣存摺有勾選項(Y/N都算)
const existPassbookOption = computed(() => pageInfo.passbook);
// 是否開啟約定/非約定轉帳功能
const hasDebitCard = computed(
  () => pageInfo.debitCard === "1" || pageInfo.debitCard === "2"
);

const toggleGroupList = computed(() => ({
  necessary: [
    { value: "N", label: "不需要" },
    { value: "Y", label: "需要" },
  ],
  billType: [
    { value: "1", label: "電子帳單" },
    { value: "2", label: "紙本帳單" },
  ],
  debitCard: [
    {
      value: "1",
      label: "Visa金融卡",
      isVisible: pageInfo.canApplyVisaCashCard,
    },
    { value: "2", label: "晶片金融卡" },
    {
      value: "3",
      label: "不申請",
      isVisible: pageInfo.passbook === "Y",
    },
  ],
  enable: [
    { value: "Y", label: "開啟" },
    { value: "N", label: "不開啟" },
  ],
}));

// --- watch ---
watch(
  () => pageInfo.agreedTransfer,
  (newVal, oldVal) => {
    if (oldVal === "N" && newVal === "Y") {
      pageType.value = "normal";
    }
  }
);

// --- methods ---
const handleToggle = (type) => {
  if (type === "passbook") {
    // 項目：金融卡，為3時清除
    if (pageInfo.debitCard === "3") {
      pageInfo.debitCard = null;
    }
    // 項目：帳單寄送方式，臺外幣存摺有'N'時，值為1
    if (pageInfo.passbook === "N") {
      pageInfo.billType = "1";
    } else {
      pageInfo.billType = "";
    }
  }

  if (type === "debitCard") {
    if (pageInfo.debitCard === "1") {
      pageInfo.agreedTransfer = "";
      pageInfo.nonAgreedTransfer = "Y";
      pageInfo.domesticConsumption = "Y";
      pageInfo.internationalConsumption = "Y";
      pageInfo.internationalWithdrawal = "Y";
    }
    if (pageInfo.debitCard === "2") {
      pageInfo.agreedTransfer = "";
      pageInfo.nonAgreedTransfer = "Y";
      pageInfo.domesticConsumption = "";
      pageInfo.internationalConsumption = "";
      pageInfo.internationalWithdrawal = "Y";
    }
    // 金融卡 清空、不申請
    if (pageInfo.debitCard === "3") {
      pageInfo.agreedTransfer = "";
      pageInfo.nonAgreedTransfer = "";
      pageInfo.domesticConsumption = "";
      pageInfo.internationalConsumption = "";
      pageInfo.internationalWithdrawal = "";
    }
  }

  validator(type);
};

/** 執行驗證功能 */
const validator = (keyName) => {
  const processCheck = (instance) => {
    // eslint-disable-next-line no-extra-boolean-cast
    if (!instance?.validator) return;
    const validateResult = instance.validator();
    instance.message = validateResult;
    if (validateResult === true) {
      instance.message = "";
      instance.valid = true;
    } else {
      instance.message = validateResult;
      instance.valid = false;
    }
  };

  if (
    isString(keyName) &&
    Object.prototype.hasOwnProperty.call(errorSchema, keyName)
  ) {
    const instance = errorSchema[keyName];
    processCheck(instance);
  } else {
    Object.keys(errorSchema).forEach((field) => {
      const instance = errorSchema[field];
      processCheck(instance);
    });
  }
};

/** 臺幣存摺驗證規則 */
const validatePassbookRule = () => {
  return !isEmpty(pageInfo.passbook) || "請確認是否需要臺幣存摺";
};

const validateBillTypeRule = () => {
  return !isEmpty(pageInfo.billType) || "請確認帳單寄送方式";
};

/** 金融卡驗證規則 */
const validateDebitCardRule = () => {
  return !isEmpty(pageInfo.debitCard) || "請確認金融卡類型";
};

/** 約定轉帳功能驗證規則 */
const validateAgreedTransferRule = () => {
  // 金融卡為3:不申請 約定轉帳功能需為空值
  if (pageInfo.debitCard === "3")
    return isEmpty(pageInfo.agreedTransfer) || "約定轉帳功能錯誤";

  return !isEmpty(pageInfo.agreedTransfer) || "請確認是否需要開啟約定轉帳功能";
};

/** 非約定轉帳功能驗證規則 */
const validateNonAgreedTransferRule = () => {
  // 金融卡為3:不申請 非約定轉帳功能需為空值
  if (pageInfo.debitCard === "3")
    return isEmpty(pageInfo.nonAgreedTransfer) || "非約定轉帳功能錯誤";

  return (
    !isEmpty(pageInfo.nonAgreedTransfer) || "請確認是否需要開啟非約定轉帳功能"
  );
};

/** 國內消費扣款功能驗證規則 */
const validateDomesticConsumptionRule = () => {
  // 未滿15歲、金融卡為2:晶片金融卡/3:不申請 國內消費扣款功能需為空值
  if (!pageInfo.canApplyVisaCashCard || ["2", "3"].includes(pageInfo.debitCard))
    return isEmpty(pageInfo.domesticConsumption) || "國內消費扣款功能錯誤";

  return (
    !isEmpty(pageInfo.domesticConsumption) ||
    "請確認是否需要開啟國內消費扣款功能"
  );
};

/** 國外消費刷卡功能驗證規則 */
const validateInternationalConsumptionRule = () => {
  if (!pageInfo.adult || ["2", "3"].includes(pageInfo.debitCard))
    return isEmpty(pageInfo.internationalConsumption) || "國外消費刷卡功能錯誤";

  return (
    !isEmpty(pageInfo.internationalConsumption) ||
    "請確認是否需要開啟國外消費刷卡功能"
  );
};

/** 國外提款功能驗證規則 */
const validateInternationalWithdrawalRule = () => {
  if (!pageInfo.adult || ["3"].includes(pageInfo.debitCard))
    return isEmpty(pageInfo.internationalWithdrawal) || "國外提款功能錯誤";

  return (
    !isEmpty(pageInfo.internationalWithdrawal) ||
    "請確認是否需要開啟國外提款功能"
  );
};

/** 繳費功能驗證規則 */
// const validateEnablePayTheFeesRule = () => {
//   if (!pageInfo.adult)
//     return isEmpty(pageInfo.enablePayTheFees) || "繳費功能錯誤";

//   return !isEmpty(pageInfo.enablePayTheFees) || "請確認是否需要開啟繳費功能";
// };

/** 資料總結、驗證 */
const concludeForm = () => {
  // 資料總結
  if (pageInfo.passbook === "N") {
    pageInfo.billType = "1";
  }

  if (pageInfo.debitCard === "2") {
    pageInfo.domesticConsumption = "";
    pageInfo.internationalConsumption = "";
  }

  if (pageInfo.debitCard === "3") {
    pageInfo.agreedTransfer = "";
    pageInfo.nonAgreedTransfer = "";
    pageInfo.domesticConsumption = "";
    pageInfo.internationalConsumption = "";
    pageInfo.internationalWithdrawal = "";
  }

  if (!pageInfo.adult) {
    pageInfo.internationalConsumption = "";
    pageInfo.internationalWithdrawal = "";
  }

  if (!pageInfo.canApplyVisaCashCard) {
    pageInfo.domesticConsumption = "";
  }

  // 驗證
  validator();

  // errorSchema 有誤無法進入下一步
  return Object.keys(errorSchema).every(
    (field) => errorSchema[field].valid === true
  );
};

/** 上一步 */
const goBack = () => {
  prevStep(1);
};

/** 下一步 */
const nextStep = async () => {
  if (concludeForm()) {
    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;
    pageType.value === "modify" ? goToStep(3, "normal") : goNext(1);
  }
};

const getDefaultValue = (item) => {
  switch (item) {
    case "nonAgreedTransfer":
      return pageInfo.adult ? "Y" : "N";
    case "internationalConsumption":
      return pageInfo.adult ? "Y" : "N";
    case "internationalWithdrawal":
      return pageInfo.adult ? "Y" : "N";
    default:
      break;
  }
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { actServ, corp, adult, canApplyVisaCashCard, canSetPayTheFees } =
    response.body;
  const accountServiceInfoData = {
    adult: adult, // true=成年
    canApplyVisaCashCard: canApplyVisaCashCard, //true=可申請VISA金融卡
    canSetPayTheFees: canSetPayTheFees, //繳費功能，65歲(含)以上不顯示此欄位
    // actServ
    passbook: actServ?.needPassbook ?? "Y", //需要存摺(Y=有摺,N=無摺)
    billType: actServ?.billSendWay, //帳單寄送方式(0=電子帳單,1=紙本帳單)
    debitCard: corp?.atmCardDefault, // 金融卡預設(1=VISA金融卡,2=晶片金融卡,3=不申請)
    atmCardLock: corp?.applyCaseType === "1" ? "Y" : corp?.atmCardLock, //(7)	特殊專案：預設帶入薪轉後台行業別設定值，並依後台設定不可修改或僅預設顯示。
    agreedTransfer: actServ?.enableSchdTrans, //啟用約定轉帳功能(Y:是 N:否)
    nonAgreedTransfer:
      actServ?.enableUnschdTrans ?? getDefaultValue("nonAgreedTransfer"), //啟用非約定轉帳功能(Y:是 N:否)
    domesticConsumption: actServ?.enableDmscDebit ?? "Y", //國內消費扣款功能(Y:是 N:否)
    internationalConsumption:
      actServ?.enableIntlCardPayment ??
      getDefaultValue("internationalConsumption"), //國外消費刷卡功能(Y:是 N:否)
    internationalWithdrawal:
      actServ?.enableIntlWithdrawal ??
      getDefaultValue("internationalWithdrawal"), //國外提款功能(Y:是 N:否)
    enablePayTheFees: actServ?.enablePayTheFees ?? "N", //繳費功能(Y:是 N:否)
  };
  setPageInfo(accountServiceInfoData);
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
.paragraph-body1 {
  color: var(--highlight-color);
  text-align: left;
}
</style>
