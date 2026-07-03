import api from "@/apis/request.js";

const keyService = {
  // 交換金鑰 - 交換
  exchange(data) {
    return api.post("/key/exchange", data, { meta: { isErrorHandle: true } });
  },
};

export default keyService;
