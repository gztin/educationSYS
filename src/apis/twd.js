import api from "@/apis/request.js";

const twdService = {
  // 取台幣帳號資訊
  accounts(data) {
    return api.post("/twd/accounts", data);
  },
  // 取台幣數存帳號資訊
  digitalAccounts(data) {
    return api.post("/twd/digitalAccounts", data);
  },
};

export default twdService;
