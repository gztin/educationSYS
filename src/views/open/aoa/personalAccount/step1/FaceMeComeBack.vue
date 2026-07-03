<template>
  <div v-if="token">
    <div class="item-group-4">
      <div class="heading-h5 content-title">
        {{ title }}
      </div>
    </div>

    <div class="item-group-24">
      <div class="item-group-20">
        <div class="item-group-4">
          <div class="heading-h6">身分證字號</div>
          <p class="right">{{ faceMeInfo.custId }}</p>
        </div>

        <div class="item-group-4">
          <div class="heading-h6">出生年月日</div>
          <p class="right">{{ showBirthday }}</p>
        </div>
      </div>

      <div class="divider"></div>

      <div class="item-group-20">
        <!-- 發證日期 -->
        <div class="item-group-4">
          <Dropdown
            title="發證日期"
            placeholder="請選擇民國年"
            :isRequiredTitle="true"
            :options="getYearList()"
            :type="errors.issueYear.type"
            :message="errors.issueYear.message"
            v-model="faceMeInfo.optionIssueYear"
            @update:modelValue="updateError(errors, 'issueYear')"
          />

          <div class="item-group-landscape">
            <Dropdown
              placeholder="請選擇月份"
              :options="getMonthList()"
              :type="errors.issueMonth.type"
              :message="errors.issueMonth.message"
              v-model="faceMeInfo.optionIssueMonth"
              @update:modelValue="updateError(errors, 'issueMonth')"
            />

            <Dropdown
              placeholder="請選擇日期"
              :options="dropdownOptionsDays.optionIssue"
              :type="errors.issueDay.type"
              :message="errors.issueDay.message"
              v-model="faceMeInfo.optionIssueDay"
              @update:modelValue="updateError(errors, 'issueDay')"
            />
          </div>
        </div>
        <!-- 發證地點、換補發狀態 -->
        <div class="item-group-4">
          <div class="item-group-landscape">
            <Dropdown
              title="發證地點"
              placeholder="請選擇地點"
              :isRequiredTitle="true"
              :options="getIssuingCityList()"
              :type="errors.issuePlace.type"
              :message="errors.issuePlace.message"
              v-model="faceMeInfo.optionIssuePlace"
              @update:modelValue="updateError(errors, 'issuePlace')"
            />
            <Dropdown
              title="補換發狀態"
              placeholder="請選擇狀態"
              :isRequiredTitle="true"
              :options="getIdCardStatusList()"
              :type="errors.cardStatus.type"
              :message="errors.cardStatus.message"
              v-model="faceMeInfo.optionCardStatus"
              @update:modelValue="updateError(errors, 'cardStatus')"
            />
          </div>
        </div>
      </div>
      <!-- Buttons -->
      <div class="item-group-16">
        <div class="item-group-landscape">
          <Button @click="nextStep" style="max-width: 100%">下一步</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

// components
import Button from "@/components/Button.vue";
import Dropdown from "@/components/Dropdown.vue";

// stores
import { useUserVerificationStore } from "@/stores/open/aoa/personalAccount/userVerificationStore";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";

// utils
import { scrollToFirstError } from "@/utils/validation";
import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
import { convertToADDateString, toROCDateType2 } from "@/utils/dateUtils";
import { useStorage } from "@/utils/useStorage";
import { upJsonFormat } from "@/utils/commonUtils";

import facemeService from "@/apis/faceme";
import userService from "@/apis/user";
import esrvService from "@/apis/esrv.js";
import apptService from "@/apis/appt.js";

// services
// import esrvService from "@/apis/esrv.js";

const router = useRouter();
const route = useRoute();
const { setSession, getSession } = useStorage();

const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const { setReservationUser } = userInfoStore;

const faceMeInfo = userVerificationStore.faceMeInfo;
const reservationUser = userInfoStore.reservationUser;
const {
  getYearList,
  getMonthList,
  getDateDayList,
  getIssuingCityList,
  getIdCardStatusList,
  setIssuingCityList,
} = useConstantsStore();

const token = ref("");
const title = "請核對影像辨識結果是否正確";

const dropdownOptionsDays = reactive({
  optionIssue: [],
});

const errorPage = "BookView_salary"; // 引導錯誤頁

const showBirthday = computed(() => toROCDateType2(reservationUser.birthday)); // 出生年月日

onMounted(async () => {
  token.value = getSession("token") ?? "";
  if (token.value) {
    // 從 router 拿參數設定回去
    if (route.query) {
      const { taskUuid, applyCaseNo } = route.query;
      setReservationUser({ taskUuid, applyCaseNo });
    }
    setGlobalLoading(true);

    if (faceMeInfo.fastPass) {
      // 取得各種下拉選單
      await getNamingFileByApName();
      setGlobalLoading(false);
      return;
    }
    // 進入FAuth前狀態(拿 起始頁填寫的custId、isDesktop 及 refreshToken)
    await getPreFAuthStatus();
    // 取得下拉選單
    await getNamingFileByApName();
    // 取使用者資料(拿OCR資料)
    await doneFAuth();
    await getPageData();
    setGlobalLoading(false);
  } else {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "已完成，請至電腦確認結果並完成後續申辦。",
      cancelAble: false,
      buttonText2: "回首頁",
      buttonAction2: () => {
        router.push({ name: "Homepage" });
      },
    });
  }
});

// 取列表
const getNamingFileByApName = async () => {
  try {
    const request = {
      apNames: ["IDISSUECITY"],
    };
    const response = await esrvService.getNamingFileByApName(request);
    if (response.status === 200 && response.body) {
      response.body.forEach((item) => {
        switch (item.apName) {
          case "IDIssueCity":
            setIssuingCityList(
              upJsonFormat(item.namingFileInRs, "name", "value")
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

// 取得FAuth前狀態（客戶使用電腦或手機/平板）
const getPreFAuthStatus = async () => {
  const request = {
    taskUuid: reservationUser.taskUuid,
  };
  try {
    const response = await facemeService.getPreFAuthStatus(request);
    if (response.status === 200 && response.body) {
      const { isDesktop, custId } = response.body;
      // 客戶原先流程使用電腦或手機/平板，存起來讓外層判斷
      if (isDesktop) faceMeInfo.isDesktop = isDesktop;

      // 存入基本資料（Mobile redirect 回來時 custId 是唯一可信來源）
      if (custId) {
        setReservationUser({ custId });
        setSession("id", custId);
        await refreshToken(custId);
      }
      return { ok: true };
    } else {
      const { code, message } = response.body ?? {};
      console.warn(
        "[FaceMeComeBack] getPreFAuthStatus 非預期 status:",
        response.status,
        response.body
      );
      return { ok: false, code, message };
    }
  } catch (error) {
    console.error(error);
  }
};

// 重取Token
const refreshToken = async (id) => {
  try {
    const response = await userService.refreshToken(
      {
        custId: id,
      },
      { meta: { isErrorHandle: true } }
    );
    if (response.status !== 9999) {
      if (response.body) {
        setSession("token", response.body?.token);
      }
    } else {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content:
          "你於本系統已閒置超過一段時間，為保障你的帳戶資料安全，已自動結束流程，請選擇重新申辦或結束申辦。",
        cancelAble: false,
        buttonText1: "重新申辦",
        buttonText2: "結束申辦",
        buttonAction1: async () => {
          userVerificationStore.resetAll();
          router.push({ name: "AccountReservation_salary" });
        },
        buttonAction2: () => {
          router.push({ name: "Homepage" });
        },
      });
    }
  } catch (error) {
    console.error(error);
  }
};

// 接收FAuth結果
const doneFAuth = async () => {
  const request = {
    applyCaseNo: reservationUser.applyCaseNo,
    taskUuid: reservationUser.taskUuid,
    caseType: "APT",
  };

  try {
    const response = await facemeService.doneFAuth(request);
    const { code, message } = response.body;

    if (response.status === 200) {
      // 如果有資料
      if (response.body) {
        setFAuthData(response.body);
      }
    } else if (response.status === 9999) {
      userInfoStore.setResult({
        txnErrorCode: code,
        txnErrorMessage: message,
        txnResult: "IDF",
      });
      router.push({ name: errorPage });
    }
  } catch (error) {
    console.error(error);
  }
};

// 存入FaceMe辨識結果資料;
const setFAuthData = (data) => {
  const match = data.issueDate.match(/民國(\d+)年(\d+)月(\d+)日/);

  const issueYear = match[1]; // "111"
  const issueMonth = match[2]; // "5"
  const issueDay = match[3]; // "5"
  const issueDate = convertToADDateString(issueYear, issueMonth, issueDay);
  userVerificationStore.setFaceMeInfo({
    ...data,
    issueYear,
    issueMonth,
    issueDay,
    issueDate,
  });
  // 每個下拉選單的判斷邏輯
  const optionMap = {
    issueYear: {
      listFn: () => getYearList(),
      targetKey: "optionIssueYear",
    },
    issueMonth: {
      listFn: () => getMonthList(),
      targetKey: "optionIssueMonth",
    },
    issueDay: {
      listFn: () => dropdownOptionsDays.optionIssue,
      targetKey: "optionIssueDay",
    },
    issuePlace: {
      listFn: () => getIssuingCityList(),
      targetKey: "optionIssuePlace",
    },
    cardStatus: {
      listFn: () => getIdCardStatusList(),
      targetKey: "optionCardStatus",
    },
  };

  // 用迴圈的方式把後端的資料塞入各個下拉選單中
  Object.entries(optionMap).forEach(([key, { listFn, targetKey }]) => {
    const value = faceMeInfo[key];
    if (value !== undefined) {
      if (key === "issueDay") {
        // 先確保 dropdownOptionsDays 已經有資料
        updateDays("optionIssue");
      }
      const matched = listFn().find(
        (item) => item.value === value || item.label === value
      );
      faceMeInfo[targetKey] = matched || null;
    }
  });
};

// #region ---------- errors ----------
const errors = reactive({
  issueYear: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(faceMeInfo.optionIssueYear) || "請選擇發證年份",
  },
  issueMonth: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(faceMeInfo.optionIssueMonth) || "請選擇發證月份",
  },
  issueDay: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(faceMeInfo.optionIssueDay) || "請選擇發證日期",
  },
  issuePlace: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(faceMeInfo.optionIssuePlace) || "請選擇發證地點",
  },
  cardStatus: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !isEmpty(faceMeInfo.optionCardStatus) || "請選擇補換發狀態",
  },
});
//#endregion

// 如果年份跟月份改變，就重算日期
watch(
  () => [faceMeInfo.optionIssueYear, faceMeInfo.optionIssueMonth],
  () => updateDays("optionIssue")
);

const updateDays = (type) => {
  let year = faceMeInfo[`${type}Year`]?.value;
  let month = faceMeInfo[`${type}Month`]?.value;

  if (!year || !month) {
    dropdownOptionsDays[type] = [];
    return;
  }

  // // 轉換年份為西元年
  year = parseInt(year) + 1911;
  month = parseInt(month);

  dropdownOptionsDays[type] = getDateDayList(year, month);

  // // 確保選擇的日期仍然有效
  const currentDay = faceMeInfo[`${type}Day`]?.value;
  if (currentDay) {
    const dayNumber = parseInt(currentDay);
    if (dayNumber > dropdownOptionsDays[type].length) {
      faceMeInfo[`${type}Day`] = "";
    }
  }
};

// finalStep
const nextStep = async () => {
  // 1. 欄位驗證
  const formValid = validateInputs(errors);
  if (!formValid) {
    await nextTick();
    scrollToFirstError();
    return;
  } else {
    const success = await savePageData();
    if (!success) return;
    router.push({ name: "InfoFormView_personal" });
  }
};

/** 取得頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: reservationUser.custId,
    applyCaseNo: reservationUser.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.eKycVerify(payload);
    const { birthday } = response.body;
    if (birthday) {
      setReservationUser({ birthday });
    }
  } catch (error) {
    console.error("eKycVerify error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  // 把選單的年月日轉成後端的格式
  const issueDate = convertToADDateString(
    faceMeInfo.optionIssueYear.value,
    faceMeInfo.optionIssueMonth.value,
    faceMeInfo.optionIssueDay.value
  );
  const payload = {
    custId: reservationUser.custId,
    applyCaseNo: reservationUser.applyCaseNo,
    idIssueDate: issueDate,
    idIssueLoc: faceMeInfo.optionIssuePlace.value,
    idIssueType: faceMeInfo.optionCardStatus.value,
    userCName: faceMeInfo.clientName,
  };
  setGlobalLoading(true);
  try {
    await apptService.eKycVerifyNext(payload);
    return true;
  } catch (error) {
    console.error("eKycVerifyNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};
</script>

<style scoped>
.paragraph-body2 {
  color: var(--neutral-500-color);
}
</style>
