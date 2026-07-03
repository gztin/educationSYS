import router from "@/router/index.js";

export default function handleError(params = {}) {
  /** 防止傳空值 */
  const { error = {}, verified, errorPage, faceMeError = false } = params ?? {}; // 確保 params 為物件
  try {
    if (error && Object.keys(error).length > 0) {
      const params = { txnResult: "error", verified, faceMeError };
      const { code, message } = error;
      if (typeof code === "string" || typeof code === "number") {
        params.txnCode = code;
      }
      if (message) {
        params.txnMessage = message;
      }
      router.push({
        name: errorPage ?? "CreditLoanApply_Result",
        state: { params },
      });
    }
  } catch (err) {
    console.error(err);
  }
}

/** 需導向優質信貸 */
export function needRedirectToHighQuality(code, isOnlineConfirm) {
  let errors = [
    "NCL_0001",
    "NCL_0003",
    "NCL_0012",
    "SGW_2102",
    "SGW_2104",
    "SGW_2105",
    "SGW_2105",
    "SGW_2106",
    "SGW_2101",
    "SGW_2103",
    "X6092",
    "BNS_X6092",
  ];
  // 對保和進件客製化
  if (isOnlineConfirm) {
    errors = errors.filter((code) => code !== "NCL_0001");
  }

  return typeof code === "string" && errors.includes(code);
}

/** 需跳優質信貸方案的錯誤訊息 */
export function premiumLoanMessages(code) {
  let msg = "系統維護中，請稍後再試，或請洽臨櫃辦理。";

  if (typeof code !== "string") return msg;

  switch (code) {
    case "NCL_0001":
      msg = "推薦您更優質的信貸方案，點選下方按鈕立即申請。";
      break;
    case "NCL_0003":
      msg =
        "您的申請資格不符(本專案需年滿20歲且未滿70歲)。點選下方按鈕，推薦您更優質的信貸方案。";
      break;
    case "NCL_0012":
      msg =
        "無可開通透支帳戶的有效帳戶。點選下方按鈕，推薦您更優質的信貸方案。";
      break;
    case "SGW_2102":
    case "SGW_2104":
    case "SGW_2105":
    case "SGW_2106":
    case "SGW_2101":
    case "SGW_2103":
    case "X6092":
    case "BNS_X6092":
      msg = "本專案限元大證券客戶。點選下方按鈕，推薦您更優質的信貸方案。";
      break;

    default:
      break;
  }

  return `${msg}(${code})`;
}

/** 非本國國民 */
export function isForeigner(code) {
  const errors = ["NCL_0002"];
  return typeof code === "string" && errors.includes(code);
}

/** 警示戶錯誤碼 */
export function isWarningAccount(code) {
  const errors = ["NCL_0004"];
  return typeof code === "string" && errors.includes(code);
}

/** 案件已超過可撥款時效錯誤碼 */
export function isExpired(code) {
  const errors = ["1003", "NCL_0031"];
  return typeof code === "string" && errors.includes(code);
}

/** 沒有線上貸款條件確認資訊錯誤碼 */
export function isConfirmError(code) {
  const errors = ["1007", "NCL_1007"];
  return typeof code === "string" && errors.includes(code);
}

/** 尚有其他申請案件錯誤碼 */
export function hasOtherApplicationCases(code) {
  const errors = ["NCL_0011"];
  return typeof code === "string" && errors.includes(code);
}

/** 查無申請案件錯誤碼 */
export function hasNoApplicationCases(code) {
  const errors = ["X6001", "BNS_X6001", "NCL_0001"]; // 對保和進件客製化
  return typeof code === "string" && errors.includes(code);
}

// 以下沒用到是因為涵蓋要導到優質信貸所以統一處理了

/** 建議優質信貸錯誤碼 */
export function isToHighQuality(code) {
  const errors = ["NCL_0001"];
  return typeof code === "string" && errors.includes(code);
}

/** 年齡申請資格不符 */
export function isAgeOutOfRange(code) {
  const errors = ["NCL_0003"];
  return typeof code === "string" && errors.includes(code);
}

/** 無可開通透支帳戶的有效帳戶錯誤碼 */
export function isInvalidAccount(code) {
  const errors = ["NCL_0012"];
  return typeof code === "string" && errors.includes(code);
}

/** 限元大證券客戶錯誤碼 */
export function isDomesticSecuritiesCustomer(code) {
  const errors = [
    "SGW_2102",
    "SGW_2104",
    "SGW_2105",
    "SGW_2106",
    "SGW_2101",
    "SGW_2103",
    "X6092",
    "BNS_X6092",
  ];
  return typeof code === "string" && errors.includes(code);
}

export const defaultErrorMsg =
  "系統錯誤，請稍後再試。如有任何問題，請洽本行各分行或撥打客服專線:(02)2182-1988、0800-688168，造成不便之處，敬請見諒。";
