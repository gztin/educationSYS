<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">個人資料</div>
      </div>
      <div class="item-group-20">
        <div>
          <FieldInput
            title="中文姓名"
            placeholder="請輸入"
            :type="errors.chineseName.type"
            :message="errors.chineseName.message"
            v-model="pageInfo.chineseName"
            maxLength="20"
            @update:modelValue="
              updateError(errors, 'chineseName'),
                updateError(errors, 'englishName')
            "
          />
        </div>

        <div v-if="pageInfo.openAccountType === '1' || !pageInfo.taiwanese">
          <!-- 若有開立「外幣帳戶」，此欄位必填 -->
          <FieldInput
            title="英文姓名"
            placeholder="與護照上英文名子相同，如YUAN,TA-TAA"
            :type="errors.englishName.type"
            :message="errors.englishName.message"
            v-model="pageInfo.englishName"
            @input="valueToUpperCase()"
            @update:modelValue="
              updateError(errors, 'chineseName'),
                updateError(errors, 'englishName')
            "
            maxLength="70"
          />
        </div>

        <div>
          <Dropdown
            placeholder="請輸入國籍"
            title="國籍"
            :filter="true"
            :type="errors.countryName.type"
            :message="errors.countryName.message"
            :options="getNationalityList()"
            v-model="pageInfo.countryName"
            @update:modelValue="updateError(errors, 'countryName')"
          />
        </div>

        <div>
          <Dropdown
            placeholder="請輸入出生地"
            title="出生地"
            :filter="true"
            :type="errors.birthplace.type"
            :message="errors.birthplace.message"
            :options="getBirthPlaceList()"
            v-model="pageInfo.birthplace"
            @update:modelValue="updateError(errors, 'birthplace')"
          />
        </div>

        <!--行業別start-->
        <Dropdown
          placeholder="請選擇"
          title="行業別"
          :type="errors.subSector.type"
          :message="errors.subSector.message"
          :options="getIndustryCategoryList()"
          v-model="pageInfo.subSector"
          @update:modelValue="validation('subSector')"
        />
        <!--行業別end-->
        <!--職業類別start-->
        <Dropdown
          placeholder="請選擇"
          title="職業類別"
          :type="errors.occupation.type"
          :message="errors.occupation.message"
          :options="showData.occupationList"
          v-model="pageInfo.occupation"
          @update:modelValue="validation('occupation')"
        />
        <!--職業類別end-->

        <div v-show="showData.employer">
          <FieldInput
            title="任職公司"
            placeholder="請輸入公司名稱"
            :type="errors.employer.type"
            :message="errors.employer.message"
            v-model="pageInfo.employer"
            maxLength="20"
            @update:modelValue="updateError(errors, 'employer')"
          />
        </div>

        <div>
          <Dropdown
            placeholder="請選擇"
            title="職務類別"
            :type="errors.jobType.type"
            :message="errors.jobType.message"
            :options="showData.jobCategoryList"
            v-model="pageInfo.jobType"
            @update:modelValue="updateError(errors, 'jobType')"
          />
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="pageType !== 'modify'">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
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
import { computed, ref, reactive, onMounted, nextTick, inject } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import {
  containsChinese,
  containsEmoji,
  isOnlyChinese,
} from "@/utils/verificationUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { upJsonFormat } from "@/utils/commonUtils";
import apptService from "@/apis/appt.js";

const router = useRouter();

// Pinia
const userInfoStore = useUserInfoStore();
const reservationUser = userInfoStore.reservationUser;
const { setGlobalLoading } = useGlobalStore();
const confirmPopupStore = useConfirmPopupStore();

const {
  getNationalityList,
  getIndustryCategoryList,
  getJobCategoriesList,
  getJobCategoryList,
  getBirthPlaceList,
  updateIndustryCategoryList,
  updateJobCategoriesList,
  updateJobCategoryList,
  setNationalityList,
  setBirthPlaceList,
} = useConstantsStore();

// inject
const goNext = inject("goNext", () => {});
const pageType = inject("pageType");
const goToStep = inject("goToStep", () => {});

// --- States ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  taiwanese: "",
  openAccountType: "",
  chineseName: "", //中文姓名
  englishName: "", //英文姓名
  countryName: "", //國籍
  birthplace: "", //出生地
  subSector: "", //行業別
  occupation: "", //職業類別
  jobType: "", //職務類別
  employer: "", //任職公司
  cifUserCName: "",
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
    const response = await apptService.nInfoPersonal(payload);
    return response;
  } catch (error) {
    console.error("nsInfoPersonal error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    userCName: pageInfo.chineseName, //中文姓名
    englishName: pageInfo.englishName, //英文姓名
    nationality: pageInfo.countryName.value ?? "", //國籍
    birthPlace: pageInfo.birthplace.value ?? "", //出生地
    industryCodeType: pageInfo.subSector.value, //行業別
    jobCat: pageInfo.occupation.value ?? "", //職業類別
    corpName: pageInfo.employer ?? "",
    jobTitle: pageInfo.jobType.value ?? "", //職務類別
  };
  setGlobalLoading(true);
  try {
    await apptService.nInfoPersonalNext(payload);
    return true;
  } catch (error) {
    console.error("nInfoPersonalNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const filteredOccupationList = computed(() => {
  return getJobCategoriesList().filter((item) =>
    occupationMap[pageInfo.subSector?.value]?.includes(item.value)
  );
});

const showData = ref({
  occupationList: filteredOccupationList,
  employer: true,
  jobCategoryList: getJobCategoryList(),
});

const errors = reactive({
  chineseName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => {
        if (pageInfo.taiwanese) {
          return !isEmpty(pageInfo.chineseName) || "請輸入中文姓名";
        } else {
          return (
            !isEmpty(pageInfo.chineseName) ||
            !isEmpty(pageInfo.englishName) ||
            "中文姓名與英文姓名需擇一必填"
          );
        }
      },
      () =>
        isEmpty(pageInfo.chineseName) ||
        isOnlyChinese(pageInfo.chineseName) ||
        "請輸入中文姓名",
    ],
  },
  englishName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => {
        if (pageInfo.taiwanese) {
          return (
            pageInfo.openAccountType === "0" ||
            !isEmpty(pageInfo.englishName) ||
            "請輸入英文姓名"
          );
        } else {
          return (
            !isEmpty(pageInfo.chineseName) ||
            !isEmpty(pageInfo.englishName) ||
            "中文姓名與英文姓名需擇一必填"
          );
        }
      },
      () => !containsChinese(pageInfo.englishName) || "請輸入英文",
      () => !containsEmoji(pageInfo.englishName) || "請輸入英文",
    ],
  },
  countryName: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.countryName) || "請請選擇國籍",
  },
  birthplace: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.birthplace) || "請選擇出生地",
  },
  subSector: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.subSector) || "請選擇行業別",
  },
  occupation: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.occupation) || "請選擇職業類別",
  },
  employer: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      isStudentOrHouseKeeping.value ||
      !isEmpty(pageInfo.employer) ||
      "請輸入公司名稱",
  },
  jobType: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.jobType) || "請選擇職務類別",
  },
});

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

/** 若職業是學生或家管 */
const isStudentOrHouseKeeping = computed(
  () =>
    pageInfo.occupation?.value === "13" || pageInfo.occupation?.value === "12"
);

/** 驗證欄位 */
const validation = (item) => {
  if (pageInfo[item]) {
    errors[item].type = "default";
    errors[item].message = "";
    if (item === "subSector") {
      // 處理行業別變更時的邏輯
      clearOccupationData();
    } else if (item === "occupation") {
      // 🔄 FUTURE_FEATURE: 職業/行業別限制控制 - 取消註解以啟用受限職業檢查
      // const restrictionResult = handleRestrictedOccupation("occupation");
      // if (restrictionResult.isRestricted) {
      //   return; // 如果是受限職業，提前返回
      // }

      if (
        pageInfo.occupation.value === "13" ||
        pageInfo.occupation.value === "12"
      ) {
        errors.employer.type = "default";
        errors.employer.message = "";
        pageInfo.employer = "";
        // 更新選單
        showData.value.jobCategoryList = getJobCategoryList().filter(
          (e) => e.value === "05"
        );
        // 帶入"05" 學生/管家/無業
        pageInfo.jobType = showData.value.jobCategoryList[0];
        showData.value.employer = false;
      } else {
        // 重選職業類別, 清空職務類別欄位
        showData.value.jobCategoryList = getJobCategoryList();
        showData.value.employer = true;
      }
    }
  }
};

/** 重選行業別，清空職業類別欄位/職務類別欄位 */
const clearOccupationData = () => {
  // 🔄 FUTURE_FEATURE: 職業/行業別限制控制 - 取消註解以啟用受限職業檢查
  // const restrictionResult = handleRestrictedOccupation("subSector");
  // if (!restrictionResult.shouldClearFields) {
  //   return; // 如果是受限職業，不清空欄位
  // }

  // 重選行業別, 清空職業類別欄位
  pageInfo.occupation = "";
  // 重選職業類別, 清空職務類別欄位
  pageInfo.jobType = "";
  // 重選時, 開啟公司
  showData.value.employer = true;
};

/** 英文姓名轉換大寫  */
const valueToUpperCase = () => {
  pageInfo.englishName = pageInfo.englishName.toUpperCase();
};

/** 上一步 */
const goBack = () => {
  if (pageInfo.taiwanese) {
    router.push({ name: "FaceMeComeBackView_personal" });
  } else {
    router.push({ name: "AccountType_personal" });
  }
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid && checkUserCName()) {
    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;
    pageType.value === "modify" ? goToStep(1, "normal", true) : goNext(1);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

const checkUserCName = () => {
  let pass = true;
  if (pageInfo.cifUserCName && pageInfo.cifUserCName !== pageInfo.chineseName) {
    pass = false;
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "姓名與本行留存資料不符，請洽臨櫃辦理",
      hideSpecialContact: true,
      buttonText2: "我知道了",
      buttonAction2: async () => {
        window.location.href =
          "https://www.education.example.com/bank/spotMap/list.do";
      },
    });
  }
  return pass;
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;

  const { applyProject, infoPersonal, optionMap, cif } = response.body;

  updateIndustryCategoryList(
    upJsonFormat(optionMap.industrycode_type, "key", "value")
  );
  updateJobCategoriesList(
    upJsonFormat(optionMap.industry_type, "key", "value")
  );
  updateJobCategoryList(upJsonFormat(optionMap.jobtitle, "key", "value"));
  setNationalityList(upJsonFormat(optionMap.national, "key", "value"));
  setBirthPlaceList(upJsonFormat(optionMap.idbirthplace, "key", "value"));

  //國籍
  const countryNameItem = getNationalityList().find(
    (item) =>
      item.value ===
      (infoPersonal.nationality ? infoPersonal.nationality : "TW")
  );
  //出生地
  const birthplaceItem = getBirthPlaceList().find(
    (item) =>
      item.value === (infoPersonal.birthPlace ? infoPersonal.birthPlace : "TW")
  );
  //行業別
  const subSectorItem = getIndustryCategoryList().find(
    (item) => item.value === infoPersonal.industryCodeType
  );
  //職業類別
  const jobCatItem = getJobCategoriesList().find(
    (item) => item.value === infoPersonal.jobCat
  );
  //職務類別
  const jobTitleItem = getJobCategoryList().find(
    (item) =>
      item.value ===
      (infoPersonal.jobTitle
        ? infoPersonal.jobTitle
        : response.body.cif?.jobTitle)
  );

  setPageInfo({
    chineseName: infoPersonal.userCName || "", //中文姓名
    englishName: infoPersonal.englishName
      ? infoPersonal.englishName
      : response.body.cif?.englishName, //英文姓名
    taiwanese: response.body.taiwanese,
    openAccountType: applyProject?.needOpenAccount,
    countryName: countryNameItem, //國籍
    birthplace: birthplaceItem, //出生地
    subSector: subSectorItem, //行業別
    occupation: jobCatItem, //職業類別
    jobType: jobTitleItem, //職務類別
    employer: infoPersonal.corpName, //任職公司
    cifUserCName: cif.cifUserCName,
  });
  if (isStudentOrHouseKeeping.value) {
    showData.value.jobCategoryList = getJobCategoryList().filter(
      (e) => e.value === "05"
    );
    showData.value.employer = false;
  } else {
    showData.value.jobCategoryList = getJobCategoryList();
    showData.value.employer = true;
  }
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
  text-align: left;
}
</style>
