<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">職業及收入資料</div>
    </div>
    <div class="item-group-20">
      <FieldInput
        title="公司名稱"
        placeholder="請輸入最多20個中文字或40個英文字元"
        :isRequiredTitle="true"
        :type="errors.company.type"
        :message="errors.company.message"
        v-model="employmentInformation.company"
        @input="handleCompanyInput"
      />
      <FieldInput
        title="公司統編"
        placeholder="請輸入"
        v-model="employmentInformation.companyId"
        maxLength="8"
        inputmode="numeric"
        @input="transNumber('companyId')"
      />
      <Dropdown
        title="行業類別"
        placeholder="請選擇行業類別"
        :isRequiredTitle="true"
        :options="getJobCategoriesList()"
        :type="errors.industryCode.type"
        :message="errors.industryCode.message"
        v-model="employmentInformation.industryCode"
      />
      <Dropdown
        title="職務類別"
        placeholder="請選擇職務類別"
        :isRequiredTitle="true"
        :options="getJobCategoryList()"
        :type="errors.jobType.type"
        :message="errors.jobType.message"
        v-model="employmentInformation.jobType"
      />
      <div class="item-group-8">
        <Dropdown
          title="公司地址"
          placeholder="請選擇縣市"
          :isRequiredTitle="true"
          :options="getCityList()"
          @update:modelValue="updateTownList"
          :type="errors.companyAddrCity.type"
          v-model="employmentInformation.companyAddrCity"
        />
        <!-- 改用 computed filter 篩選區域 -->
        <Dropdown
          placeholder="請選擇區域"
          :options="filterTownList"
          :type="errors.companyAddrRegion.type"
          @update:modelValue="updateRegisteredZipCode"
          v-model="employmentInformation.companyAddrRegion"
        />
        <FieldInput
          placeholder="請填寫輸入公司地址"
          :isRequiredTitle="true"
          :type="errors.companyAddrOther.type"
          v-model="employmentInformation.companyAddrOther"
          maxLength="23"
        />
        <ErrorMessage
          v-if="errors.companyAddr.type"
          :message="errors.companyAddr.message"
        />
      </div>
      <div class="item-group-8">
        <div class="heading-h6">公司電話 <span class="color-red">*</span></div>
        <div class="item-group-landscape">
          <!-- 預設清空公司電話 employmentInformation.companyZip -->
          <FieldInput
            style="width: 25%"
            placeholder="區碼"
            :type="errors.companyZip.type"
            :message="errors.companyZip.message"
            v-model="employmentInformation.companyZip"
            maxLength="4"
            inputmode="numeric"
            @input="transNumber('companyZip')"
          />
          <!-- 預設清空公司電話 employmentInformation.companyTel -->
          <FieldInput
            style="width: 75%"
            placeholder="電話號碼"
            :type="errors.companyTel.type"
            :message="errors.companyTel.message"
            v-model="employmentInformation.companyTel"
            maxLength="12"
            inputmode="numeric"
            @input="transNumber('companyTel')"
          />
        </div>
        <FieldInput
          placeholder="分機"
          v-model="employmentInformation.companyExt"
          maxLength="5"
          inputmode="numeric"
          @input="transNumber('companyExt')"
        />
      </div>
      <FieldInput
        title="職稱"
        placeholder="請輸入"
        :isRequiredTitle="true"
        :type="errors.jobTitle.type"
        :message="errors.jobTitle.message"
        v-model="employmentInformation.jobTitle"
        maxLength="20"
      />
      <div class="item-group-8">
        <div class="heading-h6">到職日 <span class="color-red">*</span></div>
        <div class="item-group-landscape">
          <Dropdown
            placeholder="請選擇民國年"
            :options="getYearList()"
            v-model="employmentInformation.arrivalDateYear"
            :type="errors.arrivalDateYear.type"
            :message="errors.arrivalDateYear.jobTitle"
          />
          <Dropdown
            placeholder="請選擇月份"
            :options="getMonthList()"
            v-model="employmentInformation.arrivalDateMonth"
            :type="errors.arrivalDateMonth.type"
            :message="errors.arrivalDateMonth.jobTitle"
          />
        </div>
      </div>
      <div class="item-group-8">
        <Dropdown
          title="雇用型態"
          placeholder="請選擇雇用型態"
          :isRequiredTitle="true"
          :options="getEmploymentTypeList()"
          :type="errors.employeeType.type"
          :message="errors.employeeType.message"
          v-model="employmentInformation.employeeType"
        />
      </div>
      <div class="item-group-8">
        <FieldInput
          title="月收入金額"
          placeholder="NT$"
          suffix="元整"
          :isRequiredTitle="true"
          :type="errors.monthIncome.type"
          :message="errors.monthIncome.message"
          v-model="employmentInformation.monthIncome"
          maxLength="9"
          inputmode="numeric"
          @input="transNumber('monthIncome')"
        />
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="!isFormConfirmPage">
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
import { computed, ref, watch, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";
import { previousRoute } from "@/router";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { concatAddress } from "@/utils/addressUtils";
import { convertROCtoADYear } from "@/utils/dateUtils";
import { scrollToFirstError } from "@/utils/validation";
import { formatCompanyName } from "@/utils/formatUtils";
import { formatNumber } from "@/utils/formatUtils";

const router = useRouter();

const {
  getYearList,
  getMonthList,
  getJobCategoriesList,
  getJobCategoryList,
  getCityList,
  getTownList,
  getEmploymentTypeList,
} = useConstantsStore();
const userInfoStore = useUserInfoStore();

const custInfo = userInfoStore.custInfo;

const employmentInformation = userInfoStore.employmentInformation;
const isFormConfirmPage = computed(
  () => previousRoute.name === "CreditLoanApply_DataInput4"
);

const showData = ref({
  townList: [],
});

const updateTownList = (item) => {
  const currentCity = employmentInformation.companyAddrCity;
  if (JSON.stringify(currentCity) !== JSON.stringify(item)) {
    employmentInformation.district = ""; // 暫時沒了解這個參數用意
    showData.value.townList = getTownList(item.value);
    employmentInformation.companyAddrRegion = "";
  }
};

const handleCompanyInput = (e) => {
  const rawValue = e.target.value;
  const formatted = formatCompanyName(rawValue);
  employmentInformation.company = formatted;
};

const transNumber = (type) => {
  employmentInformation[type] = formatNumber(employmentInformation[type]);
};

// 篩選地區列表
const filterTownList = computed(() => {
  const cityCode = employmentInformation?.companyAddrCity?.value;
  if (cityCode) {
    return getTownList(cityCode);
  }
  return [];
});

const updateRegisteredZipCode = (item) => {
  employmentInformation.companyNo = item.value;
};

const errors = ref({
  company: { type: "default", message: "" },
  industryCode: { type: "default", message: "" },
  jobType: { type: "default", message: "" },
  companyAddrCity: { type: "default", message: "" },
  companyAddrRegion: { type: "default", message: "" },
  companyAddrOther: { type: "default", message: "" },
  companyAddr: { type: false, message: "" },
  companyZip: { type: "default", message: "" },
  companyTel: { type: "default", message: "" },
  jobTitle: { type: "default", message: "" },
  arrivalDateYear: { type: "default", message: "" },
  arrivalDateMonth: { type: "default", message: "" },
  employeeType: { type: "default", message: "" },
  monthIncome: { type: "default", message: "" },
});

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    { name: "company", field: employmentInformation.company },
    {
      name: "industryCode",
      field: employmentInformation.industryCode,
    },
    { name: "jobType", field: employmentInformation.jobType },
    {
      name: "companyAddrCity",
      field: employmentInformation.companyAddrCity,
    },
    {
      name: "companyAddrRegion",
      field: employmentInformation.companyAddrRegion,
    },
    {
      name: "companyAddrOther",
      field: employmentInformation.companyAddrOther,
    },
    { name: "companyZip", field: employmentInformation.companyZip },
    {
      name: "companyTel",
      field: employmentInformation.companyTel,
    },
    { name: "jobTitle", field: employmentInformation.jobTitle },
    {
      name: "arrivalDateYear",
      field: employmentInformation.arrivalDateYear,
    },
    {
      name: "arrivalDateMonth",
      field: employmentInformation.arrivalDateMonth,
    },
    {
      name: "employeeType",
      field: employmentInformation.employeeType,
    },
    {
      name: "monthIncome",
      field: employmentInformation.monthIncome,
    },
  ];

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_DataInput2" });
};

/** 下一步的資料驗證  */
const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
      if (
        errors.value.companyAddrCity.type != "error" &&
        errors.value.companyAddrRegion.type != "error" &&
        errors.value.companyAddrOther.type != "error"
      ) {
        errors.value.companyAddr.type = false;
      }
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

/** 欄位空值提示文字 */
const nullMessage = (item) => {
  switch (item) {
    case "company":
      errors.value[item].message = "請輸入公司名稱";
      break;
    case "industryCode":
      errors.value[item].message = "請輸入行業類別";
      break;
    case "jobType":
      errors.value[item].message = "請輸入職務類別";
      break;
    case "companyAddrCity":
      errors.value.companyAddr.type = true;
      errors.value.companyAddr.message = "請輸入公司地址";
      break;
    case "companyAddrRegion":
      errors.value.companyAddr.type = true;
      errors.value.companyAddr.message = "請輸入公司地址";
      break;
    case "companyAddrOther":
      errors.value.companyAddr.type = true;
      errors.value.companyAddr.message = "請輸入公司地址";
      break;
    case "companyZip":
      errors.value[item].message = "請輸入區碼";
      break;
    case "companyTel":
      errors.value[item].message = "請輸入電話";
      break;
    case "jobTitle":
      errors.value[item].message = "請輸入職稱";
      break;
    case "arrivalDateYear":
      errors.value[item].message = "請選擇到職年";
      break;
    case "arrivalDateMonth":
      errors.value[item].message = "請選擇到職月";
      break;
    case "employeeType":
      errors.value[item].message = "請選擇雇用型態";
      break;
    case "monthIncome":
      errors.value[item].message = "請輸入月收入金額";
      break;
    default:
      break;
  }
};

watch(
  () => [employmentInformation.company],
  () => validation("company")
);
watch(
  () => [employmentInformation.industryCode],
  () => validation("industryCode")
);
watch(
  () => [employmentInformation.jobType],
  () => validation("jobType")
);
watch(
  () => [employmentInformation.companyAddrCity],
  () => validation("companyAddrCity")
);
watch(
  () => [employmentInformation.companyAddrRegion],
  () => validation("companyAddrRegion")
);
watch(
  () => [employmentInformation.companyAddrOther],
  () => validation("companyAddrOther")
);
watch(
  () => [employmentInformation.companyZip],
  () => validation("companyZip")
);
watch(
  () => [employmentInformation.companyTel],
  () => validation("companyTel")
);
watch(
  () => [employmentInformation.jobTitle],
  () => validation("jobTitle")
);
watch(
  () => [employmentInformation.arrivalDateYear],
  () => validation("arrivalDateYear")
);
watch(
  () => [employmentInformation.arrivalDateMonth],
  () => validation("arrivalDateMonth")
);
watch(
  () => [employmentInformation.employeeType],
  () => validation("employeeType")
);
watch(
  () => [employmentInformation.monthIncome],
  () => validation("monthIncome")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  function validFn() {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  }
  function inValidFn() {
    errors.value[item].type = "error";
    nullMessage(item);
  }
  switch (item) {
    case "companyZip": {
      if (employmentInformation.companyZip) {
        validFn();
      } else {
        inValidFn();
      }
      break;
    }
    case "companyTel": {
      if (employmentInformation.companyTel) {
        validFn();
      } else {
        inValidFn();
      }
      break;
    }

    default: {
      if (employmentInformation[item]) {
        validFn();
        if (
          errors.value.companyAddrCity.type != "error" &&
          errors.value.companyAddrRegion.type != "error" &&
          errors.value.companyAddrOther.type != "error"
        ) {
          errors.value.companyAddr.type = false;
        }
      } else {
        inValidFn();
      }
      break;
    }
  }
};

const nextStep = async () => {
  if (!validateInputs()) {
    await nextTick();
    scrollToFirstError();
  } else {
    // 公司地址
    employmentInformation.companyAddr = concatAddress(
      employmentInformation.companyAddrCity.label,
      employmentInformation.companyAddrRegion.label,
      "",
      "",
      "",
      employmentInformation.companyAddrOther
    );
    // 到職日
    employmentInformation.arrivalDate = `${convertROCtoADYear(
      employmentInformation.arrivalDateYear.value
    )}${String(employmentInformation.arrivalDateMonth.value).padStart(2, "0")}`;

    if (!isFormConfirmPage.value) {
      // 如果貸款金額超過 200 萬要先填寫同一關係人資料表
      if (
        userInfoStore.applyDetails.debtdollar > 200 &&
        userInfoStore.personalData.relationFlag
      ) {
        router.push({ name: "CreditLoanApply_DataInput6" });
      } else {
        router.push({ name: "CreditLoanApply_DataInput4" });
      }
    } else {
      router.push({ name: "CreditLoanApply_DataInput4" });
    }
  }
};

onMounted(() => {
  // 預設選中 CIF行業類別
  if (custInfo.companySize && !employmentInformation.industryCode) {
    employmentInformation.industryCode =
      getJobCategoriesList().find(
        (item) => item.value === custInfo.companySize
      ) || "";
  }
  // 預設選中 CIF職務類別
  if (custInfo.dutyType && !employmentInformation.jobType) {
    employmentInformation.jobType =
      getJobCategoryList().find((item) => item.value === custInfo.dutyType) ||
      "";
  }
});
</script>
<style scoped>
.color-red {
  color: var(--error-color);
}
</style>
