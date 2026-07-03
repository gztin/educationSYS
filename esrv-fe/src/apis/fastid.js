import api from "@/apis/request.js";

const fastidService = {
  // 產生 fast-ID 銀行下拉選單
  idps() {
    return api.post("/fastid/idps", {});
  },
  // 發送財金請求驗證
  verifyRequest(data) {
    return api.post("/fastid/verifyRequest", data);
  },
  //逾時5分鐘發送財金請求驗證結果
  verifyQuery(data) {
    return api.post("/fastid/verifyQuery", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 每5秒檢查驗證結果
  verifyCheck(data) {
    return api.post("/fastid/verifyCheck", data);
  },
};

export default fastidService;
