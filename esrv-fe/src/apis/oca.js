import api from "@/apis/request.js";
import router from "@/router/index.js";

function isPreOpenSalaryAccount() {
  return router.currentRoute.value.path.startsWith(
    "/open/aoa/preOpenSalaryAccount"
  );
}

const ocaService = {
  // 取得預約開戶資料 Post
  validateIdAndDob(data) {
    const applyType = isPreOpenSalaryAccount() ? "S" : "N";
    return api.post("/oca/validateIdAndDob", { ...data, applyType });
  },
  // 取得預約開戶資料 Post
  preOpenAccountQuery(data) {
    const applyType = isPreOpenSalaryAccount() ? "S" : "N";
    return api.post("/oca/preOpenAccountQuery", { ...data, applyType });
  },

  // 取得可申辦信用卡列表
  getCreditCardList() {
    return api.post("/oca/getCreditCardList", {});
  },
  // 取得國家列表
  countryList() {
    return api.post("/oca/getCountryList", {});
  },
  // 取列表
  getOptionList() {
    return api.post("/appt/getOptionList", {});
  },
  // 儲存預約開戶資料
  saveApplyCaseData(data) {
    return api.post("/appt/saveApplyCaseData", data);
  },
  // 查薪轉公司資料
  getCorpInfo(data) {
    return api.post("/appt/getCorpInfo", data);
  },
  // 登入驗證
  loginCheck(data) {
    return api.post("/appt/loginCheck", data);
  },
  // 取得預約開戶明細資料(全部)
  getApplyCaseData(data) {
    return api.post("/appt/getApplyCaseData", data);
  },
  
  // 建立案件編號
  genApplyCaseNo() {
    return api.post("/appt/genApplyCaseNo", {});
  },
};

export default ocaService;
