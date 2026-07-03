<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">服務功能</div>
      </div>

      <div class="item-group-20">
        <!--晶片金融卡start-->
        <div class="item-group-4">
          <div class="heading-h6">晶片金融卡</div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="serviceFunction.debitCard"
              type="single"
              :required="true"
              :options="toggleGroupList.apply"
            />
          </div>
        </div>
        <!--晶片金融卡end-->
        <!--晶片金融卡非約轉功能start-->
        <div class="item-group-4" v-if="!serviceFunction.acctTypeThree">
          <div class="heading-h6">晶片金融卡非約轉功能</div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="serviceFunction.nonAgreedTransfer"
              type="single"
              :required="true"
              :options="toggleGroupList.apply"
            />
          </div>
        </div>
        <!--晶片金融卡非約轉功能end-->
        <!--晶片金融卡繳費功能start-->
        <!-- <div class="item-group-4" v-if="faceMeInfo.ageRange !== '5'">
          <div class="heading-h6">晶片金融卡繳費功能</div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="serviceFunction.usePay"
              type="single"
              :required="true"
              :options="toggleGroupList.apply"
            />
          </div>
        </div> -->
        <!--晶片金融卡繳費功能end-->
        <template v-if="serviceFunction.showTel">
          <div class="divider"></div>
          <!--電話銀行 start-->
          <div class="item-group-4">
            <div class="heading-h6">電話銀行</div>
            <div class="item-group-landscape">
              <ToggleGroup
                v-model="serviceFunction.phoneBank"
                type="single"
                :required="true"
                :options="toggleGroupList.apply"
              />
            </div>
          </div>
          <template v-if="hasPhoneBank">
            <!--電話銀行密碼start-->
            <div class="item-group-4">
              <div class="heading-h6">電話銀行密碼</div>
              <FieldInput
                inputmode="numeric"
                inputType="password"
                placeholder="設定電話銀行密碼"
                :type="errors.phoneBankPassword.type"
                :message="
                  serviceFunction.phoneBankPassword.length === 0
                    ? '請設定電話銀行密碼'
                    : ''
                "
                v-model="serviceFunction.phoneBankPassword"
                maxLength="6"
                @input="
                  serviceFunction.phoneBankPassword =
                    serviceFunction.phoneBankPassword.replace(/[^0-9]/g, '')
                "
                @update:modelValue="updateError(errors, 'phoneBankPassword')"
              />
              <div class="paragraph-body2">輸入6位數字</div>
            </div>
            <!--電話銀行密碼 end-->
            <!--再次確認電話銀行密碼 start-->
            <div class="item-group-4">
              <div class="heading-h6">再次確認電話銀行密碼</div>
              <FieldInput
                inputmode="numeric"
                placeholder="設定電話銀行密碼"
                inputType="password"
                :type="errors.phoneBankPassword2.type"
                :message="errors.phoneBankPassword2.message"
                v-model="serviceFunction.phoneBankPassword2"
                maxLength="6"
                @input="
                  serviceFunction.phoneBankPassword2 =
                    serviceFunction.phoneBankPassword2.replace(/[^0-9]/g, '')
                "
                @update:modelValue="updateError(errors, 'phoneBankPassword2')"
              />
            </div>
            <!--再次確認電話銀行密碼end-->
          </template>
          <!--電話銀行end-->
        </template>
        <template v-if="serviceFunction.showUser">
          <div class="divider"></div>
          <!--網銀使用者代號start-->
          <div class="item-group-4">
            <div class="heading-h6">網銀使用者代號</div>
            <FieldInput
              placeholder="設定使用者代號"
              inputType="password"
              :type="errors.networkUsername.type"
              maxLength="12"
              :message="
                serviceFunction.networkUsername.length === 0
                  ? '請設定使用者代號'
                  : ''
              "
              v-model="serviceFunction.networkUsername"
              @update:modelValue="updateError(errors, 'networkUsername')"
            />
            <ValidationRules
              :inputValue="serviceFunction.networkUsername"
              :personalInfoConditions="personalInfo"
              @validationFailed="handleValidationUsernameFailed"
              type="act"
            />
          </div>
          <!--網銀使用者代號end-->
          <!--網銀密碼start-->
          <div class="item-group-4">
            <div class="heading-h6">網銀密碼</div>
            <FieldInput
              placeholder="設定網銀密碼"
              inputType="password"
              :type="errors.networkPassword.type"
              maxLength="16"
              :message="errors.networkPassword.message"
              v-model="serviceFunction.networkPassword"
              @update:modelValue="updateError(errors, 'networkPassword')"
            />
            <ValidationRules
              :inputValue="serviceFunction.networkPassword"
              :personalInfoConditions="personalInfo"
              @validationFailed="handleValidationPasswordFailed"
            />
          </div>
          <!--網銀密碼end-->
          <!--再次確認網銀密碼start-->
          <div class="item-group-4">
            <div class="heading-h6">再次確認網銀密碼</div>
            <FieldInput
              placeholder="設定網銀密碼"
              inputType="password"
              maxLength="16"
              :type="errors.networkPassword2.type"
              :message="errors.networkPassword2.message"
              v-model="serviceFunction.networkPassword2"
              @update:modelValue="updateError(errors, 'networkPassword2')"
            />
          </div>
          <!--再次確認網銀密碼end-->
        </template>
        <template v-if="serviceFunction.showSecurities">
          <!--加開證劵帳戶start-->
          <div class="divider"></div>
          <div class="item-group-4">
            <div class="heading-h6">加開證劵帳戶</div>
            <div class="item-group-landscape">
              <ToggleGroup
                v-model="serviceFunction.applySecuritiesAccount"
                type="single"
                :required="true"
                :options="toggleGroupList.agree"
                :disabled="serviceFunction.disableApplySecurities"
              />
            </div>
          </div>
          <Checkbox
            v-model="serviceFunction.selectedOptions"
            v-show="serviceFunction.applySecuritiesAccount === 'Y'"
            :showError="errors.applySecuritiesAccount.type === 'error'"
            :options="checkboxItems"
            @link-clicked="handleSelectedCheckbox"
          />
          <!--加開證劵帳戶end-->
          <!--專案推廣人(選填)start-->
          <div
            class="item-group-4"
            v-show="isAdult && serviceFunction.applySecuritiesAccount === 'Y'"
          >
            <div class="heading-h6">專案推廣人(選填)</div>
            <FieldInput
              inputmode="numeric"
              placeholder="輸入員工編號"
              v-model="serviceFunction.referrerId"
              maxLength="7"
              @input="
                serviceFunction.referrerId = serviceFunction.referrerId.replace(
                  /[^0-9]/g,
                  ''
                )
              "
              @onBlur="formatReferrerId"
            />
          </div>
          <!--專案推廣人(選填)end-->
        </template>
        <template v-if="serviceFunction.showCoupon">
          <div class="divider"></div>
          <!--是否有優惠代碼start-->
          <div class="item-group-4">
            <div class="heading-h6">是否有優惠代碼</div>
            <div class="item-group-landscape">
              <ToggleGroup
                v-model="serviceFunction.isCoupon"
                type="single"
                :options="toggleGroupList.yesNo"
              />
            </div>
          </div>
          <!--是否有優惠代碼end-->
          <!--優惠代碼start-->
          <div class="item-group-4" v-show="hasCouponCode">
            <div class="heading-h6">優惠代碼</div>
            <FieldInput
              placeholder="輸入優惠代碼"
              :type="errors.couponCode.type"
              :message="errors.couponCode.message"
              v-model="serviceFunction.couponCode"
              maxLength="10"
              @update:modelValue="updateError(errors, 'couponCode')"
            />
          </div>
          <!--優惠代碼end-->
        </template>
      </div>
    </div>

    <div>
      <div v-show="pageType === 'normal'" class="item-group-landscape">
        <Button outlined @click="handleGoPrev">上一步</Button>
        <Button @click="handleSubmit">下一步</Button>
      </div>
      <div v-show="pageType === 'modify'">
        <Button class="button" @click="handleSubmit">下一步</Button>
      </div>
    </div>
    <teleport to="body">
      <ConsentDialog
        ref="consentDialogRef"
        :key="dialog.key"
        :visible="dialog.open"
        :title="'同意書'"
        :isPdf="dialog.isPdf"
        :btn-list="dialog.btn"
        @close="closeDialog"
      >
        <!-- <template #content>
          <div ref="pdfRef" v-if="dialog.isPdf"></div>
        </template> -->
        <template #content>
          <CreditLoanApply3
            v-if="dialog.isPdf"
            :agrPro3Data="agrPro3Data"
          ></CreditLoanApply3>
        </template>
      </ConsentDialog>
    </teleport>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import {
  inject,
  computed,
  ref,
  reactive,
  watch,
  nextTick,
  onMounted,
} from "vue";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { convertADtoROCYear } from "@/utils/dateUtils";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useViewStateStore } from "@/stores/viewState";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";
import CreditLoanApply3 from "@/components/consent/CreditLoanApply3.vue";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import userService from "@/apis/user";
import aoaService from "@/apis/aoa";

// 條款pdf
// import loadPdf from "@/utils/pdfUtils";

const router = useRouter();

// Pinia
const userInfoStore = useUserInfoStore();
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const { setGlobalLoading } = useGlobalStore();

const personalData = userInfoStore.personalData;
const contactData = userInfoStore.contactData;
const viewStateStore = useViewStateStore();
const serviceFunction = userInfoStore.serviceFunction;
const faceMeInfo = userVerificationStore.faceMeInfo;

// inject
const pageType = inject("pageType");
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});

onMounted(() => {
  if (serviceFunction.selectedOptions.length > 0) {
    checkboxItems.value = serviceFunction.selectedOptions;
  }
});

const personalInfo = ref({
  custId: personalData.custId, // "A1234567819",
  mobile: contactData.mobile, // "0900123456",
  birthday: personalData.birthday, //"20200101",
  email: personalData.email, // cmos0715@yuanta.com
});

// 取今日日期(民國年月日)
const getNewROCDate = computed(() => {
  const date = new Date();
  const year = convertADtoROCYear(date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
});

const agrPro3Data = {
  title: "資料共享同意書",
  content1: [
    "立同意書人",
    personalData.chineseName,
    "(以下簡稱「本人」)因透過元大商業銀行股份有限公司(以下簡稱「元大銀行」)電子平台向元大證券股份有限公司(以下簡稱「元大證券」)申請開立證券帳戶，謹此聲明已充分瞭解、知悉並同意如下事項：",
  ],
  content2: [
    "元大銀行為提升客戶向元大證券申請開立證券帳戶之便利性，減少客戶重複輸入資料、辨識風險、進行風險管理及合作辦理業務等目的，將與元大證券依個人資料保護法及金融機構間資料共享指引相關規定，合作辦理客戶資料共享業務(以下簡稱「客戶資料共享」)。",
    "本人瞭解本人得自由選擇是否同意客戶資料共享，惟本人知悉若拒絕客戶資料共享，將無法透過元大銀行電子平台向元大證券申請開立證券帳戶，須另依元大證券開戶規定，自行向元大證券申請開立證券帳戶。",
    "本人已充分閱讀並理解前開事項，茲此同意元大銀行基於前述目的，得將本人證件影像檔、姓名、身分證統一編號、發證日期、發證地點、身分證換補領狀態、出生年月日、性別、出生地、戶籍地址、通訊地址、聯絡電話（包括住宅及行動電話、傳真號碼等）、電子信箱、客戶任職公司之資料（包括公司名稱、公司電話等）、開戶狀態、客戶於元大銀行開立之帳戶資料（包括分行別、臺(外)幣銀行帳號、存摺封面影像等）等資料提供予元大證券，作為元大證券辦理證券帳戶開戶、帳戶管理、辨識風險等相關作業使用；並同意元大證券得將本人於元大證券開戶情形、證券/期貨市場委託人違約資料、擁有我國以外之稅務居民身分狀況等資料提供予元大銀行，作為元大銀行與元大證券合作辦理業務使用。",
  ],
  content3: [
    "此致",
    "元大商業銀行股份有限公司、元大證券股份有限公司",
    "立同意書人：" + personalData.chineseName,
    "身分證統一編號：" + personalData.custId,
    `中華民國${getNewROCDate.value}`,
  ],
};

const toggleGroupList = computed(() => ({
  enable: [
    { value: "Y", label: "開啟" },
    { value: "N", label: "不開啟" },
  ],
  apply: [
    { value: "Y", label: "申請" },
    { value: "N", label: "不申請" },
  ],
  agree: [
    { value: "Y", label: "同意" },
    { value: "N", label: "不同意" },
  ],
  yesNo: [
    { value: "Y", label: "是" },
    { value: "N", label: "否" },
  ],
}));

// 設定開啟貼心提醒
viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(5);

const hasPhoneBank = computed(() => {
  return serviceFunction.phoneBank === "Y";
});

const hasCouponCode = computed(() => {
  return serviceFunction.isCoupon === "Y";
});

const isAdult = computed(() => {
  return faceMeInfo.ageRange === "1" ? false : true;
});

const formatReferrerId = () => {
  if (!serviceFunction.referrerId) return;

  let raw = serviceFunction.referrerId.trim();

  if (raw.length >= 5) {
    raw = raw.padStart(7, "0");
  }
  serviceFunction.referrerId = raw;
};

const checkboxItems = ref([
  {
    key: "ACCTService",
    text: "我已閱讀並同意資料共享同意書",
    linkText: "資料共享同意書",
    confirmed: false,
  },
]);

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  if (!checkbox.key.startsWith("checkbox")) {
    dialog.value.isPdf = true;
    await nextTick();
    // 只在這裡載入你需要的 PDF
    // const pdfModule = await dialogPdfs[checkbox.key]();
    // const src = pdfModule.default;
    // await loadPdf(src, pdfRef);
    consentDialogRef.value?.checkScroll();
  }
};
//#endregion

// #region -------- Dialog --------
const consentDialogRef = ref(null);
// const pdfRef = ref(null);
const dialogRaw = {
  open: false,
  isPdf: false, // 判斷是否 loadPdf
  btn: [], // {type :"close會回傳的值", text :"按鈕名稱", }
  key: "",
  data: {},
};

const dialog = ref({ ...dialogRaw });

const resetDialog = () => {
  dialog.value = { ...dialogRaw };
};

// const dialogPdfs = {
//   ACCTService: () => import("@/assets/pdf/ACCTService_V11309_QRcode.pdf"),
// };

const closeDialog = (dialogObj) => {
  console.log("dialogObj", dialogObj);
  console.log("dialog", dialog.value);
  if (dialogObj.status === "Y") {
    // 先找到要打勾的項目
    const item = checkboxItems.value.find((i) => i.key === dialog.value.key);

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      serviceFunction.selectedOptions = [
        ...serviceFunction.selectedOptions,
        item,
      ];
    }
  }
  resetDialog();
};

const errors = reactive({
  phoneBankPassword: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !hasPhoneBank.value ||
        !serviceFunction.showTel ||
        !isEmpty(serviceFunction.phoneBankPassword) ||
        "請設定電話銀行密碼",
      () =>
        !hasPhoneBank.value ||
        !serviceFunction.showTel ||
        serviceFunction.phoneBankPassword.length === 6 ||
        "123",
    ],
  },
  phoneBankPassword2: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !hasPhoneBank.value ||
        !serviceFunction.showTel ||
        !isEmpty(serviceFunction.phoneBankPassword2) ||
        "請設定電話銀行密碼",
      () =>
        !hasPhoneBank.value ||
        !serviceFunction.showTel ||
        serviceFunction.phoneBankPassword2 ===
          serviceFunction.phoneBankPassword ||
        "需與電話銀行密碼欄位輸入相同",
    ],
  },
  networkUsername: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !serviceFunction.showUser ||
        !isEmpty(serviceFunction.networkUsername) ||
        "請設定使用者代號",
      () => !serviceFunction.showUser || userNameMsg.value.length === 0 || "",
    ],
  },
  networkPassword: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !serviceFunction.showUser ||
        !isEmpty(serviceFunction.networkPassword) ||
        "請設定網銀密碼",
      () =>
        !serviceFunction.showUser ||
        serviceFunction.networkUsername !== serviceFunction.networkPassword ||
        "網銀代號與密碼不可設定相同",
      () =>
        !serviceFunction.showUser ||
        networkPasswordMsg.value.length === 0 ||
        "",
    ],
  },
  networkPassword2: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !serviceFunction.showUser ||
        !isEmpty(serviceFunction.networkPassword2) ||
        "請設定網銀密碼",
      () =>
        !serviceFunction.showUser ||
        serviceFunction.networkPassword === serviceFunction.networkPassword2 ||
        "需與網銀密碼欄位輸入相同",
    ],
  },
  applySecuritiesAccount: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      serviceFunction.applySecuritiesAccount === "N" ||
      !isAdult.value ||
      !serviceFunction.showSecurities ||
      (serviceFunction.applySecuritiesAccount === "Y" &&
        checkboxItems.value[0].confirmed) ||
      "",
  },
  couponCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !hasCouponCode.value ||
      !serviceFunction.showCoupon ||
      !isEmpty(serviceFunction.couponCode) ||
      "請輸入優惠代碼",
  },
});

const userNameMsg = ref([]);
const handleValidationUsernameFailed = (value) => {
  userNameMsg.value = value;
  updateError(errors, "networkUsername");
};

const networkPasswordMsg = ref([]);
const handleValidationPasswordFailed = (value) => {
  networkPasswordMsg.value = value;
  updateError(errors, "networkPassword");
};

// 網銀帳號/網銀密碼 連動驗證
watch(
  () => [serviceFunction.phoneBankPassword],
  () => {
    // 欄位有值才開始驗證
    if (serviceFunction.phoneBankPassword2.length > 0) {
      updateError(errors, "phoneBankPassword2");
    }
  }
);

// 網銀帳號/網銀密碼 連動驗證
watch(
  () => [serviceFunction.networkUsername],
  () => {
    // 欄位有值才開始驗證
    if (serviceFunction.networkPassword.length > 0) {
      updateError(errors, "networkPassword");
    }
  }
);

// 網銀密碼/再次確認網銀密碼 連動驗證
watch(
  () => [serviceFunction.networkPassword],
  () => {
    // 欄位有值才開始驗證
    if (serviceFunction.networkPassword2.length > 0) {
      updateError(errors, "networkPassword2");
    }
  }
);

const getE2eeResp = async () => {
  const data = {
    custId: personalData.custId,
    userId: serviceFunction.networkUsername,
    userPwd: serviceFunction.networkPassword,
  };
  let e2eeConfig = {};
  try {
    const response = await userService.e2eeConfig(data);
    if (response?.status === 200 && response.body) {
      e2eeConfig = response.body;
    }
  } catch (error) {
    console.error("API 呼叫失敗:", error);
  }
  let e2eeUtils = Object.create(e2eeObject); // eslint-disable-line

  let { publicKey, sysCurrTimeMillis } = e2eeConfig;

  // 防錯：檢查必要欄位是否存在
  if (!publicKey || !sysCurrTimeMillis) {
    console.error("加密設定缺少必要欄位 publicKey 或 sysCurrTimeMillis");
    return null;
  }
  return {
    encSessionKey: e2eeUtils.genAesKey(publicKey, 256, sysCurrTimeMillis),
    encPhoneBankPassword: serviceFunction.phoneBankPassword
      ? e2eeUtils.encryptData(serviceFunction.phoneBankPassword, 1)
      : "",
    encNetworkPassword: serviceFunction.networkPassword
      ? e2eeUtils.encryptData(serviceFunction.networkPassword, 0)
      : "",
  };
};

const handleSubmit = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    // 如果有要填密碼才要做 e2ee 加密
    if (serviceFunction.phoneBankPassword || serviceFunction.networkPassword) {
      const e2eeResp = await getE2eeResp();

      if (!e2eeResp) {
        console.error("加密失敗，取消送出");
        return;
      }

      serviceFunction.encSessionKey = e2eeResp.encSessionKey;
      serviceFunction.encPhoneBankPassword = e2eeResp.encPhoneBankPassword;
      serviceFunction.encNetworkPassword = e2eeResp.encNetworkPassword;
    }
    userInfoStore.setStepStatus({ ServiceFunctionForm: "Y" });
    if (serviceFunction.applySecuritiesAccount === "Y") {
      // 判別是否可開集保戶-銀證開戶資格檢核
      const request = {
        applyCaseNo: personalData.applyCaseNo,
        refDoc: agrPro3DataToString(agrPro3Data),
      };
      setGlobalLoading(true);
      try {
        const response = await aoaService.chkStockAccountEligibility(request);
        if (response.status === 200 && response.body.errorCode === "200") {
          // 同意約定事項
          router.push({ name: "TermsAgreementForm" });
        } else {
          openErrorPopup(response.body.errMessage);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setGlobalLoading(false);
      }
    } else {
      pageType.value === "modify" ? goToStep(5, "normal") : goNext(5);
    }
  } else {
    userInfoStore.setStepStatus({ ServiceFunctionForm: "N" });
    await nextTick();
    scrollToFirstError();
  }
};

// 資料共享同意書物件轉字串
const agrPro3DataToString = (data) => {
  let result = "";
  for (const key in data) {
    if (key === "title") continue;
    const value = data[key];

    if (Array.isArray(value)) {
      result += value.join("");
    } else if (typeof value === "string") {
      result += value;
    }
  }
  return result;
};

// 不可開立 Popup
const openErrorPopup = (msg) => {
  const contentHtml = `<p>${msg}</p>`;
  confirmPopupStore.showDialog({
    cancelAble: false,
    title: "不可開立",
    content: contentHtml,
    buttonText2: "我知道了",
    buttonAction2: () => {
      closeApplySecurities();
    },
  });
};

// 加開證券戶選項變為不同意且反灰無法修改
const closeApplySecurities = () => {
  serviceFunction.applySecuritiesAccount = "N";
  serviceFunction.disableApplySecurities = true;
};

const handleGoPrev = () => {
  goPrev(3);
};
</script>

<style scoped>
.button {
  max-width: 100%;
}

.paragraph-body2 {
  text-align: left;
  color: var(--neutral-500-color);
}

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
.warning {
  color: var(--highlight-color);
}

.dialog-container {
  padding: 0 32px;
}

.button {
  max-width: 100%;
}

.dialog-footer {
  padding: 0 32px;
}
.inner-card-body {
  background-color: var(--white-color);
  margin: 0px;
  padding: 1rem 2rem;
}
</style>
