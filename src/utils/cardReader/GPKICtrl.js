/**
 * GPKICtrl.js
 * 自然人憑證驗證控制器
 *
 * 本模組負責整合元大銀行 ServiSign 自然人憑證元件，提供自然人憑證的操作介面。
 * 包含元件初始化、卡片偵測、簽章作業、錯誤處理與版本檢查等功能。
 *
 * 使用方式：
 * - 請先呼叫 `checkServiSignStatusInit()` 初始化元件並檢查版本
 * - 使用 `DetectGPKICard()` 確認卡片是否插入
 * - 使用 `GPKISignData(custId)` 執行簽章作業
 * - 使用 `getGPKIErrCode()` / `getGPKIErrDesc(code)` 取得錯誤資訊
 *
 * 相依元件：
 * - YuantaCGGPKICryptSVIAdapter（Windows）
 * - YuantaGPKICryptAdapter（Mac）
 *
 * 建議放置位置：
 * /utils/cardReader/GPKICtrl.js
 *
 * 注意事項：
 * - 所有操作皆需先成功載入元件並插入自然人憑證卡片
 * - 使用者需安裝對應平台的元件，並允許啟用
 * - 錯誤訊息統一由 `getGPKIErrDesc()` 處理，並顯示錯誤碼與說明
 */

import getYuantaCGGPKICryptSVIAdapterObj from "./adapters/YuantaCGGPKICryptSVIAdapter";
import { ServiSign_GetErrorCode } from "./adapters/YuantaGPKICryptAdapter";
import getYuantaGPKICryptAdapterObj from "./adapters/YuantaGPKICryptAdapter";

let cggpkicrypt = null;
0.4;

const ieSleepTime = 3200;
const minInstallerVer = "1.0.22.0517";

/** 僅初始化一次 */
let _inited = false;
/* ======================================================
 * 初始化（Init）
 * ====================================================*/
/**
 * 確保初始化一次（提供給外部優先呼叫）
 * @returns {void}
 */
export const ensureInit = () => {
  if (_inited) return;
  checkServiSignStatusInit();
  _inited = true;
};

/**
 * 初始化自然人憑證元件，根據作業系統載入對應的 Adapter
 * @returns {boolean} 是否成功初始化並通過版本檢查
 * @throws {Error} 若元件無法載入或版本不符
 */
export function checkServiSignStatusInit() {
  const ua = navigator.userAgent;

  // 判斷是否為 Windows 平台
  const isWindows = ua.includes("Windows");

  // 判斷是否為 macOS 平台
  const isMac = ua.includes("Macintosh") || ua.includes("Mac OS");

  if (isWindows) {
    cggpkicrypt = getYuantaCGGPKICryptSVIAdapterObj();
  } else if (isMac) {
    cggpkicrypt = getYuantaGPKICryptAdapterObj();
  } else {
    throw new Error("不支援的作業系統，請使用 Windows 或 macOS。");
  }

  return checkServiSignStatus();
}

/**
 * 檢查元件是否成功載入，並執行版本比對
 * @returns {boolean} 是否通過版本檢查
 * @throws {Error} 若元件未載入或錯誤碼不為 0
 */
function checkServiSignStatus() {
  if (cggpkicrypt) {
    return getInstallerVersion();
  } else {
    const code = parseInt(ServiSign_GetErrorCode());
    throw new Error(getGPKIErrDesc(code));
  }
}

/**
 * 取得元件版本並與最低版本比對
 * @returns {boolean} 是否符合最低版本要求
 * @throws {Error} 若版本過低
 */
function getInstallerVersion() {
  const minVersion = parseInt(minInstallerVer.replace(/[,.\s]/g, "")) || 0;
  const myVersion =
    parseInt(cggpkicrypt.GetInstallerVersion().replace(/[,.\s]/g, "")) || 0;

  if (myVersion < minVersion) {
    throw new Error("元件版本不符，請更新元件。");
  }

  return true;
}

/**
 * 偵測自然人憑證卡片是否插入
 * @returns {number} 卡片類型代碼
 * @throws {Error} 若偵測失敗或卡片錯誤
 */
export function DetectGPKICard() {
  const cardType = cggpkicrypt.GPKI_DetectCard(0);
  const errCode = getGPKIErrCode();

  if (errCode !== 0) {
    throw new Error(getGPKIErrDesc(errCode));
  }

  return cardType;
}

/**
 * 執行自然人憑證簽章作業
 * @param {string} custId - 使用者身分識別碼
 * @returns {string} 簽章後的 Base64 字串
 * @throws {Error} 若簽章失敗
 */
export async function GPKISignData(custId) {
  const ua = navigator.userAgent;
  const isIE =
    ua.includes("MSIE") ||
    (ua.includes("Trident/7.0") && ua.includes("rv:11.0"));
  if (isIE) {
    await sleep(ieSleepTime);
  }

  const CG_ALGOR_SHA256 = 0x00000004;
  return cggpkicrypt.GPKI_SignData("", custId, "MS950", 0, CG_ALGOR_SHA256);
}

/**
 * 延遲執行（IE 專用）
 * @param {number} ms - 毫秒數
 * @returns {Promise<void>}
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * 取得元件最後一次操作的錯誤碼
 * @returns {number} 錯誤代碼
 */
export function getGPKIErrCode() {
  return cggpkicrypt.get_lastError();
}

/**
 * 根據錯誤碼回傳對應的中文錯誤訊息
 * @param {number} code - 錯誤代碼
 * @returns {string} 錯誤訊息（含錯誤碼）
 */
export function getGPKIErrDesc(code) {
  let desc = "";

  switch (code) {
    case 0:
      desc = "成功。";
      break;
    case 5070:
      desc = "操作取消。";
      break;
    case 5071:
    case 9039:
      desc = "密碼錯誤。";
      break;
    case 5073:
      desc = "一般錯誤。";
      break;
    case 5074:
      desc = "裝置無法使用。";
      break;
    case 5902:
      desc = "找不到檔案。";
      break;
    case 9040:
      desc = "密碼不合法。";
      break;
    case 9041:
      desc = "密碼長度不正確。";
      break;
    case 9043:
      desc = "卡片已鎖定。";
      break;
    case 9056:
      desc = "卡片不存在。";
      break;
    case 9057:
      desc = "Token無法辨識，請確認插入正確的自然人憑證卡片。";
      break;
    case 61001:
      desc = "未正常啟動YuantaServiSign主程式，請重新啟動元件。";
      break;
    case 61002:
      desc = "記憶體空間不足，請重新開機。";
      break;
    case 61003:
    case 61004:
      desc =
        "字元轉換錯誤。如需進一步說明，請於服務時間內電洽客服專線02-21821988、0800688168，由專人為您服務。";
      break;
    case 61005:
      desc =
        "參數錯誤。如需進一步說明，請於服務時間內電洽客服專線02-21821988、0800688168，由專人為您服務。";
      break;
    case 61006:
    case 61009:
      desc =
        "您沒有完成 [ 元大銀行 SuperATM]ServiSign元件下載(或允許啟用)，因此無法使用本系統!!請完成元件下載及啟用後，再重新執行一次，謝謝。";
      break;
    case 61008:
      desc =
        "系統連線有誤，請於網際網路選項》進階》勾選「使用TLS1.1」「使用TLS1.2」，完成設定後，請重啟瀏覽器";
      break;
    case 61010:
      desc = "元件執行中，請中斷交易或重新啟動元件。";
      break;
    case 61011:
      desc = "系統執行有誤，請重新安裝元件或重開機。";
      break;
    case 61012:
    case 61013:
    case 61014:
    case 61102:
    case 61103:
    case 61104:
    case 61902:
    case 61904:
      desc =
        "呼叫方法有誤。如需進一步說明，請於服務時間內電洽客服專線02-21821988、0800688168，由專人為您服務。";
      break;
    case 61105:
    case 61905:
    case 61906:
    case 61908:
      desc = "元件執行有誤，請重新啟動元件。";
      break;
    case 61201:
    case 61202:
    case 61203:
    case 61204:
      desc = "元件版本有誤，請重新安裝元件。";
      break;
    default:
      desc =
        "驗證失敗，如需進一步說明，請於服務時間內電洽客服專線02-21821988、0800688168，由專人為您服務。";
      break;
  }

  return `${desc} (Code: ${code})`;
}
