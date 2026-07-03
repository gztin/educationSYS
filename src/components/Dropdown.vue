<template>
  <div
    :class="[
      'dropdown',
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
    <div class="dropdown-wrapper" ref="dropdownWrapper">
      <div
        class="paragraph-body1-EN select-wrapper"
        :class="{
          open: isOpen,
          disabled: type === 'disabled',
          error: type === 'error',
          'has-error-message': type === 'error',
          warning: type === 'warning',
        }"
        tabindex="0"
        @mousedown="onMouseDown"
        @click.stop="toggleDropdown"
        :aria-disabled="type === 'disabled'"
      >
        <span class="selected-option" :class="{ placeholder: isPlaceholder }">{{
          selectedOptionLabel
        }}</span>
        <button
          class="accordion-button"
          @click.stop="toggleDropdown"
          :disabled="type === 'disabled'"
        ></button>
        <ul
          v-show="isOpen && type !== 'disabled'"
          class="custom-dropdown"
          :style="{ 'max-height': filter ? 'none' : '42vh' }"
          ref="dropdownWrap"
        >
          <!-- 輸入框(當filter 為true) -->
          <div v-if="filter" class="filter">
            <FieldInput
              prefixIcon="search"
              :placeholder="placeholder"
              v-model="searchQuery"
              @mousedown.stop
            />
          </div>
          <ul
            class="dropdown-container"
            :style="{ 'max-height': filter ? '31vh' : 'none' }"
            ref="dropdownList"
          >
            <li
              v-if="!filteredOptions.length"
              :class="{ 'custom-option': true }"
            >
              <span>{{ emptyText }}</span>
            </li>
            <template v-else>
              <li
                v-for="option in filteredOptions"
                :key="option.value"
                @click.stop="selectOption(option)"
                :class="{
                  'custom-option': true,
                  selected: option?.value === selectedOption?.value,
                }"
              >
                <!-- filter 文字加底色 -->
                <div class="flex-item">
                  <span v-html="getHighlightedLabel(option.label)"></span>
                  <div class="item-group-landscape">
                    <span
                      v-if="option.label_right"
                      v-html="getHighlightedLabel(option.label_right)"
                    ></span>
                    <img
                      v-if="option?.value === selectedOption?.value"
                      src="@/assets/images/forms/check.svg"
                      alt="check"
                      class="selected-icon"
                    />
                  </div>
                </div>
                <div
                  class="paragraph-body1-EN sub-label"
                  v-if="option.subLabel"
                >
                  {{ option.subLabel }}
                </div>
              </li>
            </template>
          </ul>
        </ul>
      </div>
      <!-- 狀態圖示 -->
      <img
        v-if="shouldShowStatusIcon"
        :src="statusIconSrc"
        class="status-icon"
      />
    </div>
    <p v-if="hasMessage" class="message">{{ message }}</p>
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
import FieldInput from "@/components/FieldInput.vue";
import { useProductRoute } from "@/composables/useProductRoute";

const props = defineProps({
  title: {
    type: String,
    required: false,
  },
  options: {
    type: Array,
    default: () => [],
  },
  placeholder: {
    type: String,
    default: "Please select an option",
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
  modelValue: {
    type: [String, Object],
    default: null,
  },
  filter: {
    type: Boolean,
    default: false,
  },
  emptyText: {
    type: String,
    default: "查無資料",
  },
});

const emit = defineEmits(["update:modelValue"]);

const selectedOption = ref(props.modelValue);
watch(
  () => props.modelValue,
  (newValue) => {
    selectedOption.value = newValue;
  }
);
const isOpen = ref(false);

const dropdownWrapper = ref(null);

const searchQuery = ref("");

const filteredOptions = computed(() => {
  let options = props.filter
    ? props.options.filter((option) => option.value !== "filterOutValue")
    : props.options;

  if (searchQuery.value) {
    options = options.filter((option) => {
      const searchLower = searchQuery.value.toLowerCase();
      const labelMatches = option.label.toLowerCase().includes(searchLower);
      const labelRightMatches = option.label_right
        ? option.label_right.toLowerCase().includes(searchLower)
        : false;
      return labelMatches || labelRightMatches;
    });
  }
  return options;
});

const onMouseDown = (event) => {
  // Prevent blur event when clicking inside the dropdown
  event.preventDefault();
  document.activeElement.blur();
};

const dropdownWrap = ref(null);
const dropdownList = ref(null);
const { isProduct } = useProductRoute("open/aoa/PreOpenAccountPersonal");

const toggleDropdown = (event) => {
  if (props.type !== "disabled") {
    if (
      event &&
      dropdownWrapper.value.querySelector(".filter")?.contains(event.target)
    ) {
      return;
    }
    isOpen.value = !isOpen.value;
  }
  if (isOpen.value && isProduct.value) {
    const currentYear = new Date().getFullYear() - 1911;
    // 打開時自動捲到(民國年分 - 18)年
    nextTick(() => {
      const ul = dropdownList.value;
      if (!ul || !ul?.children.length) return;
      const target = `${currentYear - 18}`;
      const targetLi = ul.children[target];
      if (!targetLi) return;
      const liRect = targetLi.offsetTop;
      const ulWrap = dropdownWrap.value;
      const ulRect = ul.offsetHeight;
      if (liRect && ulRect) {
        const relativeTop = ulRect - liRect;
        ulWrap.scrollTo({
          top: relativeTop,
          behavior: "auto",
        });
      }
    });
  }
};

const selectOption = (option) => {
  if (props.type !== "disabled") {
    selectedOption.value = option;
    emit("update:modelValue", option);
    isOpen.value = false;
  }
};

const selectedOptionLabel = computed(() => {
  if (selectedOption.value) {
    const labelRight = selectedOption.value.label_right
      ? `${selectedOption.value.label_right}`
      : "";
    return `${selectedOption.value.label} ${labelRight}`;
  }
  return props.placeholder;
});

const hasMessage = computed(
  () =>
    !isOpen.value &&
    props.message &&
    ["error", "warning", "disabled"].includes(props.type)
);

const shouldShowStatusIcon = computed(() =>
  ["error", "warning"].includes(props.type)
);

const statusIconSrc = computed(() => {
  if (props.type === "error") return require("@/assets/images/forms/error.svg");
  if (props.type === "warning")
    return require("@/assets/images/forms/warning.svg");
  return "";
});

const isPlaceholder = computed(() => !selectedOption.value);

// Click outside to close the dropdown
const handleClickOutside = (event) => {
  if (dropdownWrapper.value && !dropdownWrapper.value.contains(event.target)) {
    if (
      !dropdownWrapper.value.querySelector(".filter")?.contains(event.target)
    ) {
      isOpen.value = false;
    }
  }
};

const getHighlightedLabel = (label) => {
  const query = searchQuery.value.toLowerCase();
  if (!query) return label;

  const regex = new RegExp(`(${query})`, "gi");
  return label.replace(regex, `<span class="filter-highlight">$1</span>`);
};

onMounted(() => {
  document.addEventListener("mousedown", handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener("mousedown", handleClickOutside);
});
</script>

<style scoped>
ul {
  padding: 0px;
}

.accordion-button {
  background: none;
  background-image: url("@/assets/images/arrows/down.svg");
  background-repeat: no-repeat;
  background-size: contain;
  border: none;
  cursor: pointer;
  height: 16px;
  width: 16px;
}

.accordion-button:disabled {
  background-image: url("@/assets/images/arrows/down-disabled.svg");
  cursor: not-allowed;
}

.custom-dropdown {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 8px;
  box-shadow: 0px 1px 10px 0px #00000014;
  left: 0;
  list-style-type: none;
  max-height: 200px;
  overflow-y: auto;
  padding: 0;
  position: absolute;
  right: 0;
  top: calc(100% + 8px);
  z-index: 10;
}

.custom-option {
  align-items: center;
  border-bottom: 1px solid var(--disabled-border-color);
  cursor: pointer;
  padding: 12px 16px;
}

.flex-item {
  display: flex;
  justify-content: space-between;
}

.custom-option:hover {
  background-color: #e9f2fa;
}

.custom-option:last-child {
  border-bottom: none;
}

.custom-option.selected {
  font-weight: 600;
  color: #267cc9;
}

.dropdown {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.dropdown-container {
  overflow-y: auto;
}

.dropdown.disabled label {
  color: var(--disabled-text-color);
}

.dropdown.error .message {
  color: var(--error-color);
}

.dropdown.warning .message {
  color: var(--warning-color);
}

.dropdown.disabled .message {
  color: var(--neutral-500-color);
}

.dropdown-wrapper {
  position: relative;
}

.filter {
  padding: 16px;
}

.message {
  color: var(--error-color);
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  margin: 0;
  text-align: left;
}

.selected-icon {
  height: 16px;
  width: 16px;
}

.selected-option {
  color: inherit;
  flex-grow: 1;
}

.selected-option.placeholder {
  font-weight: 400;
}

.select-wrapper {
  align-items: center;
  background-color: var(--field-color);
  border: 1px solid transparent;
  border-radius: 8px;
  box-sizing: border-box;
  color: var(--text-color);
  cursor: pointer;
  display: flex;
  min-height: 48px;
  justify-content: space-between;
  outline: none;
  padding: 0 16px;
  position: relative;
  text-align: left;
  width: 100%;
}

/* Default open state */
.select-wrapper.open {
  border-color: var(--primary-color);
}

/* Default error state */
.select-wrapper.error {
  border-color: var(--error-color);
}

/* Default warning state */
.select-wrapper.warning {
  border-color: var(--warning-color);
}

/* Focus state */
.select-wrapper:focus {
  border-color: var(--primary-color);
}

/* Focus with error state */
.select-wrapper.error:focus {
  border-color: var(--error-color);
}

/* Focus with warning state */
.select-wrapper.warning:focus {
  border-color: var(--warning-color);
}

/* Disabled state */
.select-wrapper.disabled {
  background-color: var(--disabled-border-color);
  color: var(--disabled-text-color);
}

.select-wrapper[aria-disabled="true"] {
  cursor: not-allowed;
}

.status-icon {
  height: 16px;
  position: absolute;
  right: 40px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
}

.color-red {
  color: var(--error-color);
}

.sub-label {
  color: var(--neutral-500-color);
  text-align: start;
}
</style>
