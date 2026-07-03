<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">申辦資訊</div>
      </div>
      <div class="item-group-20">
        <Dropdown
          title="最高學歷"
          placeholder="請選擇"
          :options="getEducationList()"
          v-if="!pageInfo.hasYuantaCreditCard"
          :type="errors.highestEducation.type"
          :message="errors.highestEducation.message"
          v-model="pageInfo.highestEducation"
          @update:modelValue="updateError(errors, 'highestEducation')"
        />
        <FieldInput
          title="畢業國小"
          placeholder="請輸入"
          v-if="!pageInfo.hasYuantaCreditCard"
          maxLength="40"
          :type="errors.graduationSchool.type"
          :message="errors.graduationSchool.message"
          v-model="pageInfo.graduationSchool"
          @update:modelValue="updateError(errors, 'graduationSchool')"
        />
        <Dropdown
          title="婚姻狀況"
          placeholder="請選擇"
          :options="getMaritalList()"
          v-if="!pageInfo.hasYuantaCreditCard"
          :type="errors.maritalStatus.type"
          :message="errors.maritalStatus.message"
          v-model="pageInfo.maritalStatus"
          @update:modelValue="updateError(errors, 'maritalStatus')"
        />
        <Dropdown
          title="住宅狀況"
          placeholder="請選擇"
          :options="getHouseList()"
          v-if="!pageInfo.hasYuantaCreditCard"
          :type="errors.houseStatus.type"
          :message="errors.houseStatus.message"
          v-model="pageInfo.houseStatus"
          @update:modelValue="updateError(errors, 'houseStatus')"
        />
        <Dropdown
          title="行業別"
          placeholder="請選擇"
          :options="getCreditCardJobcatList()"
          v-if="!pageInfo.hasYuantaCreditCard"
          :type="errors.industryType.type"
          :disabled="pageInfo.creditCardJobCatLock === 'Y'"
          :message="errors.industryType.message"
          v-model="pageInfo.industryType"
          @update:modelValue="upShowList"
        />
        <FieldInput
          title="職稱"
          placeholder="請輸入"
          v-if="!isStudentOrHouseKeeping"
          maxLength="20"
          :type="errors.jobTitle.type"
          :message="errors.jobTitle.message"
          v-model="pageInfo.jobTitle"
          @update:modelValue="updateError(errors, 'jobTitle')"
        />
        <FieldInput
          title="到職日"
          placeholder="YYYY/MM"
          @input="formatOnboardingDate"
          v-if="!isStudentOrHouseKeeping"
          :type="errors.onboardingDate.type"
          :message="errors.onboardingDate.message"
          v-model="onboardingYM"
          @update:modelValue="updateError(errors, 'onboardingDate')"
        />
        <FieldInput
          title="年收入金額"
          placeholder="請輸入"
          suffix="萬元"
          v-if="!isStudentOrHouseKeeping"
          maxLength="9"
          :type="errors.annualSalary.type"
          :message="errors.annualSalary.message"
          v-model="pageInfo.annualSalary"
          @update:modelValue="updateError(errors, 'annualSalary')"
        />
        <div class="item-group-8" v-if="!isStudentOrHouseKeeping">
          <div class="item-group-landscape">
            <Dropdown
              title="公司地址"
              placeholder="請選擇縣市"
              :options="getCityList()"
              :type="errors.city.type"
              v-model="pageInfo.city"
              @update:modelValue="updateTownList"
            />
            <Dropdown
              placeholder="請選擇區域"
              :options="filterTownList"
              v-model="pageInfo.district"
              :type="errors.district.type"
              @update:modelValue="updateError(errors, 'district')"
            />
          </div>
          <FieldInput
            placeholder="請填寫輸入公司地址"
            maxLength="23"
            :type="errors.address.type"
            :message="errors.address.message"
            v-model="pageInfo.address"
            @update:modelValue="updateError(errors, 'address')"
          />
        </div>
        <Dropdown
          title="聯絡或帳單寄送地址"
          placeholder="請選擇"
          :options="filterContactList"
          :type="errors.contactType.type"
          :message="errors.contactType.message"
          v-model="pageInfo.contactType"
          @update:modelValue="updateError(errors, 'contactType')"
        />
        <Dropdown
          title="卡片領取方式"
          placeholder="請選擇"
          :options="filterDeliveryList"
          :type="errors.deliveryType.type"
          :message="errors.deliveryType.message"
          v-model="pageInfo.deliveryType"
          @update:modelValue="updateError(errors, 'deliveryType')"
        />
        <FieldInput
          title="電子信箱"
          placeholder="請輸入"
          type="disabled"
          v-model="pageInfo.email"
        />
      </div>
      <div class="item-group-24">
        <Checkbox
          v-model="pageInfo.billSelectedOptions"
          :options="pageInfo.billCheckbox"
          @link-clicked="handleSelectedCheckbox"
        />
        <div class="paragraph-body1 warning content">
          若未勾選，除卡友已申請使用電子帳單者外，本行將寄發紙本帳單。申請電子帳單享終身免年費，你若申請電子帳單之同時，即同意本行以電郵方式寄送權益通知及活動訊息，亦將不寄送實體帳單，感謝你的環保愛地球。
        </div>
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
    <teleport to="body">
      <ConsentDialog
        ref="consentDialogRef"
        :key="dialog.key"
        :visible="dialog.open"
        :title="'同意書'"
        :isPdf="dialog.isPdf"
        :btn-list="dialog.btn"
        :form-data="dialog.data"
        @close="closeDialog"
      >
        <template #content>
          <div ref="pdfRef" v-if="dialog.isPdf"></div>
        </template>
      </ConsentDialog>
    </teleport>
  </div>
</template>

<script setup>
import {
  computed,
  ref,
  reactive,
  watch,
  onMounted,
  nextTick,
  inject,
} from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import zipcode from "@/utils/zipcodeUtils";
import loadPdf from "@/utils/pdfUtils";
import {
  isOnlyChinese,
  isOnlyNumber,
  isOnlyChineseNumber,
} from "@/utils/verificationUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { toHalfWidth } from "@/utils/commonUtils";
import { useGlobalStore } from "@/stores/globalStore";
import { upJsonFormat } from "@/utils/commonUtils";
import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();
const { setCreditCardInfo } = userInfoStore;
const reservationUser = userInfoStore.reservationUser;
const {
  getEducationList,
  getMaritalList,
  getHouseList,
  getCityList,
  getTownList,
  getContactList,
  getDeliveryList,
  getCreditCardJobcatList,
  setCreditCardJobcatList,
} = useConstantsStore();

const { setGlobalLoading } = useGlobalStore();

// inject
const goNext = inject("goNext", () => {});
const goToStep = inject("goToStep", () => {});
const pageType = inject("pageType");

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  highestEducation: "", //最高學歷
  graduationSchool: "", //畢業國小
  maritalStatus: "", //婚姻狀況
  houseStatus: "", //住宅狀況
  industryType: "", //行業別
  creditCardJobCatLock: "", // 行業別鎖定(Y=鎖定)
  jobTitle: "", //職稱
  onboardingDate: "", //到職日
  annualSalary: "", //年收入金額
  city: "", //公司地址-城市
  district: "", //公司地址-區
  address: "", // 公司地址
  contactType: "", //聯絡或帳單寄送地址
  deliveryType: "", //卡片領取方式
  email: "", //電子信箱
  billCheckbox: [], //同意申請電子帳單，但不寄送實體帳單
  billSelectedOptions: [],
  hasYuantaCreditCard: false, //是否有信用卡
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
    const response = await apptService.sCardApplyInfo(payload);
    return response;
  } catch (error) {
    console.error("sCardApplyInfo error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const fullCreditCardCorpAddress =
    (pageInfo.city.label || "") +
    (pageInfo.district?.label || "") +
    (pageInfo.address || "");
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    eduDegree: pageInfo.highestEducation.value ?? "", //最高學歷
    primarySchool: pageInfo.graduationSchool ?? "", //畢業國小
    marriage: pageInfo.maritalStatus.value ?? "", //婚姻狀況(Y:已婚,N:未婚,O:其他)
    houseStatus: pageInfo.houseStatus.value ?? "", //住宅狀況
    creditCardJobCat: pageInfo.industryType.value ?? "", //行業別
    careerTitle: pageInfo.jobTitle ?? "", //職稱
    careerTime: pageInfo.onboardingDate ?? "", //到職日
    annualIncomeW: pageInfo.annualSalary ?? "", //年收入金額(萬元)
    creditCardCorpAddrZip: pageInfo.district?.value ?? "", //信用卡-公司地址郵遞區號
    creditCardCorpAddr: fullCreditCardCorpAddress ?? "", //信用卡-公司地址
    sendBillAddr: pageInfo.contactType.value ?? "", //聯絡或帳單寄送地址(E:同公司地址,H:同現居地址,R:同戶籍地址)
    cardReceiveMethod: pageInfo.deliveryType.value ?? "", //卡片領取方式(B:親至元大銀行承德分行領取,E:同公司地址,H:同現居地址,R:同戶籍地址)
    agreeCreditCardTerm3: pageInfo.billSelectedOptions?.length > 0 ? "Y" : "N", // 同意申請電子帳單，但不寄送實體帳單
  };
  setGlobalLoading(true);
  try {
    await apptService.sCardApplyInfoNext(payload);
    return true;
  } catch (error) {
    console.error("sCreditCardApplyInfoSave error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const isStudentOrHouseKeeping = computed(() => {
  const industryType = pageInfo?.industryType.value;
  if (industryType === "19" || industryType === "20") return true;
  return false;
});

const filterContactList = computed(() => {
  const list = getContactList();
  if (list.length) {
    return isStudentOrHouseKeeping.value
      ? list.filter((item) => item.label !== "同公司地址")
      : list;
  }
  return [];
});

const filterDeliveryList = computed(() => {
  const list = getDeliveryList();
  if (list.length) {
    return isStudentOrHouseKeeping.value
      ? list.filter((item) => item.label !== "同公司地址")
      : list;
  }
  return [];
});

const onboardingYM = ref("");
const showData = ref({
  showInput: true,
  townList: [],
  contactList: getContactList(),
  deliveryList: getDeliveryList(),
});

const upShowList = (item) => {
  if (item.value === "19" || item.value === "20") {
    const currentDate = new Date();
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth() + 1;
    showData.value.showInput = false;
    pageInfo.contactType = "";
    pageInfo.deliveryType = "";
    onboardingYM.value = year + "/" + month;
    setCreditCardInfo({ onboardingDate: year + month });
    showData.value.contactList = getContactList().filter(
      (e) => e.label != "同公司地址"
    );
    showData.value.deliveryList = getDeliveryList().filter(
      (e) => e.label != "同公司地址"
    );
  } else {
    showData.value.showInput = true;
    showData.value.contactList = getContactList();
    showData.value.deliveryList = getDeliveryList();
  }
  updateError(errors, "industryType");
};

const filterTownList = computed(() => {
  const value = pageInfo.city.value;
  if (pageInfo) return getTownList(value) || [];
  return [];
});

const updateTownList = () => {
  pageInfo.district = "";
  // showData.value.townList = getTownList(item.value);
  updateError(errors, "city");
};

// 同意書
// #region -------- Dialog --------
const consentDialogRef = ref(null);
const pdfRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false, // 判斷是否 loadPdf
  btn: [], // {type :"close會回傳的值", text :"按鈕名稱", }
  type: "",
};

const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};

const dialogPdfs = {
  CreditCardEBillNotice: () => import("@/assets/pdf/CreditCardEBillNotice.pdf"), // 帳戶往來暨相關服務約定書
};

const closeDialog = async (dialogObj) => {
  if (dialogObj.status === "Y") {
    // 先找到要打勾的項目
    const item = pageInfo.billCheckbox.find((i) => i.key === dialog.value.key);

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去billSelectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      pageInfo.billSelectedOptions = [...pageInfo.billSelectedOptions, item];
    }
  }
  resetDialog();
};

pageInfo.billCheckbox = [
  {
    key: "CreditCardEBillNotice",
    text: "我同意申請電子帳單，且不寄送實體帳單，並已詳閱「電子帳單注意事項」",
    linkText: "電子帳單注意事項",
    confirmed: false,
  },
];

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  if (!checkbox.key.startsWith("checkbox")) {
    dialog.value.isPdf = true;
    await nextTick();
    // 只在這裡載入你需要的 PDF
    const pdfModule = await dialogPdfs[checkbox.key]();
    const src = pdfModule.default;
    await loadPdf(src, pdfRef);
    consentDialogRef.value?.checkScroll();
  }
};

// YYYY-MM to YYYY/MM
const formatOnboardingDate = (e) => {
  let value = e.target.value.replace(/\D/g, "");
  if (value.length > 4) {
    value = `${value.slice(0, 4)}/${value.slice(4, 6)}`;
  } else if (value.length === 4) {
    value = `${value}/`;
  }
  onboardingYM.value = value;
  pageInfo.onboardingDate = value.replace("/", "-");
};

const errors = reactive({
  highestEducation: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.hasYuantaCreditCard ||
      !isEmpty(pageInfo.highestEducation) ||
      "請選擇最高學歷",
  },
  graduationSchool: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        pageInfo.hasYuantaCreditCard ||
        !isEmpty(pageInfo.graduationSchool) ||
        "請輸入畢業國小",
      () =>
        pageInfo.hasYuantaCreditCard ||
        validationChinese("graduationSchool") ||
        "請輸入中文",
    ],
  },
  maritalStatus: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.hasYuantaCreditCard ||
      !isEmpty(pageInfo.maritalStatus) ||
      "請選擇婚姻狀況",
  },
  houseStatus: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.hasYuantaCreditCard ||
      !isEmpty(pageInfo.houseStatus) ||
      "請選擇住宅狀況",
  },
  industryType: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.hasYuantaCreditCard ||
      !isEmpty(pageInfo.industryType) ||
      "請選擇行業別",
  },
  jobTitle: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.jobTitle) || "請輸入職稱",
      () => validationChinese("jobTitle") || "請輸入中文",
    ],
  },
  onboardingDate: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(onboardingYM.value) || "請輸入到職日",
      () => onboardingYM.value.length === 7 || "請輸入YYYY/MM",
    ],
  },
  annualSalary: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !showData.value.showInput ||
        !isEmpty(pageInfo.annualSalary) ||
        "請輸入年收入金額",
      () =>
        !showData.value.showInput ||
        validationNumber("annualSalary") ||
        "請輸入數字",
    ],
  },
  city: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showData.value.showInput || !isEmpty(pageInfo.city) || "請輸入公司地址",
  },
  district: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showData.value.showInput ||
      !isEmpty(pageInfo.district) ||
      "請輸入公司地址",
  },
  address: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !showData.value.showInput ||
        !isEmpty(pageInfo.address) ||
        "請輸入公司地址",
      () =>
        !showData.value.showInput ||
        !validationAddress("address") ||
        "請輸入中文住址",
    ],
  },
  contactType: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(pageInfo.contactType) || "請選擇聯絡或帳單寄送地址",
  },
  deliveryType: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.deliveryType) || "請選擇卡片領取方式",
  },
  // checkbox: {
  //   type: "default",
  //   message: "",
  //   valid: true,
  //   validator: () =>
  //     // 如果有選單，就驗證每個都要勾選，沒有就直接通過
  //     (pageInfo.checkboxList || []).every(
  //       (item) => !item.required || item.confirmed
  //     ),
  // },
});

watch(
  () => [pageInfo.industryType],
  () => {
    if (pageInfo.industryType.value === "19") {
      pageInfo.jobTitle = "學生";
    }
    if (pageInfo.industryType.value === "20") {
      pageInfo.jobTitle = "家管";
    }
  }
);

/** 限中文驗證 */
const validationChinese = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return isOnlyChinese(halfStr);
};

/** 限數字驗證 */
const validationNumber = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return isOnlyNumber(halfStr);
};

/** 中文地址驗證 */
const validationAddress = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return !isOnlyChineseNumber(halfStr);
};

// --- methods ---
/** 上一步 */
const goBack = () => {
  if (pageInfo.minInstallmentAmt >= 500) {
    goNext(1);
  } else {
    goNext(0);
  }
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);
  if (formValid) {
    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;

    if (pageType.value === "modify") {
      goToStep(3, "normal");
      return;
    }
    pageInfo.showInput = showData.value.showInput;
    goNext(3);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

const updateCreditCardData = (res) => {
  const creditCardMap = {
    // 最高學歷
    highestEducation: {
      listFn: () => getEducationList(),
      targetKey: "eduDegree",
    },
    // 婚姻狀況(Y:已婚,N:未婚,O:其他)
    maritalStatus: {
      listFn: () => getMaritalList(),
      targetKey: "marriage",
    },
    // //住宅狀況
    houseStatus: {
      listFn: () => getHouseList(),
      targetKey: "houseStatus",
    },
    // 行業別
    // industryType: {
    //   listFn: () => getCreditCardJobcatList(),
    //   targetKey: "creditCardJobCat",
    // },
    // 聯絡或帳單寄送地址(E:同公司地址,H:同現居地址,R:同戶籍地址)
    contactType: {
      listFn: () => getContactList(),
      targetKey: "sendBillAddr",
    },
    // 卡片領取方式(B:親至元大銀行承德分行領取,E:同公司地址,H:同現居地址,R:同戶籍地址)
    deliveryType: {
      listFn: () => getDeliveryList(),
      targetKey: "cardReceiveMethod",
    },
  };

  // 通訊資料
  const officeAddressData = zipcode(
    toHalfWidth(res.cardApplyInfo?.creditCardCorpAddr) ?? ""
  ).getCreditCardOfficeData();
  const method = (listFn, value) =>
    listFn()?.find((item) => item.value === value) || "";
  const creditCardData = {
    // cardAutoInst
    minInstallmentAmt: res.cardAutoInst?.minInstallmentAmt,
    // cardApplyInfo
    email: res.emailVerify.email,
    hasYuantaCreditCard: res.hasYuantaCreditCard,
    graduationSchool: res.cardApplyInfo?.primarySchool, //畢業國小
    industryType: getCreditCardJobcatList().find(
      (item) => item.value === res.corp?.creditCardJobCatDefault
    ), //職稱
    jobTitle: res.cardApplyInfo?.careerTitle,
    creditCardJobCatLock:
      res.corp?.applyCaseType === "1" ? "Y" : res.corp?.creditCardJobCatLock, //(7)	特殊專案：預設帶入薪轉後台行業別設定值，並依後台設定不可修改或僅預設顯示。
    onboardingDate: res.cardApplyInfo?.careerTime, //到職日
    annualSalary: res.cardApplyInfo?.annualIncomeW, //年收入金額(萬元)
    address: res.cardApplyInfo?.creditCardCorpAddr, //信用卡-公司地址
    checkbox: res.cardApplyInfo?.agreeCreditCardTerm1, // 同意申請電子帳單，但不寄送實體帳單
    ...Object.fromEntries(
      Object.entries(creditCardMap).map(([key, { listFn, targetKey }]) => [
        key,
        method(listFn, res.cardApplyInfo[targetKey]),
      ])
    ),
    ...officeAddressData,
  };
  return creditCardData;
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const res = response.body;

  setCreditCardJobcatList(
    upJsonFormat(res.optionMap.credit_card_jobcat, "key", "value")
  );

  const creditCardInfoData = updateCreditCardData(res);
  setPageInfo(creditCardInfoData);

  if (pageInfo.onboardingDate) {
    onboardingYM.value = `${pageInfo.onboardingDate.slice(
      0,
      4
    )}/${pageInfo.onboardingDate.slice(5, 7)}`;
    pageInfo.onboardingDate = pageInfo.onboardingDate.slice(0, 7);
  }
  showData.value.showInput = pageInfo.showInput;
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
.content {
  color: var(--neutral-500-color);
  margin: 4px 0;
  text-align: left;
}

.warning {
  color: var(--highlight-color);
}

.item-group-landscape {
  align-items: flex-end; /* 垂直方向居中 */
}
.button {
  max-width: 100%;
}
</style>
