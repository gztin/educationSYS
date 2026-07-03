import api from "@/apis/request.js";

const ccService = {
  // 取得用戶有的信用卡列表
  queryCreditCard(data) {
    return api.post("/cc/queryCreditCard", data);
  },
};

export default ccService;
