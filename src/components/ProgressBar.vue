<template>
  <div class="progress-container">
    <button
      class="btn paragraph-body1-Link"
      :style="{
        backgroundColor:
          isProgressing || disabled
            ? 'var(--disabled-border-color)'
            : 'var(--primary-color)',
      }"
      @click="startProgress(false)"
      :disabled="disabled || isProgressing"
    >
      <div
        v-if="isProgressing"
        class="progress-bar"
        :style="{ width: progressPercentage + '%', height: '48px' }"
      ></div>
      <div style="z-index: 3">{{ title }}</div>
    </button>
  </div>
</template>
<script setup>
import { ref, onMounted, onUnmounted, defineExpose } from "vue";

const props = defineProps({
  duration: { type: Number, default: 5 }, // 秒
  title: { type: String, default: "進度條" },
  disabled: { type: Boolean, default: false },
});

const emit = defineEmits(["startProgress"]);

const isProgressing = ref(false);
const progressPercentage = ref(0);
const intervalId = ref(null);

// 新增：記錄開始 / 結束時間
const startTime = ref(0);
const endTime = ref(0);

const runTimer = () => {
  const durationMs = props.duration * 1000;

  startTime.value = Date.now();
  endTime.value = startTime.value + durationMs;

  // 先清掉舊的，避免重複開
  clearInterval(intervalId.value);

  intervalId.value = setInterval(() => {
    const now = Date.now();

    const elapsed = now - startTime.value;
    let pct = (elapsed / durationMs) * 100;

    if (pct >= 100) {
      pct = 100;
    }

    progressPercentage.value = pct;

    if (now >= endTime.value) {
      clearInterval(intervalId.value);
      isProgressing.value = false;
    }
  }, 100); // 這邊只是「更新畫面頻率」，不是時間基準
};

const startProgress = (isFirst = false) => {
  if (isProgressing.value || props.disabled) return;

  if (!isFirst) {
    emit("startProgress");
  }

  isProgressing.value = true;
  progressPercentage.value = 0;
  runTimer();
};

onMounted(() => {
  startProgress(true);
});

// 重新倒數計時
const restartProgress = () => {
  isProgressing.value = false;
  startProgress(false);
};

// 暴露方法給父元件
defineExpose({ restartProgress });

onUnmounted(() => {
  clearInterval(intervalId.value);
});
</script>

<style scoped>
.progress-container {
  position: relative;
  display: inline-block;
  width: 100%;
}

.btn {
  cursor: pointer;
  border: none;
  border-radius: 8px;
  height: 48px;
  outline: none;
  padding: 8px 16px;
  width: 100%;
  position: relative;
  z-index: 1;
  background-color: var(--primary-color);
  color: var(--white-color);
  transition: background-color 0.3s ease;
  display: flex;
  align-items: center;
  /* Center text vertically */
  justify-content: center;
  /* Center text horizontally */
  text-align: center;
  /* Center text horizontally */
  white-space: nowrap;
  /* Prevent text wrapping */
}

.btn:disabled {
  cursor: not-allowed;
  background-color: #f5f5f5;
}

/* 進度條樣式 */
.progress-bar {
  position: absolute;
  border-radius: 8px;
  top: 0;
  left: 0;
  height: 48px;
  background-color: var(--primary-color);
  transition: width 0.1s linear;
  z-index: 2;
}

/* Focus state */
.btn:focus {
  box-shadow: none;
  outline: none;
}

/* Active state */
.btn:active {
  background-color: var(--active-color) !important;
  color: var(--white-color);
}

/* Hover state */
.btn:hover:not(:disabled) {
  background-color: var(--button-hover-color);
  color: var(--white-color);
}
</style>
