import api from "@/apis/request.js";

const documentService = {
  // 取得PDF檔案元氣貸合約
  pdfGenki(data) {
    return api.post("/document/pdfGenki", data);
  },
  // 取得PDF檔案元氣貸對保契約
  pdfGenkiConfirm(data) {
    return api.post("/document/pdfGenkiConfirm", data);
  },
};

export default documentService;
