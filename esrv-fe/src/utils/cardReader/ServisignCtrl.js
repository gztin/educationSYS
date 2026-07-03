/**
 * ServisignCtrl.js
 * 晶片金融卡驗證控制器（跨平台：Windows / Mac）
 *
 * 本模組統一封裝元大銀行 ServiSign 介面（oATMC adapter），提供：
 * - 初始化元件（依平台載入對應 adapter）
 * - 版本檢查（最低安裝版）
 * - 以 GenerateTAC 流程觸發「重新插卡＋PIN 輸入」→ 讀卡資料 → 送後端（mock）
 * - 讀卡機選擇、資料讀取（Issuer/Account/Comment）
 * - 顯示帳號（下拉 / HTML）
 * - PIN 驗證 / 變更 PIN
 * - 錯誤訊息對應與工具函式
 *
 * Component 端建議只呼叫本檔輸出的 API，不直接接觸 adapter：
 *  - ensureInit() / init_Servisign()
 *  - CheckServiSign()
 *  - runTacFlowAndSubmit()  ←（整體流程）
 *  - selectReader(), GetIssuer(), GetAccount(), GetComment()
 *  - displayAccounts(), displayAccountsHTML()
 *  - VerifyPIN(), ChangePIN()
 */

// import {
//   getYuantaWinAdapter,
//   getYuantaMacAdapter,
// } from "./adapters/Servisign/servisignAdapter";
// import { ServiSign_GetErrorCode } from "./adapters/Servisign/ServiSignTransport";
import getYuantaWebATMMACAdapterObj from "./adapters/YuantaWebATMMACAdapter";
import { ServiSign_GetErrorCode } from "./adapters/YuantaWebCGWebATMSVIAdapter";
import getYuantaCGWebATMSVIAdapterObj from "./adapters/YuantaWebCGWebATMSVIAdapter";

import userService from "@/apis/user";

/** 內部持有的 Adapter 介面（注意：不是原生物件） */
let oATMC;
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
  init_Servisign();
  _inited = true;
};
/**
 * 依使用者平台載入對應 adapter 並建立 oATMC 介面
 * @returns {void}
 */
export function init_Servisign() {
  const ua = navigator.userAgent.toUpperCase();
  const isMac = ua.includes("MAC");

  oATMC = isMac
    ? getYuantaWebATMMACAdapterObj()
    : getYuantaCGWebATMSVIAdapterObj();
  if (!oATMC) {
    const adapterName = isMac
      ? "YuantaWebATMMACAdapter"
      : "YuantaCGWebATMSVIAdapter";
    alert(`${adapterName} 元件載入失敗 (Code: ${ServiSign_GetErrorCode()})`);
    return;
  }
}
/* ======================================================
 * 檢查（Check）
 * ====================================================*/
/**
 * 檢查 ServiSign 安裝版本是否符合最低需求
 * @returns {true|string} - 通過回傳 true；否則回傳錯誤文字
 */
export function CheckServiSign() {
  if (!oATMC) return "ServiSign 尚未初始化，請先呼叫 init_Servisign()";
  try {
    const vInstalled = toVersionNumber(oATMC.GetInstallerVersion());
    const vMinimal = toVersionNumber(oATMC.GetMinimalInstallerVersion());
    if (vMinimal > 0 && vInstalled < vMinimal) {
      return `元件版本(${vInstalled})不符最低需求(${vMinimal})，請更新元件後重試`;
    }
    return true;
  } catch (e) {
    const msg =
      "您沒有完成 [ 元大銀行 SuperATM ] ServiSign 元件下載(或允許啟用)\n" +
      "因此無法使用本系統!!\n\n" +
      "請完成元件下載及啟用後，再重新執行一次，謝謝。\n\n" +
      `原始錯誤碼：${ServiSign_GetErrorCode()}`;
    alert(msg);
    // （可視需求保留導向下載頁）
    // window.open("https://superatm.tw/jwss/jsp/atm/index.jsp");
    return "未安裝或未啟用 ServiSign 元件";
  }
}
/* ======================================================
 * 流程執行（Run Flow）— GenerateTAC × Mock API
 * ====================================================*/
/**
 * 向後端請求 TAC 交握材料（對應舊 JSP 的 BeforeAX.jsp）
 * - 會帶入基本交易參數 (P3Code, fromBank, fromAccount)
 * - 後端回傳交易屬性 (PCode, szTAC, EncSessionKey, toBank, CheckCard...)
 * - Vue 版直接回傳 JSON，不再透過 JSP/Session
 * @returns {Promise<{ok:boolean, body?:object}>}
 */
async function beforeAX() {
  try {
    // PCode=250 → 查詢/驗證類交易
    const request = {
      step: "BEFORE",
      p3Code: "250",
      fromBank: "000",
      fromAccount: "0000000000000000",
    };

    const response = await userService.verifyAtmCard(request);

    if (response.status === 200) {
      return {
        ok: true,
        body: response.body.txProperty,
      };
    } else {
      // 處理非 200 狀態碼的回應
      return {
        ok: false,
        status: response.status,
        body: response.body,
        msg: response.body?.message || "後端回傳錯誤",
        code: response.body?.code,
      };
    }
  } catch (error) {
    console.error("[beforeAX] 發生例外:", error);
    return {
      ok: false,
      body: error,
    };
  }
}

/**
 * 將晶片卡讀取到的資料送往後端驗證（對應舊 JSP 的 AfterAX.jsp）
 * - 包含卡片資訊 (Issuer/Account/Comment/TAC/MAC)
 * - 後端會驗證並產生交易封包
 * - Vue 版直接呼叫 API，不再透過 JSP 輸出 <script>
 * @param {object} request - 交易請求物件，含卡片資料與交易屬性
 * @returns {Promise<{ok:boolean, body?:object, msg?:string, code?:number}>}
 */
async function afterAX(request) {
  try {
    const response = await userService.verifyAtmCard(request);

    if (response.status === 200) {
      return {
        ok: true,
        body: response.body,
      };
    } else {
      return {
        ok: false,
        msg: response.body.message,
        code: response.body.code,
      };
    }
  } catch (error) {
    console.error(error);
    return {
      ok: false,
      body: error,
    };
  }
}

/**
 * 整體交易流程（對應舊 JSP 的 BeforeAX → StartGenTAC → AfterAX）
 * 1. 檢查元件版本 (CheckServiSign)
 * 2. 呼叫 beforeAX() 取得交握材料
 * 3. 顯示讀卡機清單 (ShowReaderList)
 * 4. 連線卡片 (ConnectCard)
 * 5. 偵測進階讀卡機 (DetectAdvReader)
 * 6. 產生 TAC (GenerateTAC，會跳出 PIN 視窗)
 * 7. 讀取卡片資料 (Issuer/Account/Comment/TAC/MAC)
 * 8. 呼叫 afterAX() 將資料送後端驗證
 * - 成功時回傳 {ok:true, data, afterAXData}
 * - 失敗時回傳 {ok:false, msg, code}
 * @returns {Promise<{ok:boolean, data?:object, afterAXData?:object, code?:number, msg?:string}>}
 */
export async function runTacFlowAndSubmit() {
  oATMC.DisconnectCard();
  void oATMC.GetErrorCode?.(); // 清掉殘留
  // 1) 版本檢查
  const okVersion = CheckServiSign();
  if (okVersion !== true) return { ok: false, msg: String(okVersion) };
  // 2) 後端拿交握材料
  const seed = await beforeAX(); // {PCode, szTAC, SessionKey, toBank, CheckCard}

  if (!seed.ok) {
    const errorMsg = seed.msg || seed.body?.message || "後端交握材料取得失敗";
    return {
      ok: false,
      msg: errorMsg,
      code: seed.code || seed.body?.code,
      status: seed.status,
    };
  }
  // 3) 手動斷開卡片

  // 4) 讀卡機選擇（每次都讓使用者挑一次）
  const reader = (oATMC.ShowReaderList?.() || "").trim();

  const errA = oATMC.GetErrorCode?.() ?? 0;

  if (!reader || errA !== 0) {
    const msg = ShowErrMsg(errA || 3005);
    return { ok: false, code: errA || 3005, msg };
  }
  sessionStorage.setItem("list", reader);
  // 5) 連線
  const conn = oATMC.ConnectCard(reader);

  if (conn !== 0) {
    const msg = ShowErrMsg(conn);
    return { ok: false, code: conn, msg };
  }

  try {
    // 6) Detect 進階讀卡機（維持舊流程；會提示重新插卡／同卡檢查）
    const readerList =
      "0PblhOna59BaYNb7nTvWjSAL6skQcQ5c8sxtJR+v+SX3J0C3luGmVHm6vYBQfDbvPBB+iLGLGwYo1xLX+6URDoxs7zsTwS/RV7bl89SqaohAlfkmyy7I0Q==";
    const DetectAdv = oATMC.DetectAdvReader?.(reader, readerList, 0, 0);
    console.log("DetectAdv", DetectAdv);
    void oATMC.GetErrorCode?.(); // 清掉殘留
    // 6) 產生 TAC（空 PIN → 元件會出 PIN UI；旗標 0x00020000 常見互動模式）
    console.log({
      pcode: seed.body?.pcode || "2500", // 例如 2500
      szTAC: seed.body?.szTAC || "", // 後端給
      szConfirm: seed.body?.szConfirm || "", // szConfirm
      toBank: seed.body?.toBank || "",
      encSessionKey: seed.body?.encSessionKey || "", // 後端給
      b: 0,
      c: 0x00020000,
    });

    const rtn = oATMC.GenerateTAC(
      "",
      seed.body?.pcode || "2500", // 例如 2500
      seed.body?.szTAC || "", // 後端給
      seed.body?.szConfirm || "", // szConfirm
      seed.body?.toBank || "",
      seed.body?.encSessionKey || "", // 後端給
      0,
      0x00020000
    );

    if (rtn !== 0) {
      const msg = ShowErrMsg(rtn);
      return { ok: false, code: rtn, msg };
    }
    // 7) 取卡資料＆TAC/MAC
    const txProperty = {
      ...seed.body,
      P3Code: seed.body?.pcode || "250",
      icBank: GetIssuer() || "",
      icAcno: GetAccount() || "",
      icMemo: GetComment() || "",
      icTXN: oATMC.TrancNo?.() || oATMC.TransNo || "",
      icTAC: oATMC.TAC?.() || oATMC.TAC || "",
      icTACMAC: oATMC.TACMAC?.() || oATMC.TACMAC || "",
      Category: "OID",
    };
    const afterReq = {
      step: "AFTER",
      p3Code: "250",
      fromBank: "000",
      fromAccount: "0000000000000000",
      toBank: "000",
      toAccount: "0000000000000000",
      amount: 1000,
      txProperty,
    };
    // 8) 丟後端
    const res = await afterAX(afterReq);
    if (!res?.ok)
      return { ok: false, msg: res?.msg || "後端驗證失敗", code: res?.code };
    return { ok: true, data: res.body, afterAXData: txProperty };
  } finally {
    oATMC.DisconnectCard();
  }
}
/* ======================================================
 * 選擇 / 讀取（Select & Get）
 * ====================================================*/
/**
 * 顯示讀卡機清單並存入 sessionStorage('list')
 * @returns {string} - 使用者選擇的讀卡機名稱（失敗回傳空字串）
 */
export function selectReader() {
  if (!oATMC) return "";
  const reader = String(oATMC.ShowReaderList?.() || "").trim();
  const err = oATMC.GetErrorCode?.() ?? 0;
  if (!reader || err !== 0) {
    ShowErrMsg(err || 3005);
    return "";
  }
  sessionStorage.setItem("list", reader);
  return reader;
}
/**
 * 讀取發卡銀行代碼（EF=1001, rec=1）
 * @returns {string|undefined}
 */
export function GetIssuer() {
  if (!oATMC) return;
  oATMC.SelectEF?.(1001);
  const rtn = oATMC.GetErrorCode?.() ?? 0;
  if (rtn !== 0) return;
  return oATMC.ReadRecord?.(1, 0);
}

/**
 * 讀取帳號（EF=1001, rec=3）
 * @returns {string|undefined}
 */
export function GetAccount() {
  if (!oATMC) return;
  oATMC.SelectEF?.(1001);
  const rtn = oATMC.GetErrorCode?.() ?? 0;
  if (rtn !== 0) return;
  return oATMC.ReadRecord?.(3, 0);
}

/**
 * 讀取備註欄位（EF=1001, rec=2, flag=0x01000000）
 * @returns {string|undefined}
 */
export function GetComment() {
  if (!oATMC) return;
  oATMC.SelectEF?.(1001);
  const rtn = oATMC.GetErrorCode?.() ?? 0;
  if (rtn !== 0) return;
  return oATMC.ReadRecord?.(2, 0x01000000);
}
/* ======================================================
 * 顯示（Display）
 * ====================================================*/
/**
 * 將卡片帳號顯示於 <select>（下拉）
 * @param {HTMLSelectElement} ddlAccounts - 下拉 DOM
 * @returns {void}
 */
// export function displayAccounts(ddlAccounts) {
//   if (typeof ddlAccounts !== "object" || !ddlAccounts) {
//     alert("無法讀取帳號清單，參數錯誤");
//     return;
//   }
//   if (!oATMC) {
//     alert("ServiSign 尚未初始化，請先呼叫 init_Servisign()");
//     return;
//   }
//   const readerName = sessionStorage.getItem("list");
//   if (!readerName) {
//     alert("尚未選取讀卡機，請先呼叫 selectReader()");
//     return;
//   }
//   try {
//     const conn = oATMC.ConnectCard(readerName);
//     if (conn !== 0) return ShowErrMsg(conn);
//     const err = oATMC.GetErrorCode();
//     if (err !== 0) return ShowErrMsg(err);
//     const cardacclist = oATMC.ReadRecordEx(3, 10, 0);
//     const err2 = oATMC.GetErrorCode();
//     if (err2 !== 0) return ShowErrMsg(err2);
//     const accounts = cardacclist ? cardacclist.split(",") : [];
//     ddlAccounts.options.length = 0;
//     if (accounts.length === 0 || !cardacclist) {
//       ddlAccounts.options[0] = new Option("無帳號", "");
//     } else {
//       accounts.forEach((acct, i) => {
//         ddlAccounts.options[i] = new Option(acct, acct);
//       });
//       ddlAccounts.options[0].selected = true;
//     }
//   } catch (e) {
//     console.error("[ServiSign] 讀取帳號失敗：", e);
//   } finally {
//     oATMC.DisconnectCard();
//   }
// }
/**
 * 將卡片帳號顯示到任意 HTML 容器（以 <br> 分行）
 * @param {HTMLElement} htmlObj - 容器 DOM
 * @returns {void}
 */
// export function displayAccountsHTML(htmlObj) {
//   if (typeof htmlObj !== "object" || !htmlObj) {
//     alert("無法讀取帳號清單，參數錯誤");
//     return;
//   }
//   if (!oATMC) {
//     alert("ServiSign 尚未初始化，請先呼叫 init_Servisign()");
//     return;
//   }
//   const readerName = sessionStorage.getItem("list");
//   if (!readerName) {
//     alert("尚未選取讀卡機，請先呼叫 selectReader()");
//     return;
//   }
//   try {
//     const conn = oATMC.ConnectCard(readerName);
//     if (conn !== 0) return void ShowErrMsg(conn);
//     let rtn = oATMC.GetErrorCode();
//     if (rtn !== 0) return void ShowErrMsg(rtn);
//     const cardacclist = oATMC.ReadRecordEx(3, 10, 0);
//     rtn = oATMC.GetErrorCode();
//     if (rtn !== 0) return void ShowErrMsg(rtn);
//     htmlObj.innerHTML = (cardacclist || "").replace(/,/g, "<br>");
//   } catch (e) {
//     console.error("[ServiSign] displayAccountsHTML error:", e);
//   } finally {
//     oATMC.DisconnectCard();
//   }
// }

/* ======================================================
 * PIN（Verify / Change）
 * ====================================================*/
/**
 * 驗證晶片金融卡密碼（會出 PIN 視窗）
 * @param {string} readerList - 讀卡機白名單（例如：官方範例字串）
 * @returns {boolean} - 成功回傳 true；否則 false
 */
// export function VerifyPIN(readerList) {
//   if (!oATMC) {
//     alert("ServiSign 尚未初始化，請先呼叫 init_Servisign()");
//     return false;
//   }
//   const readerName = sessionStorage.getItem("list");
//   if (!readerName) {
//     alert("尚未選取讀卡機，請先呼叫 selectReader()");
//     return false;
//   }
//   try {
//     const conn = oATMC.ConnectCard(readerName);
//     if (conn !== 0) {
//       ShowErrMsg(conn);
//       return false;
//     }
//     // 空 PIN → 由元件彈出 UI
//     const rtn = oATMC.VerifyPIN(readerName, readerList, "", 0, 60);
//     if (rtn === 0) return true;
//     ShowErrMsg(rtn);
//     return false;
//   } catch (e) {
//     console.error("[ServiSign] VerifyPIN error:", e);
//     return false;
//   } finally {
//     oATMC.DisconnectCard();
//   }
// }
/**
 * 變更晶片金融卡密碼（會出 UI）
 * @returns {boolean} - 成功回傳 true；否則 false
 */
// export function ChangePIN() {
//   if (!oATMC) {
//     alert("ServiSign 尚未初始化，請先呼叫 init_Servisign()");
//     return false;
//   }
//   const readerName = sessionStorage.getItem("list");
//   if (!readerName) {
//     alert("尚未選取讀卡機，請先呼叫 selectReader()");
//     return false;
//   }
//   try {
//     const conn = oATMC.ConnectCard(readerName);
//     if (conn !== 0) {
//       ShowErrMsg(conn);
//       return false;
//     }
//     // 空字串 → 元件彈出 UI 要使用者輸入舊/新 PIN
//     const rtn = oATMC.ChangePIN("", "");
//     if (rtn === 0) return true;
//     ShowErrMsg(rtn);
//     return false;
//   } catch (e) {
//     alert("更新晶片金融卡密碼失敗\n\n" + GetSysErrMsg(e));
//     return false;
//   } finally {
//     oATMC.DisconnectCard();
//   }
// }
/* ======================================================
 * 錯誤訊息（Error Messages）
 * ====================================================*/
/**
 * 將元件錯誤碼對應成可讀訊息
 * @param {number} ErrCode - 元件回傳錯誤碼
 * @returns {string} - 對應的中文訊息
 */
function ShowErrMsg(ErrCode) {
  const supportMsg =
    "如需進一步說明，請於服務時間內(08:30~22:30)電洽客服：(02)21821988 或 0800688168，由專人為您服務，謝謝!";
  let msg = "";
  switch (ErrCode) {
    case 0:
      msg = "成功";
      break;
    case 10:
    case 5006:
    case 61001:
    case 61006:
    case 61010:
    case 61105:
    case 61905:
    case 61906:
    case 61908:
      msg = "元件執行有誤，請重新啟動元件";
      break;
    case 11:
    case 3011:
    case 5005:
      msg = "讀卡機連線有誤，請確認讀卡機及驅動程式是否安裝正確";
      break;
    case 12:
      msg = "金融卡讀取有誤";
      break;
    case 13:
      msg = `無效的狀態。${supportMsg}`;
      break;
    case 14:
      msg = "卡片拔除";
      break;
    case 15:
    case 16:
    case 61003:
    case 61004:
      msg = `字元轉換錯誤。${supportMsg}`;
      break;
    case 17:
      msg = "卡片錯誤";
      break;
    case 18:
      msg = "重製卡片錯誤";
      break;
    case 19:
    case 22:
    case 61013:
    case 61014:
    case 61102:
    case 61103:
    case 61104:
    case 61902:
      msg = `呼叫方法有誤。${supportMsg}`;
      break;
    case 20:
      msg = "交易中斷或用戶取消操作";
      break;
    case 30:
      msg = "金融卡密碼輸入錯誤或用戶取消操作";
      break;
    case 31:
      msg = "金融卡已被鎖卡";
      break;
    case 32:
      msg = "金融卡密碼長度有誤";
      break;
    case 33:
      msg = "金融卡密碼格式有誤";
      break;
    case 3002:
    case 3005:
      msg = "無法讀取晶片金融卡，請確認卡片與讀卡機是否正常，或重新登入／開機";
      break;
    case 3999:
    case 61201:
    case 61202:
    case 61203:
    case 61204:
      msg = "元件版本有誤，請重新安裝元件";
      break;
    case 5001:
      msg = "系統暫時無法使用，請重新安裝元件或重新開機";
      break;
    case 5002:
    case 5003:
    case 61002:
      msg = "記憶體空間不足，請重新開機";
      break;
    case 5070:
      msg = "用戶取消操作";
      break;
    case 5073:
      msg = "用戶操作逾時";
      break;
    case 5075:
      msg = "密碼長度輸入有誤";
      break;
    case 5076:
      msg = "原始密碼與新密碼不可相同";
      break;
    case 5909:
      msg = "密碼輸入不符合規則";
      break;
    case 61008:
      msg =
        "系統連線有誤，請於網際網路選項》進階》勾選「使用TLS1.1」「使用TLS1.2」，完成設定後，請重啟瀏覽器";
      break;
    case 61011:
      msg = "系統執行有誤，請重新安裝元件或重開機";
      break;
    case 61012:
      msg = `無法識別連線。${supportMsg}`;
      break;
    case 61904:
      msg = `系統連線有誤。${supportMsg}`;
      break;
    default:
      msg = "未知的錯誤。";
  }
  return msg;
}
/**
 * 將物件型態的例外訊息整理為可顯示字串（IE 舊式格式）
 * @param {any} objErr - 例外物件
 * @returns {string}
 */
// function GetSysErrMsg(objErr) {
//   let message = "";
//   if (typeof objErr === "object" && objErr) {
//     message += Hex(objErr.number) + ", ";
//     message += objErr.description;
//     message += " (" + (objErr.number & 0xffff) + ")";
//   } else {
//     message =
//       "無法取得系統錯誤訊息說明(傳入參數型態錯誤 " + typeof objErr + ")";
//   }
//   return message;
// }
/* ======================================================
 * 工具（Utils）
 * ====================================================*/
/**
 * 以 sessionStorage('list') 連線卡片執行函式（確保 Connect / Disconnect）
 * @param {(readerName:string)=>any} fn - 已連線狀態下要執行的函式
 * @returns {any}
 */
// export const withCard = (fn) => {
//   const reader =
//     sessionStorage.getItem("list") || oATMC.ShowReaderList?.() || "";
//   if (!reader) return "";
//   const name = String(reader).trim();
//   const conn = oATMC.ConnectCard(name);
//   if (conn !== 0) return ""; // 需要可改為 ShowErrMsg(conn)
//   try {
//     return fn(name);
//   } finally {
//     oATMC.DisconnectCard();
//   }
// };
/**
 * 將 16 碼且前綴 "00" 的帳號正規化為 14 碼；或自字串擷取第一組 14 碼
 * @param {string} s - 原始帳號字串
 * @returns {string} - 成功回傳 14 碼；否則空字串
 */
// export function normalize14(s) {
//   const str = String(s || "").trim();
//   if (/^00\d{14}$/.test(str)) return str.slice(2);
//   const m = str.match(/\d{14}/);
//   return m ? m[0] : "";
// }
/**
 * 把版本字串轉成可比較的整數
 * 例："1.2.3, 0" / "1.2.3 0" → "1230" → 1230
 * @param {string} v - 版本字串
 * @returns {number} - 可比較的整數版號；轉換失敗回 0
 */
function toVersionNumber(v) {
  if (typeof v !== "string") return 0;
  const compact = v.replace(/[,.\s]/g, "");
  const num = parseInt(compact, 10);
  return Number.isFinite(num) ? num : 0;
}
/**
 * 將數值轉成 8 位元十六進位（IE 舊式錯誤格式用）
 * @param {number} iValue - 數值
 * @returns {string} - 十六進位大寫字串
 */
// function Hex(iValue) {
//   let iCode = parseFloat(iValue);
//   if (iCode < 0) iCode += 0x100000000;
//   return iCode.toString(16).toUpperCase();
// }
