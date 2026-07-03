import api from "@/apis/request.js";

const c3Service = {
  // TWID QueryClientCert
  c3QueryClientCert(data) {
    return api.post("/c3/queryClientCert", data);
  },
  // TWID QueryCert
  c3QueryCert(data) {
    return api.post("/c3/queryCert", data);
  },
  // TWID Login
  c3Login(data) {
    return api.post("/c3/login", data);
  },
  // TWID QueryVerifyResult
  c3QueryVerifyResult(data) {
    return api.post("/c3/queryVerifyResult", data);
  },
  // 儲存聯徵同意書版次、約定條款版次
  agreeTermsLog(data) {
    return api.post("/c3/agreeTermsLog", data, {
      meta: { isErrorHandle: true },
    });
  },
  getAllUrls() {
    return api.post("/c3/getAllUrls");
  },
  getC3CertSerial(data) {
    return api.post("/c3/getC3CertSerial", data);
  },
  getCustId(data) {
    return api.post("/c3/getCustId", data);
  },
  getCaseNo(data) {
    return api.post("/c3/getCaseNo", data);
  },
  showC3Button() {
    return api.post("/c3/showC3Button");
  },
};

export default c3Service;
