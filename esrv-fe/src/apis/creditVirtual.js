import api from "@/apis/request.js";

// 虛擬卡
const creditVirtualService = {
  // 登入驗證
  verification(data) {
    return api.post(`/virtual/verification`, data);
  },
  // 查詢信用卡清單
  virtualCardList() {
    return api.post("/virtual/virtualCardList");
  },
  // 開卡申請
  virtualApply(data) {
    return api.post("/virtual/virtualApply", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 檢核戶政司
  validCustByItems(data) {
    return api.post("/user/validCustByItems", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 查詢核卡卡片清單、檢核和卡驗證碼、查詢成功開卡申請結果
  virtualQuery(data) {
    return api.post("/virtual/virtualQuery", data);
  },
  // 補發核卡驗證碼申請
  reissuePwdApply(data) {
    return api.post("/virtual/reissuePwdApply", data);
  },
};

export default creditVirtualService;
