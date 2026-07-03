<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">線上確認貸款條件</div>
      </div>
      <div class="heading-h5">請準備好</div>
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
          <div class="paragraph-body1 content">身分核驗需接收簡訊驗證碼</div>
        </div>
      </div>
      <div class="divider"></div>
      <div class="item-group-20">
        <FieldInput
          title="身分證字號"
          placeholder="請輸入身分證字號"
          v-model="data.personalIdMask"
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
          v-model="data.birthdayFull"
          :type="errors.birthdayFull.type"
          :message="errors.birthdayFull.message"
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
import { ref, reactive, computed, watch, nextTick } from "vue";
import { useRouter } from "vue-router";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import DateTextInput from "@/components/DateTextInput.vue";

import { useGlobalStore } from "@/stores/globalStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";

import loanService from "@/apis/loan.js";
import { useStorage } from "@/utils/useStorage";
import { isValidDate, isValidIDorRCNumber } from "@/utils/verificationUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import { formatIDInput, formatIDMask } from "@/utils/formatUtils";

const { setGlobalLoading } = useGlobalStore();

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode } = loanPopupStore;

const userInfoStore = useUserInfoStore();
const { setCustInfo, setPersonalData } = userInfoStore;

const router = useRouter();
const { setSession } = useStorage();
const personalData = computed(() => userInfoStore.personalData);

// States
const data = ref({
  personalId: "",
  birthdayFull: "",
});

const errors = reactive({
  personalId: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(data.value.personalId) || "請輸入身分證",
      () => validatePersonalId(),
    ],
  },
  birthdayFull: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(data.value.birthdayFull) || "請輸入出生年月日",
      () => data.value.birthdayFull.length === 10 || "請輸入正確的日期長度",
      () => isValidDate(data.value.birthdayFull) || "請輸入正確的日期格式",
    ],
  },
});

// #region -------- 身分證 --------

const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  data.value.personalId = formatted;
  data.value.personalIdMask = formatted;

  updateError(errors, "personalId");
};

const handleIDFocus = () => {
  data.value.personalIdMask = data.value.personalId;
};

const handleIDBlur = () => {
  data.value.personalIdMask = formatIDMask(data.value.personalId);
};

const handleIDClear = () => {
  data.value.personalIdMask = "";
  data.value.personalId = "";
  updateError(errors, "personalId");
};

// 身分證字號驗證
const validatePersonalId = () => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(data.value.personalId, 1);

  return errorStr.length ? errorStr : true;
};
//#endregion

// 帳號驗證
const verifyOnlineConfirmUser = () => {
  setGlobalLoading(true);
  const data = {
    custId: personalData.value.personalId,
    birthday: personalData.value.birthday,
  };
  loanService
    .verifyOnlineConfirmUser(data)
    .then((response) => {
      if (response.status !== 9999) {
        setPersonalData({ maskMobileNo: response.body.mobile });
        setCustInfo({ hascif: "Y" });
        setSession("id", personalData.value.personalId);
        router.push({ name: "OnlineComfirmPhoneOTP" });
      } else {
        handleLoanErrorCode(response.body?.code);
      }
    })
    .catch((error) => {
      handleLoanErrorCode(error.body?.code);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

// 回首頁
const goToHome = () => {
  router.push({ name: "LoanHomepage" });
};

// 下一步
const nextStep = async () => {
  const formValid = validateInputs(errors);

  if (!formValid) {
    await nextTick();
    scrollToFirstError();
  } else {
    setPersonalData({
      personalId: data.value.personalId,
      birthday: data.value.birthdayFull,
    });
    verifyOnlineConfirmUser();
  }
};

watch(
  () => [data.value.birthdayFull],
  () => updateError(errors, "birthdayFull")
);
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
