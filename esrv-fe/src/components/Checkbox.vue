<template>
  <div class="item-group-20">
    <div
      v-for="option in options"
      :key="option.key"
      :ref="(el) => (checkboxRefs[option.key] = el)"
      class="field-checkbox"
      :class="{
        'is-disabled': !keepBlack && option.disabled,
        'has-error-message': showError && !isOptionSelected(option),
      }"
    >
      <input
        type="checkbox"
        :id="option.key"
        :checked="isOptionSelected(option)"
        name="option"
        :disabled="option.disabled"
        class="custom-checkbox"
        @change.prevent
      />
      <label :for="option.key" class="paragraph-body1 custom-checkbox-label">
        <img
          :src="getCheckboxImage(option, keepBlack)"
          class="custom-checkbox-icon"
          :alt="option.text"
          @click.stop="handleImgClick(option)"
        />
        <span class="checkbox-name" @click.stop="handleTextClick(option)">
          {{ getTextBeforeLink(option) }}
          <!-- highlightText -->
          <span v-if="option.highlightText" class="highlight">{{
            option.highlightText
          }}</span>
          <!-- linkText 為單一資料 -->
          <template v-if="option.linkText && !isArray(option.linkText)">
            <a class="link-text" @click.stop="handleLinkClick(option)">
              {{ option.linkText }}
            </a>
          </template>
          <!-- linkText 為陣列，{ key: "鍵值", text: "顯示文字" } -->
          <template v-if="option.linkText && isArray(option.linkText)">
            <template v-for="(link, index) in option.linkText" :key="index">
              <a class="link-text" @click="handleLinkClick(option, link)">
                {{ link.text }}
              </a>
              {{ (index < option.linkText.length - 1 || "") && "、" }}
            </template>
          </template>
          {{ getTextAfterLink(option) }}
        </span>
      </label>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, watch } from "vue";
import { isArray } from "@/utils/helperUtils";
import checkboxCheckedIcon from "@/assets/images/btns/checkbox-checked.svg";
import checkboxUncheckedIcon from "@/assets/images/btns/checkbox-unchecked.svg";
import checkboxErrorIcon from "@/assets/images/btns/checkbox-error.svg";
import checkboxDisabledIcon from "@/assets/images/btns/checkbox-disabled.svg";

const props = defineProps({
  options: {
    type: Array,
    required: true,
  },
  showError: {
    type: Boolean,
    default: false,
  },
  modelValue: {
    type: Array,
    default: () => [],
  },
  keepBlack: {
    type: Boolean,
    default: false,
  },
});

const emits = defineEmits(["update:modelValue", "link-clicked"]);

const checkboxRefs = reactive({});

const selectedOptions = ref([...props.modelValue]);

watch(
  () => props.modelValue,
  (newVal) => {
    selectedOptions.value = [...newVal];
  }
);

const emitSelectedOptions = () => {
  emits("update:modelValue", selectedOptions.value);
};

/**
 * 點選 checkbox 行為：
 * - 若有連結但尚未 confirmed，不允許勾選
 * - 若 confirmed 或沒連結，可切換勾選狀態
 */
const handleImgClick = (option) => {
  if (option.disabled) return;
  if (option.linkText && !option.confirmed) {
    handleLinkClick(option);
    return;
  }
  if (isOptionSelected(option)) {
    option.confirmed = false;
    selectedOptions.value = selectedOptions.value.filter(
      (item) => item.key !== option.key
    );
  } else {
    option.confirmed = true;
    selectedOptions.value.push(option);
  }
  emitSelectedOptions();
};

/**
 * 點擊文字行為
 * - 有連結：開 dialog
 * - 無連結：只能打勾，不能取消
 * - confirmed 的也不能取消（只透過 checkbox 取消）
 */
const handleTextClick = (option) => {
  if (option.disabled) return;
  if (option.linkText) {
    emits("link-clicked", option);
  } else {
    if (!isOptionSelected(option)) {
      option.confirmed = true;
      selectedOptions.value.push(option);
      emitSelectedOptions();
    }
  }
};

/**
 * 點擊連結事件
 * @param {Object} option checkbox選項
 * @param {Object} link option linkText 項目
 */
const handleLinkClick = (option, link) => {
  emits("link-clicked", option, link);
};

const isOptionSelected = (option) => {
  return selectedOptions.value.some((item) => item.key === option.key);
};

const getCheckboxImage = (option, keepBlack) => {
  // 判斷這個項目是否已勾選
  const isSelected = isOptionSelected(option);

  // 如果整體是錯誤驗證狀態，且這個選項沒勾選
  // → 顯示錯誤 icon（通常是紅框）
  if (props.showError && !isSelected) {
    return checkboxErrorIcon;
  }
  // 如果這個選項本身有 error（表示它應該被選），且不是 disabled
  // → 有勾選 → 顯示正常勾選 icon
  // → 沒勾選 → 顯示錯誤 icon
  if (option.error && !option.disabled) {
    return isSelected ? checkboxCheckedIcon : checkboxErrorIcon;
  }
  // 這個選項是 disabled，但 keepBlack 為 false（代表要顯示灰色 icon）
  // → 有勾選 → 顯示正常勾選 icon
  // → 沒勾選 → 顯示灰色 disabled icon
  if (!keepBlack && option.disabled) {
    return isSelected ? checkboxCheckedIcon : checkboxDisabledIcon;
  }
  // 預設狀態 → 根據勾選與否顯示正常勾選或未勾 icon
  return isSelected ? checkboxCheckedIcon : checkboxUncheckedIcon;
};

const getTextBeforeLink = (option) => {
  if (!option.linkText) return option.text;
  return option.text.split(option.linkText)[0];
};

const getTextAfterLink = (option) => {
  if (!option.linkText) return "";
  return option.text.split(option.linkText)[1];
};
</script>

<style scoped>
.custom-checkbox {
  display: none;
}

.custom-checkbox-icon {
  height: 1rem;
  margin-right: 8px;
  margin-top: 1px;
  width: 1rem;
}

.custom-checkbox-label {
  color: var(--text-color);
  cursor: pointer;
  display: flex;
  position: relative;
  text-align: left;
}

.link-text {
  color: var(--primary-color);
  font-weight: 500;
  margin-left: -4px;
  text-decoration: none;
  pointer-events: auto;
}

.link-text:hover {
  text-decoration: underline;
}

.field-checkbox {
  align-items: center;
  display: flex;
}

.checkbox-name {
  gap: 8px;
  word-break: break-word;
}

.is-disabled .custom-checkbox-label {
  color: var(--disabled-text-color);
}

.is-disabled .checkbox-name {
  pointer-events: none;
  cursor: none;
}

.is-disabled .link-text {
  pointer-events: auto;
  cursor: pointer;
}

.highlight {
  color: var(--highlight-color);
}
</style>
