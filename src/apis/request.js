import axios from "axios";
import router from "@/router/index.js";
import { errorMsg, encryptData, decryptData } from "@/apis/utils.js";
import { useStorage } from "@/utils/useStorage";
import { defaultErrorMsg } from "@/utils/errorHandler";
import { isMobileOrPad } from "@/utils/mobileDetective";

const { getSession } = useStorage();

// 設置 axios 實例的配置
const instance = axios.create({
  baseURL: process.env.VUE_APP_API_URL, // API 基礎 URL
  timeout: 120000, // 請求超時時間(120秒)
  headers: {
    "Content-Type": "application/json", // 設置請求的 Content-Type
  },
});

// 請求攔截器，在發送請求前執行
instance.interceptors.request.use(
  (config) => {
    // 如果有 apikey，設置 APIKEY 標頭
    const apiKey = getSession("apiKey"); // 獲取 token
    if (apiKey) {
      config.headers["APIKEY"] = apiKey;
    }
    // 如果有 token，設置 Authorization 標頭
    const token = getSession("token"); // 獲取 token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // // 傳送當前 path
    // config.headers["Page-Route"] = router.currentRoute.value.fullPath;

    // 傳送當前 path
    config.headers["X-Page-Route"] = router.currentRoute.value.fullPath;
    // 傳送當前設備類型
    config.headers["X-Device-Type"] = isMobileOrPad() ? "MOB" : "PC";

    // 取回pdf byte array
    const arrayBufferApis = ["/document/pdfGenki"];
    if (config.url && arrayBufferApis.some((api) => config.url.includes(api))) {
      config.responseType = "arraybuffer";
    }

    // 取回blob image
    const blobApis = ["/faceMe/getFAuthIDImages"];
    if (config.url && blobApis.some((api) => config.url.includes(api))) {
      config.responseType = "blob";
    }

    const { url, data, method } = config;
    console.warn(`request url:${url}`);
    console.log("加密前的 data", data);
    const isProduction = process.env.NODE_ENV === "production";

    // 只處理 POST 且不是 /key/exchange，且不是 FormData（multipart）
    if (
      method?.toUpperCase() === "POST" &&
      url !== "/key/exchange" &&
      config.data &&
      !(config.data instanceof FormData)
    ) {
      config._originalData = data; // 保留原始資料（未加密）
      config.data = isProduction ? encryptData(data) : data; // 加密資料
    }

    // 加入錯誤處理的 flag（如果有）
    config.isErrorHandle =
      data?.isErrorHandle || config?.meta?.isErrorHandle || false;

    return config; // 返回配置給下一步處理
  },
  (error) => {
    console.error("Request error:", error); // 請求錯誤處理
    return Promise.reject(error); // 拋出錯誤
  }
);

// 響應攔截器，在接收到響應後執行
instance.interceptors.response.use(
  async (response) => {
    const { config } = response;
    const url = config?.url;
    const isErrorHandle = config?.isErrorHandle || false;

    const isProduction = process.env.NODE_ENV === "production";

    let data;

    // 解密 response.data
    const notDecryptApis = [
      "/key/exchange",
      "/document/pdfGenki",
      "/document/pdfGenkiConfirm",
      "/faceMe/getFAuthIDImages",
    ];

    if (
      !notDecryptApis.includes(url) &&
      response?.data &&
      response?.data?.status != 9999
    ) {
      data = isProduction ? decryptData(response.data) : response.data;
    } else {
      data = response.data;
    }

    // 取的解密後的 status 和 body
    const { status, body } = data;

    /**
     * 加解密失敗重新發送 API 的條件
     * status=9999、code='403'、且未重試過
     */
    if (!config._retry && status === 9999 && body?.code === "403") {
      config._retry = true; // 標記這個請求已經重試過
      console.error(`403 錯誤，自動重發請求: ${config.url}`);
      console.log("重新發送前未加密的 originalData", config._originalData);

      // 重新加密原始未加密數據
      if (config._originalData) {
        config.data = isProduction
          ? encryptData(config._originalData)
          : config._originalData;
      }
      // 重新發送請求
      try {
        const retryResponse = await instance(config);
        return retryResponse; // 返回重發的請求結果
      } catch (retryError) {
        console.error(`403 錯誤，已重試但仍然失敗: ${config.url}`);
        return Promise.reject(retryError);
      }
    }

    /**
     * 處理 response 錯誤訊息：
     * 如果9999要執行callback，
     * 於request帶isErrorHandle=true
     */
    if (
      !isErrorHandle &&
      status === 9999 &&
      url !== "/user/refreshToken" &&
      url !== "/esrv/actionLog"
    ) {
      const message = body?.message || defaultErrorMsg;
      const code = body?.code ? `(${body?.code})` : "";

      // 只顯示9999錯誤，有204/500等等
      const dialogContext = {
        title: "貼心提醒",
        content: message + code,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      };
      errorMsg(dialogContext);
      return Promise.reject(data);
    }
    console.log("解碼後的 data:", data);
    // 如果響應成功，或有isErrorHandle，返回響應資料
    return data;
  },
  (error) => {
    // 1) 判斷超時/取消/無回應
    const isTimeout =
      error?.code === "ECONNABORTED" ||
      /timeout.*exceeded/i.test(error?.message || "");
    const isCanceled =
      error?.name === "CanceledError" || error?.message === "canceled";
    const noResponse = !error?.response; // 例如被代理層切斷、網路異常

    // 2) 若你希望將這些情境統一視為 9999
    if (isTimeout || isCanceled || noResponse) {
      const defaultMessage =
        "如有任何問題，請洽本行各分行或撥打客服專線:(02)2182-1988、0800-688168，造成不便之處，敬請見諒。";

      const errorMessage =
        isTimeout || isCanceled
          ? "連線時間過長。請稍後再試。"
          : "目前網路連線異常或服務暫時無法使用，請稍後再試。";

      const errorCode = isTimeout || isCanceled ? "ERR_TIMEOUT" : "ERR_NETWORK";

      const data = {
        status: 9999,
        body: {
          // 你要給使用者看的訊息，可依情境微調
          message: errorMessage + defaultMessage,
          code: errorCode, // 可自訂代碼，方便追查
        },
        url: error?.config?.url,
      };

      // 3) 套用你既有的 9999 顯示邏輯
      /*
      const { body } = data;
      const message = body?.message || defaultErrorMsg;
      const code = body?.code ? `(${body?.code})` : "";

      const dialogContext = {
        title: "貼心提醒",
        content: message + code,
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      };
      errorMsg(dialogContext);
      */

      const err = new Error(errorMessage || defaultErrorMsg);
      // 附加自定資料，方便呼叫端判斷
      err.name = "ETimeoutOrNetwork";
      err.code = data.body.code;
      err.url = data.url;
      err.data = data;

      return Promise.reject(err); // 拋出錯誤
    }

    return Promise.reject(error); // 拋出錯誤
  }
);

// 封裝的請求方法
const apiRequest = (method, url, data = null, config = {}) => {
  const options = {
    method, // 請求方法（GET, POST, 等）
    url, // 請求 URL
    data, // 請求資料
    ...config, // 其他配置
  };

  if (data instanceof FormData) {
    options.headers = {
      ...options.headers,
      "Content-Type": "multipart/form-data",
    };
  }

  return instance(options);
};

// 導出封裝的請求函數
export default {
  get(url, config = {}) {
    return apiRequest("GET", url, null, config); // GET 請求
  },
  post(url, data, config = {}) {
    return apiRequest("POST", url, data, config); // POST 請求
  },
  put(url, data, config = {}) {
    return apiRequest("PUT", url, data, config); // PUT 請求
  },
  delete(url, config = {}) {
    return apiRequest("DELETE", url, null, config); // DELETE 請求
  },
  upload(url, file, config = {}) {
    const formData = new FormData();
    formData.append("file", file);
    return apiRequest("POST", url, formData, config);
  },
};
