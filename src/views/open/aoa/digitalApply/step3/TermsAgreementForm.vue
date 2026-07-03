<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">同意約定事項</div>
      </div>

      <div class="item-group-12">
        <div class="heading-h6">申請證劵約定項目</div>
        <ul class="item-group-12 paragraph-body1 small-dot">
          <li>買賣國內證劵</li>
          <li>買賣國外證劵(複委託)</li>
          <li>證劵網路查詢餘額</li>
        </ul>
        <div class="paragraph-body2">
          待元大證券開戶完成後，作為撥轉收付之約定帳號。如需變更/取消約定申請，請登入網路銀行進行修改。
        </div>
        <Checkbox
          v-model="selectedOptions"
          :showError="errors.checkbox.type === 'error'"
          :options="checkboxItems"
          @link-clicked="handleSelectedCheckbox"
        />
      </div>
      <teleport to="body">
        <ConsentDialog
          ref="consentDialogRef"
          :key="dialog.key"
          :visible="dialog.open"
          :title="'同意書'"
          :isPdf="false"
          :btn-list="dialog.btn"
          @close="closeDialog"
        >
          <template #content>
            <component :is="SecuritiesDebitAgreement"></component>
          </template>
        </ConsentDialog>
      </teleport>
    </div>

    <div>
      <Button class="button" @click="handleSubmit">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { inject, ref, reactive, nextTick } from "vue";
import { validateInputs, scrollToFirstError } from "@/utils/helperUtils";

// 條款手刻畫面
import SecuritiesDebitAgreement from "@/components/consent/SecuritiesDebitAgreement.vue";

const handleSubmit = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);
  if (formValid) {
    goNext(5);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

const checkboxItems = ref([
  {
    key: "ACCTService",
    text: "我已閱讀並同意證券委託扣款約定書",
    linkText: "證券委託扣款約定書",
    confirmed: false,
  },
]);

const handleSelectedCheckbox = async (checkbox) => {
  resetDialog();
  dialog.value.key = checkbox.key;
  dialog.value.open = true;
};

// #region -------- Dialog --------
const selectedOptions = ref([]);
const consentDialogRef = ref(null);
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
  resetDialog();
};

const errors = reactive({
  checkbox: {
    type: "default",
    message: "",
    valid: true,
    validator: () => checkboxItems.value[0].confirmed || "",
  },
});

const goNext = inject("goNext", () => {});
</script>

<style scoped>
.button {
  max-width: 100%;
}

.paragraph-body1 {
  text-align: left;
}

.paragraph-body2 {
  text-align: left;
  color: var(--neutral-500-color);
}

.small-dot li::marker {
  font-size: 13px;
}

ul {
  gap: 12px;
}
</style>
