<template>
  <div
    :class="[
      'item-group',
      { 'with-border': border, 'has-error-message': props.showError },
    ]"
  >
    <div
      v-for="option in options"
      :key="option.key"
      class="field-checkbox"
      :class="{
        'is-disabled': option.disabled,
      }"
    >
      <input
        type="radio"
        :id="option.key"
        :value="option"
        v-model="modelSelected"
        name="option"
        :disabled="option.disabled"
        @change="emitSelectedOption"
        class="custom-radio"
      />
      <label :for="option.key" class="paragraph-body1 custom-radio-label">
        <div class="item-group-landscape">
          <img
            :src="getRadioImage(option)"
            class="custom-radio-icon"
            :alt="option"
          />
          <span class="radio-name" v-html="option.name"></span>
        </div>
      </label>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits, defineModel } from "vue";

const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
  border: {
    type: Boolean,
    default: false,
  },
  showError: {
    type: Boolean,
    default: false,
  },
});

const emits = defineEmits(["update:selectedRadio"]);
const modelSelected = defineModel();

const emitSelectedOption = () => {
  emits("update:selectedRadio", modelSelected.value);
};

const getRadioImage = (option) => {
  if (props.showError && !modelSelected.value) {
    return new URL("@/assets/images/btns/radio-error.svg", import.meta.url)
      .href;
  }
  if (option.error && !option.disabled) {
    if (modelSelected.value && modelSelected.value.key === option.key) {
      return new URL("@/assets/images/btns/radio-checked.svg", import.meta.url)
        .href;
    }
    return new URL("@/assets/images/btns/radio-error.svg", import.meta.url)
      .href;
  }
  if (option.disabled) {
    return new URL("@/assets/images/btns/radio-disabled.svg", import.meta.url)
      .href;
  }
  if (modelSelected.value && modelSelected.value.key === option.key) {
    return new URL("@/assets/images/btns/radio-checked.svg", import.meta.url)
      .href;
  }
  return new URL("@/assets/images/btns/radio-unchecked.svg", import.meta.url)
    .href;
};
</script>

<style scoped>
.item-group {
  display: table;
  width: 100%;
  border-collapse: separate; /* 確保邊框分隔線顯示 */
}

.field-checkbox {
  display: table-row;
  border-radius: 8px;
  position: relative; /* 使絕對定位的分隔線生效 */
}

.field-checkbox:not(:last-child)::after {
  content: "";
  display: block;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 1px; /* 分隔線的高度 */
  background-color: var(--disabled-border-color); /* 分隔線顏色 */
  display: none; /* 預設隱藏分隔線 */
}

.item-group.with-border .field-checkbox:not(:last-child)::after {
  display: block; /* 當 border 為 true 時顯示分隔線 */
}

.item-group.with-border {
  border: 1px solid var(--disabled-border-color);
  border-radius: 8px;
  overflow: hidden; /* 確保內容不溢出 */
}

.custom-radio {
  display: none;
}

.custom-radio-icon {
  height: 1rem;
  margin-right: 8px;
  margin-left: 8px;
  margin-top: 1px;
  width: 1rem;
}

.custom-radio-label {
  color: var(--text-color);
  cursor: pointer;
  display: table-cell;
  position: relative;
  text-align: left;
  padding: 8px;
}

.is-disabled .custom-radio-label {
  color: var(--disabled-text-color);
}

.radio-name {
  gap: 8px;
  word-break: break-word;
}
</style>
