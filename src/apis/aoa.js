import api from "@/apis/request.js";

const aoaService = {
  // 取得10個營業日下拉選單 Get
  businessDay() {
    return api.post(`/aoa/businessDay`);
  },

  // 取得數存轉一般戶 Post
  digAcctUpgradeQuery(data) {
    return api.post("/aoa/digAcctUpgradeQuery", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 取得數存轉一般戶 Post
  getCustAccounts(data) {
    return api.post("/aoa/getCustAccounts", data, {
      meta: { isErrorHandle: true },
    });
  },

  // 取得數存轉一般戶開戶目的問題 Get
  digAcctUpgradeQuestion() {
    return api.post(`/aoa/digAcctUpgradeQuestion`);
  },

  // 新增更新數存轉一般戶 Post
  digAcctUpgradeSave(data) {
    return api.post("/aoa/digAcctUpgradeSave", data, {
      meta: { isErrorHandle: true },
    });
  },

  // 儲存數存開戶資料填寫 Post
  digAcctFillInDataSave(data, config = {}) {
    return api.post("/aoa/digAcctFillInDataSave", data, config);
  },

  // 查詢數存開戶資料填寫 Post
  digAcctFillInDataQuery(data) {
    return api.post("/aoa/digAcctFillInDataQuery", data);
  },

  // 完成數存開戶申請 Post
  digAcctFinishApply(data) {
    return api.post("/aoa/digAcctFinishApply", data);
  },

  // 取得預約開戶資料 Post
  preOpenAccountQuery(data) {
    return api.post("/aoa/preOpenAccountQuery", data);
  },

  // 取得預約開戶開戶目的問題 Get
  preOpenAccountQuestion() {
    return api.post("/aoa/preOpenAccountQuestion");
  },

  // 新增更新預約開戶 Post
  preOpenAccountSave(data) {
    return api.post("/aoa/preOpenAccountSave", data);
  },

  // 用營業據點編號查服務資訊 Post
  bankService(data) {
    return api.post("/aoa/bankService", data);
  },

  //預約取號
  bankBooking(data) {
    return api.post("/aoa/bankBooking", data);
  },

  // 檢查電話號碼是否重覆
  mobileNoIsRepeatCheck(data) {
    return api.post("/aoa/mobileNoIsRepeatCheck", data);
  },
  // 檢查聯徵功能是否開啟
  digAcctPausePeriod(data) {
    return api.post("/aoa/digAcctPausePeriod", data, {
      meta: { isErrorHandle: true },
    });
  },

  // 銀證開戶資格檢核
  chkStockAccountEligibility(data) {
    return api.post("/aoa/chkStockAccountEligibility", data);
  },
  chkStockTrace(data) {
    return api.post("/aoa/chkStockTrace", data, {
      meta: { isErrorHandle: true },
    });
  },
  uploadNameChangeFile(data) {
    return api.post("/aoa/uploadNameChangeFile", data, {
      meta: { isErrorHandle: true },
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};

export default aoaService;
