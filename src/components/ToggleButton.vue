<template>
  <button
    :class="[buttonClass, props.customClass]"
    :disabled="props.disabled"
    @click="toggle"
    v-if="props.isVisible"
  >
    <slot />
  </button>
</template>
<script setup>
import { computed } from "vue";

const props = defineProps({
  toggled: {
    type: Boolean,
    default: false,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  isVisible: {
    type: Boolean,
    default: true,
  },
  customClass: {
    type: String,
    default: "",
  },
  error: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["update:toggled"]);

const isToggled = computed(() => props.toggled);

const buttonClass = computed(() => {
  return [
    "paragraph-body1-Link",
    "btn",
    { "btn--default": !isToggled.value && !props.disabled && !props.error },
    { "btn--active": isToggled.value && !props.disabled },
    { "btn--disabled": props.disabled && !isToggled.value },
    { "btn--toggled-disabled": props.disabled && isToggled.value },
    { "btn--error": props.error && !isToggled.value && !props.disabled },
  ];
});

const toggle = () => {
  if (!props.disabled) {
    emit("update:toggled", !props.toggled);
  }
};
</script>
<style scoped>
.btn {
  background-color: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  display: inline-flex;
  height: 40px;
  outline: none;
  padding: 8px 16px;
  transition: background-color 0.3s ease, color 0.3s ease, border 0.3s ease;
}

.btn:not(:first-of-type) {
  margin-left: 8px;
}

.btn--active {
  background-color: var(--active-color);
  color: var(--white-color);
}

.btn--default {
  background-color: var(--disabled-border-color);
  color: var(--neutral-500-color);
}

.btn--disabled {
  background-color: var(--disabled-border-color);
  border: 1px solid var(--disabled-border-color);
  color: var(--disabled-text-color);
  cursor: not-allowed;
}

.btn--toggled-disabled {
  background-color: #cee5fd;
  border: 1px solid #cee5fd;
  color: var(--white-color);
  cursor: not-allowed;
}

.btn--error {
  background-color: var(--disabled-border-color);
  border: 1px solid var(--error-color);
  color: var(--neutral-500-color);
}

.btn--default:not(.btn--disabled):hover,
.btn--default:not(.btn--active):hover {
  background-color: var(--primary-color);
  color: var(--white-color);
}

.btn--default:not(.btn--disabled):active,
.btn--default:not(.btn--active):active {
  background-color: var(--active-color);
  color: var(--white-color);
}

.btn:focus {
  box-shadow: none;
  outline: none;
}
/* customClass 未來要擴充可以從這裡新增，但建議不要太多，避免各頁面樣式差異過大。 */
.w-50 {
  width: 50%;
}

@media (max-width: 767px) {
  .btn--default:not(.btn--disabled):hover,
  .btn--default:not(.btn--active):hover {
    background-color: var(--disabled-border-color);
    color: var(--neutral-500-color);
  }
}
</style>
