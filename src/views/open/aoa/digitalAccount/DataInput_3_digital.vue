<template>
  <div class="item-group-40">
    <div class="item-group-20">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">開戶目的</div>
      </div>

      <Dropdown
        placeholder="請選擇"
        title="存款資金來源"
        :options="showData.fundsCodeList"
        :type="errors.wealthSource.type"
        :message="errors.wealthSource.message"
        v-model="accountPurpose.wealthSource"
      />
      <Dropdown
        placeholder="請選擇"
        title="資產財富來源"
        :options="getWealthCodeList()"
        :type="errors.fundsSourcePurpose.type"
        :message="errors.fundsSourcePurpose.message"
        v-model="accountPurpose.fundsSourcePurpose"
      />
      <Dropdown
        placeholder="請選擇"
        title="預期交易金額"
        :options="getTransactionAmountCodeList()"
        :type="errors.expectedTransactionAmount.type"
        :message="errors.expectedTransactionAmount.message"
        v-model="accountPurpose.expectedTransactionAmount"
      />
      <Dropdown
        placeholder="請選擇"
        title="預期交易頻率"
        :options="getTransactionFrequencyCodeList()"
        :type="errors.expectedTransactionFrequency.type"
        :message="errors.expectedTransactionFrequency.message"
        v-model="accountPurpose.expectedTransactionFrequency"
      />

      <div class="item-group-20"></div>
      <div>
        <div class="item-group-landscape">
          <Button outlined @click="goBack">上一步</Button>
          <Button @click="nextStep">下一步</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";
import Dropdown from "@/components/Dropdown.vue";

// Pinia
//const dialogStore = useDialogStore();
const router = useRouter();
const userInfoStore = useUserInfoStore();
const accountPurpose = computed(() => userInfoStore.accountPurpose);
const userInfo = computed(() => userInfoStore.userInfo);
const {
  getFundsCodeList,
  getWealthCodeList,
  getTransactionAmountCodeList,
  getTransactionFrequencyCodeList,
} = useConstantsStore();

const showData = ref({
  fundsCodeList: getFundsCodeList(),
});

onMounted(() => {
  if (userInfoStore.personalData.occupation.value === "12") {
    showData.value.fundsCodeList = getFundsCodeList().filter(
      (e) => e.value != "01" && e.value != "07"
    );
  }

  if (userInfoStore.personalData.occupation.value === "13") {
    showData.value.fundsCodeList = getFundsCodeList().filter(
      (e) => e.value != "01" && e.value != "03" && e.value != "07"
    );
  }
});

const errors = ref({
  wealthSource: { type: "default", message: "" },
  fundsSourcePurpose: { type: "default", message: "" },
  expectedTransactionAmount: { type: "default", message: "" },
  expectedTransactionFrequency: { type: "default", message: "" },
});

//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    { name: "wealthSource", field: userInfoStore.accountPurpose.wealthSource },
    {
      name: "fundsSourcePurpose",
      field: userInfoStore.accountPurpose.fundsSourcePurpose,
    },
    {
      name: "expectedTransactionAmount",
      field: userInfoStore.accountPurpose.expectedTransactionAmount,
    },
    {
      name: "expectedTransactionFrequency",
      field: userInfoStore.accountPurpose.expectedTransactionFrequency,
    },
  ];
  upErrorType(requiredFields);
  return requiredFields.every(({ field }) => Boolean(field));
};

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      switch (e.name) {
        case "wealthSource":
          errors.value[e.name].message = "請選擇存款資金來源";
          break;
        case "fundsSourcePurpose":
          errors.value[e.name].message = "請選擇資產財富來源";
          break;
        case "expectedTransactionAmount":
          errors.value[e.name].message = "請選擇預期交易金額";
          break;
        default:
          errors.value[e.name].message = "請選擇預期交易頻率";
          break;
      }
    }
  });
};

watch(
  () => [userInfoStore.accountPurpose.wealthSource],
  () => validate("wealthSource")
);
watch(
  () => [userInfoStore.accountPurpose.fundsSourcePurpose],
  () => validate("fundsSourcePurpose")
);
watch(
  () => [userInfoStore.accountPurpose.expectedTransactionAmount],
  () => validate("expectedTransactionAmount")
);
watch(
  () => [userInfoStore.accountPurpose.expectedTransactionFrequency],
  () => validate("expectedTransactionFrequency")
);

const validate = (item) => {
  if (userInfoStore.accountPurpose[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  } else {
    errors.value[item].type = "error";
    switch (item) {
      case "wealthSource":
        errors.value[item].message = "請選擇存款資金來源";
        break;
      case "fundsSourcePurpose":
        errors.value[item].message = "請選擇資產財富來源";
        break;
      case "expectedTransactionAmount":
        errors.value[item].message = "請選擇預期交易金額";
        break;
      case "expectedTransactionFrequency":
        errors.value[item].message = "請選擇預期交易頻率";
        break;
      default:
        break;
    }
  }
};

const goBack = () => {
  if (userInfo.value.age > 18) {
    router.push({ name: "DataInput_1_digital" });
  } else {
    router.push({ name: "DataInput_2_digital" });
  }
};

const nextStep = () => {
  if (validateInputs()) {
    aoaDataUpload("6");
    router.push({ name: "DataInput_4_digital" });
  }
};
</script>

<style scoped></style>
