import api from "@/apis/request.js";

const fecService = {
  // 取外幣帳號資訊
  accounts(data) {
    return api.post("/fce/accounts", data);
  },
  // 取外幣數位帳號資訊
  digitalAccounts(data) {
    return api.post("/fce/digitalAccounts", data);
  },
};

export default fecService;
