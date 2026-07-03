<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">法定代理人資料</div>
      </div>

      <div class="item-group-16">
        <div class="heading-h5">法定代理人(一)</div>

        <div class="item-group-20">
          <Dropdown
            title="國籍"
            placeholder="請輸入國籍"
            :filter="true"
            :options="getNationalityList()"
            :type="errors.countryName1.type"
            :message="errors.countryName1.message"
            v-model="legalGuardian1.countryName"
          />
          <FieldInput
            title="身分證字號"
            placeholder="請輸入"
            maxLength="10"
            :type="errors.id1.type"
            :message="errors.id1.message"
            v-model="legalGuardian1.custId"
            @input="valueToUpperCase('legalGuardian1', 'custId1')"
            @update:modelValue="updateError(errors, 'id1')"
          />
          <FieldInput
            title="中文姓名"
            placeholder="請輸入"
            maxLength="20"
            :type="errors.chineseName1.type"
            :message="errors.chineseName1.message"
            v-model="legalGuardian1.userCName"
            @update:modelValue="updateError(errors, 'userCName')"
          />
          <FieldInput
            title="英文姓名"
            placeholder="與護照上英文名子相同，如YUAN,TA-TAA"
            maxLength="80"
            :type="errors.engName1.type"
            :message="errors.engName1.message"
            v-model="legalGuardian1.englishName"
            @input="valueToUpperCase('legalGuardian1', 'englishName1')"
            @update:modelValue="updateError(errors, 'engName1')"
          />
          <div class="item-group-8">
            <Dropdown
              title="出生年月日"
              placeholder="民國年"
              :options="getYearList()"
              :type="errors.YOB1.type"
              :message="errors.YOB1.message"
              v-model="legalGuardian1.YOB"
              @change="updateDays('birth')"
              @update:modelValue="updateError(errors, 'YOB1')"
            />
            <div class="item-group-landscape">
              <Dropdown
                placeholder="月"
                :options="getMonthList()"
                :type="errors.MOB1.type"
                :message="errors.MOB1.message"
                v-model="legalGuardian1.MOB"
                @change="updateDays('birth')"
                @update:modelValue="updateError(errors, 'MOB1')"
              />
              <Dropdown
                placeholder="日"
                :options="dropdownOptionsDays.birth"
                :type="errors.DOB1.type"
                :message="errors.DOB1.message"
                :key="legalGuardian1.DOB"
                v-model="legalGuardian1.DOB"
                @update:modelValue="updateError(errors, 'DOB1')"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="divider"></div>

      <div class="item-group-16">
        <div class="item-group-landscape">
          <div class="heading-h5">法定代理人(二)</div>
          <Checkbox
            v-model="legalGuardian1.checkbox"
            style="margin-left: auto"
            :options="checkboxItems"
            @update:modelValue="onlyOneLegalGuardian"
          />
          只有一位法代
        </div>

        <div v-show="showLegalGuardian2Area" class="item-group-20">
          <Dropdown
            placeholder="請輸入國籍"
            :filter="true"
            :options="getNationalityList()"
            :type="errors.countryName2.type"
            :message="errors.countryName2.message"
            v-model="legalGuardian2.countryName"
            @update:modelValue="updateError(errors, 'countryName2')"
          />
          <FieldInput
            title="身分證字號"
            placeholder="請輸入"
            maxLength="10"
            :type="errors.id2.type"
            :message="errors.id2.message"
            v-model="legalGuardian2.custId"
            @input="valueToUpperCase('legalGuardian2', 'custId2')"
            @update:modelValue="updateError(errors, 'id2')"
          />
          <FieldInput
            title="中文姓名"
            placeholder="請輸入"
            maxLength="20"
            :type="errors.chineseName2.type"
            :message="errors.chineseName2.message"
            v-model="legalGuardian2.userCName"
            @update:modelValue="updateError(errors, 'chineseName2')"
          />
          <FieldInput
            title="英文姓名"
            placeholder="與護照上英文名子相同，如YUAN,TA-TAA"
            maxLength="80"
            :type="errors.engName2.type"
            :message="errors.engName2.message"
            v-model="legalGuardian2.englishName"
            @input="valueToUpperCase('legalGuardian2', 'englishName2')"
            @update:modelValue="updateError(errors, 'engName2')"
          />
          <div class="item-group-8">
            <Dropdown
              title="出生年月日"
              placeholder="民國年"
              :options="getYearList()"
              :type="errors.YOB2.type"
              :message="errors.YOB2.message"
              v-model="legalGuardian2.YOB"
              @change="updateDays('registration')"
              @update:modelValue="updateError(errors, 'YOB2')"
            />
            <div class="item-group-landscape">
              <Dropdown
                placeholder="月"
                :options="getMonthList()"
                :type="errors.MOB2.type"
                :message="errors.MOB2.message"
                v-model="legalGuardian2.MOB"
                @change="updateDays('registration')"
                @update:modelValue="updateError(errors, 'MOB2')"
              />
              <Dropdown
                placeholder="日"
                :options="dropdownOptionsDays.registration"
                :type="errors.DOB2.type"
                :message="errors.DOB2.message"
                v-model="legalGuardian2.DOB"
                @update:modelValue="updateError(errors, 'DOB2')"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="divider"></div>

      <div class="heading-h6" style="color: var(--highlight-color)">
        請先下載並填寫<a
          style="color: var(--primary-color)"
          :href="pdfSrc"
          download="未成年開戶暨往來事項法定代理人同意書"
          >未成年開戶暨往來事項法定代理人同意書</a
        >，可加快臨櫃辦理效率唷!
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="pageType !== 'modify'">
      <div class="item-group-landscape btns-bar">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
        <p class="skip heading-h6 hover-pointer" @click="skipStep">
          略過此步驟，臨櫃填寫
        </p>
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
import {
  computed,
  ref,
  reactive,
  watch,
  onMounted,
  nextTick,
  inject,
} from "vue";

import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import {
  containsChinese,
  isOnlyChinese,
  containsEmoji,
  isValidIDorRCNumber,
} from "@/utils/verificationUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { toHalfWidth } from "@/utils/commonUtils";
import { convertToADDateString, formatDateType3 } from "@/utils/dateUtils";

import pdfFile from "@/assets/pdf/YoungAgeOpenAcctApply_V1130930.pdf"; // 未成年開戶暨往來事項法定代理人同意書

// Pinia
const userInfoStore = useUserInfoStore();
const legalGuardian1 = userInfoStore.legalGuardian1;
const legalGuardian2 = userInfoStore.legalGuardian2;
const accountType = userInfoStore.accountType;
const showEngAddress = accountType.applyFxAccount;

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});

const pageType = inject("pageType");
const goToStep = inject("goToStep", () => {});

const pdfSrc = ref(pdfFile);

const { getNationalityList, getYearList, getMonthList, getDateDayList } =
  useConstantsStore();

const showLegalGuardian2Area = computed(
  () => !legalGuardian1.checkbox.length > 0
);

const dropdownOptionsDays = reactive({
  birth: [],
  registration: [],
});

const errors = reactive({
  countryName1: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(legalGuardian1.countryName) || "請選擇國籍",
  },
  id1: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(legalGuardian1.custId) || "請輸身分證字號",
      () => validatePersonalId(legalGuardian1.custId),
    ],
  },
  chineseName1: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(legalGuardian1.userCName) || "請輸入中文姓名",
      () => validationChinese(legalGuardian1.userCName) || "請輸入中文",
    ],
  },
  engName1: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !showEngAddress || !isEmpty(legalGuardian1.englishName) || "請輸入英文姓名",
      () => !containsChinese(legalGuardian1.englishName) || "請輸入英文",
      () => !containsEmoji(legalGuardian1.englishName) || "請輸入英文",
    ],
  },
  YOB1: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(legalGuardian1.YOB) || "請輸入正確資料",
  },
  MOB1: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(legalGuardian1.MOB) || "請輸入正確資料",
  },
  DOB1: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(legalGuardian1.DOB) || "請輸入正確資料",
  },
  countryName2: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showLegalGuardian2Area.value ||
      !isEmpty(legalGuardian2.countryName) ||
      "",
  },
  id2: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !showLegalGuardian2Area.value ||
        !isEmpty(legalGuardian2.custId) ||
        "請輸身分證字號",
      () =>
        !showLegalGuardian2Area.value || validatePersonalId(legalGuardian2.custId),
    ],
  },
  chineseName2: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !showLegalGuardian2Area.value ||
        !isEmpty(legalGuardian2.userCName) ||
        "請輸入中文姓名",
      () =>
        !showLegalGuardian2Area.value ||
        validationChinese(legalGuardian2.userCName) ||
        "請輸入中文",
    ],
  },
  engName2: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !showLegalGuardian2Area.value ||
        !showEngAddress ||
        !isEmpty(legalGuardian2.englishName) ||
        "請輸入英文姓名",
      () => !containsChinese(legalGuardian2.englishName) || "請輸入英文",
      () => !containsEmoji(legalGuardian2.englishName) || "請輸入英文",
    ],
  },
  YOB2: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showLegalGuardian2Area.value ||
      !isEmpty(legalGuardian2.YOB) ||
      "請輸入正確資料",
  },
  MOB2: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showLegalGuardian2Area.value ||
      !isEmpty(legalGuardian2.MOB) ||
      "請輸入正確資料",
  },
  DOB2: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showLegalGuardian2Area.value ||
      !isEmpty(legalGuardian2.DOB) ||
      "請輸入正確資料",
  },
});

// 身分證字號驗證
const validatePersonalId = (item) => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(item, 1);

  return errorStr.length ? errorStr : true;
};

// 轉大寫
const valueToUpperCase = (tableName, item) => {
  let table = userInfoStore[tableName];
  table[item.substring(0, item.length - 1)] =
    table[item.substring(0, item.length - 1)].toUpperCase();
};

//限中文驗證
const validationChinese = (item) => {
  const halfStr = toHalfWidth(item);
  return isOnlyChinese(halfStr);
};

const updateDays = (type) => {
  let year;
  let month;
  let currentDay;
  if (type === "birth") {
    year = legalGuardian1.YOB.value;
    month = legalGuardian1.MOB.value;
    currentDay = legalGuardian1.DOB.value;
  } else {
    year = legalGuardian2.YOB.value;
    month = legalGuardian2.MOB.value;
    currentDay = legalGuardian2.DOB.value;
  }

  if (!year || !month) {
    dropdownOptionsDays[type] = [];
    return;
  }

  // 轉換年份為西元年
  year = parseInt(year) + 1911;
  month = parseInt(month);

  dropdownOptionsDays[type] = getDateDayList(year, month);

  // 確保選擇的日期仍然有效
  if (currentDay) {
    const dayNumber = parseInt(currentDay);
    if (dayNumber > dropdownOptionsDays[type].length) {
      if (type === "birth") {
        legalGuardian1.value.DOB = "";
      } else {
        legalGuardian2.value.DOB = "";
      }
    }
  }
};

// 監聽年份和月份的變化以更新天數選項
watch(
  () => [legalGuardian1.YOB, legalGuardian1.MOB],
  () => updateDays("birth")
);
watch(
  () => [legalGuardian2.YOB, legalGuardian2.MOB],
  () => updateDays("registration")
);

/** 根據當前值初始化下拉選單選項 */
const initializeDropdownOptions = () => {
  updateDays("birth");
  updateDays("registration");
};

// --- lifecycle ---
onMounted(() => {
  initializeDropdownOptions();
  // legalGuardian2.value.englishName = custInfo.value.englishName;

  ["legalGuardian1", "legalGuardian2"].forEach((key) => {
    userInfoStore[key].countryName = { label: "中華民國", value: "TW" };
  });
});

const currentYear = new Date().getFullYear(); // 取得當前年份
const startAge = 18; // 最小年齡
const endAge = 100; // 最大年齡
const yearList = [];
/** 生成年齡對應的民國年 */
for (let age = startAge; age <= endAge; age++) {
  const taiwanYear = currentYear - 1911 - age; // 計算民國年
  yearList.push({ value: age.toString(), label: `民國${taiwanYear}年` }); // 將年齡和民國年加入列表
}

// const dayList = ref([]); // 使用 ref 來動態更新

const checkboxItems = [{ key: "checkboxs1", name: "", disabled: false }];
const onlyOneLegalGuardian = (checkbox) => {
  if (checkbox.length == 1) {
    userInfoStore.legalGuardian2.custId = "";
    userInfoStore.legalGuardian2.userCName = "";
    userInfoStore.legalGuardian2.englishName = "";
    userInfoStore.legalGuardian2.YOB = "";
    userInfoStore.legalGuardian2.MOB = "";
    userInfoStore.legalGuardian2.DOB = "";

    errors.countryName2.type = "default";
    errors.id2.type = "default";
    errors.chineseName2.type = "default";
    errors.engName2.type = "default";
    errors.YOB2.type = "default";
    errors.MOB2.type = "default";
    errors.DOB2.type = "default";
  }
};

/** 上一步 */
const goBack = () => {
  goPrev();
};

/** 略過此步驟 */
const skipStep = () => {
  legalGuardian1.skipStep = true;
  goNext(4);
};

const formatGuardian = (guardian) => ({
  nationality: guardian.countryName.value,
  custId: guardian.custId,
  userCName: guardian.userCName,
  englishName: guardian.englishName,
  birthday: formatDateType3(
    convertToADDateString(
      guardian.YOB.value,
      guardian.MOB.value,
      guardian.DOB.value
    )
  ),
});

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);
  if (formValid) {
    legalGuardian1.representatives = [
      formatGuardian(legalGuardian1),
      ...(showLegalGuardian2Area.value ? [formatGuardian(legalGuardian2)] : []),
    ];
    pageType.value === "modify" ? goToStep(1, "normal", true) : goNext(4);
    return;
  } else {
    await nextTick();
    scrollToFirstError();
  }
};
</script>

<style scoped>
.btns-bar {
  flex-wrap: wrap;
}
.btns-bar .btn {
  flex: 1;
}
.btns-bar .skip {
  width: 100%;
  text-align: center;
  margin: 0;
  padding-top: 0.5rem;
  color: var(--primary-color);
}
</style>
