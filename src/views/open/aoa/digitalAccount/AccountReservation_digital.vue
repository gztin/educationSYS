<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">讓我先認識你</div>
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
          <div class="paragraph-body1 content">需為最新核發的本人證件</div>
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
          <div class="heading-h6">可收驗證碼的手機</div>
          <div class="paragraph-body1 content">
            身分核驗將發送簡訊驗證碼至留存本行手機
          </div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="item-group-20">
        <FieldInput
          title="身分證字號"
          placeholder="請輸入身分證字號"
          v-model="userInfo.personalIdMask"
          maxLength="10"
          :type="errors.personalId.type"
          :message="errors.personalId.message"
          @focus="handleIDFocus"
          @input="handleInput"
          @onBlur="handleIDBlur"
          @clear="handleIDClear"
        />
        <DateTextInput
          title="出生年月日"
          placeholder="YYYY/MM/DD"
          v-model="userInfo.birthdayFull"
          :type="errors.birthdayFull.type"
          :message="errors.birthdayFull.message"
          @update:modelValue="handleDateValueChange"
        />
      </div>
      <Checkbox
        v-model="selectedOptions"
        :options="checkboxItems"
        :showError="!errors.checkbox.valid"
        @link-clicked="handleSelectedCheckbox"
      />
    </div>
    <div class="item-group-landscape">
      <Button outlined @click="goToHome">回首頁</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
    <teleport to="body">
      <ConsentDialog
        ref="consentDialogRef"
        :key="dialog.key"
        :visible="dialog.open"
        :title="'同意書'"
        :isPdf="dialog.isPdf"
        :btn-list="dialog.btn"
        :form-data="dialog.data"
        @close="closeDialog"
      >
        <template #content>
          <div ref="pdfRef" v-if="dialog.isPdf"></div>
          <component v-else :is="currentDialog"></component>
        </template>
      </ConsentDialog>
    </teleport>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, nextTick } from "vue";
import { useRouter } from "vue-router";

import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useViewStateStore } from "@/stores/viewState";
import { useGlobalStore } from "@/stores/globalStore";

import userService from "@/apis/user.js";
import esrvService from "@/apis/esrv.js";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import DateTextInput from "@/components/DateTextInput.vue";
import Checkbox from "@/components/Checkbox.vue";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import Private from "@/components/consent/Private.vue";

import loadPdf from "@/utils/pdfUtils";
import { useStorage } from "@/utils/useStorage";
import { isValidIDorRCNumber, isValidDate } from "@/utils/verificationUtils";
import { calculateAge } from "@/utils/dateUtils";
import { isProduction } from "@/utils/commonUtils";

import {
  isEmpty,
  updateError,
  validateInputs,
  scrollToFirstError,
} from "@/utils/helperUtils";

import { formatIDInput, formatIDMask } from "@/utils/formatUtils";

onMounted(async () => {
  deleteSession(["token", "id"]);

  // 清空 store 所有資料
  userInfoStore.resetAll();
  // 取得 pdf url
  await getNibFile();
});
// Pinia
const confirmPopupStore = useConfirmPopupStore();

const viewStateStore = useViewStateStore();
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();

viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(null);

const router = useRouter();

const userInfo = userInfoStore.userInfo;

const { setPersonalData, setCustInfo } = userInfoStore;
const { setSession, deleteSession } = useStorage();

const errors = reactive({
  personalId: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePersonalId(),
  },
  birthdayFull: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(userInfo.birthdayFull) || "請輸入出生年月日",
      () => userInfo.birthdayFull.length === 10 || "請輸入正確的日期長度",
      () => isValidDate(userInfo.birthdayFull) || "請輸入正確的日期格式",
    ],
  },
  checkbox: {
    type: "default",

    message: "",
    valid: true,
    validator: () =>
      // 如果有選單，就驗證每個都要勾選，沒有就直接通過
      (checkboxItems.value || []).every((item) => item.confirmed),
  },
});
// #region -------- 身分證 --------

const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  userInfo.personalId = formatted;
  userInfo.personalIdMask = formatted;

  updateError(errors, "personalId");
};

const handleIDFocus = () => {
  userInfo.personalIdMask = userInfo.personalId;
};

const handleIDBlur = () => {
  userInfo.personalIdMask = formatIDMask(userInfo.personalId);
};

const handleIDClear = () => {
  userInfo.personalIdMask = "";
  userInfo.personalId = "";
  updateError(errors, "personalId");
};

// 身分證字號驗證
const validatePersonalId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(userInfo.personalId, 1);

  return errorStr.length ? errorStr : true;
};
//#endregion

//#region -------- 出生年月日 --------

const handleDateValueChange = (date) => {
  updateError(errors, "birthdayFull");
  if (date.length === 10) {
    const age = calculateAge(date);
    userInfo.age = age;
  }
};

//#endregion

//#region -------- 條款 --------
const selectedOptions = ref([]);
const checkboxItems = ref([
  {
    key: "PDFOAC01",
    text: "我已閱讀並同意帳戶往來暨相關服務約定書",
    linkText: "帳戶往來暨相關服務約定書",
    confirmed: false,
  },
  {
    key: "checkbox2",
    text: "我已閱讀並同意隱私權保護聲明",
    linkText: "隱私權保護聲明",
    confirmed: false,
  },
]);

const getNibFile = async () => {
  setGlobalLoading(true);
  try {
    const request = {
      fileKeys: ["PDFOAC01"],
    };
    const response = await esrvService.getNibFile(request);
    response.body.forEach((item) => {
      dialogPdfs.value[item.useFunctionKey] = item;
    });
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
  if (!checkbox.key.startsWith("checkbox")) {
    dialog.value.isPdf = true;
    await nextTick();
    try {
      setGlobalLoading(true); // 開始載入 PDF

      const originalPath = dialogPdfs.value[checkbox.key]?.filePath;
      if (!originalPath) throw new Error("找不到 PDF 路徑");

      // 根據環境決定 PDF 路徑
      const src = isProduction
        ? originalPath.replace(
            /^(https?:\/\/.+?)\/nib/,
            `${location.origin}/nib`
          )
        : originalPath.replace(/^(https?:\/\/.+?)\/nib/, "/pdf/nib");

      await loadPdf(src, pdfRef);

      consentDialogRef.value?.checkScroll();
    } catch (error) {
      console.error("PDF 載入失敗：", error);
      // 如果遇到跨域請求失敗，則改拿本地的檔案
      const pdfModule = await oringin_dialogPdfs[checkbox.key]();
      const src = pdfModule.default;
      await loadPdf(src, consentDialogRef);
      consentDialogRef.value?.checkScroll();
    } finally {
      setGlobalLoading(false); // 無論成功或失敗都結束 loading 狀態
    }
  }
};
//#endregion

// #region -------- Dialog --------
const consentDialogRef = ref(null);
const pdfRef = ref(null);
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

const currentDialog = computed(() => {
  return dialogComponents[dialog.value.key];
});
// TODO
const dialogComponents = {
  checkbox2: Private,
};
const oringin_dialogPdfs = {
  PDFOAC01: () => import("@/assets/pdf/ACCTService_V11409_QRcode.pdf"),
};
const dialogPdfs = ref({
  PDFOAC01: {},
});

const closeDialog = (dialogObj) => {
  if (dialogObj.status === "Y") {
    // 先找到要打勾的項目
    const item = checkboxItems.value.find((i) => i.key === dialog.value.key);

    // 確認有該項目後，若尚未打勾才改變confirmed並把值存進去selectedOptions
    if (item && !item.confirmed) {
      item.confirmed = true;
      selectedOptions.value = [...selectedOptions.value, item];
    }
  }
  const container = pdfRef?.value;
  if (container) {
    container.innerHTML = ""; // 清空 canvas
  }
  resetDialog();
};

// 你尚未持有數位存款帳戶，無法辦理帳戶升級 Popup
const openWithoutDigitalAccountPopup = () => {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: "你尚未持有數位存款帳戶，無法辦理帳戶升級。",
    cancelAble: false,
    buttonText2: "前往線上開戶",
    buttonAction2: () => {
      window.location.href =
        "https://www.education.example.com/bankwebIMG/event/Bank_Act2021/openacct/index.html";
    },
  });
};

//  檢查客戶身分
const birthdayCheck = () => {
  const data = {
    custId: userInfo.personalId,
    birthday: userInfo.birthdayFull,
  };
  userService
    .birthdayCheck(data)
    .then((response) => {
      if (response.status !== 9999) {
        if (response.body.maskMobileNo) {
          setPersonalData({ maskMobileNo: response.body.maskMobileNo });
          setCustInfo({ hascif: "Y" });
          setSession("id", userInfo.personalId);
          router.push({ name: "AccountPhoneOTP_digital" });
        } else {
          setCustInfo({ hascif: "N" });
          openWithoutDigitalAccountPopup();
        }
      } else {
        confirmPopupStore.showDialog({
          title: "貼心提醒",
          content: response.body?.message || "回傳資料有誤",
          cancelAble: false,
          buttonText2: "我知道了",
          buttonAction2: () => {
            router.push({ name: "Homepage" });
          },
        });
      }
    })
    .catch((error) => {
      console.error("Error fetching users:", error);
    });
};

const goToHome = () => {
  router.push({ name: "Homepage" });
};

const nextStep = async () => {
  // 1. 欄位驗證
  const formValid = validateInputs(errors);
  if (!formValid) {
    await nextTick();
    scrollToFirstError();
  } else {
    birthdayCheck();
  }
};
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
</style>
