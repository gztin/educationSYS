<template>
  <div class="demo-page">
    <h2>Button Component Demo</h2>

    <div class="demo-row">
      <div class="demo-card">
        <h3>Default</h3>
        <Button @click="onDefaultClick">預設按鈕</Button>
      </div>

      <div class="demo-card">
        <h3>Outlined</h3>
        <Button :outlined="true" @click="onOutlinedClick">空心按鈕</Button>
      </div>

      <div class="demo-card">
        <h3>Disabled</h3>
        <Button :disabled="true" @click="onDisabledClick">已禁止按鈕</Button>
      </div>
    </div>

    <div class="demo-row">
      <div class="demo-card">
        <h3>Debounce (3s)</h3>
        <Button :debounceTime="3000" @click="onDebounceClick"
          >防連點 3 秒</Button
        >
      </div>
    </div>

    <pre class="log">{{ log }}</pre>
  </div>
</template>

<script setup>
import { ref } from "vue";
import Button from "@/components/Button.vue";

const log = ref("");

function append(msg) {
  const t = new Date().toLocaleTimeString();
  log.value = `${t} - ${msg}\n` + log.value;
}

function onDefaultClick() {
  append("Default clicked");
}
function onOutlinedClick() {
  append("Outlined clicked");
}
function onDisabledClick() {
  append("Disabled clicked (should not fire)");
}
function onDebounceClick() {
  append("Debounce clicked");
}
</script>

<style scoped>
.demo-page {
  padding: 16px;
}
.demo-row {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}
.demo-card {
  width: 260px;
  border: 1px solid #eee;
  padding: 12px;
  border-radius: 8px;
}
.log {
  white-space: pre-wrap;
  background: #f7f7f7;
  padding: 12px;
  border-radius: 6px;
  max-height: 240px;
  overflow: auto;
}
</style>
