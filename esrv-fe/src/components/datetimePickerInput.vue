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
        <!-- Prefix icon -->
        <div v-if="prefixIcon" class="prefix-icon">
          <img :src="prefixIconSrc" alt="Prefix Icon" />
        </div>
        <!-- 手機客製化 -->
        <div
          v-if="isMobileOrPad()"
          class="date-group"
          :class="{ 'outline-blue': customInputOutline }"
          ref="inputField"
        >
          <div class="input-wrap">
            <input
              inputmode="numeric"
              type="text"
              maxlength="4"
              @blur="touchOnBlur('year', $event)"
              class="custom-input"
              :class="{ 'resize-with': year !== '' }"
              placeholder="YYYY"
              v-model="year"
              @beforeinput="beforeYearInput($event)"
              @input="autoInputAndJump('year', $event)"
              @focus="onSegFocus"
            />
            <span :class="{ 'has-value': modelValue !== '' }">/</span>
            <input
              inputmode="numeric"
              type="text"
              maxlength="2"
              @blur="touchOnBlur('month', $event)"
              class="custom-input"
              :class="{ 'resize-with': month !== '' }"
              placeholder="MM"
              v-model="month"
              max="12"
              min="1"
              @beforeinput="beforeMonthInput($event)"
              @input="autoInputAndJump('month', $event)"
              @focus="onSegFocus"
            />
            <span :class="{ 'has-value': modelValue !== '' }">/</span>
            <input
              inputmode="numeric"
              type="text"
              maxlength="2"
              @blur="touchOnBlur('day', $event)"
              class="custom-input"
              :class="{ 'resize-with': day !== '' }"
              placeholder="DD"
              v-model="day"
              @beforeinput="beforeDayInput($event)"
              @input="autoInputAndJump('day', $event)"
              @focus="onSegFocus($event)"
            />
          </div>
        </div>
        <input
          v-else
          class="paragraph-body1 date-input"
          :class="{ prefixinput: prefixIcon }"
          :disabled="type === 'disabled'"
          type="date"
          :value="inputValue"
          @input="onInput"
          @focus="onFocus"
          @keydown="onKeyDown"
          @blur="dateOnblur"
          ref="inputField"
          :max="maxDate"
          :min="minDate"
        />

        <!-- Clear button 和後綴詞組合 -->
        <div class="clear-suffix-group" v-if="suffix || shouldShowStatusIcon">
          <img
            v-if="shouldShowStatusIcon"
            :src="statusIconSrc"
            class="status-icon"
            :style="statusIconStyle"
            alt="狀態圖標"
          />
          <span v-if="suffix" class="input-suffix">{{ suffix }}</span>
        </div>

        <img
          @click="triggerDatePicker"
          src="@/assets/images/btns/calendar.svg"
          class="custom-calendar-icon"
          alt="日曆圖標"
        />

        <div
          class="custom-placeholder"
          v-show="!internalDateString && !isFocused && !isMobileOrPad()"
        >
          {{ placeholder }}
        </div>
      </div>
      <p v-if="hasMessage" class="message">{{ message }}</p>
    </div>
    <div v-show="showDatePicker" class="custom-date-picker">
      <DatePicker
        :key="props.modelValue || 'empty'"
        v-model="internalDate"
        :attributes="attributesDates"
        :disabled-dates="disabledDates"
        :min-date="minDateCustom"
        :max-date="maxDateCustom"
        :input-props="{ placeholder }"
      />
    </div>
  </div>
</template>

<script setup>
import {
  ref,
  computed,
  defineProps,
  defineEmits,
  watch,
  onMounted,
  onUnmounted,
  nextTick,
} from "vue";
import { DatePicker } from "v-calendar";
import { isMobileOrPad } from "@/utils/mobileDetective";
import isEdge from "@/utils/isBrowserEdge";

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
  prefixIcon: {
    type: String,
    default: "",
  },
  minDate: {
    type: String,
    default: "1000-01-01",
  },
  maxDate: {
    type: String,
    default: "9999-12-31",
  },
  highlightDates: {
    type: Array,
    default: () => [],
  },
  disabledDates: {
    type: Array,
    default: () => [],
  },
  defaultValue: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["update:modelValue"]);

const inputValue = ref(props.modelValue);
const isFocused = ref(false);
const inputField = ref(null);
const datePickerValue = ref(null);
const showDatePicker = ref(false);

/** 手機客製化 */
// #region
const year = ref("");
const month = ref("");
const day = ref("");

const customInputOutline = ref(false);

const beforeYearInput = ($event) => {
  const data = $event.data ?? "";
  if (/\D/.test(data)) {
    $event.preventDefault();
  }
};

const beforeMonthInput = ($event) => {
  const data = $event.data ?? "";
  if (/\D/.test(data)) {
    $event.preventDefault();
    return;
  }
  const old = month.value;
  const raw = (old + data).replace(/\D/g, "").slice(0, 2);
  if (raw && parseInt(raw, 10) > 12) {
    $event.preventDefault();
  }
};

const beforeDayInput = ($event) => {
  const data = $event.data ?? "";
  if (/\D/.test(data)) {
    $event.preventDefault();
    return;
  }
  const old = day.value;
  const raw = (old + data).replace(/\D/g, "").slice(0, 2);
  if (raw && parseInt(raw, 10) > 31) {
    $event.preventDefault();
  }
};

const onSegFocus = () => {
  customInputOutline.value = true;
};

const autoInputAndJump = (field, $event = null) => {
  if (
    (field === "year" && year.value.length >= 4) ||
    (field === "month" && month.value.length >= 2)
  ) {
    const inputElements = document.querySelectorAll(".custom-input");
    const inputs = Array.from(inputElements);
    const idx = ["year", "month", "day"].indexOf(field);
    if (inputs[idx + 1]) {
      nextTick(() => {
        inputs[idx + 1].focus();
      });
    }
    return;
  }
  if (!$event) return;
  let raw = $event.target.value.replace(/\D/g, "");
  if (raw) {
    let num = parseInt(raw, 10);

    switch (field) {
      case "month": {
        if (num > 12) num = 12;
        if (num.length >= 2) {
          month.value = String(num).padStart(2, "0");
        }
        if (raw.length >= 2 && !num) {
          month.value = "01";
        }
        break;
      }
      case "day": {
        if (num > 31) num = 31;
        if (num.length >= 2) {
          day.value = String(num).padStart(2, "0");
        }
        if (raw.length >= 2 && !num) {
          day.value = "01";
        }
        break;
      }

      default:
        break;
    }
  }
};

const touchOnBlur = (field) => {
  customInputOutline.value = false;
  showDatePicker.value = false;

  switch (field) {
    case "month": {
      if (month.value.length === 1) {
        month.value = month.value.padStart(2, "0");
      }
      break;
    }
    case "day": {
      if (day.value.length === 1) {
        day.value = day.value.padStart(2, "0");
      }
      break;
    }

    default:
      break;
  }
};
// #endregion

// 拔掉 min-date 跟 max-date (因為直接拔掉或空值都會導致錯誤)
const minDateCustom = computed(() => new Date(props.minDate));
const maxDateCustom = computed(() => new Date(props.maxDate));
// edge 或有 default 日期初始化
const dateInitialized = ref(false);

// edge PC 端客製化
const isEdgeBrowser = computed(() => {
  return isEdge && !isMobileOrPad();
});

const internalDateString = computed({
  get() {
    return props.modelValue;
  },
  set(val) {
    emit("update:modelValue", val);
  },
});

const internalDate = computed({
  get() {
    return props.modelValue ? new Date(props.modelValue) : null;
  },
  set(date) {
    let iso = "";
    if (date instanceof Date) {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const isoLocal = `${year}-${month}-${day}`;
      iso = isoLocal;
      emit("update:modelValue", isoLocal);
      return;
    }
    iso = date;
    emit("update:modelValue", iso);
  },
});

const onKeyDown = ($event) => {
  if (
    isEdgeBrowser.value &&
    ($event.key === "Backspace" || $event.key === "Delete")
  ) {
    $event.preventDefault();
    const date = props.modelValue;
    datePickerValue.value = date;
  }
};

const onInput = ($event) => {
  inputValue.value = $event.target.value;
};

const onFocus = () => {
  isFocused.value = true;
  if (props.defaultValue && !dateInitialized.value && isEdgeBrowser.value) {
    emit("update:modelValue", props.defaultValue);
    if (!dateInitialized.value) {
      dateInitialized.value = true;
    }
  }
};

const dateOnblur = ($event) => {
  const val = $event.target.value;
  if ($event.target.validity.valid) {
    emit("update:modelValue", val);
  } else {
    inputValue.value = props.modelValue;
  }
  setTimeout(() => {
    isFocused.value = false;
  }, 300);
};

const attributesDates = computed(() => [
  {
    highlight: true,
    dates: props.highlightDates,
  },
]);

const hasMessage = computed(
  () => props.message && (props.type === "error" || props.type === "warning")
);

const shouldShowStatusIcon = computed(
  () => !isFocused.value && (props.type === "error" || props.type === "warning")
);
const shouldCalendarButton = ref(true);

const statusIconSrc = computed(() => {
  if (props.type === "error") return require("@/assets/images/forms/error.svg");
  if (props.type === "warning")
    return require("@/assets/images/forms/warning.svg");
  return "";
});

const statusIconStyle = computed(() => {
  return {
    marginRight: shouldCalendarButton.value ? "24px" : "4px",
  };
});

const withTitle = computed(() => !!props.title);
const withMessage = computed(() => hasMessage.value);

const triggerDatePicker = () => {
  showDatePicker.value = true;
};

const prefixIconSrc = computed(() => {
  return props.prefixIcon === "search"
    ? require("@/assets/images/btns/search.svg")
    : "";
});

const mobileFullDate = computed(() => {
  return year.value.length === 4 &&
    month.value.length === 2 &&
    day.value.length === 2
    ? `${year.value}-${month.value}-${day.value}`
    : "";
});

watch(mobileFullDate, (newIso) => {
  emit("update:modelValue", newIso);
});

watch(
  () => props.modelValue,
  (newValue) => {
    if (isMobileOrPad()) {
      if (newValue) {
        const currentIso = `${year.value}-${month.value}-${day.value}`;
        if (newValue !== currentIso) {
          const [y, m, d] = newValue.split("-");
          year.value = y;
          month.value = m;
          day.value = d;
        }
      }
    } else {
      inputValue.value = newValue;
    }
  },
  { immediate: isMobileOrPad() }
);

const handleClickOutside = (event) => {
  const datePicker = document.querySelector(".custom-date-picker");
  const inputElement = inputField.value;

  if (
    inputElement &&
    !inputElement.contains(event.target) &&
    datePicker &&
    !datePicker.contains(event.target)
  ) {
    showDatePicker.value = false;
  }
};

onMounted(() => {
  if (inputValue.value) {
    const [year, month, day] = inputValue.value.split("-");
    datePickerValue.value = new Date(year, month - 1, day);
  }

  document.addEventListener("mousedown", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("mousedown", handleClickOutside);
});
</script>

<style scoped>
.clear-suffix-group {
  display: flex;
  align-items: center;
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
}

.clear-button {
  background: none;
  background-image: url("@/assets/images/btns/clear.svg");
  background-repeat: no-repeat;
  background-size: contain;
  border: none;
  cursor: pointer;
  height: 16px;
  width: 16px;
}

.input-suffix {
  font-size: 16px;
  line-height: 48px;
  color: var(--text-color);
}

.eye-button {
  background: none;
  background-repeat: no-repeat;
  background-size: contain;
  border: none;
  cursor: pointer;
  height: 16px;
  width: 16px;
}
.custom-placeholder {
  position: absolute;
  background-color: var(--field-color);
  left: 16px;
  top: 50%;
  transform: translateY(-50%);
  color: #929292;
  pointer-events: none;
  font-family: Roboto;
  font-size: 16px;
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

.field-input input,
.date-group {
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

/* 手機客製化 */
/*#region*/
.input-wrap span {
  height: 16px;
}
.date-group {
  padding-top: 0px;
  padding-bottom: 0px;
}
.input-wrap {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  color: #929292;
  gap: 1px;
}

.has-value {
  color: var(--text-color);
}
.field-input .custom-input {
  border-radius: 0px;
  background-color: transparent;
  padding: 0px;
  border: none;
  height: auto;
  width: 29px;
  vertical-align: top;
  font-size: 16px;
}

.field-input .outline-blue {
  border: 1px solid var(--primary-color);
}
.field-input .resize-with {
  width: 19px;
}
.field-input .custom-input:first-of-type {
  width: 47px;
  text-align: right;
}
.field-input .resize-with:first-of-type {
  width: 36px;
}
.field-input .custom-input:hover {
  outline: none;
  border: none;
}

.field-input .custom-input:focus {
  outline: none;
  border: none;
}
/*#endregion*/

.field-input input[type="date"]::-webkit-calendar-picker-indicator {
  display: none;
  /* Hide the default calendar icon */
}

.field-input input[type="month"]::-webkit-calendar-picker-indicator {
  display: none;
  appearance: none;
}

.field-input input::placeholder {
  color: #929292;
}

.field-input .custom-input::placeholder {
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

.prefix-icon {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  height: 16px;
  width: 16px;
  z-index: 10;
}

.prefixinput {
  padding-left: 36px !important;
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

.icon-container {
  display: flex;
  align-items: center;
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
}

.status-icon {
  height: 16px;
  width: 16px;
}

.custom-calendar-icon {
  height: 16px;
  position: absolute;
  right: 16px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  cursor: pointer;
}

.custom-date-picker {
  box-shadow: 0px 1px 10px 0px #00000014;
  position: absolute;
  z-index: 10;
}

.color-red {
  color: var(--error-color);
}
</style>
