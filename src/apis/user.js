import api from "@/apis/request.js";

const userService = {
  // 檢查客戶身分
  birthdayCheck(data) {
    return api.post("/user/birthdayCheck", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 檢查EMAIL是否重覆
  emailRepeatCheck(data) {
    return api.post("/user/emailRepeatCheck", data);
  },
  // 重取Token Post
  refreshToken(data, config) {
    return api.post("/user/refreshToken", data, config);
  },
  // 查主機客戶資料
  userInfo(data) {
    return api.post("/user/userInfo", data);
  },
  // 他行驗證
  verifyOtherBank(data) {
    return api.post("/user/verifyOtherBank", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 本行驗證
  verifyBank(data) {
    return api.post("/user/verifyBank", data, {
      meta: { isErrorHandle: true },
    });
  },
  /** E櫃檯登入驗證(e2ee)-設定 */
  e2eeConfig: async (data) => {
    return api.post("/user/e2eeConfig", data);
  },
  /** E櫃檯登入驗證(e2ee) */
  ecntrLoginVerify: async (data) => {
    return api.post("/user/ecntrLoginVerify", data);
  },
  /** 客戶驗證檢核 */
  validCustByItems: (data, config = {}) => {
    return api.post("/user/validCustByItems", data, config);
  },
  /** 驗證是否需要kyc */
  checkKycNeeds: (data) => {
    return api.post("/user/checkKycNeeds", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 取得KYC題目答案
  getKyc(data) {
    return api.post("/user/getKyc", data);
  },
  // 存客戶KYC作答 Post
  saveKyc(data) {
    return api.post("/user/saveKyc", data);
  },
  // 晶片金融卡驗證
  verifyAtmCard(data) {
    return api.post("/user/verifyAtmCard", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 驗證是否可開集保戶 (未簽署W9、未簽屬CRS具他國稅務條款)。
  verifyOpenCSD(data) {
    return api.post("/user/verifyOpenCSD", data);
  },
  // 登入使用-電話查詢
  getCustData(data, config = {}) {
    return api.post("/user/getCustData", data, config);
  },
  // 在地深耕富樂會員2.0潛在客戶名單資格查詢
  oafFlag(data) {
    return api.post("/user/oafFlag", data);
  },
  // 在地深耕富樂會員2.0申請
  oafApply(data) {
    return api.post("/user/oafApply", data);
  },
  // 查是否接受行銷通知
  getMarketingConsent(data) {
    return api.post("/user/getMarketingConsent", data);
  },
  // 更新是否接受行銷通知
  saveMarketingConsent(data) {
    return api.post("/user/saveMarketingConsent", data, {
      meta: { isErrorHandle: true },
    });
  },
};

export default userService;
