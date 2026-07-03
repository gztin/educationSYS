import api from "@/apis/request.js";

const loanService = {
  // 帳號驗證
  verifyNCLUser(data) {
    return api.post("/loan/verifyNCLUser", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 取得透支台幣帳戶
  overdraftAcctList(data) {
    return api.post("/loan/overdraftAcctList", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 元氣貸紀錄 LOG
  genkiRecordLog(data) {
    return api.post("/loan/genkiRecordLog", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 元氣貸建立案件編號
  genkiGetApplyCaseNo(data) {
    return api.post("/loan/genkiGetApplyCaseNo", data);
  },
  // 元氣貸建立申辦資料
  genkiInsertApplyData(data) {
    return api.post("/loan/genkiInsertApplyData", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 元氣貸更新申辦資料
  genkiUpdateApplyData(data) {
    return api.post("/loan/genkiUpdateApplyData", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 元氣貸查詢申辦資料
  genkiSelectApplyData(data) {
    return api.post("/loan/genkiSelectApplyData", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 對保帳號驗證
  verifyOnlineConfirmUser(data) {
    return api.post("/loan/verifyOnlineConfirmUser", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 元氣貸取得對保明細資料
  getOnlineConfirmDetail(data) {
    return api.post("/loan/getOnlineConfirmDetail", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 元氣貸更新對保明細資料
  getOnlineConfirmDetailUpdate(data) {
    return api.post("/loan/getOnlineConfirmDetailUpdate", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 線上信用貸款找進入頁參數
  genkiLoanFindEntryParams(data) {
    return api.post("/loan/genkiLoanFindEntryParams", data, {
      meta: { isErrorHandle: true },
    });
  },
};

export default loanService;
