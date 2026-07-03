<template>
  <div>
    <div
      class="card"
      :class="{
        selected: modelValue,
        error: showError,
        disabled: disabled,
      }"
    >
      <div class="card-header heading-h6" @click="!disabled && toggle()">
        <slot name="header"></slot>
        <button
          class="card-button"
          type="button"
          :class="{ checked: modelValue }"
        ></button>
      </div>
      <div class="card-body" v-if="modelValue && type === 'body'">
        <slot name="body"></slot>
      </div>
    </div>
    <div v-if="showError" class="message">
      <slot name="error"></slot>
    </div>
  </div>
</template>

<script setup>
import { toRef, defineEmits } from "vue";

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  showError: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "body",
  },
  disabled: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:modelValue", "select"]);

const showError = toRef(props, "showError");
const type = toRef(props, "type");

const toggle = () => {
  if (!props.modelValue) {
    emit("select");
  }
  emit("update:modelValue", !props.modelValue);
};
</script>

<style scoped>
.card {
  background-color: var(--white-color);
  border: 2px solid var(--disabled-border-color);
  border-radius: 16px;
  cursor: pointer;
  width: 100%;
}

.card-body {
  border-top: 1px solid var(--disabled-border-color);
  padding: 16px;
}

.card-header {
  align-items: center;
  display: flex;
  min-height: 64px;
  height: auto;
  justify-content: space-between;
  padding: 0 16px;
}

.card.selected {
  border: 2px solid var(--primary-color);
}
.card.error {
  border: 2px solid var(--error-color);
}
.card.disabled {
  cursor: not-allowed;
}

.card-button {
  background: none;
  background-repeat: no-repeat;
  background-size: contain;
  border: none;
  cursor: pointer;
  height: 16px;
  outline: none;
  width: 16px;
}

.card-button.checked {
  background-image: url("@/assets/images/btns/check.svg");
}

.message {
  color: var(--error-color);
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  margin-top: 8px;
  text-align: left;
}

/* 手機佈局 */
@media (max-width: 767px) {
  .card-header {
    padding: 8px;
  }
}
</style>
