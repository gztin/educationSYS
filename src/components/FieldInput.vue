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
          error: props.type === 'error',
          'has-error-message': props.type === 'error',
          warning: props.type === 'warning',
          disabled: props.type === 'disabled',
        },
      ]"
    >
      <div class="heading-h6 title-block" v-if="title">
        <div>
          <span>{{ title }}</span>
          <Tooltip v-if="props.tooltip" :text="props.tooltip">
            <img src="@/assets/images/icon/info.svg" alt="info icon" />
          </Tooltip>
          <span v-if="props.isRequiredTitle" class="color-red">*</span>
        </div>
        <span
          v-if="showSubTitle && subTitle"
          :class="subTitleOnClick ? 'color-blue hover-pointer' : ''"
          @click="subTitleOnClick"
          >{{ subTitle }}</span
        >
        <span
          v-if="ebankLogin"
          type="button"
          class="link-text"
          @click="forgetEbank"
          aria-label="忘記代號/密碼"
        >
          忘記代號/密碼
        </span>

        <ConsentDialog
          ref="consentDialogRef"
          :visible="openforgetEbank"
          :btnList="forgetEbankBtn"
          :title="'忘記使用者代號/密碼'"
          :isPdf="false"
          @close="closeForgetEbank"
        >
          <template #content>
            <ForgetLogin></ForgetLogin>
          </template>
        </ConsentDialog>
      </div>
      <div class="input-wrapper">
        <!-- Prefix icon -->
        <div v-if="prefixIcon" class="prefix-icon">
          <img :src="prefixIconSrc" alt="Prefix Icon" />
        </div>

        <input
          class="paragraph-body1"
          :class="{ prefixinput: prefixIcon }"
          :disabled="props.type === 'disabled'"
          :type="currentInputType"
          :inputmode="props.inputmode"
          :placeholder="placeholder"
          v-model="modelValue"
          @focus="onFocus"
          @blur="onBlur"
          @paste="onPaste"
          @beforeinput="onBeforeInput"
          @compositionstart="onCompositionStart"
          @compositionend="onCompositionEnd"
          ref="inputField"
          :readonly="isReadonly"
          :maxLength="maxLength"
          :pattern="inputPattern"
        />

        <!-- Clear button 和後綴詞組合 -->
        <div
          class="clear-suffix-group"
          v-if="showClear || suffix || showStatus"
        >
          <img
            v-if="showStatus"
            :src="statusIconSrc"
            class="status-icon"
            :style="statusIconStyle"
            alt="狀態圖標"
          />
          <button
            v-if="showClear"
            @mousedown.prevent="clearInput"
            class="clear-button"
            :style="statusIconStyle"
            tabindex="-1"
            aria-hidden="true"
            type="button"
          ></button>
          <span v-if="suffix" translate="no" class="input-suffix notranslate">{{
            suffix
          }}</span>
        </div>

        <!-- 圖標容器，包含狀態圖標和眼精按鈕 -->
        <div v-if="inputType === 'password'" class="icon-container">
          <button
            v-if="inputType === 'password'"
            @click="togglePasswordVisibility"
            :style="{ backgroundImage: `url(${eyeButtonIcon})` }"
            class="eye-button"
          ></button>
        </div>
      </div>
      <p v-if="hasMessage" class="message">{{ message }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, defineProps, defineEmits } from "vue";
import ConsentDialog from "@/components/consent/ConsentDialog.vue";
import ForgetLogin from "@/components/consent/ForgetLogin.vue";
const props = defineProps({
  title: {
    type: String,
    required: false,
  },
  showSubTitle: {
    type: Boolean,
    default: true,
  },
  subTitle: {
    type: String,
    default: "",
    required: false,
  },
  subTitleOnClick: {
    type: Function,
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
  inputType: {
    type: String,
    default: "text",
    validator: (value) => ["text", "password"].includes(value),
  },
  inputmode: {
    type: String,
    default: "text",
  },
  suffix: {
    type: String,
    default: "",
  },
  prefixIcon: {
    type: String,
    default: "",
  },
  maxLength: {
    type: String,
    default: "",
  },
  isReadonly: {
    type: Boolean,
    default: false,
  },

  tooltip: {
    type: String,
    default: "",
  },
  ebankLogin: {
    type: Boolean,
    default: false,
  },
});
const emit = defineEmits(["update:modelValue", "onBlur", "focus", "clear"]);

const modelValue = defineModel(); //  使用 defineModel() 取代 inputValue

const isFocused = ref(false);
const inputField = ref(null);

const inputType = computed(() =>
  props.inputType === "password" ? "password" : "text"
);

const currentInputType = ref(inputType.value);
const inputPattern = ref(props.pattern);

const clearInput = () => {
  modelValue.value = ""; //  清空 modelValue
  emit("clear");
};

// ---------- 貼上防護：清理不可見/控制字元 ----------
function sanitizePastedText(text) {
  // 你可以依需求調整字元集合
  // eslint-disable-next-line
  const INVISIBLE = /[\t\n\r\u200B\u200C\u200D\u00A0\uFEFF]/g;
  return text.replace(INVISIBLE, "");
}

// onPaste：先拿原始剪貼簿文字，若清理有變化，就阻止預設貼上並自己插入
function onPaste(e) {
  if (props.isReadonly || props.type === "disabled") return;
  const clipboard = e.clipboardData || window.clipboardData;
  const pastedText = clipboard?.getData?.("text") ?? "";
  const cleaned = sanitizePastedText(pastedText);

  if (cleaned !== pastedText) {
    e.preventDefault();
    const el = inputField.value;
    if (!el) return;

    const start = el.selectionStart;
    const end = el.selectionEnd;

    // 在游標/選取位置插入清理後內容
    const newValue =
      (modelValue.value ?? "").slice(0, start) +
      cleaned +
      (modelValue.value ?? "").slice(end);

    // 更新 DOM 與 v-model
    el.value = newValue;
    const caret = start + cleaned.length;
    el.setSelectionRange(caret, caret);
    modelValue.value = newValue;
  }
}

// beforeinput：雙保險，某些瀏覽器可在此攔截 paste 行為
function onBeforeInput(e) {
  if (e.inputType !== "insertFromPaste") return;
  const dt = e.dataTransfer || e.clipboardData || window.clipboardData;
  const pastedText = dt?.getData?.("text") ?? e.data ?? "";
  const cleaned = sanitizePastedText(pastedText);
  if (cleaned !== pastedText) {
    e.preventDefault();
    const el = inputField.value;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const newValue =
      (modelValue.value ?? "").slice(0, start) +
      cleaned +
      (modelValue.value ?? "").slice(end);
    el.value = newValue;
    const caret = start + cleaned.length;
    el.setSelectionRange(caret, caret);
    modelValue.value = newValue;
  }
}

const onFocus = () => {
  isFocused.value = true;
  emit("focus");
};

// ---------- IME（輸入法）處理 ----------
// 用 isComposing flag 追蹤中文輸入法組字狀態。
// 組字期間（compositionstart ~ compositionend）@input 事件的值尚未確定，
// compositionend 後主動觸發 inputField 的原生 input 事件，
// 讓父層綁定的 @input handler（如 transNumber）能拿到最終確認的值。
const isComposing = ref(false);

const onCompositionStart = () => {
  isComposing.value = true;
};

const onCompositionEnd = () => {
  isComposing.value = false;
  // 主動觸發原生 input 事件，讓父層的 @input handler 能正確執行
  inputField.value?.dispatchEvent(new Event("input", { bubbles: true }));
};

// 失焦時做基本校驗與修正（可選）
const onBlur = (e) => {
  isFocused.value = false;
  emit("onBlur", e);
};

const hasMessage = computed(
  () => props.message && (props.type === "error" || props.type === "warning")
);

const showClear = computed(
  () => !!modelValue.value && isFocused.value && props.type !== "disabled"
);

const showStatus = computed(
  () => !isFocused.value && ["error", "warning"].includes(props.type)
);
const shouldShowEyeButton = computed(() => props.inputType === "password");

const statusIconSrc = computed(() => {
  if (props.type === "error") return require("@/assets/images/forms/error.svg");
  if (props.type === "warning")
    return require("@/assets/images/forms/warning.svg");
  return "";
});

const statusIconStyle = computed(() => {
  return {
    marginRight: shouldShowEyeButton.value ? "24px" : "4px",
  };
});

const withTitle = computed(() => !!props.title);
const withMessage = computed(() => hasMessage.value);
const iconMap = {
  search: require("@/assets/images/btns/search.svg"),
};
const prefixIconSrc = computed(() => iconMap[props.prefixIcon] || "");

//#region -------- password --------
const eyeButtonIcon = computed(() => {
  return currentInputType.value === "password"
    ? require("@/assets/images/btns/eye-close.svg")
    : require("@/assets/images/btns/eye-open.svg");
});

// 切換密碼可見性
const togglePasswordVisibility = () => {
  currentInputType.value =
    currentInputType.value === "password" ? "text" : "password";
};

const forgetEbankBtn = ref([
  {
    type: "text",
    text: "我知道了",
  },
]);
const openforgetEbank = ref(false);
const forgetEbank = () => {
  openforgetEbank.value = true;
};
const closeForgetEbank = () => {
  openforgetEbank.value = false;
};

//#endregion
</script>

<style scoped>
.title-block {
  display: flex;
  justify-content: space-between;
  justify-items: center;
}
.link-text {
  color: var(--primary-color);
  font-weight: 500;
  cursor: pointer;
}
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

/* Remove edge browser password eye icon */
.field-input input[type="password"]::-ms-reveal,
input[type="password"]::-ms-clear {
  display: none;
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
.color-red {
  color: var(--error-color);
}

.color-blue {
  color: var(--primary-color);
}
</style>
