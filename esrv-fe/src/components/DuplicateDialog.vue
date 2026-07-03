<template>
  <Dialog :title="title" @close="onClose">
    <template #content>
      <div class="item-group-24 dialog-container">
        <div class="item-group-8">
          <div class="paragraph-body1-EN">{{ props.subTitle }}</div>
          <div style="color: var(--highlight-color)">
            {{ props.description }}
          </div>
        </div>
        <Checkbox :options="props.checkboxItems" v-model="confirmedItems" />
        <div class="item-group-8" v-if="!isFormType">
          <Dropdown
            title="重複原因"
            placeholder="請選擇"
            :options="props.reasonList"
            :type="errors.localDupCode.type"
            :message="errors.localDupCode.message"
            v-model="localDupCode"
            @change="updateError(errors, 'localDupCode')"
          />
          <InputTextArea
            v-if="isOtherReason"
            v-model="localDupDesc"
            maxLength="20"
            :type="errors.localDupDesc.type"
            :message="errors.localDupDesc.message"
            :rows="5"
            :cols="30"
            :auto-resize="true"
            @input="updateError(errors, 'localDupDesc')"
          />
        </div>
        <div
          v-if="!isFormType && isOtherReason"
          style="color: var(--highlight-color)"
        >
          確認後將發送驗證碼至你輸入的資訊
        </div>
      </div>
    </template>
    <template #footer>
      <div class="item-group-landscape dialog-container">
        <Button outlined @click="onClose">返回修改</Button>
        <Button :disabled="isConfirmDisabled" @click="onConfirm">確認</Button>
      </div>
    </template>
  </Dialog>
</template>

<script setup>
import { isEmpty, updateError, validateInputs } from "@/utils/helperUtils";
import { ref, reactive, computed } from "vue";

const props = defineProps({
  title: String,
  subTitle: String,
  description: String,
  checkboxItems: Array,
  reasonList: Array,
});

const emit = defineEmits(["close", "confirm"]);

const localDupCode = defineModel("dupCode");
const localDupDesc = defineModel("dupDesc");

const confirmedItems = ref([]);

const isFormType = computed(() => confirmedItems.value.length === 0);
const isOtherReason = computed(() => localDupCode.value.value === "9");
const isConfirmDisabled = computed(() => {
  if (localDupCode.value) {
    return isOtherReason.value ? !localDupDesc.value : false;
  } else {
    return true;
  }
});

const errors = reactive({
  localDupCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(localDupCode.value) || "請選擇重複原因",
  },

  localDupDesc: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      localDupCode.value !== "9" ||
      !isEmpty(localDupDesc.value) ||
      "請輸入重複原因",
  },
});

const onClose = () => emit("close");
const onConfirm = () => {
  // 1. 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    emit("confirm");
  }
};
</script>

<style scoped>
.dialog-container {
  padding: 0 32px;
}
</style>
