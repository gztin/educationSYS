<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">薪轉帳戶預約開戶</div>
      </div>
      <div class="address-container" v-if="cropInfo.corpName">
        <div class="paragraph-body2 content privacy">
          <span>限{{ cropInfo.corpName }}於元大銀行</span>
          <span class="warning"
            >{{ cropInfo.branchName }}({{ cropInfo.branch }})開戶使用</span
          >
        </div>
        <div
          class="paragraph-body2-Link content"
          style="color: var(--primary-color); cursor: pointer"
          @click="openGoogleMap(cropInfo.branchAddr)"
        >
          <img src="@/assets/images/icon/map.svg" alt="map icon" />
          {{ cropInfo.branchAddr }}
        </div>
        <div
          class="paragraph-body2-Link content d-flex align-center"
          style="color: var(--primary-color)"
        >
          <img src="@/assets/images/icon/phone.svg" alt="phone icon" />
          <span v-if="!deviceType">&nbsp;{{ cropInfo.branchTel }}</span>
          <a v-if="deviceType" :href="'tel:' + cleanTel(cropInfo.branchTel)"
            >&nbsp;{{ cropInfo.branchTel }}</a
          >
        </div>
      </div>
      <div class="heading-h5">請準備好</div>
      <div class="info-container">
        <div>
          <img
            src="@/assets/images/account/idcard.svg"
            alt="id card icon"
            class="icon"
          />
        </div>
        <div>
          <div class="heading-h6">身分證</div>
          <div class="paragraph-body1 content">
            證件需為彩色、清晰可辨且有照片
          </div>
        </div>
      </div>
      <div class="info-container">
        <div>
          <img
            src="@/assets/images/account/phone.svg"
            alt="phone icon"
            class="icon"
          />
        </div>
        <div>
          <div class="heading-h6">可收驗證碼的手機和Email</div>
          <div class="paragraph-body1 content">
            身份核驗需接收簡訊驗證碼和Email驗證碼。
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="item-group-20">
        <div class="heading-h5">
          <div>{{ cropInfo.corpName }}</div>
          <div>({{ cropInfo.corpId }})</div>
        </div>

        <FieldInput
          title="身分證字號/統一證號(居留證)"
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
        <div
          v-if="
            pageInfo.age < 18 &&
            errors.birthday.valid &&
            pageInfo.birthday.length === 7
          "
          class="paragraph-body1 content warning"
        >
          依本行規範，未成年人開戶當日，請提供在職證明書、法定代理人(任一)之身分證影本及聯絡電話，以照會開戶事宜。
        </div>
        <RadioButton
          :options="radioItems"
          :showError="!errors.radio.valid"
          @update:selectedRadio="handleSelectedRadio"
        />
      </div>
    </div>
    <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, inject } from "vue";
import { useRouter, useRoute } from "vue-router";

import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { useViewStateStore } from "@/stores/viewState";
import { useGlobalStore } from "@/stores/globalStore";
import { calculateAge } from "@/utils/dateUtils";
import { rocToDateString, formatDateType3 } from "@/utils/dateUtils";
import apptService from "@/apis/appt.js";

import {
  isEmpty,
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
import { useStorage } from "@/utils/useStorage";
import { formatIDInput, formatIDMask, formatNumber } from "@/utils/formatUtils";

const route = useRoute();
const router = useRouter();

// inject
const goNext = inject("goNext", () => {});

// Pinia
const confirmPopupStore = useConfirmPopupStore();
const viewStateStore = useViewStateStore();
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const { setCropInfo, setReservationUser } = userInfoStore;

const cropInfo = userInfoStore.cropInfo;

viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(2);

const { deleteSession } = useStorage();

// --- States ---
// 進入頁面就拿網址上的 query 資料
const urlQuery = route?.query;
const deviceType = ref(false);

// 頁面資料
const initialPageInfo = {
  custId: "", // 身分證
  custIdMask: "", // 身分證
  birthday: "", // 生日
  applyCaseType: "",
  corpId: "",
  branch: "",
  openAcTargetDefault: "",
  age: 18,
  applyCaseNo: "",
  radioResult: "",
  needSignCrs: "", // N=本國人稅務身分, Y=非本國人稅務身分
};

// 頁面資料
const pageInfo = reactive({ ...initialPageInfo });

const radioItems = [
  {
    key: "radio1",
    name: "本人僅具有台灣稅務居民身分，且無他國稅務居民身分。",
    disabled: false,
  },
  {
    key: "radio2",
    name: "本人具有他國稅務居民身分，應另於開戶當日簽署「金融機構執行共同申報及盡職審查作業辦法」(簡稱CRS)證明文件。",
    disabled: false,
  },
];

const errors = reactive({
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
      () => !isEmpty(pageInfo.birthday) || "請輸入出生年月日",
      () => pageInfo.birthday.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(pageInfo.birthday) || "請輸入正確的日期格式",
      () => isPastRocDate(pageInfo.birthday) || "出生年月日不可大於今天",
    ],
  },
  radio: {
    type: "default",
    message: "",
    valid: true,
    validator: () => pageInfo.radioResult?.key?.length > 0,
  },
});

// --- Methods ---
/** 是否具有他國稅務居民身分 */
const handleSelectedRadio = (radio) => {
  pageInfo.radioResult = radio;
  if (radio.key === "radio1") {
    pageInfo.needSignCrs = "N";
  } else {
    pageInfo.needSignCrs = "Y";
  }
};

/** 開啟googleMap */
const openGoogleMap = (address) => {
  const baseUrl = "https://www.google.com/maps?q=";
  const url = new URL(`${baseUrl}${encodeURIComponent(address)}`);
  window.open(url, "_blank", "noopener,noreferrer");
};

/** 判斷是否可 Touch */
const detectDevice = () => {
  try {
    document.createEvent("TouchEvent");
    deviceType.value = true;
  } catch (error) {
    deviceType.value = false;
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

/** 身分證字號驗證 */
const validatePersonalId = () => {
  // 檢查台灣身分證或(居留證)編號
  let errorStr = isValidIDorRCNumber(pageInfo.custId, 3);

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
  updateError(errors, "birthday");

  if (errors.birthday.valid) {
    pageInfo.age = calculateAge(pageInfo.birthday, true) ?? "";
  }
};

//#endregion

const cleanTel = (tel) => {
  return tel.replace(/[()-]/g, "");
};

const goToHome = () => {
  router.push({ name: "Homepage" });
};

/** 查頁面所需資料 */
const getPageData = async () => {
  const request = {
    applyCaseType: pageInfo.applyCaseType,
    corpId: pageInfo.corpId,
    branch: pageInfo.branch,
    openAcTargetDefault: pageInfo.openAcTargetDefault,
  };
  setGlobalLoading(true);
  // 用分行編號取營業據點
  try {
    const response = await apptService.sEntrance(request);
    if (response.status === 200) {
      setCropInfo(response.body.corp);
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const birthdayAD = rocToDateString(pageInfo.birthday);
  const payload = {
    applyCaseType: "1",
    custId: pageInfo.custId,
    birthday: formatDateType3(birthdayAD),
    corpId: pageInfo.corpId,
    needSignCrs: pageInfo.needSignCrs,
    branch: pageInfo.branch,
    openAcTargetDefault: pageInfo.openAcTargetDefault,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.sEntranceNext(payload);
    return response;
  } catch (error) {
    console.error("sEntranceNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    const birthdayAD = rocToDateString(pageInfo.birthday);
    // 儲存頁面資料
    const response = await savePageData();
    if (response?.status !== 200) return;

    setReservationUser({
      custId: pageInfo.custId, // 身分證
      custIdMask: pageInfo.custIdMask, // 身分證
      birthday: formatDateType3(birthdayAD), // yyyymmdd → yyyy-mm-dd 生日
      applyCaseNo: response.body.applyCaseNo,
    });
    //下一步
    goNext(2); // 進手機驗證
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

// --- lifecycle ---
onMounted(() => {
  // 同步清理
  deleteSession(["token", "id"]);
  userInfoStore.resetAll();

  if (
    !urlQuery.p_bid ||
    !urlQuery.p_branch ||
    !urlQuery.p_type ||
    !urlQuery.p_openAcT
  ) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "回傳資料有誤",
      cancelAble: false,
      buttonText2: "我知道了",
      buttonAction2: () => {
        router.push({ name: "Homepage" });
      },
    });
    return;
  }
  pageInfo.applyCaseType = urlQuery.p_type;
  pageInfo.corpId = urlQuery.p_bid;
  pageInfo.branch = urlQuery.p_branch;
  pageInfo.openAcTargetDefault = urlQuery.p_openAcT;
  detectDevice();
  getPageData();
});
</script>

<style scoped>
.address-container {
  background-color: var(--field-color);
  border: 1px solid transparent;
  border-radius: 8px;
  box-sizing: border-box;
  color: var(--text-color);
  font-family: Roboto;
  height: 98px;
  padding: 12px 16px 12px 16px;
  position: relative;
  text-align: left;
  width: 100%;
}

.content {
  color: var(--neutral-500-color);
  margin: 4px 0;
  text-align: left;
}

@media screen and (max-width: 576px) {
  .address-container {
    height: auto;
  }
  .privacy span {
    display: inline-block;
  }
}

.icon {
  display: block;
  margin-right: 16px;
}

.info-container {
  align-items: start;
  display: flex;
}

.warning {
  color: var(--highlight-color);
}

.dialog-content {
  padding: 0 32px;
}

.dialog-footer {
  padding: 0 32px;
}

a {
  text-decoration: none;
  color: #076ed7;
}
a:hover {
  text-decoration: none;
  cursor: pointer;
}
</style>
