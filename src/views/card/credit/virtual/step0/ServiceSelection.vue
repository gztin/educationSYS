<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">虛擬卡專區</div>
      </div>
      <!--請選擇你想申辦的類型 start-->
      <div
        class="heading-h5"
        :class="{ 'has-error-message': !errors.serviceType.valid }"
      >
        選擇你想要的服務
      </div>
      <div class="item-group-20">
        <SelectedCard
          type="toggle"
          :modelValue="pageInfo.serviceType === 'apply'"
          :showError="!errors.serviceType.valid"
          @update:modelValue="
            (val) => (pageInfo.serviceType = val ? 'apply' : '')
          "
          @select="handleServiceType('apply')"
        >
          <template #header>
            <div class="item-group-landscape">
              <img src="@/assets/images/icon/account.svg" alt="account icon" />
              <div class="item-group-4 py-1">
                <div class="heading-h6">虛擬卡開卡</div>
              </div>
            </div>
          </template>
        </SelectedCard>
        <SelectedCard
          type="toggle"
          :modelValue="pageInfo.serviceType === 'query'"
          :showError="!errors.serviceType.valid"
          @update:modelValue="
            (val) => (pageInfo.serviceType = val ? 'query' : '')
          "
          @select="handleServiceType('query')"
        >
          <template #header>
            <div class="item-group-landscape align-center">
              <img
                src="@/assets/images/icon/smart-finance.svg"
                alt="trust icon"
              />
              <div class="item-group-4 py-1">
                <div class="heading-h6">虛擬卡資訊查詢</div>
              </div>
            </div>
          </template>
        </SelectedCard>
        <SelectedCard
          type="toggle"
          :modelValue="pageInfo.serviceType === 'reissue'"
          :showError="!errors.serviceType.valid"
          @update:modelValue="
            (val) => (pageInfo.serviceType = val ? 'reissue' : '')
          "
          @select="handleServiceType('reissue')"
        >
          <template #header>
            <div class="item-group-landscape align-center">
              <img
                src="@/assets/images/icon/smart-finance.svg"
                alt="trust icon"
              />
              <div class="item-group-4 py-1">
                <div class="heading-h6">補發核卡驗證碼</div>
                <div class="paragraph-body2"></div>
              </div>
            </div>
          </template>
        </SelectedCard>
      </div>
      <!--請選擇你想申辦的類型 end-->
      <div class="divider"></div>

      <!-- 選擇卡片 start: 一張以上才顯示 -->
      <Dropdown
        title="選擇卡片"
        placeholder="請選擇"
        :type="errors.selectCard.type"
        :message="errors.selectCard.message"
        :options="cardList"
        v-model="pageInfo.selectCard"
        @update:modelValue="updateError(errors, 'selectCard')"
        v-if="cardList?.length > 1"
      />
      <img
        v-if="pageInfo.selectCard.url && cardList?.length > 1"
        :src="pageInfo.selectCard.url"
        alt="helthCard"
        class="image"
      />
      <!-- 選擇卡片 end -->

      <!--身分證字號 start-->
      <div class="item-group-20">
        <!--身分證字號 start-->
        <FieldInput
          title="身分證字號"
          placeholder="請輸入身分證字號"
          v-model="pageInfo.custIdMask"
          maxLength="10"
          :type="errors.custId.type"
          :message="errors.custId.message"
          @focus="handleIDFocus"
          @input="handleInput"
          @onBlur="handleIDBlur"
          @clear="handleIDClear"
        />
        <!--身分證字號 end-->
        <!-- 出生年月日 start -->
        <FieldInput
          v-model="pageInfo.birthday"
          title="出生年月日"
          placeholder="民國年月日(例:0800101)"
          :type="errors.birthday.type"
          :message="errors.birthday.message"
          maxLength="7"
          inputmode="numeric"
          @input="transNumber('birthday')"
          @onBlur="blurHandler"
        />
        <!-- 出生年月日 end -->
      </div>

      <div class="item-group-20" v-if="pageInfo.serviceType === 'reissue'">
        <div class="item-group-8">
          <Dropdown
            title="身分證發證日期"
            placeholder="請選擇民國年"
            :type="errors.ui_idIssueYear.type"
            :message="errors.ui_idIssueYear.message"
            :options="getYearList()"
            v-model="pageInfo.ui_idIssueYear"
            @change="updateDays('ui_idIssue')"
            @update:modelValue="updateError(errors, 'ui_idIssueYear')"
          />
          <div class="item-group-landscape">
            <Dropdown
              placeholder="請選擇月份"
              :type="errors.ui_idIssueMonth.type"
              :message="errors.ui_idIssueMonth.message"
              :options="getMonthList()"
              v-model="pageInfo.ui_idIssueMonth"
              @change="updateDays('ui_idIssue')"
              @update:modelValue="updateError(errors, 'ui_idIssueMonth')"
            />
            <Dropdown
              placeholder="請選擇日期"
              :type="errors.ui_idIssueDay.type"
              :message="errors.ui_idIssueDay.message"
              :options="dropdownOptionsDays.ui_idIssue"
              v-model="pageInfo.ui_idIssueDay"
              @update:modelValue="updateError(errors, 'ui_idIssueDay')"
            />
          </div>
        </div>
        <div>
          <div class="item-group-landscape">
            <Dropdown
              title="發證地點"
              placeholder="請選擇地點"
              :type="errors.ui_issuePlace.type"
              :message="errors.ui_issuePlace.message"
              :options="issuingCityList"
              v-model="pageInfo.ui_issuePlace"
              @update:modelValue="updateError(errors, 'ui_issuePlace')"
            />
            <Dropdown
              title="補換發狀態"
              placeholder="請選擇狀態"
              :type="errors.ui_idIssueType.type"
              :message="errors.ui_idIssueType.message"
              :options="getIdCardStatusList()"
              v-model="pageInfo.ui_idIssueType"
              @update:modelValue="updateError(errors, 'ui_idIssueType')"
            />
          </div>
        </div>
      </div>

      <Checkbox
        v-model="pageInfo.selectedOptions"
        :options="pageInfo.checkboxList"
        :showError="!errors.checkbox.valid"
        :keepBlack="true"
        @link-clicked="handleSelectedCheckbox"
      />
    </div>
    <!-- Buttons -->
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goToHome">回首頁</Button>
        <Button :disabled="pageInfo.age < 18" @click="nextStep">下一步</Button>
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
          <component
            v-else
            :is="currentDialog"
            v-model="dialog.data"
          ></component>
        </template>
      </ConsentDialog>
    </teleport>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, computed, watch } from "vue";
import { useRouter } from "vue-router";
import { useUserVerificationStore } from "@/stores/card/credit/virtual/userVerificationStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
  clearError,
  clearErrors,
} from "@/utils/helperUtils";
import {
  isPastRocDate,
  isValidIDorRCNumber,
  isValidRocDate,
} from "@/utils/verificationUtils";
import { calculateAge, rocToDateString } from "@/utils/dateUtils";
import { formatIDInput, formatIDMask, formatNumber } from "@/utils/formatUtils";

import { isProduction } from "@/utils/commonUtils";
// 條款pdf
import loadPdf from "@/utils/pdfUtils";

import esrvService from "@/apis/esrv";
import creditVirtualService from "@/apis/creditVirtual";

const router = useRouter();

const { getYearList, getMonthList, getIdCardStatusList, getDateDayList } =
  useConstantsStore();

// Pinia
const userVerificationStore = useUserVerificationStore();

const { setGlobalLoading } = useGlobalStore();

// 頁面資料
const initialPageInfo = {
  serviceType: "apply",
  custId: "", // 身分證
  custIdMask: "", // 身分證
  birthday: "", // 生日
  ui_idIssueYear: "", //發證年
  ui_idIssueMonth: "", //發證月
  ui_idIssueDay: "", //發證日
  issueDate: "", //發證日期
  ui_issuePlace: "", //發證地點
  ui_idIssueType: "", //補換發狀態
  checkboxList: [],
  selectedOptions: [],
  selectCard: {}, //選擇的卡片
  age: 18,
};

// 頁面資料
const pageInfo = reactive({ ...initialPageInfo });

pageInfo.checkboxList = [
  {
    key: "PDFOAC01",
    text: "我已閱讀並同意",
    linkText: "元大銀行蒐集、處理及利用個人資料法定告知事項",
    confirmed: false,
    required: true,
  },
  {
    key: "PDFOAC03",
    text: "我已閱讀並同意",
    linkText: "個人網路銀行暨行動銀行服務約定書",
    confirmed: false,
    required: true,
  },
];

//** 申辦的類型 */
const handleServiceType = (type) => {
  pageInfo.serviceType = type;
  updateError(errors, "serviceType");
};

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
  }
};

// #region -------- 身分證 --------
const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  pageInfo.custId = formatted;
  pageInfo.custIdMask = formatted;

  updateError(errors, "custId");
};

const handleIDFocus = () => {
  pageInfo.custIdMask = pageInfo.custId;
};

const handleIDBlur = () => {
  pageInfo.custIdMask = formatIDMask(pageInfo.custId);
};

const handleIDClear = () => {
  pageInfo.custIdMask = "";
  pageInfo.custId = "";
  updateError(errors, "custId");
};

// 身分證字號驗證
const validatecustId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(pageInfo.custId, 1);

  return errorStr.length ? errorStr : true;
};

//#region -------- 出生年月日 --------
const transNumber = (type) => {
  pageInfo[type] = formatNumber(pageInfo[type]).slice(0, 7);
  clearError(errors, type);
  if (pageInfo.birthday.length === 7) {
    pageInfo.age = calculateAge(pageInfo.birthday, true) ?? "";
  }
};

const blurHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) {
    rawData = "0" + rawData;
  }

  pageInfo.birthday = rawData;

  if (rawData.length === 7) {
    pageInfo.age = calculateAge(rawData, true) ?? pageInfo.age;
  }

  updateError(errors, "birthday");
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

const dialogComponents = {};

const oringin_dialogPdfs = {
  PDFOAC01: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
  PDFOAC03: () => import("@/assets/pdf/OnlineMobileBanking_ContractV11309.pdf"),
};
const dialogPdfs = ref({
  PDFOAC01: {},
  PDFOAC03: {},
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
    const item = pageInfo.checkboxList.find((i) => i.key === dialog.value.key);

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      pageInfo.selectedOptions = [...pageInfo.selectedOptions, item];
    }
  }

  resetDialog();
};

/** 回首頁 */
const goToHome = () => {
  router.push({ name: "Homepage" });
};

const dropdownOptionsDays = reactive({
  birth: [],
  ui_idIssue: [],
});

const errors = reactive({
  serviceType: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.serviceType) || "請選擇你想開的帳戶類型",
  },
  custId: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatecustId(),
  },
  birthday: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.birthday) || "請輸入出生年月日",
      () => pageInfo.birthday.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(pageInfo.birthday) || "請輸入正確的日期格式",
      () => isPastRocDate(pageInfo.birthday) || "出生年月日不可大於今天",
      () => pageInfo.age > 18 || "未滿18歲無法申請信用卡",
    ],
  },
  ui_idIssueYear: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.serviceType !== "reissue" ||
      !isEmpty(pageInfo.ui_idIssueYear) ||
      "",
  },
  ui_idIssueMonth: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.serviceType !== "reissue" ||
      !isEmpty(pageInfo.ui_idIssueMonth) ||
      "",
  },
  ui_idIssueDay: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.serviceType !== "reissue" ||
      !isEmpty(pageInfo.ui_idIssueDay) ||
      "",
  },
  ui_issuePlace: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.serviceType !== "reissue" ||
      !isEmpty(pageInfo.ui_issuePlace) ||
      "請選擇發證地點",
  },
  ui_idIssueType: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      pageInfo.serviceType !== "reissue" ||
      !isEmpty(pageInfo.ui_idIssueType) ||
      "請選擇補換發狀態",
  },
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      // 如果有選單，就驗證每個都要勾選，沒有就直接通過
      (pageInfo.checkboxList || []).every(
        (item) => !item.required || item.confirmed
      ),
  },
  selectCard: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(pageInfo.selectCard) || "請選擇"],
  },
});

/** 出生、發證日轉換 */
const updateDays = (type) => {
  let year = pageInfo[`${type}Year`].value;
  let month = pageInfo[`${type}Month`].value;

  if (!year || !month) {
    dropdownOptionsDays[type] = [];
    return;
  }

  // 轉換年份為西元年
  year = parseInt(year) + 1911;
  month = parseInt(month);

  dropdownOptionsDays[type] = getDateDayList(year, month);

  // 確保選擇的日期仍然有效
  const currentDay = pageInfo[`${type}Day`].value;
  if (currentDay) {
    const dayNumber = parseInt(currentDay);
    if (dayNumber > dropdownOptionsDays[type].length) {
      pageInfo[`${type}Day`] = "";
    }
  }
};

const handleVerification = async (moiResult = "") => {
  const data = {
    custId: pageInfo.custId,
    birthday: rocToDateString(pageInfo.birthday),
    moiResult, // 「補發」才需要檢核戶政司結果，其他帶空字串
  };
  const response = await creditVirtualService.verification(data);
  if (response.status === 200) {
    userVerificationStore.setUserInfo({
      serviceType: pageInfo.serviceType,
      custId: pageInfo.custId,
      birthday: pageInfo.birthday,
      selectCard: pageInfo.selectCard,
    });
    userVerificationStore.setOtpInfo({
      maskMobileNo: response.body.maskMobileNo,
      maskEmailAddr: response.body.maskEmailAddr,
      moiResult,
    });
    return;
  }
  throw response;
};

// 檢核戶政司
const handleValidCustByItems = async () => {
  const year = +pageInfo.ui_idIssueYear.value + 1911;
  const month = pageInfo.ui_idIssueMonth.value.padStart(2, "0");
  const day = pageInfo.ui_idIssueDay.value.padStart(2, "0");

  const data = {
    rules: ["MOI"],
    payload: {
      custId: pageInfo.custId,
      issueDate: `${year}${month}${day}`,
      issuePlace: pageInfo.ui_issuePlace.value,
      issueType: pageInfo.ui_idIssueType.value,
    },
  };

  const res = await creditVirtualService.validCustByItems(data);

  await handleVerification(res.status === 200 ? "Y" : "N");
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  if (!validateInputs(errors)) {
    await nextTick();
    scrollToFirstError();
    return;
  }

  try {
    setGlobalLoading(true);
    if (pageInfo.serviceType === "reissue") {
      // 補發
      await handleValidCustByItems();
    } else {
      // 開卡、查詢
      userVerificationStore.setOtpInfo({ moiResult: "" });
      await handleVerification("");
    }

    router.push({ name: "VerificationView_virtual" });
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 監聽發證年份和月份的變化以更新天數選項
watch(
  () => [pageInfo.ui_idIssueYear, pageInfo.ui_idIssueMonth],
  () => updateDays("ui_idIssue")
);

watch(
  () => [pageInfo.serviceType],
  () => clearErrors(errors)
);

/** 取PDF檔 */
const getNibFile = async () => {
  const request = {
    fileKeys: ["PDFOAC01", "PDFOAC03"],
  };
  const response = await esrvService.getNibFile(request);
  response.body.forEach((item) => {
    dialogPdfs.value[item.useFunctionKey] = item;
  });
};

const cardList = ref([]); //信用卡選擇清單
const issuingCityList = ref([]); //發證地點清單
//取得發證地點選單
const getIssuingCityList = async () => {
  const res = await esrvService.getNamingFileByApName({
    apNames: ["IDISSUECITY"],
  });
  if (res.status !== 200) {
    throw res;
  }

  issuingCityList.value = res.body[0].namingFileInRs.map((city) => ({
    value: city.name,
    label: city.value,
  }));
};
//取得信用卡選單
const getCardList = async () => {
  const res = await creditVirtualService.virtualCardList();
  if (res.status !== 200) {
    throw res;
  }
  cardList.value = res.body.map((card) => ({
    ...card,
    label: card.carName,
    value: card.cardProduct,
  }));

  // 預設選第一張
  pageInfo.selectCard = cardList.value[0];
};

onMounted(async () => {
  const initServiceType =
    userVerificationStore.userInfo.serviceType === "reissue"
      ? "reissue"
      : "apply";
  pageInfo.serviceType = initServiceType;

  userVerificationStore.resetAll(initServiceType);

  try {
    setGlobalLoading(true);
    const getData = [
      getNibFile(), // 取得 pdf url
      getCardList(), // 取得信用卡選單
      getIssuingCityList(), //取得發證地點選單
    ];

    await Promise.all(getData);
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
});
</script>

<style scoped>
.item-group-landscape {
  align-items: center;
}

.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.image {
  max-width: 200px;
}
</style>
