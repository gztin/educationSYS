<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">網路銀行</div>
      </div>
      <div v-if="hasReservePassbook">
        <div class="item-group-landscape hover-pointer" @click="skipStep">
          <div class="paragraph-body1-Link skip-step-text">
            不申請網路銀行，略過此步驟
          </div>
          <img
            title="This is a tooltip"
            src="@/assets/images/arrows/right.svg"
            alt="right icon"
            class="tooltip-icon"
          />
        </div>
      </div>
      <div class="item-group-20">
        <div class="item-group-8">
          <FieldInput
            title="使用者代號"
            placeholder="設定使用者代號"
            inputType="password"
            maxLength="12"
            :type="errors.networkUsername.type"
            :message="
              pageInfo.networkUsername?.length === 0
                ? errors.networkUsername.message
                : networkUsernameMessage
            "
            v-model="pageInfo.networkUsername"
            @update:modelValue="updateError(errors, 'networkUsername')"
          />
          <ValidationRules
            :inputValue="inputValue"
            :personalInfoConditions="personalInfo"
            @validationFailed="handleValidationFailed"
          />
        </div>
        <div
          class="item-group-4"
          v-for="detail in toggleItems"
          :key="detail.key"
        >
          <div class="item-group-landscape">
            <span class="heading-h6">{{ detail.text }}</span>
            <Tooltip v-if="detail.tip" :text="detail.tip">
              <img src="@/assets/images/icon/info.svg" alt="info icon" />
            </Tooltip>
          </div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="pageInfo[detail.key]"
              type="single"
              :options="toggleGroupList"
              @update:model-value="updateError(errors, detail.key)"
            />
          </div>
          <ErrorMessage :message="errors[detail.key]?.message" />
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="pageType !== 'modify'">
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
import {
  computed,
  ref,
  onMounted,
  reactive,
  nextTick,
  inject,
  watch,
} from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();
const reservationUser = userInfoStore.reservationUser;
const { setGlobalLoading } = useGlobalStore();

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});
const pageType = inject("pageType");

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  agreedTransfer: "", //啟用約定轉帳功能(Y:是 N:否)
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  passbook: "", //需要存摺(Y=有摺,N=無摺)
  networkUsername: "", //使用者代號
  networkTransfer: "", //本人本行轉帳功能
  networkAgreedTransfer: "", //網路約定轉帳功能
  networkOTPService: "", //OTP簡訊密碼服務
  networkVoiceService: "", //語音服務
  isNnbApply: "N", //是否開通網路銀行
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
    const response = await apptService.sActOnlineBank(payload);
    return response;
  } catch (error) {
    console.error("sActOnlineBank error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    needApplyNib: pageInfo.isNnbApply ?? "", //是否開通網路銀行(Y:是 N:否) ????
    userId: pageInfo.networkUsername ?? "", //使用者代號
    enableNibTransfer: pageInfo.networkTransfer ?? "", //啟用網銀本人本行轉帳功能(Y:是 N:否)
    enableNibSchdTransfer: pageInfo.networkAgreedTransfer ?? "", //網銀約定轉帳功能(Y:是 N:否)
    enableNibOtpSms: pageInfo.networkOTPService ?? "", //OTP簡訊密碼服務(Y:是 N:否)
    enableNibVoice: pageInfo.networkVoiceService ?? "", //網銀語音服務(Y:是 N:否)
  };

  setGlobalLoading(true);
  try {
    await apptService.sActOnlineBankNext(payload);
    return true;
  } catch (error) {
    console.error("sActOnlineBankNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const personalInfo = reactive({
  custId: reservationUser.custId,
  mobile: "",
  birthday: "",
  email: "",
});

const networkUsernameMessage = ref("");
// 有申請臺/外幣存摺
const hasReservePassbook = computed(() => pageInfo.passbook === "Y");
const inputValue = computed(() => pageInfo.networkUsername);
const toggleGroupList = [
  { value: "Y", label: "開啟" },
  { value: "N", label: "不開啟" },
];

/** 網銀四項服務列表 */
const toggleItems = [
  {
    key: "networkTransfer",
    text: "本人本行轉帳功能",
  },
  {
    key: "networkAgreedTransfer",
    text: "約定轉帳功能",
    tip: "約定轉入帳號限額為200萬/筆，300萬/日。",
  },
  {
    key: "networkOTPService",
    text: "OTP簡訊密碼服務",
    tip: "開啟OTP簡訊密碼服務，系統將於「非約定轉帳」時發送認證密碼簡訊至手機以完成轉帳。非約定轉帳「語音/網銀」限額為5萬/筆，10萬/日，20萬/月。",
  },
  {
    key: "networkVoiceService",
    text: "語音服務",
  },
];

const handleValidationFailed = (value) => {
  if (value.length > 0) {
    networkUsernameMessage.value = value[0];
  } else {
    networkUsernameMessage.value = "";
  }
  updateError(errors, "networkUsername");
};

const isValid = (val) => {
  if (hasReservePassbook.value) return true;
  if (typeof val !== "string" || val === "") {
    return false;
  }
  return val ? true : false;
};

/** 錯誤驗證 */
const errors = reactive({
  networkUsername: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        hasReservePassbook.value ||
        !isEmpty(pageInfo.networkUsername) ||
        "請輸入使用者代號",
      () => networkUsernameMessage.value.length === 0 || "",
    ],
  },
  networkTransfer: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isValid(pageInfo.networkTransfer) || "請選擇",
  },
  networkAgreedTransfer: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isValid(pageInfo.networkAgreedTransfer) || "請選擇",
  },
  networkOTPService: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isValid(pageInfo.networkOTPService) || "請選擇",
  },
  networkVoiceService: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isValid(pageInfo.networkVoiceService) || "請選擇",
  },
});

/** 有申請約定轉入帳號 */
const hasTransAgreedAccount = computed(
  () =>
    pageInfo.agreedTransfer === "Y" || pageInfo.networkAgreedTransfer === "Y"
);

// --- methods ---
/** 略過此步驟 */
const skipStep = () => {
  pageInfo.isNnbApply = "N";
  pageInfo.networkUsername = "";
  pageInfo.networkTransfer = "N";
  pageInfo.networkAgreedTransfer = "N";
  pageInfo.networkOTPService = "N";
  pageInfo.networkVoiceService = "N";
  if (pageInfo.agreedTransfer === "Y") {
    // 有申請約定轉入帳號
    goNext(2);
  } else {
    goNext(3);
  }
};

/** 上一步 */
const goBack = () => {
  goPrev();
};

/** 下一步 */
const nextStep = async () => {
  const formValid = validateInputs(errors);
  if (formValid) {
    // 儲存頁面資料
    pageInfo.isNnbApply = "Y";
    const success = await savePageData();
    if (!success) return;

    if (pageType.value === "modify") {
      goToStep(3, "normal");
      return;
    }
    redirectPage();
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

const redirectPage = () => {
  if (hasTransAgreedAccount.value) {
    goNext(2);
  } else {
    goNext(3);
  }
};

// --- watch ---
watch(
  () => pageInfo.networkAgreedTransfer,
  (newVal, oldVal) => {
    if (oldVal === "N" && newVal === "Y") {
      pageType.value = "normal";
    }
  }
);

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { actServ, actOnlineBank, birthday, mobileNo, email } = response.body;
  const accountServiceInfoData = {
    agreedTransfer: actServ?.enableSchdTrans,
    // actOnlineBank
    passbook: actServ?.needPassbook ?? "",
    isNnbApply: actOnlineBank?.needApplyNib ?? "", //是否開通網路銀行(Y:是 N:否) ????
    // networkUsername: actOnlineBank?.userId, //使用者代號
    networkTransfer: actOnlineBank?.enableNibTransfer ?? "Y", //啟用網銀本人本行轉帳功能(Y:是 N:否)
    networkAgreedTransfer: actOnlineBank?.enableNibSchdTransfer, //網銀約定轉帳功能(Y:是 N:否)
    networkOTPService: actOnlineBank?.enableNibOtpSms ?? "Y", //OTP簡訊密碼服務(Y:是 N:否)
    networkVoiceService: actOnlineBank?.enableNibVoice ?? "N", //網銀語音服務(Y:是 N:否)
  };
  if (actOnlineBank?.userId?.length > 0) {
    accountServiceInfoData.networkUsername = actOnlineBank?.userId;
  }

  setPageInfo(accountServiceInfoData);
  personalInfo.birthday = birthday;
  personalInfo.mobileNo = mobileNo;
  personalInfo.email = email;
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
.skip-step-text {
  text-align: left;
  color: var(--primary-color);
}

.tooltip-icon {
  align-self: center;
}
</style>
