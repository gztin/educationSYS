<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title" @click="fastPass">線上開戶</div>
    </div>
    <div
      class="heading-h5"
      :class="{ 'has-error-message': !errors.projectType.valid }"
    >
      請選擇你想開的帳戶類型
    </div>
    <div class="item-group-20">
      <SelectedCard
        type="toggle"
        :modelValue="userInfo.projectType === '1'"
        :showError="!errors.projectType.valid"
        @update:modelValue="(val) => (userInfo.projectType = val ? '1' : '')"
        @select="handleProjectType('1')"
      >
        <template #header>
          <div class="item-group-landscape">
            <img src="@/assets/images/icon/account.svg" alt="account icon" />
            <div class="item-group-4 py-1">
              <div class="heading-h6">數位存款帳戶</div>
              <div class="paragraph-body2">
                臺幣、外幣
                <template v-if="userInfo.displayTrustAct === 'Y'"
                  >及信託帳戶</template
                >
              </div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <template v-if="userInfo.displayTrustAct === 'Y'">
        <SelectedCard
          type="toggle"
          :modelValue="userInfo.projectType === '2'"
          :showError="!errors.projectType.valid"
          @update:modelValue="(val) => (userInfo.projectType = val ? '2' : '')"
          @select="handleProjectType('2')"
        >
          <template #header>
            <div class="item-group-landscape align-center">
              <img
                src="@/assets/images/icon/smart-finance.svg"
                alt="trust icon"
              />
              <div class="item-group-4 py-1">
                <div class="heading-h6">數位存款帳戶 + 投信帳戶</div>
                <div class="paragraph-body2">
                  臺幣、外幣、信託及投信基金理財帳戶
                </div>
              </div>
            </div>
          </template>
        </SelectedCard>
        <SelectedCard
          type="toggle"
          :modelValue="userInfo.projectType === '3'"
          :showError="!errors.projectType.valid"
          @update:modelValue="(val) => (userInfo.projectType = val ? '3' : '')"
          @select="handleProjectType('3')"
        >
          <template #header>
            <div class="item-group-landscape align-center">
              <img src="@/assets/images/icon/trust.svg" alt="trust icon" />
              <div class="item-group-4 py-1">
                <div class="heading-h6">信託帳戶</div>
                <div class="paragraph-body2"></div>
              </div>
            </div>
          </template>
        </SelectedCard>
      </template>
    </div>

    <div class="divider"></div>
    <div class="item-group-20">
      <FieldInput
        title="身分證字號"
        placeholder="請輸入身分證字號"
        v-model="userInfo.custIdMask"
        maxLength="10"
        :type="errors.custId.type"
        :message="errors.custId.message"
        @focus="handleIDFocus"
        @input="handleInput"
        @onBlur="handleIDBlur"
        @clear="handleIDClear"
      />

      <FieldInput
        v-model="userInfo.birthday"
        title="出生年月日"
        placeholder="民國年月日(例:0800101)"
        :type="errors.birthday.type"
        :message="errors.birthday.message"
        maxLength="7"
        inputmode="numeric"
        @input="transNumber('birthday')"
        @onBlur="blurHandler"
      />

      <div class="item-group-8" v-if="userInfo.projectType !== '3'">
        <Dropdown
          v-if="constantsStore.serviceCityList.length"
          title="你希望由哪間分行服務"
          placeholder="請選擇"
          :options="constantsStore.serviceCityList"
          v-model="userInfo.city"
          @update:modelValue="updateDistrictList"
          :type="errors.city.type"
          :message="errors.city.message"
        />
        <Dropdown
          v-if="constantsStore.serviceAreaList.length"
          placeholder="請選擇"
          :options="constantsStore.serviceAreaList"
          v-model="userInfo.district"
          @update:modelValue="updateBankList"
          :type="errors.district.type"
          :message="errors.district.message"
          :emptyText="'無可選地區'"
        />
        <template v-if="userInfo.district">
          <div
            v-if="!constantsStore.serviceAddressList.length"
            class="bank-null"
          >
            此地區無分行請換其他地區
          </div>
          <RadioButton
            v-else
            :options="constantsStore.serviceAddressList"
            :border="true"
            :showError="errors.bank.type === 'error'"
            v-model="userInfo.bank"
          />
        </template>
      </div>
    </div>

    <Checkbox
      v-model="userInfo.selectedOptions"
      :options="userInfo.checkboxList"
      :showError="!errors.checkbox.valid"
      :keepBlack="true"
      @link-clicked="handleSelectedCheckbox"
    />

    <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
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
        <component v-else :is="currentDialog" v-model="dialog.data"></component>
      </template>
    </ConsentDialog>
  </teleport>
</template>
<script setup>
import { onMounted, nextTick, ref, reactive, computed, watch } from "vue";
import { useRouter, useRoute } from "vue-router";
import bankService from "@/apis/bank.js";

import {
  isEmpty,
  isArray,
  validateInputs,
  updateError,
  scrollToFirstError,
  clearError,
} from "@/utils/helperUtils";
import {
  isPastRocDate,
  isValidIDorRCNumber,
  isValidRocDate,
} from "@/utils/verificationUtils";
import { calculateAge, rocToDateString } from "@/utils/dateUtils";
import {
  formatIDInput,
  formatIDMask,
  formatNumber,
  getSortedUniqueValue,
} from "@/utils/formatUtils";

// 條款pdf
import loadPdf, { closePdf } from "@/utils/pdfUtils";

import ConsentDialog from "@/components/consent/ConsentDialog.vue";

import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useViewStateStore } from "@/stores/viewState";
import { useStorage } from "@/utils/useStorage";
import { isProduction } from "@/utils/commonUtils";

// 條款手刻畫面
import Private from "@/components/consent/Private.vue";
import NotOtherCountryID from "@/components/consent/NotOtherCountryID.vue";
import CustomerDataConsentAgreement from "@/components/consent/CustomerDataConsentAgreement.vue";

import aoaService from "@/apis/aoa";
import esrvService from "@/apis/esrv";

onMounted(async () => {
  // 同步清理
  deleteSession(["token", "id"]);
  userVerificationStore.resetAll();
  userInfoStore.resetAll();
  userInfo.checkboxList = consentMap["1"] || [];

  // 從 router 取得 refType 和 refid
  userInfo.refType = route.query?.refType ?? "";
  userInfo.refid = route.query?.refid ?? "";

  setGlobalLoading(true);
  try {
    // 並行（快速失敗）：任何一個 throw，整體中止並進入 catch
    await Promise.all([
      getNibFile(),
      cityDistrictWithBranch(),
      digAcctPausePeriod(),
      chkStockTrace(),
    ]);
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
});

const constantsStore = useConstantsStore();
const userVerificationStore = useUserVerificationStore();
const userInfoStore = useUserInfoStore();
const confirmPopupStore = useConfirmPopupStore();
const viewStateStore = useViewStateStore();

const { setGlobalLoading } = useGlobalStore();

const router = useRouter();
const route = useRoute();
const { deleteSession } = useStorage();

// 同步 store 的值
const userInfo = userVerificationStore.userInfo;
const custInfo = userVerificationStore.custInfo;
const faceMeInfo = userVerificationStore.faceMeInfo;

// 設定開啟貼心提醒
viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(6);

const errors = reactive({
  projectType: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(userInfo.projectType) || "請選擇你想開的帳戶類型",
  },
  custId: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePersonalId(),
  },
  birthday: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.birthday) || "請輸入出生年月日",
      () => userInfo.birthday.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(userInfo.birthday) || "請輸入正確的日期格式",
      () => isPastRocDate(userInfo.birthday) || "出生年月日不可大於今天",
    ],
  },
  city: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      userInfo.projectType === "3" ||
      !isEmpty(userInfo.city) ||
      "請選擇銀行分行縣市",
  },
  district: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      userInfo.projectType === "3" ||
      !isEmpty(userInfo.district) ||
      "請選擇銀行分行地區",
  },
  bank: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      userInfo.projectType === "3" ||
      !isEmpty(userInfo.bank) ||
      "請選擇銀行分行",
  },
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      // 如果有選單，就驗證每個都要勾選，沒有就直接通過
      (userInfo.checkboxList || []).every(
        (item) => !item.required || item.confirmed
      ),
  },
});

//#region ------- before Mounted ------

const getNibFile = async () => {
  try {
    const request = {
      fileKeys: ["PDFOAC01", "PDFOAC02", "PDFOAC03", "PDFOAC05"],
    };
    const response = await esrvService.getNibFile(request);
    if (response.status !== 200) {
      throw new Error(`${response.body.message}(${response.body.code}`);
    }
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : JSON.stringify(error);
    throw new Error(`getNibFile: ${msg}`);
  }
};

/** 取區域列表(縣市/行政區) */
const cityDistrictWithBranch = async () => {
  // 清空欄位資料
  userInfo.city = "";
  userInfo.district = "";
  userInfo.bank = "";

  // 打 api 取值
  try {
    const res = await bankService.cityDistrictWithBranch();
    if (res.status !== 200) {
      throw new Error(`${res.body.message}(${res.body.code})`);
    }
    let serviceCityList = Array.isArray(res?.body)
      ? res?.body.map((item) => ({
          value: item.cityId,
          label: item.cityName,
          districtData: item.districtData,
        }))
      : [];

    if (isArray(serviceCityList) && serviceCityList.length) {
      // 移除重複 cityId 並重新排序
      serviceCityList = getSortedUniqueValue(serviceCityList);
    }

    constantsStore.setServiceCityList(serviceCityList);
    constantsStore.setServiceAreaList([]);
    constantsStore.setServiceAddressList([]);
  } catch (error) {
    const msg = error instanceof Error ? error.message : JSON.stringify(error);
    throw new Error(`cityDistrictWithBranch: ${msg}`);
  }
};

const digAcctPausePeriod = async () => {
  try {
    const res = await aoaService.digAcctPausePeriod();
    if (res.status === 9999) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `${res.body.message}(${res.body.code})`,
        cancelAble: false,
        buttonText2: "返回首頁",
        buttonAction2: () => {
          router.push({ name: "Homepage" });
        },
      });
    }
  } catch (error) {
    const msg = error instanceof Error ? error.message : JSON.stringify(error);
    throw new Error(`digAcctPausePeriod: ${msg}`);
  }
};

const clearTraceQuery = async () => {
  await router.replace({
    path: route.path,
    params: route.params,
    hash: route.hash,
    query: { ...route.query, trace: undefined }, // 移除 trace
  });
};

const chkStockTrace = async () => {
  try {
    // 取得 url
    const trace = route.query?.trace ?? "";
    console.log("trace", trace);
    if (!trace) return;

    const response = await aoaService.chkStockTrace({ trace });
    if (response.status !== 200) {
      throw new Error(`非合理的traceId(code=${response.body.code})`);
    }

    userInfo.trace = trace;
    userInfo.displayTrustAct = response.body.displayTrustAct;
  } catch (error) {
    await clearTraceQuery();
    const msg = error instanceof Error ? error.message : JSON.stringify(error);
    throw new Error(`chkStockTrace: ${msg}})`);
  }
};

//#endregion
//#region -------- 帳戶類型 --------

const handleProjectType = (type) => {
  userInfo.projectType = type;
  updateError(errors, "projectType");
};

//#endregion

// #region -------- 身分證 --------

const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  userInfo.custId = formatted;
  userInfo.custIdMask = formatted;

  updateError(errors, "custId");
};

const handleIDFocus = () => {
  userInfo.custIdMask = userInfo.custId;
};

const handleIDBlur = () => {
  userInfo.custIdMask = formatIDMask(userInfo.custId);
};

const handleIDClear = () => {
  userInfo.custIdMask = "";
  userInfo.custId = "";
  updateError(errors, "custId");
};

// 身分證字號驗證
const validatePersonalId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(userInfo.custId, 1);

  return errorStr.length ? errorStr : true;
};
//#endregion

//#region -------- 出生年月日 --------
const transNumber = (type) => {
  userInfo[type] = formatNumber(userInfo[type]).slice(0, 7);
  clearError(errors, type);
};
const blurHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) {
    rawData = "0" + rawData;
  }

  userInfo.birthday = rawData;
  updateError(errors, "birthday");

  if (errors.birthday.valid) {
    const age = calculateAge(userInfo.birthday, true);

    userInfo.age = age;
    const ageRanges = [
      { min: 0, max: 6, value: "0" },
      { min: 7, max: 17, value: "1" },
      { min: 18, max: Infinity, value: "2" },
    ];
    userInfo.ageRange =
      ageRanges.find((r) => age >= r.min && age <= r.max)?.value ?? "";
  } else {
    userInfo.age = "";
    userInfo.ageRange = "";
  }
};

//#endregion

//#region -------- 選擇分行 --------

/** 異動縣市，更新行政區清單 */
const updateDistrictList = async (item) => {
  updateError(errors, "city");

  userInfo.district = "";
  userInfo.bank = "";

  const districtOptions = item
    ? item.districtData.map((item) => ({
        value: item.districtId,
        label: item.districtName,
      }))
    : [];

  let areaList = getSortedUniqueValue(districtOptions);

  const addressObj = await branchesByDistrictId(areaList);

  // 只保留有分行的行政區
  const areaListWithAddressList = areaList.reduce((acc, item) => {
    const addressList = addressObj[item.value] ?? [];
    if (addressList.length > 0) {
      acc.push({
        ...item,
        addressList,
      });
    }
    return acc;
  }, []);

  constantsStore.setServiceAreaList(areaListWithAddressList);
  constantsStore.setServiceAddressList([]);
};

/**
 * 根據選取的行政區代碼取得對應的營業據點清單
 * @param {Array<{ value: string }>} districtIdList - 使用者選取的行政區代碼陣列
 * @returns {Promise<Object>} - 回傳以 districtId 為 key 的營業據點物件
 */
const branchesByDistrictId = async (districtIdList) => {
  try {
    const request = {
      districtId: districtIdList.map(({ value }) => value),
    };

    const response = await bankService.branchesByDistrictId(request);

    // 用 districtId當物件key，並整理裡面的 branches
    let addressObj = response.body.length
      ? response.body.reduce((obj, { districtId, branches }) => {
          obj[districtId] = branches.map(({ id, name, address, ...rest }) => {
            return {
              ...rest,
              key: id,
              name: `${name}<br>${address}`,
            };
          });
          return obj;
        }, {})
      : {};

    return addressObj;
  } catch (error) {
    console.error("Error fetching date:", error);
    return [];
  }
};

/** 異動行政區，更新分行清單 */
const updateBankList = (item) => {
  updateError(errors, "district");
  userInfo.bank = "";
  // 取得營業據點
  let addressList = item.addressList;
  constantsStore.setServiceAddressList(addressList);
};

//#endregion
//#region -------- checkbox --------

const twCheckList = [
  {
    key: "PDFOAC01",
    text: "我已閱讀並同意",
    linkText: "帳戶往來暨相關服務約定書",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC02",
    text: "我已閱讀並同意",
    linkText: "數位存款帳戶約定條款",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC03",
    text: "我已閱讀並同意",
    linkText: "網銀/行動銀行服務約定書",
    confirmed: false,
    required: true,
  },
  // {
  //   key: "checkbox4",
  //   text: "我已閱讀並同意",
  //   linkText: "信託服務約定條款同意書",
  //   confirmed: false,
  // },
  {
    key: "checkbox5",
    text: "我已閱讀並同意",
    linkText: "隱私權保護聲明",
    confirmed: false,
    required: true,
  },
  {
    key: "checkbox6",
    text: "我同意貴行查詢聯徵資料",
    linkText: null,
    confirmed: false,
    required: true,
  },
  {
    key: "checkbox7",
    text: "我僅具有臺灣稅務居民身分",
    linkText: "(非屬美國及他國稅務居住身分證)",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC05",
    text: "我已閱讀並同意",
    linkText: "元大銀行LINE個人化服務條款",
    confirmed: false,
    required: false,
  },
  {
    key: "checkbox9",
    text: "我已閱讀",
    linkText: "共同行銷客戶基本資料使用聲明 ",
    confirmed: false,
    required: true,
  },
];

const foreignCheckList = [
  {
    key: "checkbox10",
    text: "本人同意元大商業銀行股份有限公司得基於減少客戶重複輸入資料等便利客戶作業之目的，於個人資料保護法、金融機構間資料共享指引等相關法令所允許之範圍內，將本人於開立數位存款帳戶時所提供之基本資料(包括姓名、身分證統一編號、電子郵件、個人職業(包含任職公司名稱、行業別及職業別)、出生年月日、戶籍地址、通訊地址、連絡電話（包含住宅及行動電話等）、證件影像檔及其他經本人同意之資料，以電子傳輸方式提供予元大證券投資信託股份有限公司，作為本人開立元大投信基金理財帳戶之使用。",
    linkText: null,
    confirmed: false,
    required: true,
  },
];
// 根據選擇的帳戶類別決定顯示的同意條款內容
const consentMap = {
  1: [...twCheckList],
  2: [...twCheckList, ...foreignCheckList],
  3: [],
};

watch(
  () => userInfo.projectType,
  (newVal) => {
    userInfo.checkboxList = consentMap[newVal] || [];
    if (newVal === "3") {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "將離開此頁進入信託開戶頁面，請確認是否離開?",
        cancelAble: false,
        buttonText1: "取消",
        buttonText2: "確定",
        buttonAction1: () => {
          userInfo.projectType = "";
        },
        buttonAction2: () => {
          confirmPopupStore.showDialogBeforeLeave = false;
          window.location.href =
            "https://ebank.education.example.com/ecntr/tx/opentrustacct?method=login";
        },
      });
    }
  }
);

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  if (!checkbox.key.startsWith("checkbox")) {
    dialog.value.isPdf = true;
    await nextTick();

    try {
      setGlobalLoading(true); // 開始載入 PDF

      const originalPath = dialogPdfs.value[checkbox.key]?.filePath;
      if (!originalPath) throw new Error("找不到 PDF 路徑");

      // 根據環境決定 PDF 路徑
      const src = isProduction
        ? originalPath.replace(
            /^(https?:\/\/.+?)\/nib/,
            `${location.origin}/nib`
          )
        : originalPath.replace(/^(https?:\/\/.+?)\/nib/, "/pdf/nib");

      await loadPdf(src, pdfRef);

      consentDialogRef.value?.checkScroll();
    } catch (error) {
      console.error("PDF 載入失敗：", error);
      // 如果遇到跨域請求失敗，則改拿本地的檔案
      const pdfModule = await oringin_dialogPdfs[checkbox.key]();
      const src = pdfModule.default;
      await loadPdf(src, pdfRef);
      consentDialogRef.value?.checkScroll();
    } finally {
      setGlobalLoading(false); // 無論成功或失敗都結束 loading 狀態
    }
  } else if (checkbox.key === "checkbox9") {
    dialog.value.data = userInfo.isCheckbox9Agree;
    dialog.value.btn = [{ type: "isAgree", text: "確認並送出" }];
  }
};

//#endregion

// #region -------- Dialog --------
const consentDialogRef = ref(null);
const pdfRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false, // 判斷是否 loadPdf
  btn: [], // {type :"close會回傳的值", text :"按鈕名稱", }
  key: "",
  data: {},
};

const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};

const currentDialog = computed(() => {
  return dialogComponents[dialog.value.key];
});

const dialogComponents = {
  // checkbox4: TrustAgreementConfirmation,
  checkbox5: Private,
  checkbox7: NotOtherCountryID,
  checkbox9: CustomerDataConsentAgreement,
};

const oringin_dialogPdfs = {
  PDFOAC01: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
  PDFOAC02: () => import("@/assets/pdf/DigitalAccount_TermsV11410.pdf"),
  PDFOAC03: () => import("@/assets/pdf/OnlineMobileBanking_ContractV11309.pdf"),
  PDFOAC05: () => import("@/assets/pdf/line_1017.pdf"),
};
const dialogPdfs = ref({
  PDFOAC01: {},
  PDFOAC02: {},
  PDFOAC03: {},
  PDFOAC05: {},
});

/**
 * dialogObj 一定是一個物件，格式如下：
 * {
 *   status: 'Y' | 'N', // Y = 使用者已閱讀；N = 使用者僅關閉視窗
 *   type: string,      // 若有特殊行為，會依據 type 進行額外判斷
 *   data: any          // 若 type 代表特殊行為，相關資料會從 data 取得
 * }
 *
 * @param {object} dialogObj 包含使用者操作狀態與行為資訊的物件
 */

const closeDialog = async (dialogObj) => {
  // 如果同意就打勾
  if (dialogObj.status === "Y") {
    // 先找到要打勾的項目
    const item = userInfo.checkboxList.find((i) => i.key === dialog.value.key);

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      userInfo.selectedOptions = [...userInfo.selectedOptions, item];
    }
    // 第八項有勾選後國籍帶入台灣
    if (dialog.value.key === "checkbox7") {
      userInfo.nation = "tw";
    }
  }

  // 特殊 type 處理
  if (dialogObj.type === "isAgree") {
    // 如果沒有選擇是否同意，跳彈窗提醒且不關閉彈窗
    if (!Object.keys(dialog.value.data).length) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "請選擇是否同意共同行銷客戶基本資料使用聲明",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
      return;
    } else {
      // 如果有選擇是否同意，儲存狀態到 userInfo.isCheckbox9Agree
      userInfo.isCheckbox9Agree = dialogObj.data;
      // 先找到要打勾的項目
      const item = userInfo.checkboxList.find(
        (i) => i.key === dialog.value.key
      );

      // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
      if (item && !item.confirmed) {
        item.confirmed = true;
        userInfo.selectedOptions = [...userInfo.selectedOptions, item];
      }
    }
  }

  await closePdf(pdfRef);

  resetDialog();
};

const goToHome = () => {
  router.push({ name: "Homepage" });
};

const nextStep = async () => {
  // 1. 欄位驗證
  const formValid = validateInputs(errors);

  if (!formValid) {
    await nextTick();
    scrollToFirstError();
  } else {
    // 1. 判斷年齡條件
    if (userInfo.ageRange === "0") {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "您尚未滿7歲請洽臨櫃辦理開戶，謝謝。",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
    } else if (userInfo.projectType === "2" && userInfo.ageRange === "1") {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "您未滿18歲，無法開立投信帳戶。請選擇其他開戶類型，謝謝!",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
    } else {
      // 2. 打api 成功後導頁

      const data = {
        custId: userInfo.custId,
        birthday: rocToDateString(userInfo.birthday),
      };
      try {
        setGlobalLoading(true);

        const response = await aoaService.getCustAccounts(data);
        if (response.status === 200) {
          const resData = response.body;

          // 判斷為數位存款帳戶 && 成年人 && 台幣證券信託都沒有
          const isSecShow =
            userInfo.projectType === "1" &&
            userInfo.ageRange === "2" &&
            resData.hasStockAct === "N" &&
            resData.hasTwAct === "N" &&
            resData.hasTrustAct === "N";

          userVerificationStore.setCustInfo({
            hasCif: resData?.hasCif ?? "N",
            isAdult: resData?.isAdult ?? "Y",
            hasTwAct: resData?.hasTwAct ?? "N",
            hasStockAct: resData?.hasStockAct ?? "N",
            hasFcAct: resData?.hasFcAct ?? "N",
            hasTrustAct: resData?.hasTrustAct ?? "N",
            emailAddress: resData?.emailAddress ?? "",
            maskMobileNo: resData?.maskMobileNo ?? "",
            mobileNo: resData?.mobileNo ?? "",
            email: resData?.emailAddress ?? "",
            secShow: isSecShow ? "Y" : "N",
          });
          // 3. 判斷數位帳戶戶數是否跳通知提醒
          warningMap(
            custInfo.hasTwAct, // 台幣數存
            custInfo.hasFcAct, // 外幣數存
            custInfo.hasTrustAct // 信託帳戶
          );
        } else {
          confirmPopupStore.showDialog({
            title: "貼心提醒",
            content: response.body?.message || "回傳資料有誤",
            cancelAble: false,
            buttonText2: "我知道了",
            buttonAction2: () => {
              // router.push({ name: "Homepage" });
            },
          });
        }
      } catch (error) {
        console.warn(error);
      } finally {
        setGlobalLoading(false);
      }
    }
  }
};

const warningMap = (hasTwAct, hasFcAct, hasTrustAct) => {
  const trustStatus = userInfo.displayTrustAct === "N" ? "P" : hasTrustAct;
  const code = [hasTwAct, hasFcAct, trustStatus].join("");
  const isMinor = userInfo.ageRange === "1";

  /*
  帳戶類型代碼說明：
  YNN: 台幣
  YNP: 台幣(已有信託)
  NYN: 外幣
  NYP: 外幣(已有信託)
  NNY: 信託
  YNY: 台幣+信託
  NYY: 外幣+信託
  YYN: 台幣+外幣
  YYY: 台幣+外幣+信託
  YYP: 台幣+外幣(已有信託)
  */

  // 定義訊息配置
  const messageConfig = {
    adult: {
      YNN: {
        message:
          "您於本行已開立臺幣數位帳戶，本次申請將替您開立外幣數存帳戶及信託帳戶，謝謝。",
        canProceed: true,
      },
      YNP: {
        message:
          "您於本行已開立臺幣數位帳戶，本次申請將替您開立外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      NYN: {
        message:
          "您於本行已開立外幣數位帳戶，本次申請將替您開立臺幣數存帳戶及信託帳戶，謝謝。",
        canProceed: true,
      },
      NYP: {
        message:
          "您於本行已開立外幣數位帳戶，本次申請將替您開立臺幣數存帳戶，謝謝。",
        canProceed: true,
      },
      NNY: {
        message:
          "您於本行已開立信託帳戶，本次申請將替您開立臺幣、外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      YNY: {
        message:
          "您於本行已開立臺幣數位帳戶及信託帳戶，本次申請將替您開立外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      NYY: {
        message:
          "您於本行已開立外幣數位帳戶及信託帳戶，本次申請將替您開立臺幣數存帳戶，謝謝。",
        canProceed: true,
      },
      YYN: {
        message:
          "您於本行已開立臺幣數位帳戶及外幣數位帳戶，若要申請信託帳戶，請點選開立信託帳戶選項，謝謝。",
        canProceed: false,
      },
      YYY: {
        message:
          "您於本行已開立臺/外幣數位帳戶及信託帳戶，無可開立之帳號，謝謝。",
        canProceed: false,
      },
      YYP: {
        message: "您已有本行外幣帳戶，立即定存享優利。",
        canProceed: false,
        isSpecialLink: true,
        linkUrl:
          "https://www.education.example.com/bankwebIMG/event/Bank_Act2026/USD202601/index.html",
      },
    },
    minor: {
      NNN: {
        message:
          "未滿18歲無法線上申辦信託帳戶，本次申請將替您開立臺/外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      YNN: {
        message:
          "您於本行已開立臺幣數位帳戶，且未滿18歲無法線上申辦信託帳戶，本次申請將替您開立外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      NYN: {
        message:
          "您於本行已開立外幣數位帳戶，且未滿18歲無法線上申辦信託帳戶，本次申請將替您開立臺幣數存帳戶，謝謝。",
        canProceed: true,
      },
      NNY: {
        message:
          "未滿18歲無法線上申辦信託帳戶，本次申請將替您開立臺/外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      YNY: {
        message:
          "您於本行已開立臺幣數位帳戶及信託帳戶，本次申請將替您開立外幣數存帳戶，謝謝。",
        canProceed: true,
      },
      NYY: {
        message:
          "您於本行已開立外幣數位帳戶及信託帳戶，本次申請將替您開立臺幣數存帳戶，謝謝。",
        canProceed: true,
      },
      YYN: {
        message:
          "您於本行已開立臺/外幣數位帳戶，且未滿18歲無法線上申辦信託帳戶，無可開立之帳號，謝謝。",
        canProceed: false,
      },
      YYY: {
        message:
          "您於本行已開立臺/外幣數位帳戶及信託帳戶，無可開立之帳號，謝謝。",
        canProceed: false,
      },
    },
  };

  // 根據年齡和代碼取得對應的配置
  let config;
  if (code.includes("P")) {
    // 有 P 的情況都使用 adult 配置
    config = messageConfig.adult[code];
  } else {
    // 根據年齡選擇配置
    const ageConfig = isMinor ? messageConfig.minor : messageConfig.adult;
    config = ageConfig[code];
  }

  // 如果沒有對應的配置，直接進入下一步
  if (!config) {
    digAcctFillInDataSave();
    return;
  }

  // 顯示對話框
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: config.message,
    cancelAble: false,
    buttonText2: "我知道了",
    buttonAction2: () => {
      if (config.isSpecialLink) {
        // YYP 特殊情況：開啟外部連結
        window.open(config.linkUrl, "_blank");
      } else if (config.canProceed) {
        // 可以繼續進行下一步
        digAcctFillInDataSave();
      }
      // 如果 canProceed 為 false 且非特殊連結，則停留在當前頁面
    },
  });
};

const digAcctFillInDataSave = async () => {
  setGlobalLoading(true);
  // 判斷有沒有勾選 line 個人條款
  const lineConfirm = userInfo.selectedOptions.some(
    (item) => item.key === "PDFOAC05"
  );
  const request = {
    custId: userInfo.custId,
    step: 0,
    projectType: userInfo.projectType,
    step0: {
      birthday: rocToDateString(userInfo.birthday),
      branchNumber: userInfo.bank.code, // 銀行code
      hasCif: custInfo.hasCif,
      hasTwAct: custInfo.hasTwAct,
      hasFcAct: custInfo.hasFcAct,
      hasTrustAct: custInfo.hasTrustAct,
      hasStockAct: custInfo.hasStockAct,
      displayTrustAct: userInfo.displayTrustAct,
      lineConfirm: lineConfirm ? "Y" : "N",
      secShow: custInfo.secShow,
      trace: userInfo.trace,
      refType: userInfo.refType,
      refid: userInfo.refid,
    },
  };

  try {
    // 存檔
    const response = await aoaService.digAcctFillInDataSave(request);
    if (response.status === 200) {
      // 從後端取得案件編號
      faceMeInfo.applyCaseNo = response.body.applyCaseNo;
      router.push({ name: "VerificationView" });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

const fastPass = () => {
  if (isProduction) return;
  if (!userInfo.projectType) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "請先幫我選擇帳戶類型",
      cancelAble: false,
      buttonText2: "我知道了",
      buttonAction2: () => {},
    });
  }
  setTimeout(() => {
    userInfo.checkboxList.forEach((item) => {
      item.confirmed = true;
    });
    userInfo.selectedOptions = [...userInfo.checkboxList];
  }, 300);
};
</script>
<style scoped>
.paragraph-body2 {
  color: var(--neutral-500-color);
}

.item-group-landscape {
  align-items: center;
}
.selectCard-title span {
  font-size: 14px;
  font-weight: 400;
  color: #737373;
}
.has-error-message {
  color: var(--error-color);
}
</style>
