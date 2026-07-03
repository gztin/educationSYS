<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">職業資料</div>
      </div>

      <div class="item-group-20">
        <!--行業別start-->
        <Dropdown
          placeholder="請選擇"
          title="行業別"
          :type="errors.subSector.type"
          :message="errors.subSector.message"
          :options="getIndustryCategoryList()"
          v-model="occupationData.subSector"
          @update:modelValue="
            clearOccupationData();
            updateError(errors, 'subSector');
          "
        />
        <!--行業別end-->
        <!--職業類別start-->
        <Dropdown
          placeholder="請選擇"
          title="職業類別"
          :type="errors.occupation.type"
          :message="errors.occupation.message"
          :options="showData.occupationList"
          v-model="occupationData.occupation"
          @update:modelValue="updateError(errors, 'occupation')"
        />
        <!--職業類別end-->
        <!--請敘明職業start-->
        <FieldInput
          v-show="showData.jobOtherDesc"
          title="請敘明職業"
          placeholder="請敘明職業"
          :type="errors.jobOtherDesc.type"
          :message="errors.jobOtherDesc.message"
          v-model="occupationData.jobOtherDesc"
          maxLength="10"
          @update:modelValue="updateError(errors, 'jobOtherDesc')"
        />
        <!--請敘明職業end-->
        <!--職務類別start-->
        <Dropdown
          placeholder="請選擇"
          title="職務類別"
          :type="errors.jobType.type"
          :message="errors.jobType.message"
          :options="showData.jobCategoryList"
          v-model="occupationData.jobType"
          @update:modelValue="updateError(errors, 'jobType')"
        />
        <!--職務類別end-->
        <!--任職公司start-->
        <div v-show="showData.employer">
          <FieldInput
            title="任職公司"
            placeholder="請輸入公司名稱"
            :type="errors.employer.type"
            :message="errors.employer.message"
            v-model="occupationData.employer"
            maxLength="20"
            @input="
              occupationData.employer = toFullWidth(occupationData.employer)
            "
            @update:modelValue="updateError(errors, 'employer')"
          />
        </div>
        <!--任職公司end-->
      </div>
    </div>

    <div>
      <div v-show="pageType === 'normal'" class="item-group-landscape">
        <Button outlined @click="goPrev(1)">上一步</Button>
        <Button @click="handleSubmit">下一步</Button>
      </div>
      <div v-show="pageType === 'modify'">
        <Button class="button" @click="handleSubmit">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, inject, computed, onMounted, nextTick } from "vue";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { toFullWidth } from "@/utils/commonUtils";
import { hasIllegalChars } from "@/utils/verificationUtils";

import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
// 🔄 FUTURE_FEATURE: 職業/行業別限制控制 - 取消註解以啟用彈窗功能
import { useConfirmPopupStore } from "@/stores/confirmPopup";

const pageType = inject("pageType");
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});

// Pinia
const userInfoStore = useUserInfoStore();
// 🔄 FUTURE_FEATURE: 職業/行業別限制控制 - 取消註解以啟用彈窗功能
const confirmPopupStore = useConfirmPopupStore();

const { getIndustryCategoryList, getJobCategoriesList, getJobCategoryList } =
  useConstantsStore();

onMounted(async () => {
  // 取得各種下拉選單

  if (occupationData.occupation.value === "99") {
    showData.value.jobOtherDesc = true;
  }
  if (
    occupationData.occupation.value === "12" ||
    occupationData.occupation.value === "13"
  ) {
    showData.value.employer = false;
  }
});

const occupationData = userInfoStore.occupationData;

const filteredOccupationList = computed(() => {
  return getJobCategoriesList().filter((item) =>
    occupationMap[occupationData.subSector.value]?.includes(item.value)
  );
});

// --- States ---

const errors = reactive({
  subSector: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(occupationData.subSector) || "請選擇行業別"],
  },
  occupation: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(occupationData.occupation) || "請選擇職業類別",
      () => checkOccupation() || "請選擇其他職業類別",
    ],
  },
  jobOtherDesc: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      occupationData.occupation.value !== "99" ||
      !isEmpty(occupationData.jobOtherDesc) ||
      "請敘明職業",
  },
  jobType: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(occupationData.jobType) || "請選擇職務類別",
  },
  employer: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        occupationData.occupation.value === "12" ||
        occupationData.occupation.value === "13" ||
        !isEmpty(occupationData.employer) ||
        "請輸入公司名稱",
      () =>
        !hasIllegalChars(occupationData.employer) ||
        "輸入內容包含不允許的字元或符號（例如 \n、\t 或 <、>），請修改後再試。",
    ],
  },
});

/** 重選行業別，清空職業類別欄位/職務類別欄位 */
const clearOccupationData = () => {
  // 🔄 FUTURE_FEATURE: 職業/行業別限制控制 - 取消註解以啟用受限職業檢查
  // const restrictionResult = handleRestrictedOccupation("subSector");
  // if (!restrictionResult.shouldClearFields) {
  //   return; // 如果是受限職業，不清空欄位
  // }

  // 重選行業別, 清空職業類別欄位
  occupationData.occupation = "";
  // 重選職業類別, 清空職務類別欄位
  occupationData.jobType = "";
  return true;
};

// TODO

// 🔄 FUTURE_FEATURE: 職業/行業別限制控制 - 取消以下註解以啟用完整的受限職業驗證功能
/*
/** 處理受限職業類別的驗證 */
/* const handleRestrictedOccupation = (checkType = "occupation") => {
  const restrictedOccupations = ["22", "25", "26", "27", "29"];
  const selectedValue = occupationData.occupation?.value;
  const cifOccupation = occupationData.cifOccupation;
  const cifSubSector = occupationData.cifSubSector;

  // 如果原本職業類別是受限的，檢查行業別變更
  if (
    checkType === "subSector" &&
    cifOccupation &&
    restrictedOccupations.includes(cifOccupation)
  ) {
    confirmPopupStore.showDialog({
      title: "行業別變更提醒",
      content:
        "由於您的職業類別為受限類別，行業別無法變更，如欲變更請至分行進行辦理作業，謝謝。",
      cancelAble: false,
      buttonText2: "確定",
      buttonAction2: () => {
        // 將行業別改回原本的值（這裡需要從 cif 資料取得原本的行業別）
        // 如果有存原本的行業別資料的話
        if (cifSubSector) {
          occupationData.subSector = getIndustryCategoryList().find(
            (item) => item.value === cifSubSector
          );
        }
      },
    });
    return { isRestricted: true, shouldClearFields: false };
  }

  // 檢查職業類別變更限制
  const shouldRestrict =
    cifOccupation &&
    // 情境2: 原本就是受限職業，不能修改
    restrictedOccupations.includes(cifOccupation) &&
    selectedValue !== cifOccupation;

  if (shouldRestrict) {
    confirmPopupStore.showDialog({
      title: "職業類別變更提醒",
      content: "如欲變更該職業類別，請至分行進行變更辦理作業，謝謝。",
      cancelAble: false,
      buttonText2: "確定",
      buttonAction2: () => {
        // 將職業類別改回與 cifOccupation 相同
        const originalOccupation = getJobCategoriesList()?.find(
          (item) => item.value === cifOccupation
        );
        if (originalOccupation) {
          occupationData.occupation = originalOccupation;
        }
      },
    });
    return { isRestricted: true, shouldClearFields: false };
  }

  return { isRestricted: false, shouldClearFields: true }; // 表示驗證通過，可以清空欄位
}; */

//職業類別Map 對應行業別選項
const occupationMap = {
  "006301": ["06", "07", "09", "14", "15", "16", "99"], // 工人
  "006302": ["11", "99"], // 農漁民
  "006303": ["03"], // 教師
  "006304": [
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "99",
  ], // 獨資資本主
  "006305": [
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "99",
  ], // 合夥事業合夥人
  "006306": [
    "01",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "99",
  ], // 民營事業受雇人員
  "006307": [
    "01",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "99",
  ], // 公營事業受雇人員
  "006308": ["99"], // 民意代表
  "006309": ["02", "99"], // 會計師
  "006310": ["02", "99"], // 律師
  "006311": ["04", "99"], // 醫師
  "006312": ["01", "03", "04", "05", "06", "07", "08", "09", "11", "99"], // 公務員
  "006313": ["02", "07", "09", "99"], // 建築師
  "006314": ["03"], // 軍人
  "006319": [
    "01",
    "02",
    "03",
    "04",
    "05",
    "06",
    "07",
    "08",
    "09",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "99",
  ], // 其他
};

// #region showData
const showData = ref({
  occupationList: filteredOccupationList,
  employer: true,
  jobCategoryList: getJobCategoryList(),
  jobOtherDesc: false,
});

// 職業類別常數
const OCCUPATION_CODES = {
  RESTRICTED: ["22", "23"], // 無法線上開戶的職業類別
  OTHER: "99", // 其他（需敘明）
  STUDENT: "13", // 學生/管家/無業
  JOB_CATEGORY_STUDENT: "05", // 職務類別：學生/管家/無業
};

/** 重置 showData 為預設狀態 */
const resetShowData = () => {
  showData.value.jobOtherDesc = false;
  showData.value.employer = true;
  showData.value.jobCategoryList = getJobCategoryList();
};

/** 處理受限職業類別（無法線上開戶） */
const handleRestrictedOccupation = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: "您的職業類別無法進行線上開戶，請洽臨櫃開戶，謝謝!",
    cancelAble: false,
    buttonText2: "確定",
    buttonAction2: () => {},
  });
  return false;
};

/** 處理職業類別為「其他」 */
const handleOtherOccupation = () => {
  showData.value.jobOtherDesc = true;
  return true;
};

/** 處理職業類別為「學生/管家/無業」 */
const handleStudentOccupation = () => {
  errors.employer.type = "default";
  errors.employer.message = "";
  occupationData.employer = "";
  showData.value.employer = false;
  showData.value.jobCategoryList = getJobCategoryList().filter(
    (e) => e.value === OCCUPATION_CODES.JOB_CATEGORY_STUDENT
  );
  // 自動帶入「學生/管家/無業」職務類別
  occupationData.jobType = showData.value.jobCategoryList[0];
  return true;
};

/** 驗證並處理職業類別的 UI 狀態 */
const checkOccupation = () => {
  const occupationValue = occupationData.occupation?.value;

  resetShowData();

  if (OCCUPATION_CODES.RESTRICTED.includes(occupationValue)) {
    return handleRestrictedOccupation();
  }

  if (occupationValue === OCCUPATION_CODES.OTHER) {
    return handleOtherOccupation();
  }

  if (occupationValue === OCCUPATION_CODES.STUDENT) {
    return handleStudentOccupation();
  }

  // 一般職業類別：清空「請敘明職業」
  occupationData.jobOtherDesc = "";
  return true;
};

// #endregion

const handleSubmit = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    userInfoStore.setStepStatus({ OccupationInfoForm: "Y" });
    pageType.value === "modify" ? goToStep(5, "normal") : goNext(3);
  } else {
    userInfoStore.setStepStatus({ OccupationInfoForm: "N" });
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
