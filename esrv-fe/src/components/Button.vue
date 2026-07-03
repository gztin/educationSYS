<template>
  <button :class="buttonClass" :disabled="disabled" @click="handleClick">
    <slot></slot>
  </button>
</template>

<script setup>
import { ref, computed } from "vue";

// 內部 disabled 防連續點擊
const isDisabled = ref(false);

// 內部判斷 disabled 狀態
const computedDisabled = computed(() => props.disabled || isDisabled.value);

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
  outlined: {
    type: Boolean,
    default: false,
  },
  debounceTime: {
    type: Number,
    default: 2000, // 預設防連點 2 秒
  },
});

const emit = defineEmits(["click"]);

const handleClick = (event) => {
  if (computedDisabled.value) {
    return; // 按鈕已禁用, 不執行 click 事件
  }
  isDisabled.value = true; // 啟動防重複點擊
  emit("click", event); // 觸發父組件的 click 事件
  setTimeout(() => {
    isDisabled.value = false; // 過 N 秒後, 解除禁用
  }, props.debounceTime);
};

const buttonClass = computed(() => {
  return [
    "paragraph-body1-Link",
    "btn",
    { "btn--disabled": props.disabled },
    { "btn--outlined": props.outlined },
  ];
});
</script>

<style scoped>
.btn {
  cursor: pointer;
  border: none;
  border-radius: 8px;
  min-height: 48px;
  max-width: 296px;
  outline: none;
  padding: 8px 16px;
  width: 100%;
}

/* Active state */
.btn:not(.btn--disabled):not(.btn--outlined):active {
  background-color: var(--active-color) !important;
  color: var(--white-color);
}

/* Default state */
.btn:not(.btn--disabled):not(.btn--outlined) {
  background-color: var(--primary-color);
  color: var(--white-color);
}

/* Disabled state */
.btn--disabled {
  background-color: var(--disabled-border-color);
  border: 1px solid var(--disabled-border-color);
  color: var(--disabled-text-color);
  cursor: not-allowed;
}

/* Disabled state for outlined */
.btn--outlined.btn--disabled {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-text-color);
  color: var(--disabled-text-color);
}

/* Focus state */
.btn:focus {
  box-shadow: none;
  outline: none;
}

/* Hover state for outlined */
.btn--outlined:not(.btn--disabled):hover {
  background-color: var(--white-color);
  border: 1px solid var(--button-hover-color);
  color: var(--button-hover-color);
}

/* Hover state */
.btn:not(.btn--disabled):not(.btn--outlined):hover {
  background-color: var(--button-hover-color);
  color: var(--white-color);
}

/* Outlined active state */
.btn--outlined:not(.btn--disabled):active {
  background-color: var(--white-color);
  border: 1px solid var(--active-color) !important;
  color: var(--active-color) !important;
}

/* Outlined state */
.btn--outlined {
  background-color: var(--white-color);
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
}
</style>
