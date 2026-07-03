import api from "@/apis/request.js";

const ocrService = {
  // 身分辨識
  ocrFront(data) {
    return api.upload("/ocr/front", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  // 身分辨識
  ocrBack(data) {
    return api.upload("/ocr/back", data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
  // 身分辨識(後)
  base64Back(data) {
    return api.post("/ocr/base64Back", data);
  },
  // 身分辨識(前)
  base64Front(data) {
    return api.post("/ocr/base64Front", data);
  },
};

export default ocrService;
