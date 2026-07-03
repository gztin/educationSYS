<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">關懷提問事項</div>
    </div>

    <div class="heading-h5">
      申請人向貴行申請貸款(下稱「本貸款」)，茲聲明以下內容皆為本人自行確認並勾選無誤。
    </div>

    <div class="item-group-20">
      <div
        class="item-group-4"
        v-for="detail in careQuestions"
        :key="detail.key"
      >
        <div class="heading-h6">{{ detail.text }}</div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="applyDetails[detail.key]"
            type="single"
            :options="detail.options ?? []"
            @update:model-value="updateError(detail.key)"
          >
          </ToggleGroup>
        </div>
        <ErrorMessage :message="errors[detail.key]?.message" />
      </div>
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
import { computed, reactive } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import ErrorMessage from "@/components/ErrorMessage.vue";
import ToggleGroup from "@/components/ToggleGroup";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { isString, validateExecuter } from "@/utils/helperUtils";

const router = useRouter();
const confirmPopupStore = useConfirmPopupStore();
const userInfoStore = useUserInfoStore();
const applyDetails = computed(() => userInfoStore.applyDetails);

const careQuestions = [
  {
    key: "careQ1",
    text: "請問申請人是否受他人的指示、要求、利誘或脅迫等非出於自由意志下而決定申請本貸款？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "careQ2",
    text: "請問申請人貸款申請書的資金用途是否由他人幫忙而非本人親自勾選？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "careQ3",
    text: "請問申請人在申請本貸款過程中，是否經本行人員勸誘以貸款方式取得資金投資金融商品？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "careQ4",
    text: "請問申請人在申請本貸款過程中，是否有本行人員以本貸款以外之金融商品作為預售條件，或以其它不當利益之方式為勸誘或招攬本貸款？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "careQ5",
    text: "請問申請人申辦此貸款是否透過民間貸款公司協助辦理或送件？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
  {
    key: "careQ6",
    text: "以上問題是否由他人指示進行回答？",
    options: [
      { value: "Y", label: "是" },
      { value: "N", label: "否" },
    ],
  },
];

// 錯誤驗證
const errors = reactive({
  careQ1: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.careQ1) || "請選擇",
  },
  careQ2: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.careQ2) || "請選擇",
  },
  careQ3: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.careQ3) || "請選擇",
  },
  careQ4: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.careQ4) || "請選擇",
  },
  careQ5: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.careQ5) || "請選擇",
  },
  careQ6: {
    type: "default",
    message: "",
    valid: true,
    validator: () => isString(applyDetails.value.careQ6) || "請選擇",
  },
});

/** 檢核表單 */
const validateInputs = () => {
  Object.keys(errors).forEach((keyName) => {
    updateError(keyName);
  });

  // 有error進入下一步
  return Object.keys(errors).every((field) => errors[field].valid === true);
};

/** 更新錯誤訊息 */
const updateError = (keyName) => {
  const target = errors[keyName];

  if (target) {
    const validateResult = validateExecuter(target);
    target.type = validateResult.type;
    target.message = validateResult.message;
    target.valid = validateResult.valid;
  }
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_DataInput4" });
};

const nextStep = () => {
  if (validateInputs()) {
    if (
      applyDetails.value.careQ1 === "Y" ||
      applyDetails.value.careQ2 === "Y" ||
      applyDetails.value.careQ3 === "Y" ||
      applyDetails.value.careQ4 === "Y" ||
      applyDetails.value.careQ5 === "Y" ||
      applyDetails.value.careQ6 === "Y"
    ) {
      confirmPopupStore.showDialog({
        title: "貼心提醒",
        content: "請確認關懷提問事項是否選擇正確。",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
    } else {
      router.push({ name: "CreditLoanApply_Preview" });
    }
  }
};
</script>
<style scoped>
.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.paragraph-body0 {
  justify-self: end;
  text-align: right;
  cursor: pointer;
  color: #076ed7;
}
.paragraph-body1 {
  justify-self: end;
  text-align: right;
  color: var(--text-color);
}

.paragraph-body1-EN {
  min-width: 20%;
  justify-self: start;
  text-align: left;
  color: #005bac;
}
</style>
