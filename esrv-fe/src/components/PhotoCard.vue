<template>
  <div class="item-group-4">
    <div class="d-flex align-center justify-space-between">
      <div class="heading-h6" v-if="title">{{ title }}</div>
      <button
        class="action-btn"
        v-if="showImage && enableRotate"
        @click="rotateLeft"
        :style="!title ? { marginLeft: 'auto' } : {}"
      >
        <div class="item-group-landscape-4">
          <span class="heading-h6" style="color: var(--primary-color)"
            >旋轉</span
          >
          <img :src="rotateLeftIcon" alt="旋轉" />
        </div>
      </button>
    </div>

    <div class="card">
      <div class="card-body">
        <!-- 顯示預設圖片 -->
        <img
          :src="defaultImageSrc"
          v-show="showDefaultImage"
          class="default-image"
          alt="預設圖片"
        />
        <!-- 顯示捕捉的照片 -->
        <img
          :src="photoSrc"
          v-show="showImage"
          class="captured-image"
          alt="拍照結果"
        />
        <!-- 隱藏 canvas 元素 -->
        <canvas ref="canvas" v-show="showImage" class="canvas"></canvas>
        <!-- 上傳檔案 -->
        <input
          type="file"
          ref="cameraInput"
          accept="image/jpeg,image/png,image/heic,.heic,.jpg,.jpeg,.png"
          style="display: none"
          @change="onFileChange"
        />
      </div>
      <div class="card-footer" @click="openCamera">
        <img :src="cameraIcon" class="icon" alt="相機圖標" />
        <span class="paragraph-body1-Link">{{ uploadText }}</span>
      </div>
    </div>
    <p v-if="fileError" class="paragraph-body2 error">＊請上傳符合格式之檔案</p>
  </div>
</template>

<script setup>
import { ref, defineExpose, defineEmits, defineProps, computed } from "vue";
import heic2any from "heic2any";
import { isMobileOrPad } from "@/utils/mobileDetective";

// 預設圖片的路徑
const defaultImageSrc = require("@/assets/images/logo/dataUpload.svg");
// 相機圖標的路徑
const cameraIcon = require("@/assets/images/btns/camera.svg");
// 左旋轉圖標的路徑
const rotateLeftIcon = require("@/assets/images/btns/rotate-left.svg");

const canvas = ref(null);
const cameraInput = ref(null);
const photoSrc = ref(""); // 捕捉到的圖片
const showImage = ref(false); // 控制顯示捕捉的照片
const showDefaultImage = ref(true); // 控制顯示預設圖片
const rotation = ref(0);
const originalImage = ref(null);
const fileError = ref(false); // 格式或大小驗證錯誤
const uploadText = computed(() => {
  return isMobileOrPad() ? "拍照/上傳" : "上傳";
});

defineProps({
  title: {
    type: String,
    default: "",
  },
  enableRotate: {
    type: Boolean,
    default: false,
  },
});

const openCamera = () => {
  // 重新上傳, 設回預設值
  rotation.value = 0;
  cameraInput.value.click();
};

const emit = defineEmits(["photoCaptured"]);

// 上傳檔案並繪製到 canvas 上
const onFileChange = async (event) => {
  const file = event.target.files[0];
  if (!file) return;

  // 格式與大小驗證
  const allowedTypes = ["image/jpeg", "image/png", "image/heic"];
  const allowedExts = [".jpg", ".jpeg", ".png", ".heic"];
  const fileExt = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const isValidType =
    allowedTypes.includes(file.type) || allowedExts.includes(fileExt);
  const isValidSize = file.size <= 8 * 1024 * 1024; // 8MB

  if (!isValidType || !isValidSize) {
    // 清除本次選擇，還原成未上傳狀態
    event.target.value = "";
    showImage.value = false;
    showDefaultImage.value = true;
    photoSrc.value = "";
    fileError.value = true;
    return;
  }

  fileError.value = false;

  if (file.type === "image/heic" || file.name.endsWith(".heic")) {
    try {
      // console.log("HEIC 檔案準備進行轉換...");
      const convertedBlob = await heic2any({
        blob: file,
        toType: "image/png",
      });
      // console.log("HEIC 轉換成功:", convertedBlob);

      // 讀取轉換後的 Blob
      const reader = new FileReader();
      reader.onload = async (e) => {
        const uploadedImage = new Image();
        uploadedImage.src = e.target.result;
        await uploadedImage.decode();
        originalImage.value = uploadedImage;
        drawOnCanvas(uploadedImage);
      };
      reader.readAsDataURL(convertedBlob);
    } catch (error) {
      console.error("HEIC 轉換失敗", error);
      // alert("HEIC 轉換失敗，請上傳 PNG 或 JPEG 圖片。");
    }
  } else {
    // 對於其他圖片格式，按原有方式處理
    const reader = new FileReader();
    reader.onload = async (e) => {
      const uploadedImage = new Image();
      uploadedImage.src = e.target.result;
      await uploadedImage.decode();
      originalImage.value = uploadedImage;
      drawOnCanvas(uploadedImage);
    };
    reader.readAsDataURL(file);
  }
};

const drawOnCanvas = async (uploadedImage) => {
  const ctx = canvas.value.getContext("2d");
  const angle = rotation.value % 360;

  let videoWidth = uploadedImage.width;
  let videoHeight = uploadedImage.height;

  if (angle % 180 !== 0) {
    canvas.value.width = videoHeight;
    canvas.value.height = videoWidth;
  } else {
    canvas.value.width = videoWidth;
    canvas.value.height = videoHeight;
  }

  ctx.clearRect(0, 0, canvas.value.width, canvas.value.height);

  ctx.save();
  switch (angle) {
    case 90:
      ctx.translate(canvas.value.width, 0);
      ctx.rotate((90 * Math.PI) / 180);
      break;
    case 180:
      ctx.translate(canvas.value.width, canvas.value.height);
      ctx.rotate((180 * Math.PI) / 180);
      break;
    case 270:
    case -90:
      ctx.translate(0, canvas.value.height);
      ctx.rotate((270 * Math.PI) / 180);
      break;
    default:
      break;
  }

  ctx.drawImage(uploadedImage, 0, 0);
  ctx.restore();

  const defaultImage = new Image();
  defaultImage.src = defaultImageSrc;
  await defaultImage.decode();

  const imgWidth = canvas.value.width / 1.5;
  const imgHeight = canvas.value.height / 3;
  const offsetX = (canvas.value.width - imgWidth) / 2;
  const offsetY = (canvas.value.height - imgHeight) / 2;

  ctx.drawImage(defaultImage, offsetX, offsetY, imgWidth, imgHeight);

  // 更新圖片來源以顯示合成後的圖片
  photoSrc.value = canvas.value.toDataURL("image/jpeg");
  showImage.value = true;
  showDefaultImage.value = false;
  emit("photoCaptured", photoSrc.value);
};

const reloadImage = () => {
  if (originalImage.value) {
    drawOnCanvas(originalImage.value);
  }
};

const rotateLeft = () => {
  rotation.value = (rotation.value - 90 + 360) % 360;
  reloadImage();
};

const rotateRight = () => {
  rotation.value = (rotation.value + 90) % 360;
  reloadImage();
};

defineExpose({
  rotateLeft,
  rotateRight,
});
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
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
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
  margin-bottom: 2px;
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

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}
</style>
