import api from "@/apis/request.js";

const facemeService = {
  // 產生FAuth頁面
  createFAuthPage(data) {
    return api.post("/faceMe/createFAuthPage", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 檢查FAuth task狀態
  checkFAuthTask(data) {
    return api.post("/faceMe/checkFAuthTask", data);
  },
  // 接收FAuth結果
  doneFAuth(data) {
    return api.post("/faceMe/doneFAuth", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 取得FAuth前狀態
  getPreFAuthStatus(data) {
    return api.post("/faceMe/getPreFAuthStatus", data);
  },
  // 取得FAuth證件影像
  getFAuthIDImages: async (data) => {
    return api.post("/faceMe/getFAuthIDImages", data);
  },
};

export default facemeService;
