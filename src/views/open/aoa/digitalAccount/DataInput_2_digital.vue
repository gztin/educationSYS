<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">法定代理人資料</div>
    </div>
    <div class="item-group-24">
      <div class="item-group-16">
        <div class="heading-h5">法定代理人(一)</div>
        <div class="item-group-20">
          <div class="item-group-4">
            <div class="heading-h6">國籍</div>
            <div class="item-group-landscape">
              <ToggleGroup
                v-model="legalGuardian1.isROC"
                type="single"
                :options="toggleGroupList"
              />
            </div>
          </div>
          <FieldInput
            title="身分證字號"
            placeholder="請輸入"
            :type="errors.id1.type"
            :message="errors.id1.message"
            v-model="legalGuardian1.id"
            maxLength="10"
            @input="valueToUpperCase('legalGuardian1', 'id1')"
          />
          <FieldInput
            title="中文姓名"
            placeholder="請輸入"
            :type="errors.chineseName1.type"
            :message="errors.chineseName1.message"
            v-model="legalGuardian1.chineseName"
            maxLength="20"
          />
          <FieldInput
            title="英文姓名"
            placeholder="與護照上英文名子相同，如YUAN,TA-TAA"
            @input="valueToUpperCase('legalGuardian1', 'engName1')"
            :type="errors.engName1.type"
            :message="errors.engName1.message"
            v-model="legalGuardian1.engName"
            maxLength="80"
          />
          <div class="item-group-8">
            <Dropdown
              title="出生年月日"
              placeholder="民國年"
              :options="getYearList()"
              v-model="legalGuardian1.YOB"
              :type="errors.YOB1.type"
              @change="updateDays('birth')"
            />
            <div class="item-group-landscape">
              <Dropdown
                placeholder="月"
                :options="getMonthList()"
                v-model="legalGuardian1.MOB"
                :type="errors.MOB1.type"
                @change="updateDays('birth')"
              />
              <Dropdown
                placeholder="日"
                :options="dropdownOptionsDays.birth"
                v-model="legalGuardian1.DOB"
                :type="errors.DOB1.type"
                :key="legalGuardian1.DOB"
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
        </div>
        <div class="item-group-20" v-if="showLegalGuardian2Area">
          <div class="item-group-4">
            <div class="heading-h6">國籍</div>
            <div class="item-group-landscape">
              <ToggleGroup
                v-model="legalGuardian2.isROC"
                type="single"
                :options="toggleGroupList"
              />
            </div>
          </div>
          <FieldInput
            title="身分證字號"
            placeholder="請輸入"
            :type="errors.id2.type"
            :message="errors.id2.message"
            v-model="legalGuardian2.id"
            maxLength="10"
            @input="valueToUpperCase('legalGuardian2', 'id2')"
          />
          <FieldInput
            title="中文姓名"
            placeholder="請輸入"
            :type="errors.chineseName2.type"
            :message="errors.chineseName2.message"
            v-model="legalGuardian2.chineseName"
            maxLength="20"
          />
          <FieldInput
            title="英文姓名"
            placeholder="與護照上英文名子相同，如YUAN,TA-TAA"
            @input="valueToUpperCase('legalGuardian2', 'engName2')"
            :type="errors.engName2.type"
            :message="errors.engName2.message"
            v-model="legalGuardian2.engName"
            maxLength="80"
          />
          <div class="item-group-8">
            <Dropdown
              title="出生年月日"
              placeholder="民國年"
              :type="errors.YOB2.type"
              :options="getYearList()"
              v-model="legalGuardian2.YOB"
              @change="updateDays('registration')"
            />
            <div class="item-group-landscape">
              <Dropdown
                placeholder="月"
                :type="errors.MOB2.type"
                :options="getMonthList()"
                v-model="legalGuardian2.MOB"
                @change="updateDays('registration')"
              />
              <Dropdown
                placeholder="日"
                :type="errors.DOB2.type"
                :options="dropdownOptionsDays.registration"
                v-model="legalGuardian2.DOB"
              />
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div
        class="heading-h6"
        style="color: var(--highlight-color)"
        v-if="userInfo.age < 18"
      >
        請先下載並填寫<a
          style="color: var(--primary-color)"
          :href="pdfSrc"
          download="未成年開戶暨往來事項法定代理人同意書"
          >未成年開戶暨往來事項法定代理人同意書</a
        >，可加快臨櫃辦理效率唷!
      </div>
    </div>
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
      <div class="paragraph-body1-Link skip-step-text" @click="skipStep">
        略過此步驟，臨櫃填寫
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, reactive, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";

import Checkbox from "@/components/Checkbox.vue";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";

import pdfFile from "@/assets/pdf/YoungAgeOpenAcctApply_V1130930.pdf"; // 未成年開戶暨往來事項法定代理人同意書

import {
  containsChinese,
  isOnlyChinese,
  // isValidIDorRCNumber,
} from "@/utils/verificationUtils";

// Pinia
//const dialogStore = useDialogStore();
const userInfoStore = useUserInfoStore();
const legalGuardian1 = computed(() => userInfoStore.legalGuardian1);
const legalGuardian2 = computed(() => userInfoStore.legalGuardian2);
const userInfo = computed(() => userInfoStore.userInfo);
const pdfSrc = ref(pdfFile);

const { getYearList, getMonthList, getDateDayList } = useConstantsStore();

const router = useRouter();

const showLegalGuardian2Area = computed(
  () => !legalGuardian1.value.checkbox.length > 0
);

// 在組件初始化時調用初始化函數
onMounted(() => {
  initializeDropdownOptions();
});

const toggleGroupList = [
  { value: true, label: "中華民國", customClass: "w-50" },
  { value: false, label: "非中華民國", customClass: "w-50" },
];

const dropdownOptionsDays = reactive({
  birth: [],
  registration: [],
});

const checkboxItems = [
  { key: "checkbox", text: "只有一位法代", disabled: false },
];

const errors = ref({
  id1: { type: "default", message: "" },
  chineseName1: { type: "default", message: "" },
  engName1: { type: "default", message: "" },
  YOB1: { type: "default", message: "" },
  MOB1: { type: "default", message: "" },
  DOB1: { type: "default", message: "" },
  id2: { type: "default", message: "" },
  chineseName2: { type: "default", message: "" },
  engName2: { type: "default", message: "" },
  YOB2: { type: "default", message: "" },
  MOB2: { type: "default", message: "" },
  DOB2: { type: "default", message: "" },
});

//空值檢核 下一步是否開啟
const validateInputs = () => {
  // validate: () => validatePersonalId('legalGuardian1', 'id1')
  const requiredFields = [
    { name: "id1", field: legalGuardian1.value.id, validate: () => true },
    {
      name: "chineseName1",
      field: legalGuardian1.value.chineseName,
      validate: () => validationChinese("legalGuardian1", "chineseName1"),
    },
    { name: "YOB1", field: legalGuardian1.value.YOB, validate: () => true },
    { name: "MOB1", field: legalGuardian1.value.MOB, validate: () => true },
    { name: "DOB1", field: legalGuardian1.value.DOB, validate: () => true },
  ];

  // validatePersonalId('legalGuardian2', 'id2')
  const requiredFields2 = [
    { name: "id2", field: legalGuardian2.value.id, validate: () => true },
    {
      name: "chineseName2",
      field: legalGuardian2.value.chineseName,
      validate: () => validationChinese("legalGuardian2", "chineseName2"),
    },
    { name: "YOB2", field: legalGuardian2.value.YOB, validate: () => true },
    { name: "MOB2", field: legalGuardian2.value.MOB, validate: () => true },
    { name: "DOB2", field: legalGuardian2.value.DOB, validate: () => true },
  ];

  if (userInfoStore.fcAccountUpgrade.accountList.length > 0) {
    requiredFields.push({
      name: "engName1",
      field: legalGuardian1.value.engName,
      validate: () => validationsEnglish("legalGuardian1", "engName1"),
    });
    requiredFields2.push({
      name: "engName2",
      field: legalGuardian2.value.engName,
      validate: () => validationsEnglish("legalGuardian2", "engName2"),
    });
  }

  if (showLegalGuardian2Area.value) {
    const allRequiredFields = [...requiredFields, ...requiredFields2];
    upErrorType(allRequiredFields);
    return allRequiredFields.every(
      ({ field, validate }) => Boolean(field) && validate()
    );
  } else {
    upErrorType(requiredFields);
    return requiredFields.every(
      ({ field, validate }) => Boolean(field) && validate()
    );
  }
};

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
      if (!e.validate()) {
        errors.value[e.name].type = "error";
      }
    } else {
      errors.value[e.name].type = "error";
      switch (e.name.substring(0, e.name.length - 1)) {
        case "countryName":
          errors.value[e.name].message = "請選擇國籍";
          break;
        case "id":
          errors.value[e.name].message = "請輸入身分證字號";
          break;
        case "chineseName":
          errors.value[e.name].message = "請輸入中文姓名";
          break;
        case "engName":
          errors.value[e.name].message = "請輸入英文姓名";
          break;
        default:
          errors.value[e.name].message = "請輸入正確資料";
          break;
      }
    }
  });
};

const updateDays = (type) => {
  let year;
  let month;
  let currentDay;
  if (type === "birth") {
    year = legalGuardian1.value.YOB.value;
    month = legalGuardian1.value.MOB.value;
    currentDay = legalGuardian1.value.DOB.value;
  } else {
    year = legalGuardian2.value.YOB.value;
    month = legalGuardian2.value.MOB.value;
    currentDay = legalGuardian2.value.DOB.value;
  }

  if (!year || !month) {
    dropdownOptionsDays[type] = [];
    return;
  }

  // 轉換年份為西元年
  if (typeof year === "number") {
    year = year + 1911;
  } else {
    year = parseInt(year.replace("year", "")) + 1911;
    month = parseInt(month.replace("month", ""));
  }

  dropdownOptionsDays[type] = getDateDayList(year, month);

  // 確保選擇的日期仍然有效
  if (currentDay) {
    const dayNumber = parseInt(currentDay.replace("day", ""));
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
  () => [legalGuardian1.value.YOB, legalGuardian1.value.MOB],
  () => updateDays("birth")
);
watch(
  () => [legalGuardian2.value.YOB, legalGuardian2.value.MOB],
  () => updateDays("registration")
);

// 根據當前值初始化下拉選單選項
const initializeDropdownOptions = () => {
  updateDays("birth");
  updateDays("registration");
};

const currentYear = new Date().getFullYear(); // 取得當前年份
const startAge = 18; // 最小年齡
const endAge = 100; // 最大年齡
const yearList = [];
// 生成年齡對應的民國年
for (let age = startAge; age <= endAge; age++) {
  const taiwanYear = currentYear - 1911 - age; // 計算民國年
  yearList.push({ value: age.toString(), label: `民國${taiwanYear}年` }); // 將年齡和民國年加入列表
}

const onlyOneLegalGuardian = (checkbox) => {
  if (checkbox.length == 1) {
    userInfoStore.legalGuardian2.isROC = true;
    userInfoStore.legalGuardian2.id = "";
    userInfoStore.legalGuardian2.chineseName = "";
    userInfoStore.legalGuardian2.engName = "";
    userInfoStore.legalGuardian2.YOB = "";
    userInfoStore.legalGuardian2.MOB = "";
    userInfoStore.legalGuardian2.DOB = "";
  }
};

// 身分證字號驗證
// const validatePersonalId = (tableName, item) => {
//   let table = userInfoStore[tableName];
//   let errorStr;

//   if (table.isROC) {
//     errorStr = isValidIDorRCNumber(
//       table[item.substring(0, item.length - 1)],
//       1
//     );
//   } else {
//     errorStr = isValidIDorRCNumber(
//       table[item.substring(0, item.length - 1)],
//       2
//     );
//   }

//   if (errorStr.length === 0) {
//     errors.value[item].type = "default";
//     errors.value[item].message = "說明文字";
//     return true;
//   } else {
//     errors.value[item].type = "error";
//     errors.value[item].message = errorStr;
//     return false;
//   }
// };

watch(
  () => [legalGuardian1.value.countryName],
  () => validation("legalGuardian1", "countryName1")
);
watch(
  () => [legalGuardian1.value.id],
  () => validation("legalGuardian1", "id1")
);
watch(
  () => [legalGuardian1.value.chineseName],
  () => validation("legalGuardian1", "chineseName1")
);
watch(
  () => [legalGuardian1.value.engName],
  () => validation("legalGuardian1", "engName1")
);
watch(
  () => [legalGuardian1.value.YOB],
  () => validation("legalGuardian1", "YOB1")
);
watch(
  () => [legalGuardian1.value.MOB],
  () => validation("legalGuardian1", "MOB1")
);
watch(
  () => [legalGuardian1.value.DOB],
  () => validation("legalGuardian1", "DOB1")
);

watch(
  () => [legalGuardian2.value.countryName],
  () => validation("legalGuardian2", "countryName2")
);
watch(
  () => [legalGuardian2.value.id],
  () => validation("legalGuardian2", "id2")
);
watch(
  () => [legalGuardian2.value.chineseName],
  () => validation("legalGuardian2", "chineseName2")
);
watch(
  () => [legalGuardian2.value.engName],
  () => validation("legalGuardian2", "engName2")
);
watch(
  () => [legalGuardian2.value.YOB],
  () => validation("legalGuardian2", "YOB2")
);
watch(
  () => [legalGuardian2.value.MOB],
  () => validation("legalGuardian2", "MOB2")
);
watch(
  () => [legalGuardian2.value.DOB],
  () => validation("legalGuardian2", "DOB2")
);

const validation = (tableName, item) => {
  let table = userInfoStore[tableName];
  if (table[item.substring(0, item.length - 1)]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
    let errorArr = [];
    switch (item.substring(0, item.length - 1)) {
      //   case 'id':
      //     errorArr.push(validatePersonalId(tableName,item));
      //     break;
      case "chineseName":
        errorArr.push(validationChinese(tableName, item));
        break;
      case "engName":
        errorArr.push(validationsEnglish(tableName, item));
        break;
      default:
        break;
    }
    if (errorArr.length > 0) {
      return !errorArr.includes(false);
    } else {
      return true;
    }
  } else {
    errors.value[item].type = "error";
    switch (item.substring(0, item.length - 1)) {
      case "countryName":
        errors.value[item].message = "請選擇國籍";
        break;
      case "id":
        errors.value[item].message = "請輸入身分證字號";
        break;
      case "chineseName":
        errors.value[item].message = "請輸入中文姓名";
        break;
      case "engName":
        if (userInfoStore.fcAccountUpgrade.accountList.length > 0) {
          errors.value[item].message = "請輸入英文姓名";
        } else {
          errors.value[item].type = "default";
          errors.value[item].message = "";
        }
        break;
      default:
        break;
    }
  }
};

// 轉大寫
const valueToUpperCase = (tableName, item) => {
  let table = userInfoStore[tableName];
  table[item.substring(0, item.length - 1)] =
    table[item.substring(0, item.length - 1)].toUpperCase();
};

//中文姓名驗證
const validationChinese = (tableName, item) => {
  let table = userInfoStore[tableName];
  if (!isOnlyChinese(table[item.substring(0, item.length - 1)])) {
    errors.value[item].type = "error";
    errors.value[item].message = "請輸入中文姓名";
    return false;
  } else {
    return true;
  }
};

//英文姓名驗證
const validationsEnglish = (tableName, item) => {
  let table = userInfoStore[tableName];
  if (containsChinese(table[item.substring(0, item.length - 1)])) {
    errors.value[item].type = "error";
    errors.value[item].message = "請輸入英文姓名";
    return false;
  } else {
    return true;
  }
};

const skipStep = () => {
  router.push({ name: "DataInput_3_digital" });
};

const goBack = () => {
  router.push({ name: "DataInput_1_digital" });
};

const nextStep = () => {
  if (validateInputs()) {
    aoaDataUpload("5");
    router.push({ name: "DataInput_3_digital" });
  }
};
</script>

<style scoped>
.skip-step-text {
  cursor: pointer;
  text-align: center;
  color: var(--primary-color);
}
</style>
