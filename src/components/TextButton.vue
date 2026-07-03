<template>
  <button :class="buttonClass" :disabled="disabled" @click="$emit('onClick')">
    <div class="content">
      <slot></slot>
      <span v-if="arrow" class="arrow"></span>
    </div>
  </button>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  disabled: {
    type: Boolean,
    default: false,
  },
  outlined: {
    type: Boolean,
    default: false,
  },
  arrow: {
    type: Boolean,
    default: false,
  },
});

const buttonClass = computed(() => {
  return [
    "paragraph-body1-Link",
    "btn",
    "btn--text",
    { "btn--disabled": props.disabled },
    { "btn--arrow": props.arrow },
  ];
});
</script>

<style scoped>
.btn {
  border: none;
  cursor: pointer;
  outline: none;
  padding: 4px 8px;
}

/* Default state for text button */
.btn--text {
  background-color: transparent;
  color: var(--primary-color);
}

/* Active state for text button */
.btn--text:not(.btn--disabled):active {
  color: var(--active-color) !important;
}

/* Disabled state for text button */
.btn--text.btn--disabled {
  background-color: transparent;
  color: var(--disabled-text-color);
  cursor: not-allowed;
}

/* Hover state for text button */
.btn--text:not(.btn--disabled):hover {
  color: var(--button-hover-color);
}

/* Arrow default state */
.btn--arrow .arrow {
  background-image: url("@/assets/images/arrows/right.svg");
  display: inline-block;
  height: 16px;
  margin-left: 4px;
  vertical-align: middle;
  width: 16px;
}

/* Arrow active state */
.btn--arrow:not(.btn--disabled):active .arrow {
  background-image: url("@/assets/images/arrows/right-active.svg") !important;
}

/* Arrow disabled state */
.btn--arrow.btn--disabled .arrow {
  background-image: url("@/assets/images/arrows/right-disabled.svg");
}

/* Arrow hover state */
.btn--arrow:not(.btn--disabled):hover .arrow {
  background-image: url("@/assets/images/arrows/right-hover.svg");
}

/* Focus state */
.btn:focus {
  box-shadow: none;
  outline: none;
}

/* Arrow content */
.content {
  align-items: center;
  display: flex;
}
</style>
