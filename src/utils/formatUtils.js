/** 身分證欄位驗證
 *
 * @param {*} e input 內容
 */
export const formatIDInput = (val) => {
  let value = val.toUpperCase();
  if (!value) {
    return "";
  }
  let firstChar = value.charAt(0);
  // 第一個字：只能英文字母
  if (!/^[A-Z]$/.test(firstChar)) {
    // 如果第一碼不是英文，移除
    firstChar = firstChar.slice(1);
    value = "";
  }
  // 第二個字以後：只能數字
  let rest = value.slice(1).replace(/\D/g, "");
  // 最多只取 9 個數字（加第一個英文，共 10 個字）
  rest = rest.slice(0, 9);
  // 合成
  const result = firstChar + rest;

  return result;
};

/**
 * 把身分證字號中間的5-9加上*
 * 如果不足10位數就是加在中間
 * @param {string} str
 * @returns {string}回傳加上遮罩的字串
 */
export const formatIDMask = (str) => {
  const len = str.length;
  if (!len) return;

  if (len <= 2) {
    // 避免只剩 1~2 個字時異常
    return str[0] + "*".repeat(len - 1);
  }

  if (len < 7) {
    // 保留首尾，其餘用 *
    return str[0] + "*".repeat(len - 2) + str[len - 1];
  }

  const start = str.slice(0, len - 6);
  const masked = "*".repeat(5);
  const end = str.slice(len - 1); // 保留最後一位

  return start + masked + end;
};

/**
 * 將輸入的信用卡號碼格式化為 XXXX-XXXX-XXXX-XXXX 的形式
 * 僅保留數字並依照每 4 位加入分隔符號 '-'
 *  @param {string} inputValue - 使用者輸入的原始字串
 * @returns {string} - 格式化後的信用卡號碼字串（最多 19 字元）
 */
export const formatCreditNumber = (inputValue) => {
  const numbersOnly = inputValue.replace(/\D/g, "");
  const formatted = numbersOnly.replace(/(\d{4}(?=\d))/g, "$1-").trim();

  // 同步回傳格式化結果（若你要更新到其他資料結構）
  return formatted.slice(0, 19);
};

/**
 * 將輸入的信用卡有效日期格式化為 MM/YY 的形式
 * 僅保留數字，超過 12 的月份會自動修正為 12
 * @param {Event} event - input 欄位的事件物件
 * @returns {string} - 格式化後的有效日期字串（最多 5 字元）
 */
export const formatCreditDate = (inputValue) => {
  const numbersOnly = inputValue.replace(/\D/g, "");
  let formatted = numbersOnly;

  if (numbersOnly.length >= 3) {
    let mm = numbersOnly.slice(0, 2);
    let yy = numbersOnly.slice(2, 4);
    // 自動修正月份超過 12 為 12
    if (mm > 12) mm = 12;
    formatted = `${mm}/${yy}`;
  }

  return formatted.slice(0, 5);
};

// 輸入時的即時「遮罩」與同步
export const formatDateInput = (date) => {
  // 僅留 0-9，限制為 8 碼（yyyy mm dd）
  const digits = date.replace(/\D/g, "").slice(0, 8);

  // 動態插入斜線：yyyy / yyyy/mm / yyyy/mm/dd
  let masked = digits;
  if (digits.length > 4 && digits.length <= 6) {
    masked = `${digits.slice(0, 4)}/${digits.slice(4)}`;
  } else if (digits.length > 6) {
    masked = `${digits.slice(0, 4)}/${digits.slice(4, 6)}/${digits.slice(6)}`;
  }

  return masked; // 內部即時同步
};

export const formatCompanyName = (value, maxUnits = 40) => {
  let units = 0;
  let newVal = "";
  for (let index = 0; index < value.length; index++) {
    const char = value[index];
    const charUnits = /[\u4e00-\u9fa5]/.test(char) ? 2 : 1;
    if (units + charUnits > maxUnits) break;
    units += charUnits;
    newVal += char;
  }
  return newVal;
};

/**
 * 移除重複的 value 並依照 value 排序
 * @param {Array<{value: number}>} arrList - 原始清單
 * @returns {Array<{value: number}>} - 去重並排序後的清單
 */
export const getSortedUniqueValue = (arrList) => {
  return arrList
    .reduce((acc, cur) => {
      if (!acc.some((item) => item.value === cur.value)) {
        acc.push(cur);
      }
      return acc;
    }, [])
    .sort((a, b) => a.value - b.value);
};

/**
 * 將全形英文字母與數字轉換為半形。
 *
 * 使用場景：處理使用者貼上的資料，避免全形字元造成格式錯誤。
 *
 * 範例：
 *   normalizeFullWidth("ＡＢＣ１２３") => "ABC123"
 *
 * @param {string} str - 使用者輸入的字串
 * @returns {string} - 已轉換為半形的字串
 */
export const normalizeFullWidth = (str) => {
  if (!str) return "";
  return str.replace(/[\uFF01-\uFF5E]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
  );
};

/**
 * 將輸入字串中的全形數字轉換為半形，並移除所有非數字字元。
 * 範例：formatNumber("１２３-４５６") => "123456"
 *
 * @param {string} str - 使用者輸入的字串
 * @returns {string} - 僅包含半形數字的字串
 */

export const formatNumber = (str) => {
  const normalized = normalizeFullWidth(str);

  return normalized.replace(/[^0-9]/g, "");
};

/**
 * 將輸入字串轉換為全大寫英文，移除所有非法字元。
 * 合法字元包含：英文字母 (A-Z)、空格、句點(.)、逗號(,)、單引號(')、連字號(-)。
 * 同時會將全形英文與數字轉換為半形。
 * 範例：formatEnglishName("ｙｕａｎ， ｔａ－ｔａａ") => "YUAN, TA-TAA"
 *
 * @param {string} str - 使用者輸入的字串
 * @returns {string} - 格式化後的英文姓名（全大寫、合法字元）
 */

const formatEnglishName = (str) => {
  const normalized = normalizeFullWidth(str);
  return normalized.toUpperCase().replace(/[^A-Z .,'-]/g, "");
};

const fieldRules = {
  formatEnglishName,
  formatIDInput,
  formatCreditNumber,
  formatCreditDate,
  formatDateInput,
};

/**
 * 根據欄位類型，套用對應的格式化函式，清理非法字元或轉換格式。
 *
 * 支援的欄位類型與格式化方法：
 * - "formatEnglishName": 英文姓名轉大寫，移除非法符號（允許 A-Z、空格、. , ' -）
 * - "formatIDInput": 身份證字號格式化（首字母 + 9 位數字）
 * - "formatCreditNumber": 信用卡號格式化（僅保留數字）
 * - "formatCreditDate": 信用卡有效日期格式化（MM/YY）
 * - "formatDateInput": 日期格式化（僅保留數字與 /）
 *
 * @param {string} fieldType 欄位類型（對應 fieldRules 的 key）
 * @param {string} value 使用者輸入的字串
 * @returns {string} 格式化後的字串
 */

export const sanitizeInput = (fieldType, value) => {
  const rule = fieldRules[fieldType];
  if (typeof rule === "function") {
    return rule(value);
  }
  return value; // 沒有處理邏輯就原樣返回
};

/* 千分號
 * 會先移除輸入中的逗號，確認是否為有效數字，最後再格式化為千分位。
 * 範例：formatThousands("1234567") => "1,234,567"
 * 範例：formatThousands("1234567.89") => "1,234,567.89"
 * 範例：formatThousands("1234567.00") => "1,234,567.00"
 *
 * @param {string} value - 使用者輸入的字串
 * @returns {string} - 格式化後的字串
 */
export const formatThousands = (value) => {
  if (value === null || value === undefined || value === "") return "";

  const raw = String(value).trim().replace(/,/g, "");
  if (raw === "") return "";

  // 只接受：整數或小數（可帶負號）
  if (!/^-?\d+(\.\d+)?$/.test(raw)) return value;

  const sign = raw.startsWith("-") ? "-" : "";
  const unsigned = sign ? raw.slice(1) : raw;
  const [integerPart, decimalPart] = unsigned.split(".");

  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return decimalPart !== undefined
    ? `${sign}${formattedInteger}.${decimalPart}`
    : `${sign}${formattedInteger}`;
};
