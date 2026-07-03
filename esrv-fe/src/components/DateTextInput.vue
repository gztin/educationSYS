<template>
  <div
    :class="[
      'field-input-container',
      { 'with-title': withTitle, 'with-message': withMessage },
    ]"
  >
    <div
      :class="[
        'field-input',
        {
          error: type === 'error',
          warning: type === 'warning',
          disabled: type === 'disabled',
        },
      ]"
    >
      <label class="heading-h6" v-if="title">
        {{ title }}
        <span v-if="isRequiredTitle" class="color-red">*</span>
      </label>
      <div class="input-wrapper">
        <!-- Clear button 和後綴詞組合 -->
        <div class="clear-suffix-group" v-if="suffix || shouldShowStatusIcon">
          <img
            v-if="shouldShowStatusIcon"
            :src="statusIconSrc"
            class="status-icon"
            alt="狀態圖標"
          />
          <span v-if="suffix" class="input-suffix">{{ suffix }}</span>
        </div>
        <input
          type="text"
          class="paragraph-body1"
          inputmode="numeric"
          pattern="[0-9]*"
          maxlength="10"
          :placeholder="props.placeholder"
          :value="displayValue"
          ref="dateInput"
          @beforeinput="beforeDateInput"
          @paste="onPaste($event)"
          @input="onInput"
          @focus="isFocused = true"
          @blur="isFocused = false"
        />
      </div>
      <p v-if="hasMessage" class="message">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { clampMonthDay } from "@/utils/dateUtils";

const props = defineProps({
  modelValue: {
    type: String,
    default: "",
  },
  title: {
    type: String,
    required: false,
  },
  placeholder: {
    type: String,
    default: "",
  },
  isRequiredTitle: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: "default",
    validator: (value) =>
      ["error", "warning", "disabled", "default"].includes(value),
  },
  message: {
    type: String,
    default: "",
  },
  suffix: {
    type: String,
    default: "",
  },
});

const isFocused = ref(false);

const emit = defineEmits(["update:modelValue"]);

const hasMessage = computed(
  () => props.message && (props.type === "error" || props.type === "warning")
);

const shouldShowStatusIcon = computed(
  () => !isFocused.value && (props.type === "error" || props.type === "warning")
);
const statusIconSrc = computed(() => {
  if (props.type === "error") return require("@/assets/images/forms/error.svg");
  if (props.type === "warning")
    return require("@/assets/images/forms/warning.svg");
  return "";
});

const withTitle = computed(() => !!props.title);
const withMessage = computed(() => hasMessage.value);

/** 只存數字 */
const inputValue = ref("");

const displayValue = computed(() => {
  const iv = inputValue.value;
  if (!iv) return "";
  // 加斜線 format
  let result = iv.slice(0, 4);
  if (iv.length > 4) {
    result += "/" + iv.slice(4, Math.min(6, iv.length));
  }
  if (iv.length > 6) {
    result += "/" + iv.slice(6, Math.min(8, iv.length));
  }

  return result;
});

const beforeDateInput = ($event) => {
  const type = ($event.inputType || "").toString();

  if (type.indexOf("delete") === 0) {
    return;
  }

  if (/^insertFromComposition/.test(type) || type === "insertFromPaste") {
    return;
  }

  if (inputValue.value.length >= 8) {
    $event.preventDefault();
  }
};

const onInput = ($event) => {
  const el = $event.target;
  let digits = el.value.replace(/\D/g, "").slice(0, 8);

  digits = clampMonthDay(digits);

  inputValue.value = digits;

  el.value = displayValue.value;
  let masked = digits;
  if (digits.length > 4 && digits.length <= 6) {
    masked = `${digits.slice(0, 4)}-${digits.slice(4)}`;
  } else if (digits.length > 6) {
    masked = `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6)}`;
  }

  // if (digits.length === 8) {
  //   const year = digits.slice(0, 4);
  //   const month = digits.slice(4, 6);
  //   const day = digits.slice(6, 8);
  //   const iso = `${year}-${month}-${day}`;
  //   emit("update:modelValue", iso);
  //   return;
  // }
  emit("update:modelValue", masked);
};
const onPaste = ($event) => {
  $event.preventDefault();
  let text = "";
  try {
    const cbd = $event.clipboardData ?? window.clipboardData;
    if (cbd && typeof cbd.getData === "function") {
      text =
        cbd.getData("text/plain") || cbd.getData("text") || cbd.getData("Text");
    } else {
      console.log("No clipboardData.getData available");
    }
  } catch (error) {
    text = $event.target.value;
  }
  const el = $event.target;
  el.value = text;
  onInput($event);
};
</script>

<style scoped>
.clear-suffix-group {
  display: flex;
  align-items: center;
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
}
.field-input {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.field-input-container {
  margin: 0;
}

.field-input-container.with-message {
  margin-bottom: 0px;
}

.field-input-container.with-title {
  margin-top: 0px;
}

.field-input.disabled input {
  background-color: #f5f5f5;
  cursor: not-allowed;
}

.field-input.disabled .message {
  color: #9e9e9e;
}

.field-input.error input {
  border-color: var(--error-color);
}

.field-input.error .message {
  color: var(--error-color);
}

.field-input input {
  background-color: var(--field-color);
  border: 1px solid transparent;
  border-radius: 8px;
  box-sizing: border-box;
  color: var(--text-color);
  font-family: Roboto;
  height: 48px;
  padding: 16px 16px 16px 16px;
  position: relative;
  text-align: left;
  width: 100%;
  appearance: none;
  /* Remove default browser styling */
  -webkit-appearance: none;
  -moz-appearance: none;
}

.field-input input::placeholder {
  color: #929292;
}

.field-input input:focus {
  border: 1px solid var(--primary-color);
  outline: none;
}

.field-input.warning input {
  border-color: var(--warning-color);
}

.field-input.warning .message {
  color: var(--warning-color);
}

.input-wrapper {
  position: relative;
}
.message {
  color: var(--error-color);
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  margin: 0px;
  text-align: left;
}
.status-icon {
  height: 16px;
  width: 16px;
  margin-right: 4px;
}
.color-red {
  color: var(--error-color);
}
</style>
