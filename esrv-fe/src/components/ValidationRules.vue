<template>
  <ul class="validation-rules item-group-8 paragraph-body2-EN">
    <li :class="{ valid: isValidLength }">
      <img
        :src="isValidLength ? checkDoneIcon : checkDefaultIcon"
        class="rule-icon"
        alt="檢核圖標"
      />
      <template v-if="type === 'pwd'"> 長度需 6-16 碼 </template>
      <template v-else> 長度需 6-12 碼 </template>
    </li>
    <li :class="{ valid: containsLettersAndNumbers }">
      <img
        :src="containsLettersAndNumbers ? checkDoneIcon : checkDefaultIcon"
        class="rule-icon"
        alt="檢核圖標"
      />
      <template v-if="type === 'pwd'"> 最少2碼英文和1碼數字 </template>
      <template v-else> 須包含英數字 </template>
    </li>
    <li :class="{ valid: noConsecutiveOrRepeating }">
      <img
        :src="noConsecutiveOrRepeating ? checkDoneIcon : checkDefaultIcon"
        class="rule-icon"
        alt="檢核圖標"
      />
      不可4碼相同或連續的英數字，如 1111、aaaa、8765、ABCD
    </li>
    <li class="item-group" :class="{ valid: noPersonalInfo }">
      <img
        :src="noPersonalInfo ? checkDoneIcon : checkDefaultIcon"
        class="rule-icon"
        alt="檢核圖標"
      />
      <div>
        請勿使用個人易猜測的資料或懶人密碼，如身分證號、手機門號、生日、電子郵件及相關個人資料號碼等
      </div>
    </li>
  </ul>
</template>

<script setup>
import { computed, watch } from "vue";

const props = defineProps({
  inputValue: {
    type: String,
    default: "",
  },
  personalInfoConditions: {
    type: Object,
    default: () => ({
      custId: "",
      mobile: "",
      birthday: "",
      email: "",
    }),
  },

  type: {
    type: String,
    default: "pwd", // 預設為 pwd
  },
});

const emit = defineEmits(["validationFailed"]);

const isValidLength = computed(() => {
  const value = props.inputValue ?? "";

  if (props.type === "pwd") {
    return value.length >= 6 && value.length <= 16;
  } else if (props.type === "act") {
    return value.length >= 6 && value.length <= 12;
  }
  return false;
});

const containsLettersAndNumbers = computed(() => {
  const value = props.inputValue ?? "";

  if (props.type === "pwd") {
    return (
      value.length > 0 &&
      /^(?=(?:.*[A-Za-z]){2,})(?=.*\d)[A-Za-z0-9]+$/.test(value)
    );
  } else if (props.type === "act") {
    return (
      /^[A-Za-z0-9]+$/.test(value) && /[A-Za-z]/.test(value) && /\d/.test(value)
    );
  }
  return false;
});

const noConsecutiveOrRepeating = computed(() => {
  const value = props.inputValue ?? "";
  if (value.length === 0) return false; // 空字串直接回 false

  // 檢查是否有 4 個相同字元
  const repeatingRegex = /(\d)\1{3}|([a-zA-Z])\2{3}/;
  if (repeatingRegex.test(value)) return false;

  // 檢查是否有 4 個連續遞增或遞減的英數字
  const checkSequence = (str) => {
    for (let i = 0; i <= str.length - 4; i++) {
      const slice = str.slice(i, i + 4);
      const codes = [...slice].map((c) => c.charCodeAt(0));

      const isIncreasing = codes.every((c, idx, arr) =>
        idx === 0 ? true : c === arr[idx - 1] + 1
      );
      const isDecreasing = codes.every((c, idx, arr) =>
        idx === 0 ? true : c === arr[idx - 1] - 1
      );

      if (isIncreasing || isDecreasing) return true;
    }
    return false;
  };

  return !checkSequence(value);
});

// 模糊比對
const noPersonalInfo = computed(() => {
  const value = props.inputValue ?? "";

  const conditions = expandPersonalInfo(props.personalInfoConditions);
  return (
    value.length > 0 &&
    !conditions?.some((condition) => {
      return condition && value.includes(condition);
    })
  );
});

const onlyAlphanumeric = computed(() => {
  const value = props.inputValue ?? "";
  const regex = /^[A-Za-z0-9]+$/;
  return regex.test(value);
});

const checkDoneIcon = require("@/assets/images/btns/check-done.svg");
const checkDefaultIcon = require("@/assets/images/btns/check-default.svg");

// Watch for any validation rule failure and emit an event with the failed rules
watch(
  () => props.inputValue,
  () => {
    const failedRules = [];

    if (!isValidLength.value) failedRules.push("長度需 6-16 碼");
    if (!containsLettersAndNumbers.value)
      failedRules.push("須至少包含2碼英文和1碼數字");
    if (!noConsecutiveOrRepeating.value)
      failedRules.push("不可4碼相同或連續的英數字");
    if (!noPersonalInfo.value)
      failedRules.push("請勿使用個人易猜測的資料或懶人密碼");
    if (!onlyAlphanumeric.value)
      failedRules.push("限輸入英數字，不可含符號及空白");

    emit("validationFailed", failedRules);
  }
);

//
const expandPersonalInfo = (info) => {
  const conditions = [];

  // 身分證碼
  if (info.custId) {
    const custId = String(info.custId);
    conditions.push(custId.toUpperCase());
    conditions.push(custId.toLowerCase());
  }

  // 手機號碼
  if (info.mobile) {
    const mobile = info.mobile.replace(/\D/g, "");
    if (mobile.length >= 8) {
      conditions.push(mobile); // 全碼
      conditions.push(mobile.slice(-6)); // 後6碼
    }
  }

  // 生日
  if (info.birthday) {
    const day = info.birthday.replace(/-/g, "");
    if (day.length === 8) {
      conditions.push(day); // 西元

      // 民國年
      const year = Number(day.slice(0, 4)) - 1911;
      const monthDay = day.slice(4);

      if (year > 0) {
        const y3 = String(year).padStart(3, "0");
        const y2 = String(year).padStart(2, "0");
        // (YYYMMDD)
        conditions.push(`${y3}${monthDay}`);
        // (YYMMDD)
        conditions.push(`${y2}${monthDay}`);
      }
    }
    conditions.push(info.custId);
  }

  // Email
  if (info.email) {
    conditions.push(info.email);
    // 取@前
    const [acct] = info.email.split("@");
    if (acct) conditions.push(acct);
  }

  return conditions.filter(Boolean);
};
</script>

<style scoped>
.item-group {
  display: flex;
  align-items: top;
  gap: 4px;
}

.validation-rules {
  list-style: none;
  padding: 0;
}

.validation-rules li .rule-icon {
  width: 16px;
  height: 16px;
  margin-right: 4px;
}

.validation-rules li.valid .rule-icon {
  /* Icon color when valid */
  filter: none;
}
</style>
