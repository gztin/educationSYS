<template>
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
      <!-- 顯示即時影像 -->
      <video ref="video" v-show="showVideo" class="video-feed" autoplay></video>
      <!-- 隱藏 canvas 元素 -->
      <canvas ref="canvas" v-show="showImage" class="canvas"></canvas>
      <!-- 上傳檔案 -->
      <input
        type="file"
        ref="fileInput"
        @change="onFileChange"
        accept="image/*"
        style="display: none"
      />
    </div>
    <div class="card-footer" @click="toggleCapture">
      <img :src="cameraIcon" class="icon" alt="相機圖標" />
      <span class="paragraph-body1-Link">拍照/上傳</span>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, nextTick, defineEmits } from "vue";
import heic2any from "heic2any";

// 預設圖片的路徑
const defaultImageSrc = require("@/assets/images/logo/dataUpload.svg");
// 相機圖標的路徑
const cameraIcon = require("@/assets/images/btns/camera.svg");

const video = ref(null);
const canvas = ref(null);
const fileInput = ref(null);
const photoSrc = ref(""); // 捕捉到的圖片
const showVideo = ref(false); // 控制顯示即時影像
const showImage = ref(false); // 控制顯示捕捉的照片
const showDefaultImage = ref(true); // 控制顯示預設圖片
const isCameraAvailable = ref(false); //check camera

const emit = defineEmits(["photoCaptured"]); // 定义发射器

const customMediaConfig = {
  video: {
    facingMode: {
      exact: "environment",
    },
  },
};

const startCamera = async () => {
  try {
    const stream = await navigator.mediaDevices.getUserMedia(customMediaConfig);
    video.value.srcObject = stream;
    await nextTick();
    video.value.play();
    isCameraAvailable.value = true;
  } catch (error) {
    // console.error('存取攝影機時出錯', error);
    isCameraAvailable.value = false;
  }
};

const capture = () => {
  const ctx = canvas.value.getContext("2d");
  const videoWidth = video.value.videoWidth;
  const videoHeight = video.value.videoHeight;

  canvas.value.width = videoWidth;
  canvas.value.height = videoHeight;

  // 先畫拍攝的影像
  ctx.drawImage(video.value, 0, 0, videoWidth, videoHeight);

  // 再畫預設圖片，保持原來的大小
  const defaultImage = new Image();
  defaultImage.src = defaultImageSrc;
  defaultImage.onload = () => {
    const imgWidth = videoWidth / 1.5;
    const imgHeight = videoHeight / 3;
    const offsetX = (videoWidth - imgWidth) / 2;
    const offsetY = (videoHeight - imgHeight) / 2;

    ctx.drawImage(defaultImage, offsetX, offsetY, imgWidth, imgHeight);

    // 更新圖片來源以顯示合成後的圖片
    photoSrc.value = canvas.value.toDataURL("image/jpeg");
    showImage.value = true;
    showDefaultImage.value = false;

    stopCamera();

    emit("photoCaptured", photoSrc.value);
  };
};

const stopCamera = () => {
  if (video.value.srcObject) {
    const stream = video.value.srcObject;
    const tracks = stream.getTracks();
    tracks.forEach((track) => track.stop());
    video.value.srcObject = null;
  }
};

const toggleCapture = async () => {
  if (isCameraAvailable.value) {
    // camera mode
    if (showVideo.value) {
      // 如果顯示即時影像，進行拍照
      capture();
      showVideo.value = false;
    } else {
      // 切換到即時影像
      showImage.value = false;
      showVideo.value = true;
      showDefaultImage.value = false; // 隱藏預設圖片
      photoSrc.value = ""; // 刪除舊的照片

      // 確保即時影像已啟動
      startCamera();
    }
  } else {
    // 若相機不可使用, 觸發上傳流程

    fileInput.value.click();
  }
};

// 上傳檔案並繪製到 canvas 上
const onFileChange = async (event) => {
  const file = event.target.files[0];
  if (file) {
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
        drawOnCanvas(uploadedImage);
      };
      reader.readAsDataURL(file);
    }
  }
};

const drawOnCanvas = async (uploadedImage) => {
  const ctx = canvas.value.getContext("2d");
  const videoWidth = uploadedImage.width;
  const videoHeight = uploadedImage.height;

  canvas.value.width = videoWidth;
  canvas.value.height = videoHeight;

  ctx.drawImage(uploadedImage, 0, 0, videoWidth, videoHeight);

  const defaultImage = new Image();
  defaultImage.src = defaultImageSrc;
  await defaultImage.decode();

  const imgWidth = videoWidth / 1.5;
  const imgHeight = videoHeight / 3;
  const offsetX = (videoWidth - imgWidth) / 2;
  const offsetY = (videoHeight - imgHeight) / 2;

  ctx.drawImage(defaultImage, offsetX, offsetY, imgWidth, imgHeight);

  // 更新圖片來源以顯示合成後的圖片
  photoSrc.value = canvas.value.toDataURL("image/jpeg");
  showImage.value = true;
  showDefaultImage.value = false;
  emit("photoCaptured", photoSrc.value);
};

onMounted(() => {
  startCamera();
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
