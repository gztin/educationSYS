<template>
  <template v-if="token">
    <div class="item-group-4">
      <div class="heading-h5 content-title">
        {{ title }}
      </div>
    </div>

    <div class="item-group-24">
      <div class="item-group-4">
        <div class="heading-h6">身分證字號</div>
        <p class="right">{{ faceMeInfo.custId }}</p>
      </div>

      <div class="item-group-4">
        <div class="heading-h6">出生年月日</div>
        <p class="right">{{ showBirthday }}</p>
      </div>
      <div class="item-group-4">
        <template v-if="faceMeInfo.hasCif === 'Y'">
          <div class="heading-h6">中文姓名</div>
          <p>
            {{ faceMeInfo.clientName }}
          </p>
        </template>
        <FieldInput
          v-else
          title="中文姓名"
          placeholder="請輸入中文姓名"
          v-model="faceMeInfo.clientName"
          maxLength="40"
          :type="errors.clientName.type"
          :message="errors.clientName.message"
          @update:modelValue="updateError(errors, 'clientName')"
        />
      </div>
    </div>

    <div class="divider"></div>
    <div class="item-group-20">
      <!-- 發證日期 -->
      <div class="item-group-4">
        <Dropdown
          title="發證日期"
          placeholder="請選擇民國年"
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
            :options="getIssuingCityList()"
            :type="errors.issuePlace.type"
            :message="errors.issuePlace.message"
            v-model="faceMeInfo.optionIssuePlace"
            @update:modelValue="updateError(errors, 'issuePlace')"
          />
          <Dropdown
            title="補換發狀態"
            placeholder="請選擇狀態"
            :options="getIdCardStatusList()"
            :type="errors.cardStatus.type"
            :message="errors.cardStatus.message"
            v-model="faceMeInfo.optionCardStatus"
            @update:modelValue="updateError(errors, 'cardStatus')"
          />
        </div>
      </div>
      <!-- 出生地 -->
      <div class="item-group-4">
        <FieldInput
          title="出生地"
          placeholder="請填寫地點"
          v-model="faceMeInfo.birthPlace"
          maxLength="6"
          :type="errors.birthPlace.type"
          :message="errors.birthPlace.message"
          @change="handleBirthPlaceChange"
        />
        <div class="paragraph-body2">請依照國民身分證背面出生地欄位填寫</div>
      </div>
    </div>
    <!-- Buttons -->
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">下一步</Button>
      </div>
    </div>
  </template>
  <Teleport to="body">
    <Dialog
      v-if="showUpload"
      :title="'變更中文姓名之佐證資料'"
      @close="handleClose"
    >
      <template #content>
        <div class="item-group-16">
          <!-- 姓名對比 -->
          <div class="d-flex justify-center align-center">
            <div class="item-group-4 w-50">
              <div class="d-flex justify-space-between align-center">
                <span class="paragraph-body2">本行留存</span>
                <span class="heading-h6">{{
                  faceMeInfo.cifCheckData?.name
                }}</span>
              </div>
              <div class="divider"></div>
              <div class="d-flex justify-space-between align-center">
                <span class="paragraph-body2">本次申請</span>
                <span class="heading-h6">{{ faceMeInfo.clientName }}</span>
              </div>
            </div>
          </div>
          <!-- 注意事項 -->
          <div class="px-3">
            <ul class="paragraph-body2">
              <li class="highlight">
                本次申請之中文姓名與本行現行資料不同，請確認是否更換過中文姓名，並上傳佐證文件(如:戶口名簿、戶籍謄本...等)
              </li>
              <li>影像檔案須為JPG、JPEG、PNG、HEIC格式，且不得超過8M。</li>
            </ul>
          </div>
        </div>
        <div class="p-4">
          <PhotoCard
            :key="'upload'"
            :enableRotate="true"
            @photoCaptured="handlePhotoCapturedFrontID"
          ></PhotoCard>
        </div>
      </template>
      <template #footer>
        <div class="item-group-landscape dialog-footer">
          <Button outlined @click="handleClose">返回修改</Button>
          <Button :disabled="!hasUpload" @click="handleConfirm">確認</Button>
        </div>
      </template>
    </Dialog>
  </Teleport>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, watch, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

// components
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";

// stores
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";

// utils
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import {
  calculateAge,
  convertToADDateString,
  toROCDate,
} from "@/utils/dateUtils";
import { isOnlyChinese } from "@/utils/verificationUtils";
import { useStorage } from "@/utils/useStorage";
import { upJsonFormat, base64ToBlob } from "@/utils/commonUtils";
import { isMobileOrPad } from "@/utils/mobileDetective";

import facemeService from "@/apis/faceme";
import userService from "@/apis/user";
import esrvService from "@/apis/esrv.js";
import aoaService from "@/apis/aoa";

const router = useRouter();
const route = useRoute();
const { setSession, getSession } = useStorage();

const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();

const faceMeInfo = userVerificationStore.faceMeInfo;
const userInfo = userVerificationStore.userInfo;
const {
  getYearList,
  getMonthList,
  getDateDayList,
  getIssuingCityList,
  getIdCardStatusList,
  setIssuingCityList,
} = useConstantsStore();

const token = ref(null);
const title = "請核對影像辨識結果是否正確";

const dropdownOptionsDays = reactive({
  optionIssue: [],
});

const errorPage = "AccountResult"; // 引導錯誤頁

const showBirthday = computed(() => toROCDate(faceMeInfo.birthday)); // 出生年月日

// 追蹤四支初始化 API 是否都成功打到
const initFlag = reactive({
  getPreFAuthStatus: false,
  doneFAuth: false,
  getNamingFileByApName: false,
  digAcctFillInDataQuery: false,
});

onMounted(async () => {
  token.value = getSession("token") ?? null;
  if (!token.value) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: isMobileOrPad()
        ? "已完成，請至電腦確認結果並完成後續申辦。"
        : "你沒有權限進入此頁面",
      cancelAble: false,
      buttonText2: "回首頁",
      buttonAction2: () => router.push({ name: "Homepage" }),
    });
    return;
  }
  setGlobalLoading(true);

  // 從 URL query 取得參數（Mobile redirect 回來時，這是唯一可信的資料來源）
  const { taskUuid, applyCaseNo } = route.query ?? {};
  if (taskUuid) userVerificationStore.setFaceMeInfo({ taskUuid });
  if (applyCaseNo) userVerificationStore.setFaceMeInfo({ applyCaseNo });

  // Step 0：缺少必要參數，直接擋掉
  if (!taskUuid || !applyCaseNo) {
    console.warn(
      "[FaceMeComeBack] 缺少 taskUuid 或 applyCaseNo，taskUuid:",
      taskUuid,
      "applyCaseNo:",
      applyCaseNo
    );
    setGlobalLoading(false);
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "缺少必要的參數，請確認後重新操作。",
      cancelAble: false,
      buttonText2: "回首頁",
      buttonAction2: () => router.push({ name: "Homepage" }),
    });
    return;
  }

  // Step 1：getPreFAuthStatus（取得 custId 並刷新 token，後面所有 API 都依賴它）
  // 回傳值：{ ok: true } = API 成功，{ ok: false, code, message } = API 失敗
  const preFAuthResult = await getPreFAuthStatus();

  if (!preFAuthResult.ok) {
    // getPreFAuthStatus API 本身失敗（status !== 200 或 catch），後面無法繼續
    handleInitError(
      "getPreFAuthStatus",
      preFAuthResult.code,
      preFAuthResult.message
    );
    setGlobalLoading(false);
    return;
  } else {
    initFlag.getPreFAuthStatus = true;
  }

  // Step 2：doneFAuth（取得 OCR 辨識結果，fastPass 才跳過）
  if (faceMeInfo.fastPass) {
    // fastPass 不需打 doneFAuth，視為已完成
    initFlag.doneFAuth = true;
  } else {
    const doneFAuthResult = await doneFAuth();
    if (!doneFAuthResult) {
      // doneFAuth 失敗，handleInitError 已在內部呼叫，直接 return
      setGlobalLoading(false);
      return;
    }
    initFlag.doneFAuth = true;
  }

  // Step 3：getNamingFileByApName
  const namingResult = await getNamingFileByApName();
  if (namingResult) initFlag.getNamingFileByApName = true;

  // Step 4：digAcctFillInDataQuery
  const fillInResult = await digAcctFillInDataQuery();
  if (fillInResult) initFlag.digAcctFillInDataQuery = true;

  // 最終檢查：四支 API 都必須成功，否則觸發 handleInitError
  const failedStep = Object.entries(initFlag).find(([, ok]) => !ok)?.[0];
  if (failedStep) {
    console.error(
      "[FaceMeComeBack] initFlag 檢查失敗，未完成步驟:",
      failedStep
    );
    handleInitError(failedStep);
    setGlobalLoading(false);
    return;
  }
  setGlobalLoading(false);
});

// 初始化失敗的統一處理
const handleInitError = (failedStep, code = null, message = null) => {
  const DEFAULT_ERROR_MESSAGE = "驗證資料取得失敗，請重新進行人臉辨識。";
  const DEFAULT_ERROR_CODE = failedStep;
  console.error("[FaceMeComeBack] 初始化失敗，卡在步驟:", failedStep);
  userInfoStore.setResult({
    txnErrorCode: code ?? DEFAULT_ERROR_CODE,
    txnErrorMessage: message ?? DEFAULT_ERROR_MESSAGE,
    txnResult: "IDF",
  });
  router.push({ name: errorPage });
};

// 取列表
// 回傳值：true = 成功，false = API 失敗或 catch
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
      return true;
    } else {
      console.warn(
        "[FaceMeComeBack] getNamingFileByApName 回傳異常:",
        response.status,
        response.body
      );
      return false;
    }
  } catch (error) {
    console.error("[FaceMeComeBack] getNamingFileByApName error:", error);
    return false;
  }
};

// 取得FAuth前狀態（客戶使用電腦或手機/平板）
// 回傳值：{ ok: true } = API 成功（含 isDesktop=Y 手機情境，由外層判斷）
//         { ok: false, code, message } = API 失敗或 catch
const getPreFAuthStatus = async () => {
  const request = {
    taskUuid: faceMeInfo.taskUuid,
  };
  try {
    const response = await facemeService.getPreFAuthStatus(request);
    if (response.status === 200 && response.body) {
      const { isDesktop, custId } = response.body;
      // 客戶原先流程使用電腦或手機/平板，存起來讓外層判斷
      if (isDesktop) faceMeInfo.isDesktop = isDesktop;

      // 存入基本資料（Mobile redirect 回來時 custId 是唯一可信來源）
      if (custId) {
        userVerificationStore.setUserInfo({ custId });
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
    console.error("[FaceMeComeBack] getPreFAuthStatus error:", error);
    return { ok: false, code: null, message: null };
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
        token.value = getSession("token") ?? "";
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
          router.push({ name: "ProductSelection" });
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
// 回傳值：true = 成功，null = API 失敗或 catch
const doneFAuth = async () => {
  const request = {
    applyCaseNo: faceMeInfo.applyCaseNo,
    taskUuid: faceMeInfo.taskUuid,
    caseType: "OPA",
  };

  try {
    const response = await facemeService.doneFAuth(request);
    const { code, message } = response.body;

    if (response.status === 200) {
      // 如果有資料
      if (response.body) {
        setFAuthData(response.body);
        return true; // 只有真正拿到 200 資料才算成功
      }
    } else if (response.status === 9999) {
      console.error("[FaceMeComeBack] doneFAuth 9999:", code, message);
      handleInitError("doneFAuth", code, message);
    } else {
      console.warn(
        "[FaceMeComeBack] doneFAuth 非預期 status:",
        response.status,
        response.body
      );
      handleInitError("doneFAuth", code, message);
    }
  } catch (error) {
    console.error("[FaceMeComeBack] doneFAuth error:", error);
    handleInitError("doneFAuth");
  }
  return null;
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

// Step 4：digAcctFillInDataQuery（取生日/分行等，不阻斷流程，nextStep 會補打）
const digAcctFillInDataQuery = async () => {
  try {
    const request = {
      custId: userInfo.custId,
    };
    const response = await aoaService.digAcctFillInDataQuery(request);

    if (response.status === 200) {
      const resData = response.body;

      // 取得原始 custId, 生日, 分行資料 戶籍地址存進 faceMeInfo 帶到後面
      const custId = resData.custId;
      const birthday = resData.step0?.birthday;

      const { hasTwAct, hasFcAct, hasStockAct, branchNumber, hasCif } =
        resData.step0;
      const cifCheckData = resData?.cifCheckData;

      if (faceMeInfo.fastPass) {
        cifCheckData.name = "測試看看";
      }

      // 計算年齡跟區間
      const age = calculateAge(birthday);

      const ageRanges = [
        { min: 0, max: 6, value: "0" },
        { min: 7, max: 17, value: "1" },
        { min: 18, max: 39, value: "2" },
        { min: 40, max: 54, value: "3" },
        { min: 55, max: 64, value: "4" },
        { min: 65, max: Infinity, value: "5" },
      ];

      const ageRange =
        ageRanges.find((r) => age >= r.min && age <= r.max)?.value ?? "";

      // 資料儲存到 faceMeInfo
      userVerificationStore.setFaceMeInfo({
        branchNumber,
        birthday,
        custId,
        age,
        ageRange,
        cifCheckData,
        hasCif,
        hasTwAct,
        hasFcAct,
        hasStockAct,
        clientName: hasCif === "Y" ? cifCheckData?.name : faceMeInfo.clientName, // 如果 hasCif==='Y' 有 name 就代 cifCheckData
      });
      return true;
    } else {
      console.warn(
        "[FaceMeComeBack] digAcctFillInDataQuery 非預期 status:",
        response.status,
        response.body
      );
      return false;
    }
  } catch (error) {
    console.error("[FaceMeComeBack] digAcctFillInDataQuery error:", error);
    return false;
  }
};

// #region ---------- errors ----------
const errors = reactive({
  clientName: {
    type: "default",
    message: "",
    valid: true,
    validator: () => {
      if (faceMeInfo.hasCif === "Y") return true;
      if (isEmpty(faceMeInfo.clientName)) return "請輸入中文姓名";
      if (!isOnlyChinese(faceMeInfo.clientName)) return "請輸入中文";
      return true;
    },
  },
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
  birthPlace: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(faceMeInfo.birthPlace) || "請輸入出生地",
      () => isOnlyChinese(faceMeInfo.birthPlace) || "請輸入中文",
    ],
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

const handleBirthPlaceChange = (e) => {
  const val = e.target.value;
  const formatted = (val ?? "").replace(/台/g, "臺");
  // 僅在需要變更時回寫，避免不必要的 re-render
  if (formatted !== faceMeInfo.birthPlace) {
    faceMeInfo.birthPlace = formatted;
  }

  updateError(errors, "birthPlace");
};

// finalStep
const nextStep = async () => {
  // 1. 欄位驗證
  const formValid = validateInputs(errors);
  if (!formValid) {
    await nextTick();
    scrollToFirstError();
    return;
  }
  // 無台外幣且與 cif 名稱不同，要上傳證件
  if (
    faceMeInfo.hasTwAct === "N" &&
    faceMeInfo.hasFcAct === "N" &&
    faceMeInfo.cifCheckData?.name &&
    faceMeInfo.cifCheckData.name !== faceMeInfo.clientName
  ) {
    showUpload.value = true;
  } else {
    await validCustByItems();
  }
};

// 驗證資料
const validCustByItems = async () => {
  setGlobalLoading(true);
  // 民國年轉成後端日期格式
  const issueDate = convertToADDateString(
    faceMeInfo.optionIssueYear.value,
    faceMeInfo.optionIssueMonth.value,
    faceMeInfo.optionIssueDay.value
  );
  const request1 = {
    rules: ["ID_BIRTH_PLACE"],
    payload: { IDBirthPlace: faceMeInfo.birthPlace },
  };
  const request2 = {
    rules: ["JCIC"],
    payload: {
      custId: faceMeInfo.custId,
      issueDate,
      cardStatus: faceMeInfo.optionCardStatus.value,
      birthday: faceMeInfo.birthday,
      issuePlace: faceMeInfo.optionIssuePlace.value,
      applyCaseNo: faceMeInfo.applyCaseNo,
      branchNumber: faceMeInfo.branchNumber,
    },
  };
  const config = { meta: { isErrorHandle: true } };

  try {
    const [res1, res2] = await Promise.all([
      userService.validCustByItems(request1, config),
      userService.validCustByItems(request2, config),
    ]);
    const failedResponse = [res1, res2].find((res) => res.status !== 200);
    if (failedResponse) {
      const message = failedResponse.body?.message ?? "驗證失敗";
      const code = failedResponse.body?.code
        ? `(${failedResponse.body.code})`
        : "";
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: message + code,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: async () => {},
      });
    } else {
      await digAcctFillInDataSave();
    }
  } catch (error) {
    console.error("Error fetching date:", error);
  } finally {
    setGlobalLoading(false);
  }
};

// 儲存資料
const digAcctFillInDataSave = async () => {
  // 把選單的年月日轉成後端的格式
  const issueDate = convertToADDateString(
    faceMeInfo.optionIssueYear.value,
    faceMeInfo.optionIssueMonth.value,
    faceMeInfo.optionIssueDay.value
  );
  const request0 = {
    custId: faceMeInfo.custId,
    step: 0,
    step0: {
      issueDate,
      issuePlace: faceMeInfo.optionIssuePlace.value,
      cardStatus: faceMeInfo.optionCardStatus.value,
    },
  };
  const request1 = {
    custId: faceMeInfo.custId,
    step: 1,
    step1: {
      userCName: faceMeInfo.clientName,
      birthPlace: faceMeInfo.birthPlace,
    },
  };

  try {
    const isOk = (res) => res?.status === 200 || res?.body?.status === 200;

    // Step 0
    const res0 = await aoaService.digAcctFillInDataSave(request0);
    if (!isOk(res0)) {
      console.error("Step 0 失敗：非 200", res0);
      return;
    }

    // Step 1
    const res1 = await aoaService.digAcctFillInDataSave(request1);
    if (!isOk(res1)) {
      console.error("Step 1 失敗：非 200", res1);
      return;
    }

    // 兩步都成功才導頁
    router.push({ name: "InfoFormView" });
  } catch (error) {
    console.error(error);
  }
};

// #region 談窗
const showUpload = ref(false);
const hasUpload = ref(false);
const handleClose = () => {
  showUpload.value = false;
};

const handlePhotoCapturedFrontID = async (photoSrc) => {
  hasUpload.value = true;
  faceMeInfo.uploadNameChangeFile = photoSrc;
};

const uploadDocument = async (data) => {
  try {
    // 組 FormData
    const formData = new FormData();
    formData.append("custId", data.custId);
    formData.append("applyCaseNo", data.applyCaseNo);

    const fileBlob = await base64ToBlob(data.file);
    formData.append("file", fileBlob, "nameChange.jpg");

    const response = await aoaService.uploadNameChangeFile(formData);
    if (response.status === 200) {
      return true;
    } else {
      // 上傳失敗
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: `${response.body.message}(${response.body.code})`,
        cancelAble: false,
        buttonText2: "確定",
        buttonAction2: async () => {},
      });
      return false;
    }
  } catch (error) {
    console.error("Error fetching users:", error);
    return false;
  }
};

const handleConfirm = async () => {
  if (!hasUpload.value) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "請先上傳檔案",
      cancelAble: false,
      buttonText2: "我知道了",
      buttonAction2: async () => {},
    });
    return;
  }

  setGlobalLoading(true);
  try {
    const data = {
      custId: faceMeInfo.custId,
      applyCaseNo: faceMeInfo.applyCaseNo,
      file: faceMeInfo.uploadNameChangeFile,
    };
    const isUploadOK = await uploadDocument(data);
    if (isUploadOK) {
      // 上傳成功，關閉 Dialog 並繼續往下走
      showUpload.value = false;
      await validCustByItems();
    }
  } finally {
    setGlobalLoading(false);
  }
};
// #endregion
</script>

<style scoped>
.paragraph-body2 {
  color: var(--neutral-500-color);
}

.name-compare-box {
  padding: 12px 16px;
}
</style>
