<template>
  <div class="inner-container">
    <h2>檔案上傳（DataUpload & PhotoCard）</h2>

    <div class="description">
      <p>
        此區塊提供 <code>DataUpload</code> 及
        <code>PhotoCard</code> 的使用方式：
      </p>
      <ul>
        <li>
          <strong>DataUpload</strong>：多檔上傳元件
          <ul>
            <li>
              <code>@photoCaptured</code>：上傳完成後觸發，回傳 base64 圖片字串
            </li>
          </ul>
        </li>
        <li>
          <strong>PhotoCard</strong>：單張照片拍攝 / 上傳元件
          <ul>
            <li><code>title</code>（可選）：卡片標題</li>
            <li><code>enableRotate</code>（可選）：是否顯示旋轉按鈕</li>
            <li>
              <code>@photoCaptured</code>：上傳或拍照完成後觸發，回傳 base64
              圖片字串
            </li>
          </ul>
        </li>
        <li>上傳支援格式：JPEG、PNG、HEIC，最大 8MB</li>
        <li>手機端點擊後可選擇「拍照」或「從相簿/檔案選取」</li>
      </ul>
    </div>

    <h3>DataUpload</h3>
    <DataUpload @photoCaptured="handlePhotoCaptured" />
    <h4>捕捉到的照片：</h4>
    <img
      v-if="capturedPhoto"
      :src="capturedPhoto"
      alt="捕捉到的照片"
      class="preview-img"
    />

    <h3>PhotoCard（身分證正面）</h3>
    <PhotoCard
      :key="'front-id'"
      title="身分證正面"
      :enableRotate="true"
      @photoCaptured="handlePhotoCapturedFrontID"
    />
    <h4>OCR 辨識結果：</h4>
    <pre v-if="ocrResult">{{ ocrResult }}</pre>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import DataUpload from "@/components/DataUpload.vue";
import PhotoCard from "@/components/PhotoCard.vue";
import ocrService from "@/apis/ocr";
import { useGlobalStore } from "@/stores/globalStore";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const { setGlobalLoading } = useGlobalStore();

const capturedPhoto = ref("");
const ocrResult = ref(null);

const handlePhotoCaptured = (photoSrc) => {
  capturedPhoto.value = photoSrc;
};

const handlePhotoCapturedFrontID = async (photoSrc) => {
  setGlobalLoading(true);
  try {
    const response = await ocrService.base64Front({ fileBase64: photoSrc });
    console.log("OCR response", response);
    ocrResult.value = response;
  } catch (error) {
    console.error("OCR 識別失敗：", error);
  } finally {
    setGlobalLoading(false);
  }
};
</script>

<style scoped>
.preview-img {
  max-width: 100%;
  margin-top: 8px;
}
pre {
  background: #f4f4f4;
  padding: 12px;
  border-radius: 4px;
  overflow-x: auto;
  font-size: 12px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
.back-home-link {
  font-size: 13px;
  color: #999;
  cursor: pointer;
}
.back-home-link:hover {
  color: var(--primary-color, #007acc);
}
</style>
