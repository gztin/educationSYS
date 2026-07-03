<template>
  <div class="toggle-group-wrapper">
    <div class="toggle-group d-flex w-100">
      <ToggleButton
        v-for="item in props.options"
        :key="item.value"
        :toggled="isSelected(item.value)"
        :disabled="item?.disabled ?? props.disabled"
        :isVisible="item?.isVisible ?? props.isVisible"
        :customClass="item?.customClass"
        :error="props.error"
        @update:toggled="() => toggleValue(item.value)"
      >
        {{ item.label }}
      </ToggleButton>
    </div>
    <div v-if="props.error && props.errorMessage" class="error-message">
      {{ props.errorMessage }}
    </div>
  </div>
</template>
<script setup>
import ToggleButton from "./ToggleButton.vue";
import { computed } from "vue";
const model = defineModel();
const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
  type: {
    type: String,
    required: true,
    default: "single", // 'single' | 'multiple'
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  isVisible: {
    type: Boolean,
    default: true,
  },
  required: {
    type: Boolean,
    default: undefined,
  },
  error: {
    type: Boolean,
    default: false,
  },
  errorMessage: {
    type: String,
    default: "",
  },
});

const isRequired = computed(() =>
  props.required !== undefined ? props.required : props.type === "single"
);
const emit = defineEmits(["toggleChange"]);

const isSelected = (val) => {
  if (props.type === "single") {
    return model.value === val;
  }
  return Array.isArray(model.value) && model.value.includes(val);
};
const toggleValue = (val) => {
  if (props.disabled) return;
  if (props.type === "single") {
    // 如果是 required 且當前值已經是 val，則不允許取消選擇
    if (isRequired.value && model.value === val) {
      return;
    }
    model.value = model.value === val ? null : val;
  } else {
    const current = Array.isArray(model.value) ? [...model.value] : [];
    const index = current.indexOf(val);
    if (index === -1) current.push(val);
    else current.splice(index, 1);
    model.value = current;
  }

  emit("toggleChange", model.value);
};
</script>

<style scoped>
.toggle-group-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
}

.toggle-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.error-message {
  color: var(--error-color);
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  text-align: left;
}
</style>
