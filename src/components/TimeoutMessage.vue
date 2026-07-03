<template>
  <p v-if="visible" class="message error">
    {{ message }}
  </p>
</template>

<script setup>
import { ref } from "vue";

const message = ref("");
const visible = ref(false);
let timer = null;

/**
 *
 * @param {錯誤訊息} msg
 * @param {設定顯示秒數} timeout
 */
function showMessage(msg, timeout = 3000) {
  message.value = msg || "";
  visible.value = true;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    visible.value = false;
    timer = null;
  }, timeout);
}

defineExpose({ showMessage }); // 讓父元件能夠使用 showMessage()
</script>

<style scoped>
.message {
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  margin: 0;
  text-align: left;
}

.error {
  color: var(--error-color);
}
</style>
