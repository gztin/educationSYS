<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">申請/使用金融憑證</div>
    </div>
    <div class="heading-h5">請同意授權條款</div>

    <div class="item-group-24">
      <Checkbox
        v-model="selectedConsentOptions"
        :options="checkboxItems"
        :showError="showError"
        :keepBlack="true"
        @link-clicked="handleSelectedCheckbox"
      />
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>

    <!--同意書對話框1 -->
    <ConsentDialog
      :visible="openConsentForm1"
      :title="'同意書'"
      :isPdf="false"
      @close="handleClose1"
      @scrolledToBottom="handleScrolledToBottom1"
      @whitoutScrollButton="handleWhitoutScrollButton1"
    >
      <template #content>
        <C3LicenseAgreement1></C3LicenseAgreement1>
      </template>
      <template #footer>
        <div class="dialog-container">
          <Button
            class="button"
            :disabled="isReadAndAgree1"
            @click="handleConfirm1"
            >我已閱讀並同意</Button
          >
        </div>
      </template>
    </ConsentDialog>
    <!--同意書對話框2 -->
    <ConsentDialog
      :visible="openConsentForm2"
      :title="'同意書'"
      :isPdf="false"
      @close="handleClose2"
      @scrolledToBottom="handleScrolledToBottom2"
      @whitoutScrollButton="handleWhitoutScrollButton2"
    >
      <template #content>
        <C3LicenseAgreement2></C3LicenseAgreement2>
      </template>
      <template #footer>
        <div class="dialog-container">
          <Button
            class="button"
            :disabled="isReadAndAgree2"
            @click="handleConfirm2"
            >我已閱讀並同意</Button
          >
        </div>
      </template>
    </ConsentDialog>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Checkbox from "@/components/Checkbox.vue";
import ConsentDialog from "@/components/ConsentDialog.vue";
import C3LicenseAgreement1 from "@/components/consent/C3LicenseAgreement1.vue";
import C3LicenseAgreement2 from "@/components/consent/C3LicenseAgreement2.vue";
import c3Service from "@/apis/c3.js";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";

const router = useRouter();
const { setGlobalLoading } = useGlobalStore();
const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode } = loanPopupStore;

const userInfoStore = useUserInfoStore();
const applyDetails = computed(() => userInfoStore.applyDetails);
const personalData = computed(() => userInfoStore.personalData);
// const c3Info = computed(() => userInfoStore.c3Info);

const showError = ref(false);
const errors = ref({
  checkbox: { type: "default", message: "" },
});

// 同意書
const openConsentForm1 = ref(false);
const openConsentForm2 = ref(false);
const isReadAndAgree1 = ref(true);
const isReadAndAgree2 = ref(true);
const selectedConsentOptions = ref([]);
const checkboxItems = ref([
  {
    key: "checkbox1",
    text: "我已詳閱並同意查調公務機關資料授權書、金融機構透過財團法人金融聯合徵信中心蒐集個人資料告知事項暨個人資料提供同意書，且同意授權貴行得自申請日起1個月內，透過聯徵中心查詢本人最新年度所得資料，並同意貴行依本人之前開授權自行填載授權書之授權有效期限。",
    linkText:
      "查調公務機關資料授權書、金融機構透過財團法人金融聯合徵信中心蒐集個人資料告知事項暨個人資料提供同意書",
    confirmed: false,
  },
  {
    key: "checkbox2",
    text: "我已詳閱並同意元大商業銀行金融憑證申請與使用約定條款。",
    linkText: "元大商業銀行金融憑證申請與使用約定條款",
    confirmed: false,
  },
]);

const handleSelectedCheckbox = (checkbox) => {
  switch (checkbox.key) {
    case "checkbox1":
      openConsentForm1.value = true;
      break;
    case "checkbox2":
      openConsentForm2.value = true;
      break;
    default:
      console.log("Unknown checkbox selected");
  }
};

// 同意書1
const handleClose1 = () => {
  openConsentForm1.value = false;
};
const handleScrolledToBottom1 = () => {
  isReadAndAgree1.value = false;
};
const handleConfirm1 = () => {
  openConsentForm1.value = false;
  checkboxItems.value[0].confirmed = true;
  selectedConsentOptions.value = [
    ...selectedConsentOptions.value,
    checkboxItems.value[0],
  ];
};
const handleWhitoutScrollButton1 = () => {
  isReadAndAgree1.value = false;
};

// 同意書2
const handleClose2 = () => {
  openConsentForm2.value = false;
};
const handleScrolledToBottom2 = () => {
  isReadAndAgree2.value = false;
};
const handleConfirm2 = () => {
  openConsentForm2.value = false;
  checkboxItems.value[1].confirmed = true;
  selectedConsentOptions.value = [
    ...selectedConsentOptions.value,
    checkboxItems.value[1],
  ];
};
const handleWhitoutScrollButton2 = () => {
  isReadAndAgree2.value = false;
};

//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    {
      name: "checkbox",
      validate: () => true,
      field: checkboxItems.value.every((item) =>
        selectedConsentOptions.value.some(
          (selected) => selected.key === item.key
        )
      ),
    },
  ];
  upErrorType(requiredFields);
  return requiredFields.every(
    ({ field, validate }) => Boolean(field) && validate()
  );
};

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      switch (e.name) {
        case "checkbox":
          showError.value = !e.field;
          break;
        default:
          break;
      }
    }
  });
};

// 儲存聯徵同意書版次、約定條款版次
const agreeTermsLog = () => {
  setGlobalLoading(true);
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: applyDetails.value.applyCaseNo,
    jcicAgreeVer: "V11402_6C",
    c3AgreeVer: "V11402_6C",
    businessType: "credit",
  };

  c3Service
    .agreeTermsLog(request)
    .then((response) => {
      if (response.status === 200 && response.body?.c3Uuid) {
        const params = { uuid: response.body.c3Uuid };
        router.push({ name: "C3ValidCert", state: { params } });
      } else {
        handleLoanErrorCode(response.body?.code, {
          verified: true,
          code: response.body?.code,
          msg: response.body?.message,
        });
      }
    })
    .catch((error) => {
      handleLoanErrorCode(error.body?.code, {
        verified: true,
        code: error.body?.code,
        msg: error.body?.message,
      });
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_C3DataInput3" });
};

const nextStep = () => {
  if (validateInputs()) {
    // router.push({ name: "CreditLoanApply_C3DataInput5" });
    agreeTermsLog();
  }
};
</script>

<style scoped>
.dialog-container {
  padding: 0 32px;
}
.button {
  max-width: 100%;
}
</style>
