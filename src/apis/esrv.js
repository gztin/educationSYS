import api from "@/apis/request.js";

const esrvService = {
  // 取列表-元氣貸
  getOptionListGenki() {
    return api.post("/esrv/getOptionListGenki");
  },

  /**
   * 根據指定的下拉選單類型陣列，回傳對應的選項資料清單。
   * @param {string[]} data - 要查詢的下拉選單類型陣列，例如：["JobTitle", "Carbon"]
   * @returns {Array<Object>} 回傳一個物件陣列，每個物件包含該類型的選項清單
   * 支援的下拉選單類型包含：
   * - OpenacctCreditApplyGroup：開放信用卡群組分類
   * - Carbon：信用卡回饋
   * - OccupationCategory：職業類別
   * - JobTitle：職務類別
   * - CarBrand：汽車品牌
   * - DuplicateEmailReason：重複 EMAIL 確認勾選項目
   * - chgNonDesignatedAmt：非約定轉帳限額變更
   * - IDBirthPlace：身分證出生地
   * - IDIssueCity：身分證發證地點
   *
   * 回傳範例
   * [
   *   {
   *     type: "JobTitle",
   *     optionList: [
   *       {
   *         sort: 1,
   *         mullangKey: "Manager",
   *         cnname: "負責人/高階管理人員",
   *         value: "01",
   *         type: "JobTitle"
   *       },
   *       ...
   *     ]
   *   },
   * ]
   */
  getOptionListByType(data) {
    return api.post("/esrv/getOptionListByType", data);
  },

  /**
   * 根據指定的下拉選單類型陣列，回傳對應的選項資料清單。
   * @param {string[]} data - 要查詢的下拉選單類型陣列，例如：["IDISSUECITY"]
   * @returns {Array<Object>} 回傳一個物件陣列，每個物件包含該類型的選項清單
   * 支援的下拉選單類型包含：
   * - AMTFROM 存款資金來源
   * - ASSETSFROM 資產財富的來源
   * - BIRTHPLACE 出生地
   * - BUSINESS 本行業務往來
   * - EXPINTRANSAMT 與本行預期交易金額
   * - EXPTRANSAMT 預期交易金額
   * - EXPTRANSTIMES 預期交易次數
   * - FILETYPE 證件類別
   * - IDISSUECITY 身分證發證地點（前端有使用）
   * - IDISSUETYPE 身份證換補發類別
   * - IDPHOTO 身分證有無照片
   * - INDUSTRYCODE_TYPE 個人行業別
   * - INDUSTRY_TYPE 個人職業別
   * - JOBTITLE 職務類別
   * - NATIONALITY 國籍
   * - NEW_AMTFROM 新版存款資金來源
   * - NEW_EXPTRANSTIMES 與本行預期交易頻率
   * - NEW_OPENREJECTOPT 新版案件拒絕選項
   * - NOCTPHONEOPT 無室內電話選項
   * - OPENACTAML 開戶目的_AML
   * - OPENACTARGET 開戶目的
   * - OPENREJECTOPT 案件拒絕選項
   * - SECURITYLEVEL 安全等級
   * - UPLOADOPT1 案件補件選項1
   * - UPLOADOPT2 案件補件選項2
   * - USERTYPE 使用者類別
   *
   * 回傳範例：
   * [
   *   {
   *     apName: "IDISSUECITY",
   *     namingFileInRs: [
   *       {
   *         "name": "01",
   *         "apName": "JOBTITLE",
   *         "value": "負責人/高階管理人員",
   *         "apDesc": "職務類別"
   *       },
   *       ...
   *     ]
   *   },
   * ]
   */
  getNamingFileByApName(data) {
    return api.post("/esrv/getNamingFileByApName", data);
  },

  doPersonalContact(data) {
    return api.post("/esrv/doPersonalContact", data, {
      meta: { isErrorHandle: true },
    });
  },
  actionLog(data) {
    return api.post("/esrv/actionLog", data);
  },
  recordRepearReson(data) {
    return api.post("/esrv/recordRepearReson", data);
  },

  /**
   * 取得數存翻新相關 PDF 檔案資訊
   *
   * @param {{ fileKeys: string[] }} data - 檔案代碼陣列，例如：["PDFOAC01", "PDFOAC02"]
   * @returns {Promise<{
   *   useFunctionKey: string,
   *   filePath: string
   * }[]>} - 回傳包含檔案代碼與下載連結的陣列
   *
   * 支援的檔案代碼包含：
   * - PDFOAC01 數存翻新之帳戶往來暨相關服務約定書
   * - PDFOAC02 數存翻新之數位存款帳戶約定條款
   * - PDFOAC03 數存翻新之網路/行動銀行服務約定書
   */
  getNibFile(data) {
    return api.post("/esrv/getNibFile", data);
  },
  // 取eService登入限制
  getLoginTypeByFunctionpage(data) {
    return api.post("/esrv/getLoginTypeByFunctionpage", data);
  },
  // 取得停機相關資料
  getSwitch(data) {
    return api.post("/esrv/getSwitch", data);
  },
};

export default esrvService;
