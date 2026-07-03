<template>
  <div :class="['custom-input-textarea', { 'custom-disabled': disabled }]">
    <textarea
      v-model="modelValue"
      :placeholder="placeholder"
      :rows="props.rows"
      :cols="props.cols"
      :disabled="props.disabled"
      :style="{ resize: autoResize ? 'vertical' : 'none' }"
      :maxLength="maxLength"
      @input="onInput"
    ></textarea>
    <p v-if="message" class="message">{{ message }}</p>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
const modelValue = defineModel();
const props = defineProps({
  placeholder: {
    type: String,
    default: "",
  },
  rows: {
    type: Number,
    default: 2,
  },
  cols: {
    type: Number,
    default: 20,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  autoResize: {
    type: Boolean,
    default: false,
  },
  maxLength: {
    type: String,
    default: "",
  },
  message: {
    type: String,
    default: "",
  },
});
</script>

<style scoped>
.custom-input-textarea {
  display: inline-block;
  width: 100%;
}

textarea {
  width: 100%;
  padding: 0.5rem;
  border-radius: 4px;
  border: 1px solid var(--disabled-border-color);
  box-sizing: border-box;
  background-color: var(--field-color);
}

textarea:focus {
  border-color: var(--primary-color);
  outline: none;
}

.custom-disabled textarea {
  background-color: var(--disabled-border-color);
  cursor: not-allowed;
}
</style>
