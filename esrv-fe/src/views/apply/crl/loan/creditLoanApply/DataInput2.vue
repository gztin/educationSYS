<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">個人資料</div>
    </div>
    <div class="item-group-24">
      <div class="item-group-4">
        <div class="container">
          <p class="left">中文姓名</p>
          <p class="right" data-astar="Display">{{ custInfo.name }}</p>
        </div>

        <div class="container">
          <p class="left">身分證字號</p>
          <p class="right">{{ personalData.personalId }}</p>
        </div>

        <div class="container">
          <p class="left">行動電話</p>
          <p class="right">
            {{
              personalData.useCifPhone
                ? custInfo.mobileNo
                : personalData.otherPhone
            }}
          </p>
        </div>

        <div class="container">
          <p class="left">出生年月日</p>
          <p class="right">{{ rocBirthday }}</p>
        </div>
      </div>
    </div>

    <div class="divider"></div>
    <div class="item-group-20">
      <div class="item-group-4">
        <div class="heading-h6">
          是否具原住民身分?<span class="color-red"> *</span>
        </div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="personalData.romanNameFlag"
            type="single"
            :error="errors.romanNameFlag.type === 'error'"
            :errorMessage="errors.romanNameFlag.message"
            :options="toggleGroupList.romanNameFlag"
          />
        </div>

        <FieldInput
          v-if="personalData.romanNameFlag === 'Y'"
          placeholder="請輸入"
          :type="errors.romanName.type"
          :message="errors.romanName.message"
          v-model="personalData.romanName"
        />
      </div>
      <div class="item-group-4">
        <Dropdown
          title="發證日期"
          placeholder="請選擇民國年"
          :isRequiredTitle="true"
          :options="getYearList()"
          :type="errors.issueYear.type"
          v-model="personalData.issueYear"
        />
        <div class="item-group-landscape">
          <Dropdown
            placeholder="請選擇月份"
            :options="getMonthList()"
            :type="errors.issueMonth.type"
            v-model="personalData.issueMonth"
          />
          <Dropdown
            placeholder="請選擇日期"
            :options="dropdownOptionsDays.issue"
            :type="errors.issueDay.type"
            v-model="personalData.issueDay"
          />
        </div>
        <ErrorMessage
          v-if="errors.issueDate.type"
          :message="errors.issueDate.message"
        />
      </div>
      <div class="item-group-4">
        <div class="item-group-landscape">
          <Dropdown
            title="發證地點"
            placeholder="請選擇地點"
            :isRequiredTitle="true"
            :options="getIssuingCityList()"
            :type="errors.issuePlace.type"
            :message="errors.issuePlace.message"
            v-model="personalData.issuePlace"
          />
          <Dropdown
            title="補換發狀態"
            placeholder="請選擇狀態"
            :isRequiredTitle="true"
            :options="getIdCardStatusList()"
            :type="errors.cardStatus.type"
            :message="errors.cardStatus.message"
            v-model="personalData.cardStatus"
          />
        </div>
      </div>
      <div class="item-group-4">
        <div class="heading-h6">性別 <span class="color-red">*</span></div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="personalData.gender"
            type="single"
            :options="toggleGroupList.gender"
          />
        </div>
      </div>
      <div class="item-group-4">
        <div class="heading-h6">婚姻狀況 <span class="color-red">*</span></div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="personalData.marriage"
            type="single"
            :options="toggleGroupList.marriage"
          />
        </div>
      </div>

      <div class="item-group-4">
        <Dropdown
          title="學歷"
          placeholder="請選擇"
          :isRequiredTitle="true"
          :options="getEducationList()"
          :type="errors.education.type"
          :message="errors.education.message"
          v-model="personalData.education"
        />
      </div>
      <!--戶籍地址start-->
      <div class="item-group-20">
        <div class="item-group-8">
          <div class="heading-h6">
            戶籍地址 <span class="color-red">*</span>
          </div>
          <div class="heading-h6" style="color: var(--highlight-color)">
            需與身分證件地址一致
          </div>
        </div>

        <div class="item-group-8">
          <FieldInput
            title=""
            type="disabled"
            class="four-chars-width"
            placeholder="郵遞區號"
            message=""
            v-model="personalData.householdNo"
          />
          <Dropdown
            placeholder="請選擇縣市"
            :options="getCityChList()"
            v-model="personalData.householdAddrCity"
            :type="errors.householdAddrCity.type"
            @update:modelValue="updateRegisteredTownList"
          />
          <!-- 改用 computed filter 篩選區域 -->
          <Dropdown
            placeholder="請選擇區域"
            :options="filterTownList"
            v-model="personalData.householdAddrRegion"
            :type="errors.householdAddrRegion.type"
            @update:modelValue="updateRegisteredZipCode"
          />
          <FieldInput
            title=""
            placeholder="請輸入詳細地址"
            maxLength="23"
            :type="errors.householdAddrOther.type"
            :message="errors.householdAddrOther.message"
            v-model="personalData.householdAddrOther"
          />
          <ErrorMessage
            v-if="errors.householdAddr.type"
            :message="errors.householdAddr.message"
          />
        </div>
      </div>
      <!--戶籍地址end-->
      <!--戶籍電話start-->
      <div class="item-group-20">
        <div class="item-group-8">
          <div class="heading-h6">戶籍電話</div>
          <div class="item-group-landscape">
            <FieldInput
              style="width: 25%"
              placeholder="區碼"
              v-model="personalData.householdZip"
              maxLength="4"
              inputmode="numeric"
              @input="transNumber('householdZip')"
            />
            <FieldInput
              style="width: 75%"
              placeholder="電話號碼"
              v-model="personalData.householdTel"
              maxLength="12"
              inputmode="numeric"
              @input="transNumber('householdTel')"
            />
          </div>
        </div>
      </div>
      <!--戶籍電話end-->
      <!--通訊地址start-->
      <div class="item-group-20">
        <div class="item-group-8">
          <div class="item-group-landscape">
            <div class="heading-h6">
              通訊地址 <span class="color-red">*</span>
            </div>
            <Checkbox
              style="margin-left: auto"
              v-model="selectedOptions1"
              :options="checkboxItems"
              @update:modelValue="handleSelectedCheckbox"
            />
          </div>
        </div>

        <div class="item-group-8">
          <FieldInput
            class="four-chars-width"
            placeholder="郵遞區號"
            :type="isContactSameHousehold ? 'disabled' : errors.contactNo.type"
            v-model="userInfoStore.personalData.contactNo"
          />
          <Dropdown
            placeholder="請選擇縣市"
            :type="
              isContactSameHousehold ? 'disabled' : errors.contactAddrCity.type
            "
            :options="getCityChList()"
            @change="mailingDisable"
            v-model="personalData.contactAddrCity"
            @update:modelValue="updateMailingTownList"
          />
          <!-- 改用 computed filter 篩選區域 -->
          <Dropdown
            placeholder="請選擇區域"
            :type="
              isContactSameHousehold
                ? 'disabled'
                : errors.contactAddrRegion.type
            "
            :options="filterContactTownList"
            @change="mailingDisable"
            v-model="personalData.contactAddrRegion"
            @update:modelValue="updateMailingTownZipCode"
          />
          <FieldInput
            title=""
            maxLength="23"
            placeholder="請輸入通訊地址"
            v-model="personalData.contactAddrOther"
            :type="
              isContactSameHousehold ? 'disabled' : errors.contactAddrOther.type
            "
          />
          <ErrorMessage
            v-if="errors.contactAddr.type"
            :message="errors.contactAddr.message"
          />
        </div>
      </div>
      <!--通訊地址end-->
      <!--現居電話start-->
      <div class="item-group-20">
        <div class="item-group-8">
          <div class="item-group-landscape">
            <div class="heading-h6">現居電話</div>
            <Checkbox
              style="margin-left: auto"
              v-model="selectedOptions2"
              :options="checkboxItems2"
              @update:modelValue="handleSelectedCheckbox1"
            />
          </div>
          <div class="item-group-landscape">
            <FieldInput
              style="width: 25%"
              placeholder="區碼"
              v-model="personalData.currentZip"
              maxLength="4"
              inputmode="numeric"
              @input="transNumber('currentZip')"
            />
            <FieldInput
              style="width: 75%"
              placeholder="電話號碼"
              v-model="personalData.currentTel"
              maxLength="12"
              inputmode="numeric"
              @input="transNumber('currentTel')"
            />
          </div>
        </div>
      </div>
      <!--現居電話end-->
    </div>
    <!-- Buttons -->
    <div class="item-group-16" v-if="!isFormConfirmPage">
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">下一步</Button>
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
  watchEffect,
  nextTick,
} from "vue";
import { useRouter } from "vue-router";
import { previousRoute } from "@/router";
import Button from "@/components/Button.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";
import FieldInput from "@/components/FieldInput.vue";
import Checkbox from "@/components/Checkbox.vue";
import Dropdown from "@/components/Dropdown.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import esrvService from "@/apis/esrv.js";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { concatAddress } from "@/utils/addressUtils";
import { convertToADDateString } from "@/utils/dateUtils";
import { upJsonFormat } from "@/utils/commonUtils";
import { scrollToFirstError } from "@/utils/validation";
import { formatNumber } from "@/utils/formatUtils";

const router = useRouter();
const userInfoStore = useUserInfoStore();
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const faceMeInfo = computed(() => userInfoStore.faceMeInfo);
const {
  setBirthPlaceList,
  setIssuingCityList,
  updateJobCategoriesList,
  updateJobCategoryList,
  getYearList,
  getMonthList,
  getDateDayList,
  getIdCardStatusList,
  getIssuingCityList,
  getEducationList,
  getCityChList,
  getTownList,
} = useConstantsStore();

const initialized = ref(false);

const isFormConfirmPage = computed(
  () => previousRoute.name === "CreditLoanApply_DataInput4"
);

const rocBirthday = ref(null);
const registeredTownList = ref([]);
const mailingTownList = ref([]);
const dropdownOptionsDays = reactive({
  birth: [],
  registration: [],
});
const selectedOptions1 = ref([]);
const selectedOptions2 = ref([]);
const checkboxItems = ref([
  {
    key: "sameAddr",
    text: "同戶籍地",
    disabled: false,
    error: false,
  },
]);
const checkboxItems2 = ref([
  {
    key: "samePhone",
    text: "同戶籍電話",
    disabled: false,
    error: false,
  },
]);

// 轉成數字
const transNumber = (type) => {
  personalData.value[type] = formatNumber(personalData.value[type]);
};

const isContactSameHousehold = computed(() => {
  return personalData.value.contactSameHousehold;
});

watchEffect(() => {
  function contactNoSame() {
    personalData.value.contactNo = personalData.value.householdNo;
  }
  function contactAddrCitySame() {
    personalData.value.contactAddrCity = personalData.value.householdAddrCity;
    personalData.value.contactAddrRegion = null;
  }
  function contactAddrRegionSame() {
    personalData.value.contactAddrRegion =
      personalData.value.householdAddrRegion;
  }
  function contactAddrOtherSame() {
    personalData.value.contactAddrOther = personalData.value.householdAddrOther;
  }
  if (isContactSameHousehold.value && initialized.value) {
    if (typeof personalData.value.householdNo === "string") contactNoSame();
    if (personalData.value.householdAddrCity) contactAddrCitySame();
    if (personalData.value.householdAddrRegion) contactAddrRegionSame();
    if (typeof personalData.value.householdAddrOther === "string")
      contactAddrOtherSame();
  }
});

const handleSelectedCheckbox = (checkbox) => {
  personalData.value.contactSameHousehold = checkbox.length > 0;
  // 通訊地址和戶籍地址一樣
  if (personalData.value.contactSameHousehold) {
    // 通訊郵遞區號
    personalData.value.contactNo = personalData.value.householdNo;
    // 通訊地址-城市
    personalData.value.contactAddrCity = personalData.value.householdAddrCity;
    // 通訊地址-區域
    personalData.value.contactAddrRegion =
      personalData.value.householdAddrRegion;
    // 通訊地址-其他
    personalData.value.contactAddrOther = personalData.value.householdAddrOther;
  } else {
    // 通訊地址相關還原未填未選狀態
    // 待確認是否清除資料
    // personalData.value.contactNo = "";
    // personalData.value.contactAddrCity = "";
    // personalData.value.contactAddrRegion = "";
    // personalData.value.contactAddrOther = "";
  }
};

const handleSelectedCheckbox1 = (checkbox) => {
  personalData.value.phoneSame = checkbox.length > 0;
  //通訊電話和戶籍電話一樣
  if (personalData.value.phoneSame) {
    //區碼
    personalData.value.currentZip = personalData.value.householdZip;
    //電話號碼
    personalData.value.currentTel = personalData.value.householdTel;
  } else {
    //通訊電話相關還原未填未選狀態
    personalData.value.currentZip = "";
    personalData.value.currentTel = "";
  }
};

const updateDays = (type) => {
  let year = personalData.value[`${type}Year`].value;
  let month = personalData.value[`${type}Month`].value;

  if (!year || !month) {
    dropdownOptionsDays[type] = [];
    return;
  }

  // 轉換年份為西元年
  year = parseInt(year) + 1911;
  month = parseInt(month);

  dropdownOptionsDays[type] = getDateDayList(year, month);

  // 確保選擇的日期仍然有效
  const currentDay = personalData.value[`${type}Day`].value;
  if (currentDay) {
    const dayNumber = parseInt(currentDay);
    if (dayNumber > dropdownOptionsDays[type].length) {
      personalData.value[`${type}Day`] = "";
    }
  }
};

const updateRegisteredTownList = (item) => {
  userInfoStore.personalData.householdNo = null;
  userInfoStore.personalData.householdAddrRegion = null;
  registeredTownList.value = getTownList(item.value);
};

// 篩選地區列表
const filterTownList = computed(() => {
  const cityCode = personalData.value?.householdAddrCity?.value;
  if (cityCode) {
    return getTownList(cityCode);
  }
  return [];
});

const updateRegisteredZipCode = (item) => {
  userInfoStore.personalData.householdNo = item.value;
};

const updateMailingTownList = (item) => {
  if (initialized.value) {
    userInfoStore.personalData.contactNo = null;
    userInfoStore.personalData.contactAddrRegion = null;
  }
  mailingTownList.value = getTownList(item.value);
  errors.value.contactAddrRegion.type = "default";
};

// 篩選地區列表
const filterContactTownList = computed(() => {
  const cityCode = personalData.value?.contactAddrCity?.value;
  if (cityCode) {
    return getTownList(cityCode);
  }
  return [];
});

const updateMailingTownZipCode = (item) => {
  userInfoStore.personalData.contactNo = item.value;
};

// toggleGroupList
const toggleGroupList = {
  romanNameFlag: [
    { value: "Y", label: "是" },
    { value: "N", label: "否" },
  ],
  gender: [
    { value: "M", label: "男" },
    { value: "F", label: "女" },
  ],
  marriage: [
    { value: "2", label: "已婚" },
    { value: "1", label: "未婚" },
  ],
};

const mailingDisable = () => {
  if (userInfoStore.personalData.contactSameHousehold === true) {
    return;
  }
};

const errors = ref({
  romanNameFlag: { type: "default", message: "" },
  romanName: { type: "default", message: "" },
  // birthPlace: { type: "default", message: "" },
  issueYear: { type: "default", message: "" },
  issueMonth: { type: "default", message: "" },
  issueDay: { type: "default", message: "" },

  issueDate: { type: false, message: "" },

  issuePlace: { type: "default", message: "" },
  cardStatus: { type: "default", message: "" },
  gender: { type: "default", message: "" },
  marriage: { type: "default", message: "" },
  education: { type: "default", message: "" },

  householdNo: { type: "default", message: "" },
  householdAddrCity: { type: "default", message: "" },
  householdAddrRegion: { type: "default", message: "" },
  householdAddrOther: { type: "default", message: "" },
  householdAddr: { type: false, message: "" },

  contactNo: { type: "default", message: "" },
  contactAddrCity: { type: "default", message: "" },
  contactAddrRegion: { type: "default", message: "" },
  contactAddrOther: { type: "default", message: "" },
  contactAddr: { type: false, message: "" },
});

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    // { name: "birthPlace", field: userInfoStore.personalData.birthPlace },
    { name: "romanNameFlag", field: userInfoStore.personalData.romanNameFlag },
    { name: "issueYear", field: userInfoStore.personalData.issueYear },
    { name: "issueMonth", field: userInfoStore.personalData.issueMonth },
    { name: "issueDay", field: userInfoStore.personalData.issueDay },
    { name: "issuePlace", field: userInfoStore.personalData.issuePlace },
    { name: "cardStatus", field: userInfoStore.personalData.cardStatus },
    { name: "gender", field: userInfoStore.personalData.gender },
    { name: "marriage", field: userInfoStore.personalData.marriage },
    { name: "education", field: userInfoStore.personalData.education },
    { name: "householdNo", field: userInfoStore.personalData.householdNo },
    {
      name: "householdAddrCity",
      field: userInfoStore.personalData.householdAddrCity,
    },
    {
      name: "householdAddrRegion",
      field: userInfoStore.personalData.householdAddrRegion,
    },
    {
      name: "householdAddrOther",
      field: userInfoStore.personalData.householdAddrOther,
    },
    { name: "contactNo", field: userInfoStore.personalData.contactNo },
    {
      name: "contactAddrCity",
      field: userInfoStore.personalData.contactAddrCity,
    },
    {
      name: "contactAddrRegion",
      field: userInfoStore.personalData.contactAddrRegion,
    },
    {
      name: "contactAddrOther",
      field: userInfoStore.personalData.contactAddrOther,
    },
  ];

  if (userInfoStore.personalData.romanNameFlag === "Y") {
    requiredFields.push({
      name: "romanName",
      field: userInfoStore.personalData.romanName,
    });
  }

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

/** 下一步的資料驗證  */
const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

/** 欄位空值提示文字 */
const nullMessage = (item) => {
  switch (item) {
    case "romanNameFlag":
      errors.value[item].message = "請確認是否具原住民身分";
      break;
    case "romanName":
      errors.value[item].message = "請輸入英文姓名";
      break;
    // case "birthPlace":
    //   errors.value[item].message = "請選擇出生地";
    //   break;
    case "issueYear":
      errors.value.issueDate.type = true;
      errors.value.issueDate.message = "請選擇發證日期";
      break;
    case "issueMonth":
      errors.value.issueDate.type = true;
      errors.value.issueDate.message = "請選擇發證日期";
      break;
    case "issueDay":
      errors.value.issueDate.type = true;
      errors.value.issueDate.message = "請選擇發證日期";
      break;
    case "issuePlace":
      errors.value[item].message = "請選擇發證地點";
      break;
    case "cardStatus":
      errors.value[item].message = "請選擇補換發狀態";
      break;
    case "gender":
      errors.value[item].message = "請選擇性別";
      break;
    case "marriage":
      errors.value[item].message = "請選擇婚姻狀況";
      break;
    case "education":
      errors.value[item].message = "請選擇最高學歷";
      break;
    case "householdNo":
      errors.value.householdAddr.type = true;
      errors.value.householdAddr.message = "請輸入戶籍地址";
      break;
    case "householdAddrCity":
      errors.value.householdAddr.type = true;
      errors.value.householdAddr.message = "請輸入戶籍地址";
      break;
    case "householdAddrRegion":
      errors.value.householdAddr.type = true;
      errors.value.householdAddr.message = "請輸入戶籍地址";
      break;
    case "householdAddrOther":
      errors.value.householdAddr.type = true;
      errors.value.householdAddr.message = "請輸入戶籍地址";
      break;
    case "contactNo":
      errors.value.contactAddr.type = true;
      errors.value.contactAddr.message = "請輸入通訊地址";
      break;
    case "contactAddrCity":
      errors.value.contactAddr.type = true;
      errors.value.contactAddr.message = "請輸入通訊地址";
      break;
    case "contactAddrRegion":
      errors.value.contactAddr.type = true;
      errors.value.contactAddr.message = "請輸入通訊地址";
      break;
    case "contactAddrOther":
      errors.value.contactAddr.type = true;
      errors.value.contactAddr.message = "請輸入通訊地址";
      break;
    default:
      break;
  }
};

watch(
  () => [personalData.value.issueYear, personalData.value.issueMonth],
  () => updateDays("issue")
);

watch(
  () => [userInfoStore.personalData.romanNameFlag],
  () => validation("romanNameFlag")
);
watch(
  () => [userInfoStore.personalData.romanName],
  () => validation("romanName")
);
// watch(() => [userInfoStore.personalData.birthPlace], () => validation("birthPlace"));
watch(
  () => [userInfoStore.personalData.issueYear],
  () => validation("issueYear")
);
watch(
  () => [userInfoStore.personalData.issueMonth],
  () => validation("issueMonth")
);
watch(
  () => [userInfoStore.personalData.issueDay],
  () => validation("issueDay")
);
watch(
  () => [userInfoStore.personalData.issuePlace],
  () => validation("issuePlace")
);
watch(
  () => [userInfoStore.personalData.cardStatus],
  () => validation("cardStatus")
);
watch(
  () => [userInfoStore.personalData.gender],
  () => validation("gender")
);
watch(
  () => [userInfoStore.personalData.marriage],
  () => validation("marriage")
);
watch(
  () => [userInfoStore.personalData.education],
  () => validation("education")
);
watch(
  () => [userInfoStore.personalData.householdNo],
  () => validation("householdNo")
);
watch(
  () => [userInfoStore.personalData.householdAddrCity],
  () => validation("householdAddrCity")
);
watch(
  () => [userInfoStore.personalData.householdAddrRegion],
  () => validation("householdAddrRegion")
);
watch(
  () => [userInfoStore.personalData.householdAddrOther],
  () => validation("householdAddrOther")
);
watch(
  () => [userInfoStore.personalData.contactNo],
  () => validation("contactNo")
);
watch(
  () => [userInfoStore.personalData.contactAddrCity],
  () => validation("contactAddrCity")
);
watch(
  () => [userInfoStore.personalData.contactAddrRegion],
  () => validation("contactAddrRegion")
);
watch(
  () => [userInfoStore.personalData.contactAddrOther],
  () => validation("contactAddrOther")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  if (userInfoStore.personalData[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
    if (
      errors.value.issueYear.type != "error" &&
      errors.value.issueMonth.type != "error" &&
      errors.value.issueDay.type != "error"
    ) {
      errors.value.issueDate.type = false;
    }
    if (
      errors.value.householdNo.type != "error" &&
      errors.value.householdAddrCity.type != "error" &&
      errors.value.householdAddrRegion.type != "error" &&
      errors.value.householdAddrOther.type != "error"
    ) {
      errors.value.householdAddr.type = false;
    }
    if (
      errors.value.contactNo.type != "error" &&
      errors.value.contactAddrCity.type != "error" &&
      errors.value.contactAddrRegion.type != "error" &&
      errors.value.contactAddrOther.type != "error"
    ) {
      errors.value.contactAddr.type = false;
    }
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

// 取列表-元氣貸
const getOptionListGenki = async () => {
  try {
    const response = await esrvService.getOptionListGenki();
    if (response.status === 200 && response.body) {
      Object.keys(response.body).forEach((key) => {
        switch (key) {
          case "birthplace": // 出生地
            setBirthPlaceList(
              upJsonFormat(response.body["birthplace"], "key", "value")
            );
            break;
          case "jobtitle": // 職務類別
            updateJobCategoryList(
              upJsonFormat(response.body["jobtitle"], "value", "name")
            );
            break;
          case "occupationcategory": // 職業類別
            updateJobCategoriesList(
              upJsonFormat(response.body["occupationcategory"], "value", "name")
            );
            break;
          case "idissuecity": // 身分證發證地點
            setIssuingCityList(
              upJsonFormat(response.body["idissuecity"], "key", "value")
            );
            break;
          default:
            break;
        }
      });
    }
  } catch (error) {
    console.error(error);
  }
};

const nextStep = async () => {
  if (!validateInputs()) {
    await nextTick();
    scrollToFirstError();
    return;
  } else {
    userInfoStore.personalData.householdAddr = concatAddress(
      userInfoStore.personalData.householdAddrCity.label,
      userInfoStore.personalData.householdAddrRegion.label,
      "",
      "",
      "",
      userInfoStore.personalData.householdAddrOther
    );
    if (userInfoStore.personalData.contactSameHousehold) {
      userInfoStore.personalData.contactAddr =
        userInfoStore.personalData.householdAddr;
      userInfoStore.personalData.contactAddrOther =
        userInfoStore.personalData.householdAddrOther;
    } else {
      userInfoStore.personalData.contactAddr = concatAddress(
        userInfoStore.personalData.contactAddrCity.label,
        userInfoStore.personalData.contactAddrRegion.label,
        "",
        "",
        "",
        userInfoStore.personalData.contactAddrOther
      );
    }
    userInfoStore.personalData.issueDate = convertToADDateString(
      userInfoStore.personalData.issueYear.value,
      userInfoStore.personalData.issueMonth.value,
      userInfoStore.personalData.issueDay.value
    );

    if (!isFormConfirmPage.value) {
      router.push({ name: "CreditLoanApply_DataInput3" });
    } else {
      router.push({ name: "CreditLoanApply_DataInput4" });
    }
  }
};

onMounted(async () => {
  // 取列表-元氣貸
  await getOptionListGenki();

  // 組民國生日年月日
  rocBirthday.value = custInfo.value.birthday.replace(
    /(\d{4})-(\d{2})-(\d{2})/,
    (_, year, month, day) =>
      `民國${parseInt(year, 10) - 1911}年${parseInt(month, 10)}月${parseInt(
        day,
        10
      )}日`
  );

  if (personalData.value.contactSameHousehold) {
    selectedOptions1.value = [
      ...selectedOptions1.value,
      checkboxItems.value[0],
    ];
  }
  if (personalData.value.phoneSame) {
    selectedOptions2.value = [
      ...selectedOptions2.value,
      checkboxItems2.value[0],
    ];
  }

  // 預設選中 FaceMe發證日期 並判斷個人資料已存在不帶入 FaceMe 資料
  if (faceMeInfo.value.issueDate && !personalData.value.issueDate) {
    const [, issueYear, issueMonth, issueDay] =
      faceMeInfo.value.issueDate.match(/民國(\d+)年(\d+)月(\d+)日/);
    if (issueYear) {
      personalData.value.issueYear = getYearList().find(
        (item) => item.value === issueYear
      );
    }
    if (issueMonth) {
      personalData.value.issueMonth = getMonthList().find(
        (item) => item.value === issueMonth
      );
    }
    if (personalData.value.issueYear && personalData.value.issueMonth) {
      updateDays("issue");
      if (issueDay) {
        personalData.value.issueDay = dropdownOptionsDays.issue.find(
          (item) => item.value === issueDay
        );
      }
    }
  }
  // 預設選中 FaceMe發證地點 並判斷個人資料已存在不帶入 FaceMe 資料
  if (faceMeInfo.value.issuePlace && !personalData.value.issuePlace) {
    personalData.value.issuePlace = getIssuingCityList().find(
      (item) => item.label === faceMeInfo.value.issuePlace
    );
  }
  // 預設選中 FaceMe補換發狀態 並判斷個人資料已存在不帶入 FaceMe 資料
  if (faceMeInfo.value.cardStatus && !personalData.value.cardStatus) {
    personalData.value.cardStatus = getIdCardStatusList().find(
      (item) => item.label === faceMeInfo.value.cardStatus
    );
  }
  // 預設選中 CIF學歷
  if (custInfo.value.educationLevel && !personalData.value.education) {
    personalData.value.education =
      getEducationList().find(
        (item) => item.value === custInfo.value.educationLevel.slice(1)
      ) || "";
  }
  // 預設選中 FaceMe戶籍地址-縣市 並判斷個人資料已存在不帶入 FaceMe 資料
  if (
    faceMeInfo.value.householdAddrCity &&
    !personalData.value.householdAddrCity
  ) {
    personalData.value.householdAddrCity = getCityChList().find(
      (item) => item.label === faceMeInfo.value.householdAddrCity
    );
    if (personalData.value.householdAddrCity) {
      updateRegisteredTownList(personalData.value.householdAddrCity);
    }
  }
  // 預設選中 FaceMe戶籍地址-區域 並判斷個人資料已存在不帶入 FaceMe 資料
  if (
    faceMeInfo.value.householdAddrRegion &&
    !personalData.value.householdAddrRegion
  ) {
    personalData.value.householdAddrRegion = registeredTownList.value.find(
      (item) => item.label === faceMeInfo.value.householdAddrRegion
    );
    if (personalData.value.householdAddrRegion) {
      updateRegisteredZipCode(personalData.value.householdAddrRegion);
    }
  }

  // 兩種方法取區域列表
  function getCIFRegionData(cifRegion) {
    let region = null;
    // let raw = cifRegion;
    // if (cifRegion === '台西鄉') {
    //   raw = cifRegion.replace(/^台/, '臺');
    // }
    if (cifRegion) {
      if (mailingTownList.value?.length) {
        region = mailingTownList.value.find((item) => item.label === cifRegion);
      } else {
        const countryCode = personalData.value?.contactAddrCity?.value;
        if (countryCode)
          region = getTownList(countryCode).find(
            (item) => item.label === cifRegion
          );
      }
    }
    return region;
  }

  // 預設選中 CIF通訊地址 並判斷個人資料已存在不帶入 CIF 資料
  if (custInfo.value.contactAddr) {
    const contactAddr = custInfo.value.contactAddr;
    const contactAddrCity = contactAddr.slice(0, 3);
    const contactAddrRegion = contactAddr.slice(3, 6);
    const contactAddrOther = contactAddr.slice(6);
    // 初始化通訊縣市
    if (contactAddrCity && !personalData.value.contactAddrCity) {
      // 預先 normalize 縣市名稱
      const raw = contactAddrCity.replace(/^台/, "臺");
      personalData.value.contactAddrCity =
        getCityChList().find((item) => item.label === raw) || "";
      if (personalData.value.contactAddrCity) {
        updateMailingTownList(personalData.value.contactAddrCity);
      }
    }
    // 初始化通訊區域
    if (contactAddrRegion && !personalData.value.contactAddrRegion) {
      personalData.value.contactAddrRegion =
        getCIFRegionData(contactAddrRegion);
      if (personalData.value.contactAddrRegion) {
        updateMailingTownZipCode(personalData.value.contactAddrRegion);
      } else {
        // 補上沒 CIF 區域預設訊息
        personalData.value.contactAddrRegion = {
          value: "",
          label: "請先選擇縣市",
        };
      }
    }
    // 初始化完整通訊地址
    if (
      personalData.value.contactAddrCity &&
      personalData.value.contactAddrRegion &&
      !personalData.value.contactAddrOther
    ) {
      personalData.value.contactAddrOther = contactAddrOther;
    }
  }

  initialized.value = true;
});
</script>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.left {
  color: #005bac;
  font-size: 16px;
}

.right {
  font-size: 16px;
}

.color-red {
  color: var(--error-color);
}
</style>
