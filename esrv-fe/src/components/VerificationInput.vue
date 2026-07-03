<template>
  <div class="verification-code">
    <input
      v-for="(value, index) in values"
      :key="index"
      v-model="values[index]"
      type="text"
      maxlength="1"
      ref="inputs"
      class="code-input heading-h4-EN"
      inputmode="numeric"
      pattern="[0-9]*"
      @input="onInput($event, index)"
      @keydown="restrictInput($event, index)"
      @keyup.enter.prevent.stop
      @focus="onFocus(index)"
      @beforeinput="onBeforeInput"
      @paste="handlePaste($event)"
      @blur="() => onBlur(index)"
      @mousedown="() => markInteracted(index)"
    />
  </div>
</template>

<script setup>
import { ref, nextTick, defineExpose, onMounted, watch } from "vue";

const props = defineProps({
  modelValue: String, // 接收 v-model 傳進來的值
});

const emits = defineEmits([
  "update:modelValue",
  "update:complete",
  "enterSubmit",
]);

/** 驗證字串長度及 Unicode 打開按鈕 */
watch(
  () => props.modelValue,
  (val) => {
    let complete = val.length === 6;
    emits("update:complete", complete);
  }
);

onMounted(() => {
  values.value.forEach((v, i) => {
    userInteracted[i] = false;
  });
});

// 創建一個 ref 來保存輸入框元素
const inputs = ref([]);

// 創建一個 ref 來保存輸入值
const values = ref(Array(6).fill(""));

// 判斷使用者交互狀態
const userInteracted = ref([]);

const markInteracted = (index) => {
  userInteracted.value[index] = true;
};

const onBlur = (index) => {
  userInteracted.value[index] = false;
};

// 處理輸入事件的函數
const onInput = (event, index) => {
  // 只允許數字輸入
  const value = event.target.value.replace(/\D/g, "");

  // 更新值數組
  values.value[index] = value;

  // 更新 v-model 值
  emits("update:modelValue", values.value.join(""));

  // 如果有輸入數字，將焦點移到下一個輸入框
  if (value && index < inputs.value.length - 1) {
    nextTick(() => {
      inputs.value[index + 1].focus();
    });
  }
};

const onFocus = (index) => {
  // 是用戶直接點擊觸發
  if (!userInteracted.value[index]) return;
  values.value[index] = "";
  nextTick(() => {
    inputs.value[index].value = "";
    const updated = values.value.join("");
    emits("update:modelValue", updated);
  });
};

const handleBackspace = (index) => {
  if (!inputs.value[index].value) {
    // 找到最近的非空輸入框
    let preIndex = index - 1;
    while (preIndex >= 0 && !values.value[preIndex]) {
      preIndex--;
    }

    // 如果找到一個非空輸入框，則將焦點移過去
    if (preIndex >= 0 && inputs.value[preIndex]) {
      nextTick(() => {
        inputs.value[preIndex].focus();
        inputs.value[preIndex].setSelectionRange(1, 1);
      });
    }
  }
};

const handlePrev = (index) => {
  if (!index) return;
  nextTick(() => {
    inputs.value[index - 1].focus();
  });
};

const handleNext = (index) => {
  if (index === 5) return;
  nextTick(() => {
    inputs.value[index + 1].focus();
  });
};

const isAutoFill = ref(false);
const fillOTP = (text) => {
  const digits = (text || "").replace(/\D/g, "").slice(0, 6).split("");
  for (let i = 0; i < 6; i++) {
    values.value[i] = digits[i] ?? "";
    inputs.value[i] && (inputs.value[i].value = values.value[i]);
  }
  emits("update:modelValue", values.value.join(""));
  // 焦點移到下一格（或最後一格）
  const next = Math.min(digits.length, 5);
  nextTick(() => inputs.value[next]?.focus());
};

let beforeInputHandled = ref(false);

const onBeforeInput = (e) => {
  const it = e?.inputType;
  // iOS OTP: insertReplacementText；一般貼上：insertFromPaste
  if (it === "insertReplacementText" || it === "insertFromPaste") {
    isAutoFill.value = true;
    beforeInputHandled.value = true;

    // 攔截預設，把整串改成自行分配到六格
    e.preventDefault();
    fillOTP(e.data);
    setTimeout(() => {
      isAutoFill.value = false;
      beforeInputHandled.value = false;
    }, 200);
  }
};
// 限制輸入字符
const restrictInput = (event, index) => {
  if (index === 0) {
    if ((event.ctrlKey || event.mateKey) && event.key.toLowerCase() === "v") {
      return;
    }
  }

  switch (event.key) {
    case "Enter": {
      event.preventDefault();
      event.stopPropagation();
      // 若剛發生自動填入/貼上，**不要**觸發送出
      if (isAutoFill.value) break;
      // 僅在確實 6 碼完整時才允許 Enter 送出（避免誤觸）
      const full = values.value.join("").length === 6;
      if (full) emits("enterSubmit");
      break;
    }
    case "Tab":
      markInteracted(index);
      break;
    case "Delete":
      break;
    case "Backspace":
      handleBackspace(index);
      break;
    case "ArrowRight":
      handleNext(index);
      break;
    case "ArrowLeft":
      handlePrev(index);
      break;

    default: {
      if (!/^\d$/.test(event.key)) {
        event.preventDefault();
      }
      break;
    }
  }
};

// 監聽貼上文字
/**
 *
 * @param {貼上事件} event
 */
const handlePaste = (event) => {
  if (beforeInputHandled.value) return;
  // 讓 beforeinput 先處理
  const txt = event?.clipboardData?.getData("text") ?? "";
  // 若某些環境 beforeinput 沒給 data 或沒被觸發，就用這個備援
  if (/^\d+$/.test(txt.trim())) {
    fillOTP(txt.trim());
  }
};

// clear all input
const clearInputs = () => {
  values.value = Array(6).fill(""); // clear values
  emits("update:modelValue", ""); // 讓 v-model 同步更新
  // 在下一個渲染週期將焦點設置到第一個輸入框
  nextTick(() => {
    if (inputs.value.length > 0 && inputs.value[0]) {
      inputs.value[0].focus(); // 移動焦點到第一格
    }
  });
};

defineExpose({
  clearInputs,
});
</script>

<style scoped>
.verification-code {
  display: flex;
  gap: 8px;
}

.code-input {
  width: 100%;
  height: 48px;
  background-color: var(--field-color);
  border: 1px solid var(--field-color);
  border-radius: 8px;
  outline: none;
}

.code-input:focus {
  border-color: var(--primary-color);
}
</style>
