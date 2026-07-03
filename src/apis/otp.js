import api from "@/apis/request.js";

const otpService = {
  // 產生動態EMAIL密碼
  createEmailOtp(data) {
    return api.post("/otp/createEmailOtp", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 產生動態簡訊密碼
  createOtp(data) {
    return api.post("/otp/createOtp", data);
  },
  // 檢查是否可發OTP
  queryOtpStatus(data) {
    return api.post("/otp/queryOtpStatus", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 驗證動態EMAIL密碼
  verifyEmailOtp(data) {
    return api.post("/otp/verifyEmailOtp", data, {
      meta: { isErrorHandle: true },
    });
  },
  // 驗證動態簡訊密碼
  verifyOtp(data) {
    return api.post("/otp/verifyOtp", data);
  },
};

export default otpService;
