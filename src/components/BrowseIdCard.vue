<template>
  <div class="card">
    <div class="card-body">
      <!-- 顯示預設圖片 -->
      <img
        :src="defaultImageSrc"
        v-show="props.showWatermark"
        class="default-image"
        alt="預設圖片"
      />
      <!-- 顯示捕捉的照片 -->
      <img
        :src="props.url"
        v-show="!!props.url"
        class="captured-image"
        alt="拍照結果"
      />
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  showWatermark: {
    type: Boolean,
    default: true,
  },
  url: {
    type: String,
    default: "",
  },
});

// 預設圖片的路徑
const defaultImageSrc = require("@/assets/images/logo/dataUpload.svg");

// const emit = defineEmits(["photoCaptured"]);
</script>

<style scoped>
.card {
  border: 1px solid var(--primary-color);
  border-radius: 10px;
  background-color: var(--white-color);
  width: 100%;
  height: 233px;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-sizing: border-box;
}

.card-body {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
}

.card-body > img:first-of-type {
  position: absolute;
  z-index: 100;
  width: 287px;
  height: 63px;
}

.card-footer {
  height: 40px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--primary-color);
  color: white;
  cursor: pointer;
  border-radius: 0 0 9px 9px;
  box-sizing: border-box;
}

.card-footer:hover {
  background-color: var(--button-hover-color);
}

.icon {
  width: 16px;
  height: 16px;
  margin-right: 8px;
}

video,
img.captured-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

img.default-image {
  max-width: 100%;
  height: auto;
}

canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}
</style>
