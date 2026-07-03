<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <div class="heading-h5">
      以其他銀行存款帳號，透過財金公司跨行金融帳戶資訊核驗機制進行身分驗證。
    </div>
    <div class="item-group-landscape hover-pointer">
      <div class="other-validate-group" @click="cifValidateStep">
        <div class="paragraph-body1-Link other-validate-text">
          以留存於本行的手機號碼驗證
        </div>
        <img
          title="This is a tooltip"
          src="@/assets/images/arrows/right.svg"
          alt="right icon"
        />
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-20">
      <div class="item-group-8">
        <div class="heading-h6">身分證字號</div>
        <div class="content">{{ maskPersonalId }}</div>
      </div>
      <div class="item-group-8">
        <div class="heading-h6">身分驗證方式</div>
        <div class="content">
          <div class="disable-button">存款帳號</div>
        </div>
      </div>
      <Dropdown
        title="銀行代碼"
        placeholder="請選擇"
        :options="getBankList()"
        :type="errors.otherBankCode.type"
        :message="errors.otherBankCode.message"
        v-model="personalData.otherBankCode"
      />
      <FieldInput
        title="存款帳號"
        placeholder="請輸入存款帳號"
        :type="errors.otherAccount.type"
        :message="errors.otherAccount.message"
        v-model="personalData.otherAccount"
        maxLength="16"
        inputmode="numeric"
        @input="transNumber('otherAccount')"
      />
      <FieldInput
        title="留存於他行的手機號碼"
        placeholder="請輸入手機號碼"
        :type="errors.otherPhone.type"
        :message="errors.otherPhone.message"
        v-model="personalData.otherPhone"
        maxLength="10"
        inputmode="numeric"
        @input="transNumber('otherPhone')"
      />
    </div>

    <Button class="button" @click="nextStep">確認</Button>
  </div>
</template>

<script setup>
import { ref, watch, computed, onMounted } from "vue";
import { useRouter } from "vue-router";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
import bankService from "@/apis/bank.js";
import userService from "@/apis/user";

import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { isPhone } from "@/utils/verificationUtils";
import { formatNumber, formatIDMask } from "@/utils/formatUtils";

const router = useRouter();
const { getBankList, setBankList } = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();
const loanPopupStore = useLoanPopupStore();
const { showLoanDialog } = loanPopupStore;
const userInfoStore = useUserInfoStore();

const personalData = computed(() => userInfoStore.personalData);

// --- States ---
const maskPersonalId = computed(() => {
  const personalId = personalData.value.personalId;
  return formatIDMask(personalId);
});
// const custInfo = ref({
//   maskMobileNo: personalData?.value.maskMobileNo,
// });
// const hascif = computed(() => custInfo.value.maskMobileNo);

const transNumber = (type) => {
  personalData.value[type] = formatNumber(personalData.value[type]);
};

// 以留存於本行的手機號碼驗證
const cifValidateStep = () => {
  router.push({ name: "CreditLoanApply_PhoneOTP" });
};

const errors = ref({
  otherBankCode: { type: "default", message: "" },
  otherAccount: { type: "default", message: "" },
  otherPhone: { type: "default", message: "" },
});

/** 參數檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    { name: "otherBankCode", field: userInfoStore.personalData.otherBankCode },
    { name: "otherAccount", field: userInfoStore.personalData.otherAccount },
    { name: "otherPhone", field: userInfoStore.personalData.otherPhone },
  ];
  upErrorType(requiredFields);
  let isNotEmpty = requiredFields.every(({ field }) => Boolean(field));
  let isNotError = true;
  for (let attr in errors.value) {
    isNotError = isNotError && errors.value[attr].type !== "error";
  }
  return isNotEmpty && isNotError;
};

/** 下一步的資料驗證  */
const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      if (e.name === "otherPhone" && !isPhone(e.field)) {
        errors.value[e.name].type = "error";
        errors.value[e.name].message = "請輸入正確手機號碼格式";
      } else {
        errors.value[e.name].type = "default";
        errors.value[e.name].message = "";
      }
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

/** 欄位空值提示文字 */
const nullMessage = (item) => {
  switch (item) {
    case "otherBankCode":
      errors.value[item].message = "請選擇銀行代碼";
      break;
    case "otherAccount":
      errors.value[item].message = "請輸入存款帳號";
      break;
    case "otherPhone":
      errors.value[item].message = "請輸入手機號碼";
      break;
    default:
      break;
  }
};

watch(
  () => [userInfoStore.personalData.otherBankCode],
  () => validation("otherBankCode")
);
watch(
  () => [userInfoStore.personalData.otherAccount],
  () => validation("otherAccount")
);
watch(
  () => [userInfoStore.personalData.otherPhone],
  () => validation("otherPhone")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  if (userInfoStore.personalData[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

const nextStep = async () => {
  if (validateInputs()) {
    verifyOtherBank();
  }
};

// 取銀行列表
const getFetchBankList = async () => {
  bankService
    .bankList()
    .then((response) => {
      if (response.status === 200 && response.body) {
        let arr = response.body.map((item) => {
          return {
            ...item,
            value: item.code,
            label: item.code,
            label_right: item.fullname,
          };
        });
        setBankList(arr);
      }
    })
    .catch((error) => {
      console.error("Error fetching date:", error);
    });
};

// 他行驗證
const verifyOtherBank = () => {
  setGlobalLoading(true);
  const request = {
    custId: personalData.value.personalId,
    bankNo: personalData.value.otherBankCode.value,
    account: personalData.value.otherAccount,
    mobile: personalData.value.otherPhone,
  };
  userService
    .verifyOtherBank(request)
    .then(async (response) => {
      if (response.status === 200) {
        router.push({ name: "CreditLoanApply_OtherPhoneOTP2" });
      } else {
        const message =
          "基本資料不符，請再次確認。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。";
        const code = response.body?.code ? "(" + response.body.code + ")" : "";
        showLoanDialog({
          title: "貼心提醒",
          content: message + code,
          hideSpecialContact: true,
          buttonText2: "我知道了",
          buttonAction2: () => {},
        });
      }
    })
    .catch((error) => {
      console.error("Error fetching date:", error);
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

onMounted(() => {
  getFetchBankList();
});
</script>

<style scoped>
.button {
  max-width: 100%;
}

.disable-button {
  width: 100px;
  height: 40px;
  background-color: #cee5fd;
  color: var(--white-color);
  border: none;
  border-radius: 8px;
  font-family: var(--font-family);
  font-size: 16px;
  font-weight: 500;
  line-height: 40px;
  text-align: center;
}

.other-validate-group {
  display: flex;
  align-items: center;
  gap: 8px;
}

.other-validate-text {
  color: var(--primary-color);
}
</style>
