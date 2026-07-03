<template>
  <div class="toast-container">
    <transition-group name="toast" tag="div">
      <div
        v-for="item in toastStore.toasts"
        :key="item.id"
        :class="['toast', item.type]"
      >
        <div class="toast-content">
          <img
            v-if="item.type === 'success'"
            :src="checkCircleIcon"
            class="toast-icon"
            alt="成功圖標"
          />
          <img
            v-if="item.type === 'error'"
            :src="failCircleIcon"
            class="toast-icon"
            alt="錯誤圖標"
          />
          <div class="toast-message">
            {{ item.message }}
          </div>
        </div>
      </div>
    </transition-group>
  </div>
</template>

<script setup>
import { useToastStore } from "@/stores/toast.js";
import checkCircleIcon from "@/assets/images/icon/check-circle.svg";
import failCircleIcon from "@/assets/images/icon/fail-circle.svg";

const toastStore = useToastStore();
</script>

<style scoped>
/* Container 置中整個畫面 */
.toast-container {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  pointer-events: none;
  z-index: 9999;
}

/* 單一 Toast 外框 */
.toast {
  width: 148px;
  aspect-ratio: 1 / 1;
  padding: 20px;
  margin: 10px 0;
  border-radius: 16px;
  color: #fff;

  display: flex;
  justify-content: center;
  align-items: center;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
  pointer-events: auto;
  backdrop-filter: blur(4px);
}

/* Icon + 文字 排版 */
.toast-content {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	gap: 16px;
	text-align: center;
}

.toast-icon {
  width: 32px;
  height: 32px;
}

.toast-message {
  font-family: "Noto Sans TC", sans-serif;
  font-size: 18px;
  line-height: 27px;
  font-weight: 400;
}

/* 顏色樣式 */ 
.toast.success {
  background: rgba(50, 50, 50, 0.9);
}
.toast.error {
  background: rgba(50, 50, 50, 0.9);
}
.toast.warn {
  background: rgba(50, 50, 50, 0.9);
}
.toast.info {
  background: rgba(50, 50, 50, 0.9);
}

/* 動畫 */
.toast-enter-active,
.toast-leave-active {
  transition: all 0.25s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: scale(0.8);
}
</style>
