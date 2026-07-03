//中文驗證
export function containsChinese(str) {
  const regex = /[\u4E00-\u9FFF]/;
  return regex.test(str);
}

//字串限定中文
export function isOnlyChinese(str) {
  const regex =
    /^[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{2EBEF}\uE000-\uF8FF]+$/u;
  return regex.test(str);
}

//字串限定數字
export function isOnlyNumber(str) {
  const regex = /^[0-9]+$/;
  return regex.test(str);
}

//英文驗證
export function containsEnglish(str) {
  const regex = /[A-Za-z]/;
  return regex.test(str);
}

//字串限定英文數字
export function isOnlyEnglishNumber(str) {
  const regex = /^[A-Za-z0-9]+$/;
  return regex.test(str);
}
export function isOnlyChineseNumber(str) {
  const regex =
    /^[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\u{20000}-\u{2EBEF}\uE000-\uF8FF0-9]+$/u;
  return regex.test(str);
}
//符號驗證
export function containsSymbol(str) {
  const regex = /[\p{S}\p{P}]/u;
  return regex.test(str);
}

export function isValidTaiwanMobile(number) {
  const regex = /^09\d{8}$/;
  return regex.test(number);
}

//表情符號驗證
export function containsEmoji(str) {
  // 防呆：檢查輸入是否為有效字串
  if (!str || typeof str !== "string") {
    return false;
  }
  let data = str.replaceAll("-", ""); //解決與範圍符號衝突問題
  const regex = /[\uD83C-\uDBFF\uDC00-\uDFFF]/u;
  return regex.test(data);
}

// 驗證是否為 email
export function isEmail(email) {
  if (!email) {
    return false;
  }
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/u;
  return regex.test(email);
}

// 驗證是否為 phone
export function isPhone(phone) {
  if (!phone) {
    return false;
  }
  let data = phone.replaceAll("-", "");
  const regex = /09[0-9]{8}/u;
  return regex.test(data);
}

/**
 * 身分證、新舊居留證驗證
 *
 * 驗證規則：
 * - type=1：僅驗證中華民國身分證（格式：^[A-Z][1-2][0-9]{8}$）
 * - type=2：僅驗證居留證（含舊制與新制）
 *   - 舊制：^[A-Z][A-D][0-9]{8}$（2031/01/01 停用）
 *   - 新制：^[A-Z][89][0-9]{8}$（2021/01/02 起實施）
 * - type=3：同時檢查身分證與居留證，會依序嘗試兩者規則
 *
 * 回傳錯誤訊息字串；若無錯誤則回傳空字串。
 *
 * @param {string} str - 使用者輸入的 10 碼字串（英數）
 * @param {1|2|3} type - 驗證類型（1=身分證；2=居留證；3=全部）
 * @returns {string} 錯誤訊息；若驗證通過則為空字串
 */
export function isValidIDorRCNumber(str, type) {
  let errorMsg = "";

  if (!str || str.length !== 10) {
    if (type === 1) return "請輸入正確身分證字號";
    if (type === 2) return "請輸入正確(居留證)編號";
    if (type === 3) return "請輸入正確身分證字號或(居留證)編號";
  }

  const pidCharArray = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
  ];
  const pidIDInt = [
    1, 10, 19, 28, 37, 46, 55, 64, 39, 73, 82, 2, 11, 20, 48, 29, 38, 47, 56,
    65, 74, 83, 21, 3, 12, 30,
  ];
  const pidResidentFirstInt = [
    1, 10, 9, 8, 7, 6, 5, 4, 9, 3, 2, 2, 11, 10, 8, 9, 8, 7, 6, 5, 4, 3, 11, 3,
    12, 10,
  ];
  const pidResidentSecondInt = [
    0, 8, 6, 4, 2, 0, 8, 6, 2, 4, 2, 0, 8, 6, 0, 4, 2, 0, 8, 6, 4, 2, 6, 0, 8,
    4,
  ];

  str = str.toUpperCase();
  const strArr = Array.from(str);
  let verifyNum = 0;

  if ((type === 1 || type === 3) && errorMsg.length === 0) {
    /*檢查身分證字號*/
    if (/^[A-Z]{1}[1-2]{1}[0-9]{8}$/.test(str)) {
      //第1碼
      verifyNum += pidIDInt[pidCharArray.indexOf(strArr[0])];
      //第2~9碼
      for (let i = 1, j = 8; i < 9; i++, j--) {
        verifyNum += parseInt(strArr[i]) * j;
      }
      //檢查碼
      verifyNum = (10 - (verifyNum % 10)) % 10;
      if ((verifyNum === parseInt(strArr[9])) === false) {
        errorMsg = "請輸入正確身分證字號";
      }
      // return verifyNum === parseInt(strArr[9]);
    } else {
      if (type !== 3) {
        errorMsg = "非中華民國國籍請至臨櫃辦理";
      }
    }
  }

  if ((type === 2 || type === 3) && errorMsg.length === 0) {
    /*檢查統一證(居留證)編號 (2031/1/1停用)*/
    verifyNum = 0;
    if (/^[A-Z]{1}[A-D]{1}[0-9]{8}$/.test(str)) {
      //第1碼
      verifyNum += pidResidentFirstInt[pidCharArray.indexOf(strArr[0])];
      //第2碼
      verifyNum += pidResidentSecondInt[pidCharArray.indexOf(strArr[1])];
      //第3~8碼
      for (let i = 2, j = 7; i < 9; i++, j--) {
        verifyNum += parseInt(strArr[i]) * j;
      }
      //檢查碼
      verifyNum = (10 - (verifyNum % 10)) % 10;
      if ((verifyNum === parseInt(strArr[9])) === false) {
        errorMsg = "請輸入正確(居留證)編號";
      }
      // return verifyNum === parseInt(strArr[9]);
    }

    /*檢查統一證(居留證)編號 (2021/1/2實施)*/
    verifyNum = 0;
    if (/^[A-Z]{1}[89]{1}[0-9]{8}$/.test(str)) {
      //第1碼
      verifyNum += pidResidentFirstInt[pidCharArray.indexOf(strArr[0])];
      //第2~9碼
      for (let i = 1, j = 8; i < 9; i++, j--) {
        verifyNum += parseInt(strArr[i]) * j;
      }
      //檢查碼
      verifyNum = (10 - (verifyNum % 10)) % 10;
      if ((verifyNum === parseInt(strArr[9])) === false) {
        errorMsg = "請輸入正確(居留證)編號";
      }
      // return verifyNum === parseInt(strArr[9]);
    } else {
      if (type !== 3) {
        errorMsg = "請至臨櫃辦理";
      }
    }
  }

  return errorMsg;
  // return false;
}

/**
 * 檢查日期字串是否為有效的 YYYY/MM/DD 格式
 * 會檢查數值是否符合實際日期（包含閏年、月份天數等）
 * @param {string} str - 輸入的日期字串，例如 "2024/02/29"
 * @returns {boolean} - 若是有效日期則回傳 true，否則回傳 false
 */
export const isValidDate = (str) => {
  const formattedDate = str.replace(/-/g, "/");
  const [y, m, d] = formattedDate.split("/").map(Number);
  const date = new Date(str);
  return (
    date.getFullYear() === y &&
    date.getMonth() + 1 === m &&
    date.getDate() === d
  );
};
/**
 * 檢查是否為合理的民國年日期（輸入為 7 碼數字）
 * 期望格式：YYYMMDD（例如「1130105」代表西元 2024/01/05）
 * 判斷包含：長度、純數字、月份範圍、日期範圍與實際曆法（含閏年）
 * @param {string|number} roc - 民國年月日（7 碼），例如 "1130105" 或 1130105
 * @returns {boolean} - 合法回傳 true，否則回傳 false
 */
export const isValidRocDate = (roc) => {
  // 轉字串並去除空白
  const raw = String(roc).trim();

  // 必須是 7 碼數字
  if (!/^\d{7}$/.test(raw)) return false;

  // 拆解 YYY/MM/DD
  const yyy = parseInt(raw.slice(0, 3), 10);
  const mm = parseInt(raw.slice(3, 5), 10);
  const dd = parseInt(raw.slice(5, 7), 10);

  // 基本範圍檢查
  if (yyy <= 0) return false; // 民國年需大於 0
  if (mm < 1 || mm > 12) return false;

  // 轉換成西元年
  const yyyy = yyy + 1911;

  // 使用 JS Date 驗證實際日期（處理不同月份天數與閏年）
  const date = new Date(yyyy, mm - 1, dd);

  // 核對回填的年月日是否一致（避免 2024/02/30 這類自動進位）
  return (
    date.getFullYear() === yyyy &&
    date.getMonth() + 1 === mm &&
    date.getDate() === dd
  );
};

/**
 * 檢查是否為合理的民國年日期，且不超過今天（輸入為 7 碼數字）
 * 期望格式：YYYMMDD（例如「1130105」代表西元 2024/01/05）
 * 判斷包含：長度、純數字、月份範圍、日期範圍與實際曆法（含閏年），並且不能晚於今天
 * @param {string|number} roc - 民國年月日（7 碼），例如 "1130105" 或 1130105
 * @returns {boolean} - 合法且不超過今天回傳 true，否則回傳 false
 */
export const isPastRocDate = (roc) => {
  const raw = String(roc).trim();
  if (!/^\d{7}$/.test(raw)) return false;

  const yyy = parseInt(raw.slice(0, 3), 10);
  const mm = parseInt(raw.slice(3, 5), 10);
  const dd = parseInt(raw.slice(5, 7), 10);

  const yyyy = yyy + 1911;
  const date = new Date(yyyy, mm - 1, dd);
  const today = new Date();

  return date <= today;
};

/**
 * 驗證輸入的信用卡有效日期格式是否正確
 * 檢查是否有 4 位數字及年份是否早於今年
 * @param {string} input - 使用者輸入的有效日期字串
 * @returns {true|string} - 通過則回傳 true，否則回傳錯誤訊息
 */
export const validDateCheck = (input) => {
  const numbers = input.replace(/\D/g, "");

  if (numbers.length < 4) return "請輸入正確的有效日期格式";

  let yy = parseInt(numbers.slice(2, 4), 10);

  const currentYear = new Date().getFullYear() % 100; // 取當前年份的後兩位，例如 2025 => 25

  if (yy < currentYear) return "有效日期年份不可早於今年";

  return true;
};

const DEFAULT_REGEXES = {
  literalEscape: /\\[nrtbfv0]/, // 字面上的 \n \t \r \b \f \v \0
  extraIllegal: /[<>]/, // 預設擋 < >
  orphanSurrogate: /[\uD800-\uDFFF]/, // 未配對代理對
};

/**
 * 檢查字串是否命中任一非法規則。
 * @param {string} input 欲檢查的字串
 * @param {RegExp[] | Object<string, RegExp | string>} regexes 可為陣列或物件
 *   - 陣列：每個元素為 RegExp 或正則字串
 *   - 物件：每個 value 為 RegExp 或正則字串（鍵名僅用於可讀性）
 * @returns {boolean} true = 有非法字元（命中至少一個規則）；false = 無
 */
export function hasIllegalChars(input, regexes = DEFAULT_REGEXES) {
  if (input == null || input === "") return false;

  // 正規化為陣列
  const list = Array.isArray(regexes) ? regexes : Object.values(regexes || {});

  for (const item of list) {
    if (!item) continue;
    const re = item instanceof RegExp ? item : new RegExp(item);
    if (re.test(input)) return true;
  }
  return false;
}
