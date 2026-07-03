import api from "@/apis/request.js";

const bankService = {
  // 用分行編號取營業據點
  branch(data) {
    return api.post("/bank/branch", data);
  },
  // 取區域列表
  cityDistrictWithBranch() {
    return api.post("/bank/cityDistrictWithBranch");
  },
  // 用郵遞區號取營業據點
  branchesByDistrictId(data) {
    return api.post("/bank/branchesByDistrictId", data);
  },

  // 取信用卡列表
  creditCardList(data) {
    return api.post("/bank/creditCardList", data);
  },
  // 取國家代碼列表
  countryList() {
    return api.post("/bank/countryList");
  },
  // 取銀行列表
  bankList(data) {
    return api.post("/bank/bankList", data);
  },
};

export default bankService;
