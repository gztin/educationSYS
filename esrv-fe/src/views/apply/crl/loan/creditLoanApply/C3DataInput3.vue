<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">申請/使用金融憑證</div>
    </div>
    <div class="heading-h5">接著進行身分驗證</div>

    <div class="item-group-24">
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
        :type="errors.bankCode.type"
        :message="errors.bankCode.message"
        v-model="c3Info.bankCode"
      />
      <FieldInput
        title="銀行帳號"
        placeholder="請輸入存款帳號"
        :type="errors.bankAccount.type"
        :message="errors.bankAccount.message"
        v-model="c3Info.bankAccount"
        maxLength="16"
        inputmode="numeric"
        @input="transNumber('bankAccount')"
      />
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
import bankService from "@/apis/bank.js";
import userService from "@/apis/user";
import { formatNumber } from "@/utils/formatUtils";

import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";

const router = useRouter();

const confirmPopupStore = useConfirmPopupStore();
const { showLoanDialog } = confirmPopupStore;

const { getBankList, setBankList } = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();
const userInfoStore = useUserInfoStore();
const personalData = computed(() => userInfoStore.personalData);
const custInfo = computed(() => userInfoStore.custInfo);
const c3Info = computed(() => userInfoStore.c3Info);

const errors = ref({
  bankCode: { type: "default", message: "" },
  bankAccount: { type: "default", message: "" },
});

const transNumber = (type) => {
  c3Info.value[type] = formatNumber(c3Info.value[type]);
};

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  const requiredFields = [
    { name: "bankCode", field: userInfoStore.c3Info.bankCode },
    { name: "bankAccount", field: userInfoStore.c3Info.bankAccount },
  ];

  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

/** 下一步的資料驗證  */
const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

/** 欄位空值提示文字 */
const nullMessage = (item) => {
  switch (item) {
    case "bankCode":
      errors.value[item].message = "請選擇銀行代碼";
      break;
    case "bankAccount":
      errors.value[item].message = "請輸入存款帳號";
      break;
    default:
      break;
  }
};

watch(
  () => [userInfoStore.c3Info.bankCode],
  () => validation("bankCode")
);
watch(
  () => [userInfoStore.c3Info.bankAccount],
  () => validation("bankAccount")
);

/** 下一步的資料驗證  */
const validation = (item) => {
  if (userInfoStore.c3Info[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  } else {
    errors.value[item].type = "error";
    nullMessage(item);
  }
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_C3DataInput2" });
};

const nextStep = () => {
  if (validateInputs()) {
    if (c3Info.value.bankCode.value === "806") {
      verifyBank();
    } else {
      verifyOtherBank();
    }
  }
};

// 取銀行列表
const getFetchBankList = () => {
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
    bankNo: c3Info.value.bankCode.value,
    account: c3Info.value.bankAccount,
    mobile: personalData.value.useCifPhone
      ? custInfo.value.mobileNo
      : personalData.value.otherPhone,
  };
  userService
    .verifyOtherBank(request)
    .then(async (response) => {
      if (response.status === 200) {
        router.push({ name: "CreditLoanApply_C3DataInput4" });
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

// 本行驗證
const verifyBank = () => {
  setGlobalLoading(true);
  const request = {
    custId: personalData.value.personalId,
    bankNo: c3Info.value.bankCode.value,
    account: c3Info.value.bankAccount,
  };
  userService
    .verifyBank(request)
    .then(async (response) => {
      if (response.status === 200) {
        router.push({ name: "CreditLoanApply_C3DataInput4" });
      } else {
        const message =
          "帳戶資料不符，請改以其他帳戶驗證。若有任何問題，請洽臨櫃或本行客服專線：02-21821988、0800-688-168。";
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

onMounted(async () => {
  await getFetchBankList();
  // 初始值元大銀行
  if (userInfoStore.c3Info) {
    userInfoStore.c3Info.bankCode = {
      code: "806",
      fullname: "元大銀行",
      label: "806",
      label_right: "元大銀行",
      shortname: "元大銀行",
      value: "806",
    };
  }
});
</script>

<style scoped>
.content {
  color: #737373;
  font-size: 16px;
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
</style>
