<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">選擇卡片</div>
      </div>
      <Dropdown
        title="選擇卡片"
        placeholder="請選擇"
        :options="constantsStore.getCreditCardList()"
        :type="errors.cardOption.type"
        :message="errors.cardOption.message"
        @update:modelValue="handleDropdownValueChange"
        v-model="pageInfo.cardOption"
      />
      <div v-if="selectedCard" class="item-group">
        <img
          v-if="selectedCard?.imageUrl"
          :src="selectedCard.imageUrl"
          alt="card"
          class="image"
        />
        <div class="item-group-8">
          <div class="heading-h6">{{ selectedCard.name }}</div>
          <!-- <div class="item-group-landscape-4 flex">
            <span
              class="paragraph-body3 description"
              v-for="(keyword, index) in selectedCard.keywordList"
              :key="index"
              >{{ keyword }}</span
            >
          </div> -->
          <div v-html="selectedCard.descriptionList"></div>
          <!-- <ul class="paragraph-body2">
            <li
              v-for="(description, index) in selectedCard.descriptionList"
              :key="index"
            >
              {{ description }}
            </li>
          </ul> -->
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
    <div class="item-group-16" v-if="pageType !== 'modify'">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button :disabled="isButtonType" @click="nextStep">下一步</Button>
      </div>
    </div>
    <div class="item-group-16" v-else>
      <div class="item-group-landscape">
        <Button
          :disabled="isButtonType"
          @click="nextStep"
          style="max-width: 100%"
          >完成</Button
        >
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
import {
  ref,
  reactive,
  onMounted,
  nextTick,
  inject,
  computed,
  watch,
} from "vue";

import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { isProduction } from "@/utils/commonUtils";
// 條款pdf
import loadPdf from "@/utils/pdfUtils";

import esrvService from "@/apis/esrv";
import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();
const constantsStore = useConstantsStore();

const reservationUser = userInfoStore.reservationUser;

const { setCreditCardList } = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();

// inject
const goNext = inject("goNext", () => {});
const prevStep = inject("prevStep", () => {});
const pageType = inject("pageType");

// State
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,

  cardName: "", //信用卡名
  cardId: "", //信用卡ID
  cardOption: "", //信用卡下拉選單
  checkboxList: [],
  selectedOptions: [],
};

const pageInfo = reactive({
  ...initialPageInfo,
});

const setPageInfo = (newPageInfo) => {
  Object.assign(pageInfo, newPageInfo);
};

const selectedCard = ref(pageInfo.cardOption);

/** 取得頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.nCardChoose(payload);
    return response;
  } catch (error) {
    console.error("nCardChoose error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    creditCardId: pageInfo.cardId ?? "", //信用卡產品別ID
    agreeCreditCardTerm1: pageInfo.agreeCreditCardTerm1, //我已閱讀並同意聲明及同意事項與信用卡用卡需知…
    agreeCreditCardTerm2: pageInfo.agreeCreditCardTerm2, //已閱讀並同意元大一卡通聯名卡特別約定條款…
  };

  setGlobalLoading(true);
  try {
    await apptService.nCardChooseNext(payload);
    return true;
  } catch (error) {
    console.error("nCardChooseNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const isButtonType = ref(true);

// 指定卡別：進入「申辦信用卡-自動分期設定」清單
const mod1List = [
  "CBM06P161",
  "CBM07P162",
  "CBM08P163",
  "CSV05P168",
  "PSV09P169",
];

// 條款對應PDF清單
const pdfList = [
  {
    pdfKey: "PDFOAC08",
    mod1List: ["CSV07P179", "CSJ05P125", "CSJ05P126", "CSV05P168"],
    linkText: "元大一卡通聯名卡特別約定條款重要事項摘錄",
  },
  {
    pdfKey: "PDFOAC09",
    mod1List: [
      "CSV06P177",
      "CBM03P158",
      "CBM04P159",
      "CBM05P160",
      "CBM09P164",
      "CBM10P165",
      "CBM11P166",
      "CBM02P112",
      "CBM02P112",
      "CBM02P115",
      "CBM02P123",
      "CBM13P172",
      "CBM06P161",
      "CBM07P162",
      "CBM08P163",
    ],
    linkText: "元大icash聯名卡特別約定條款重要事項摘錄",
  },
  {
    pdfKey: "PDFOAC11",
    mod1List: ["CSV08P182", "CSV09P183", "CBM14P184"],
    linkText: "元大悠遊聯名卡特別約定條款",
  },
];

const errors = reactive({
  cardOption: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.cardOption) || "請選擇卡片",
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
});

// --- watch ---
watch(
  () => pageInfo.cardOption,
  () => {
    pageInfo.checkboxList = checkList.value;
  }
);

// --- methods ---
// 監看 Dropdown 的變化
const handleDropdownValueChange = (option) => {
  selectedCard.value = option;
  pageInfo.cardOption = option;
  updateError(errors, "cardOption");
  // clear checkbox selectedOptions
  pageInfo.selectedOptions = [];
};

// const creditCard = require("@/assets/images/card/P125CSJ05.jpg");
/** 信用卡清單 */
const creditCardList = (creditCards) => {
  let arr = creditCards.map((item) => {
    return {
      ...item,
      value: item.id,
      label: item.cardName,
      // image: 'creditCard.svg',
      name: item.cardName,
      // keywordList: item.keyword.split(","),
      // descriptionList: item.description
      //   .replaceAll(" ", "")
      //   .split("<br/>‧"),
      imageUrl: item.imageUrl,
      // imageUrl: creditCard,
      descriptionList: item.description,
    };
  });
  setCreditCardList(arr);
};

/** 取PDF檔 */
const getNibFile = async () => {
  setGlobalLoading(true);
  try {
    const request = {
      fileKeys: ["PDFOAC07", "PDFOAC08", "PDFOAC09", "PDFOAC10", "PDFOAC11"],
    };
    const response = await esrvService.getNibFile(request);
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

// 根據選擇的信用卡決定顯示的同意條款內容
const checkList = computed(() => {
  if (!pageInfo.cardOption) return [];
  let list = [
    {
      key: "PDFOAC07",
      text: "我已閱讀並同意",
      linkText:
        "聲明及同意事項與信用卡用卡需知、元大銀行蒐集個人資料應告知事項、信用卡分期付款約定條款、如意金(分期預借現金)約定條款",
      confirmed: false,
      required: true,
    },
    {
      key: getPdfInfoByMod1(pageInfo.cardOption.mod1)?.pdfKey ?? "",
      text: "我已閱讀並同意",
      linkText: getPdfInfoByMod1(pageInfo.cardOption.mod1)?.linkText ?? "",
      confirmed: false,
      required: true,
    },
  ];
  
  // 分享黑啤卡/Hello Kitty分享聯名卡
  const shareCardList = ["CSV05P168", "CBM06P161", "CBM07P162", "CBM08P163"];
  if (shareCardList.includes(pageInfo.cardOption.mod1)) {
    list.push({
      key: "PDFOAC10",
      text: "我已閱讀並同意",
      linkText: "分享黑啤卡/Hello Kitty分享聯名卡消費自動分期注意事項",
      confirmed: false,
      required: true,
    });
  }

  if (getPdfInfoByMod1(pageInfo.cardOption.mod1)) {
    return list;
  } else {
    return list.slice(0, 1);
  }
});

/** 依信用卡別取PDF資訊 */
const getPdfInfoByMod1 = (mod1) => {
  const pdfInfo = pdfList.find((item) => item.mod1List.includes(mod1));
  return pdfInfo ? pdfInfo : null;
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
  PDFOAC07: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
  PDFOAC08: () => import("@/assets/pdf/OnlineMobileBanking_ContractV11309.pdf"),
  PDFOAC09: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
  PDFOAC10: () => import("@/assets/pdf/OnlineMobileBanking_ContractV11309.pdf"),
  PDFOAC11: () => import("@/assets/pdf/OnlineMobileBanking_ContractV11309.pdf"),
};
const dialogPdfs = ref({
  PDFOAC07: {},
  PDFOAC08: {},
  PDFOAC09: {},
  PDFOAC10: {},
  PDFOAC11: {},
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

/** 上一步 */
const goBack = () => {
  prevStep(3);
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    pageInfo.cardId = pageInfo.cardOption.id;
    if (checkList.value.length === 1) {
      pageInfo.agreeCreditCardTerm1 = "Y";
    } else {
      pageInfo.agreeCreditCardTerm1 = "Y";
      pageInfo.agreeCreditCardTerm2 = "Y";
    }

    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;

    if (mod1List.includes(pageInfo.cardOption.mod1)) {
      goNext(1);
    } else {
      // 清空minInstallmentAmount
      pageInfo.minInstallmentAmount = "";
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
  const { cardChoose, creditCards } = response.body;
  const creditCardData = {
    // cardChoose
    cardId: cardChoose?.creditCardId, ////信用卡產品別ID
    agreeCreditCardTerm1: cardChoose?.agreeCreditCardTerm1, //我已閱讀並同意聲明及同意事項與信用卡用卡需知…
    agreeCreditCardTerm2: cardChoose?.agreeCreditCardTerm2 ?? 'N',
  };
  setPageInfo(creditCardData);

  creditCardList(creditCards);
  pageInfo.cardOption = constantsStore
    .getCreditCardList()
    .find((item) => item.id === pageInfo.cardId);
  selectedCard.value = pageInfo.cardOption;
};

// --- lifecycle ---
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();

  // 初始化頁面
  initPage(response);

  await getNibFile();
  isButtonType.value = false;
});
</script>

<style scoped>
.description {
  align-items: center;
  background-color: var(--orange-50-color);
  border-radius: 100px;
  color: var(--highlight-color);
  display: inline-flex;
  font-family: Roboto;
  height: 22px;
  justify-content: center;
  width: 56px;
}

.item-group {
  display: flex;
  align-items: center;
  gap: 24px;
}

.image {
  width: auto;
}

.flex {
  display: flex;
  flex-wrap: wrap;
}

@media (max-width: 768px) {
  .item-group {
    align-items: flex-start;
    flex-direction: column; /* 改為直式排列 */
    gap: 16px;
  }

  .image {
    width: 100%;
  }
}
</style>
