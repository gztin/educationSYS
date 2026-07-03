<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">個人存款帳戶預約開戶</div>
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
            身分核驗需接收簡訊驗證碼和Email驗證碼
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="item-group-20">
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
      </div>

      <Checkbox
        :options="pageInfo.checkboxList"
        :showError="!errors.checkbox.valid"
        :keepBlack="true"
      />
    </div>
    <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { reactive, nextTick, inject, onMounted } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useViewStateStore } from "@/stores/viewState";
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
import { calculateAge } from "@/utils/dateUtils";
import { formatIDInput, formatIDMask, formatNumber } from "@/utils/formatUtils";
import { rocToDateString, formatDateType3 } from "@/utils/dateUtils";
import { useStorage } from "@/utils/useStorage";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import apptService from "@/apis/appt.js";

// Pinia
const viewStateStore = useViewStateStore();
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const { setReservationUser } = userInfoStore;

const confirmPopupStore = useConfirmPopupStore();

confirmPopupStore.showDialogBeforeLeave = false;

viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(1);

const { deleteSession } = useStorage();

// inject
const goNext = inject("goNext", () => {});

// --- states ---
// 頁面資料
const initialPageInfo = {
  custId: "", // 身分證
  custIdMask: "", // 身分證
  birthday: "", // 生日
  radioResult: "",
  needSignCrs: "N", // N=本國人稅務身分, Y=非本國人稅務身分
  age: 18,
  selectedOptions: [],
  applyCaseNo: "",
  checkboxList: [
    {
      key: "checkbox1",
      text: "本人僅具有台灣稅務居民身分，且無他國稅務居民身分",
      linkText: null,
      confirmed: false,
      required: true,
    },
  ],
};

// 頁面資料
const pageInfo = reactive({ ...initialPageInfo });

const errors = reactive({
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
      () => pageInfo.age > 18 || "未成年開戶請至臨櫃辦理",
    ],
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
  // 檢查台灣身分證編號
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


  if (pageInfo.birthday.length === 7) {
    pageInfo.age = calculateAge(pageInfo.birthday, true) ?? "";
  }

  updateError(errors, "birthday");
  // if (pageInfo.age < 18) {
  //   openMinorPopup();
  // }
};
//#endregion

// 未成年人 Popup
// const openMinorPopup = () => {
//   confirmPopupStore.showDialog({
//     title: "請至臨櫃辦理",
//     cancelAble: false,
//     content:
//       "本功能僅限成年人申請，如未成年人需開戶請由法定代理人陪同至臨櫃辦理。",
//     buttonText2: "我知道了",
//     buttonAction2: () => {
//       window.location.href = "https://ebank.education.example.com/ecntr/";
//     },
//   });
// };

const goToHome = () => {
  window.location.href = "https://ebank.education.example.com/ecntr/";
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const birthdayAD = rocToDateString(pageInfo.birthday);
  const payload = {
    custId: pageInfo.custId,
    birthday: formatDateType3(birthdayAD),
    // salesEid: "0071856",
    // needSignCrs: pageInfo.needSignCrs
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.nEntranceNext(payload);
    return response;
  } catch (error) {
    console.error("nEntranceNext error", error);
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
    goNext(1); // 進手機驗證
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

// --- lifecycle ---
onMounted(async () => {
  // 同步清理
  deleteSession(["token", "id"]);
  userInfoStore.resetAll();
});
</script>

<style scoped>
.content {
  color: var(--neutral-500-color);
  margin: 4px 0;
  text-align: left;
}

.icon {
  display: block;
  margin-right: 16px;
}

.info-container {
  align-items: start;
  display: flex;
}
</style>
