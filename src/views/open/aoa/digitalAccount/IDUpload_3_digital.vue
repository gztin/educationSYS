<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">上傳你的證件</div>
      </div>
      <div class="heading-h5">請核對影像辨識結果是否正確</div>
      <img
        v-if="userInfo.idCardPhoto1"
        :src="userInfo.idCardPhoto1"
        alt="捕捉到的照片"
      />
      <div class="item-group-20">
        <div>
          <div class="heading-h6">身分證字號</div>
          <div class="paragraph-body1-EN">{{ userInfo.personalId }}</div>
        </div>
        <div class="item-group-8">
          <Dropdown
            title="出生年月日"
            placeholder="請選擇民國年"
            :type="errors.birthYear.type"
            :options="getYearList()"
            v-model="userInfo.birthYear"
            @change="updateDays('birth')"
          />
          <div class="item-group-landscape">
            <Dropdown
              placeholder="請選擇月份"
              :type="errors.birthMonth.type"
              :options="getMonthList()"
              v-model="userInfo.birthMonth"
              @change="updateDays('birth')"
            />
            <Dropdown
              placeholder="請選擇日期"
              :type="errors.birthDay.type"
              :options="dropdownOptionsDays.birth"
              v-model="userInfo.birthDay"
            />
          </div>
        </div>
        <FieldInput
          title="中文姓名"
          placeholder="請輸入中文姓名"
          :type="errors.personalName.type"
          :message="errors.personalName.message"
          v-model="userInfo.personalName"
          maxLength="20"
        />
        <div class="item-group-8">
          <Dropdown
            title="發證日期"
            placeholder="請選擇民國年"
            :type="errors.registrationYear.type"
            :options="getYearList()"
            v-model="userInfo.registrationYear"
            @change="updateDays('registration')"
          />
          <div class="item-group-landscape">
            <Dropdown
              placeholder="請選擇月份"
              :type="errors.registrationMonth.type"
              :options="getMonthList()"
              v-model="userInfo.registrationMonth"
              @change="updateDays('registration')"
            />
            <Dropdown
              placeholder="請選擇日期"
              :type="errors.registrationDay.type"
              :options="dropdownOptionsDays.registration"
              v-model="userInfo.registrationDay"
            />
          </div>
        </div>
        <div>
          <div class="item-group-landscape">
            <Dropdown
              title="發證地點"
              placeholder="請選擇地點"
              :type="errors.registrationPlace.type"
              :message="errors.registrationPlace.message"
              :options="getIssuingCityList()"
              v-model="userInfo.registrationPlace"
            />
            <Dropdown
              title="補換發狀態"
              placeholder="請選擇狀態"
              :type="errors.idStatus.type"
              :message="errors.idStatus.message"
              :options="getIdCardStatusList()"
              v-model="userInfo.idStatus"
            />
          </div>
        </div>
      </div>
    </div>
    <div class="item-group-16">
      <div class="paragraph-body1" style="color: var(--highlight-color)">
        請確認填寫資訊，送出後部分資料無法修改
      </div>
      <div class="item-group-landscape">
        <Button
          v-if="parseInt(userInfoStore.response.flowStep) < 3"
          outlined
          @click="goBack"
          >上一步</Button
        >
        <Button @click="nextStep" style="max-width: 100%">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, watch, computed, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
import { isOnlyChinese } from "@/utils/verificationUtils";
import { formatDate, convertToADDateString } from "@/utils/dateUtils";
import { isString } from "@/utils/helperUtils";

// Pinia
const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const router = useRouter();
const {
  getYearList,
  getMonthList,
  getDateDayList,
  getIdCardStatusList,
  getIssuingCityList,
} = useConstantsStore();

// --- States ---
const dropdownOptionsDays = reactive({
  birth: [],
  registration: [],
});
const errors = ref({
  birthYear: { type: "default", message: "" },
  birthMonth: { type: "default", message: "" },
  birthDay: { type: "default", message: "" },
  personalName: { type: "default", message: "" },
  registrationYear: { type: "default", message: "" },
  registrationMonth: { type: "default", message: "" },
  registrationDay: { type: "default", message: "" },
  registrationPlace: { type: "default", message: "" },
  idStatus: { type: "default", message: "" },
});
const userInfo = computed(() => userInfoStore.userInfo);
const custInfo = computed(() => userInfoStore.custInfo);

// --- Methods ---
//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    { name: "birthYear", field: userInfoStore.userInfo.birthYear },
    { name: "birthMonth", field: userInfoStore.userInfo.birthMonth },
    { name: "birthDay", field: userInfoStore.userInfo.birthDay },
    { name: "personalName", field: userInfoStore.userInfo.personalName },
    {
      name: "registrationYear",
      field: userInfoStore.userInfo.registrationYear,
    },
    {
      name: "registrationMonth",
      field: userInfoStore.userInfo.registrationMonth,
    },
    { name: "registrationDay", field: userInfoStore.userInfo.registrationDay },
    {
      name: "registrationPlace",
      field: userInfoStore.userInfo.registrationPlace,
    },
    { name: "idStatus", field: userInfoStore.userInfo.idStatus },
  ];

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
      if (item === "personalName") {
        validationPersonalName(e.name);
      }
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

const validation = (item) => {
  if (userInfoStore.userInfo[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
    if (item === "personalName") {
      validationPersonalName(item);
    }
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

const nullMessage = (item) => {
  switch (item) {
    case "personalName":
      errors.value[item].message = "請輸入中文姓名";
      break;
    case "registrationPlace":
      errors.value[item].message = "請選擇發證地點";
      break;
    case "idStatus":
      errors.value[item].message = "請選擇補換發狀態";
      break;
    default:
      break;
  }
};

const validationPersonalName = (item) => {
  if (!isOnlyChinese(userInfoStore.userInfo[item])) {
    errors.value[item].type = "error";
    errors.value[item].message = "請輸入中文姓名";
  }
};

// 姓名、生日是否與本行CIF留存相同
const checkDataConsistentWithCIF = () => {
  // 舊戶生日格式轉YYYYMMDD
  const cifBirthday =
    custInfo.value.birthday && isString(custInfo.value.birthday)
      ? formatDate(custInfo.value.birthday)
      : "";

  // OCR生日轉YYYYMMDD
  let { birthYear, birthMonth, birthDay } = userInfo.value;
  birthYear = birthYear && birthYear?.value;
  birthMonth = birthMonth && birthMonth?.value;
  birthDay = birthDay && birthDay?.value;
  const ocrBirthday = convertToADDateString(birthYear, birthMonth, birthDay);

  if (
    custInfo.value.hascif === "Y" &&
    (userInfo.value.personalName !== custInfo.value.name ||
      ocrBirthday !== cifBirthday)
  ) {
    confirmPopupStore.showDialog({
      title: "",
      content: "與本行留存的資料不符，請再次確認！若資料有變更請洽臨櫃辦理。",
      buttonText2: "我知道了",
      buttonAction2: () => {},
    });

    return false;
  } else {
    return true;
  }
};

const updateDays = (type) => {
  let year = userInfo.value[`${type}Year`].value;
  let month = userInfo.value[`${type}Month`].value;

  if (!year || !month) {
    dropdownOptionsDays[type] = [];
    return;
  }

  // 轉換年份為西元年
  year = parseInt(year) + 1911;
  month = parseInt(month);

  dropdownOptionsDays[type] = getDateDayList(year, month);

  // 確保選擇的日期仍然有效
  const currentDay = userInfo.value[`${type}Day`].value;
  if (currentDay) {
    const dayNumber = parseInt(currentDay);
    if (dayNumber > dropdownOptionsDays[type].length) {
      userInfo.value[`${type}Day`] = "";
    }
  }
};

// 根據當前值初始化下拉選單選項
const initializeDropdownOptions = () => {
  updateDays("birth");
  updateDays("registration");
};

const goBack = () => {
  router.push({ name: "IDUpload_2_digital" });
};

const nextStep = () => {
  if (
    validateInputs() &&
    checkDataConsistentWithCIF() &&
    !Object.values(errors.value).some((error) => error.type === "error")
  ) {
    aoaDataUpload("3");
    router.push({ name: "DataInput_1_digital" });
  }
};

watch(
  () => [userInfoStore.userInfo.birthYear],
  () => validation("birthYear")
);
watch(
  () => [userInfoStore.userInfo.birthMonth],
  () => validation("birthMonth")
);
watch(
  () => [userInfoStore.userInfo.birthDay],
  () => validation("birthDay")
);
watch(
  () => [userInfoStore.userInfo.personalName],
  () => validation("personalName")
);
watch(
  () => [userInfoStore.userInfo.registrationYear],
  () => validation("registrationYear")
);
watch(
  () => [userInfoStore.userInfo.registrationMonth],
  () => validation("registrationMonth")
);
watch(
  () => [userInfoStore.userInfo.registrationDay],
  () => validation("registrationDay")
);
watch(
  () => [userInfoStore.userInfo.registrationPlace],
  () => validation("registrationPlace")
);
watch(
  () => [userInfoStore.userInfo.idStatus],
  () => validation("idStatus")
);
// 監聽年份和月份的變化以更新天數選項
watch(
  () => [userInfo.value.birthYear, userInfo.value.birthMonth],
  () => updateDays("birth")
);
watch(
  () => [userInfo.value.registrationYear, userInfo.value.registrationMonth],
  () => updateDays("registration")
);
// 監聽身分證字號並轉成大寫
watch(
  () => userInfo.value.personalId,
  (newVal) => {
    if (newVal) {
      userInfo.value.personalId = newVal.toUpperCase();
    }
  }
);

onMounted(() => {
  // 在組件初始化時調用初始化函數
  initializeDropdownOptions();
});
</script>

<style scoped>
.paragraph-body1-EN {
  text-align: left;
}
</style>
