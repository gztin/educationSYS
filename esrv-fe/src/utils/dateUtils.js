/**
 * 民國日期轉西元日期
 * @param {string} rocDate 民國格式日期（如 1130101）
 * @returns {string} 西元格式日期（如 20240101）
 */
export function convertROCtoAD(rocDate) {
  if (!rocDate) return;
  const year = parseInt(rocDate.slice(0, 3)) + 1911;
  const month = rocDate.slice(3, 5);
  const day = rocDate.slice(5, 7);

  const adDate = `${year}${month}${day}`;
  return adDate;
}

/**
 * 西元年轉民國年
 * @param {string|number} adYear 西元年（如 2024）
 * @returns {number} 民國年（如 113）
 */
export function convertADtoROCYear(adYear) {
  const baseYear = 1911;
  return parseInt(adYear, 10) - baseYear;
}

/**
 * 民國年轉西元年
 * @param {string|number} rocYear 民國年（如 113）
 * @returns {number} 西元年（如 2024）
 */
export function convertROCtoADYear(rocYear) {
  const baseYear = 1911;
  return parseInt(rocYear, 10) + baseYear;
}

/**
 * 民國年月日組合成民國日期字串
 * @param {number|string} year 民國年
 * @param {number|string} month 月
 * @param {number|string} day 日
 * @returns {string} 民國日期字串（如 1130101）
 */
export function convertToROCDateString(year, month, day) {
  const formattedYear = String(year).padStart(3, "0"); // 年(3位數)
  const formattedMonth = String(month).padStart(2, "0"); // 月(2位數)
  const formattedDay = String(day).padStart(2, "0"); // 日(位數)
  return `${formattedYear}${formattedMonth}${formattedDay}`;
}

/**
 * 民國年月日轉西元日期字串
 * @param {number|string} year 民國年
 * @param {number|string} month 月
 * @param {number|string} day 日
 * @returns {string} 西元日期字串（如 20140101）
 */
export function convertToADDateString(year, month, day) {
  const formattedYear = String(convertROCtoADYear(year)).padStart(4, "0"); // 年(4位數)
  const formattedMonth = String(month).padStart(2, "0"); // 月(2位數)
  const formattedDay = String(day).padStart(2, "0"); // 日(位數)
  return `${formattedYear}${formattedMonth}${formattedDay}`;
}

/**
 * 西元日期字串轉年月日下拉選單物件
 * @param {string} dateString 西元日期字串（如 20240101）
 * @returns {{ year: object, month: object, day: object }} 下拉選單物件
 */
export function parseDateStringToCustomFormat(dateString) {
  if (!dateString)
    return {
      year: "",
      month: "",
      day: "",
    };
  const year = dateString.slice(0, 4);
  const month = dateString.slice(4, 6);
  const day = dateString.slice(6, 8);
  const rocYear = convertADtoROCYear(parseInt(year, 10));

  return {
    year: { value: rocYear, label: `民國${rocYear}年` },
    month: { value: month, label: `${parseInt(month, 10)}月` },
    day: { value: day, label: `${parseInt(day, 10)}日` },
  };
}

/**
 * 日期格式轉換：yyyy-mm-dd → yyyymmdd
 * @param {string} dateString 日期字串
 * @returns {string} 無分隔符日期字串
 */
export function formatDate(dateString) {
  if (!dateString) return;
  if (dateString.length === 0) return;
  const dateArray = dateString.split("-");
  return dateArray.join("");
}

/**
 * 日期格式轉換：yyyymmdd → yyyy/mm/dd
 * @param {string} dateString 日期字串
 * @returns {string} 格式化日期 yyyy/mm/dd
 */
export function formatDateType2(dateString) {
  if (!dateString) return;
  const year = dateString.substring(0, 4);
  const month = dateString.substring(4, 6);
  const day = dateString.substring(6, 8);

  return `${year}/${month}/${day}`;
}

/**
 * 日期格式轉換：yyyymmdd → yyyy-mm-dd
 * @param {string} dateString 日期字串
 * @returns {string} 格式化日期 yyyy-mm-dd
 */
export function formatDateType3(dateString) {
  if (!dateString) return;
  const year = dateString.substring(0, 4);
  const month = dateString.substring(4, 6);
  const day = dateString.substring(6, 8);

  return `${year}-${month}-${day}`;
}

/**
 * 時間格式轉換：hhmmss → hh:mm:ss
 * @param {string} sixDigitTime 時間字串
 * @returns {string} 格式化時間
 */
export function formatTime(sixDigitTime) {
  if (!sixDigitTime) return;
  const hours = sixDigitTime.substring(0, 2);
  const minutes = sixDigitTime.substring(2, 4);
  const seconds = sixDigitTime.substring(4, 6);
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * 取得今天日期（格式：yyyymmdd）
 * @returns {string} 今天日期
 */
export function getNewDay() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

/**
 * 取得下一日（格式：yyyy-mm-dd）
 * @param {string} dateString 日期字串
 * @returns {string} 下一日日期
 */
export function getNextDay(dateString) {
  const date = new Date(dateString);
  date.setDate(date.getDate() + 1);

  // format date
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "");
  const day = String(date.getDate()).padStart(2, "");

  return `${year}-${month}-${day}`;
}

/**
 * 取得今天日期時間（格式：yyyy/mm/dd hh:mm:ss）
 * @returns {string} 日期時間字串
 */
export function getNewDateTimeFormat() {
  const date = new Date();
  const formattedDate = date.toLocaleString("zh-TW", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return formattedDate;
}

/**
 * 取得指定年月的最大天數
 * @param {number|string} year 年
 * @param {number|string} month 月
 * @returns {number} 最大天數
 */
export function maxDaysInMonth(year = "", month = "") {
  return new Date(year, month, 0).getDate();
}

/**
 * 修正日期中的月份與日期範圍
 * @param {string} digits 日期字串（如 20240230）
 * @returns {string} 修正後日期字串
 */
export const clampMonthDay = (digits) => {
  const year = digits.slice(0, 4);
  let month = digits.slice(4, 6);
  if (month.length === 2) {
    let mi = parseInt(month, 10);
    mi = isNaN(mi) ? 1 : Math.min(Math.max(mi, 1), 12);
    month = mi.toString().padStart(2, "0");
  }
  let day = digits.slice(6, 8);
  if (day.length === 2 && month.length === 2) {
    let di = parseInt(day, 10);
    const maxDay = maxDaysInMonth(parseInt(year, 10), parseInt(month, 10));
    di = isNaN(di) ? 1 : Math.min(Math.max(di, 1), maxDay);
    day = di.toString().padStart(2, "0");
  }
  return `${year}${month}${day}`;
};

/**
 * 分割後端回傳的日期時間字串，容錯處理有無 T 的狀況
 * @param {string} dateTimeStr 後端日期時間字串
 * @returns {{ date: string, time: string }}
 */
export function SplitDateTime(dateTimeStr) {
  if (!dateTimeStr) return { date: "", time: "" };

  let date = "";
  let time = "";

  // 嘗試用 T 分開
  if (dateTimeStr.includes("T")) {
    [date, time] = dateTimeStr.split("T");
  } else if (dateTimeStr.includes(" ")) {
    // 或空格分隔（例如 "2025-06-13 14:02:10"）
    [date, time] = dateTimeStr.split(" ");
  } else {
    // 最後 fallback：只拿前 10 碼當日期，其餘是時間
    date = dateTimeStr.slice(0, 10);
    time = dateTimeStr.slice(11);
  }

  // 把 date 中的 - 改成 /
  date = date.replaceAll("-", "/");

  // 如果 time 有 .000 或 Z，就切掉
  time = time?.split(".")[0]?.replace("Z", "") || "";

  return { date, time };
}

/**
 * 計算年齡
 * @param {string} birthday 生日（格式：yyyymmdd 或 民國格式）
 * @param {boolean} isROC 是否為民國格式
 * @returns {number} 年齡
 */
export function calculateAge(birthday, isROC = false) {
  let year, month, day;
  const formateBirthday = formatDate(birthday);
  if (isROC) {
    year = parseInt(formateBirthday.slice(0, 3), 10) + 1911;
    month = formateBirthday.slice(3, 5);
    day = formateBirthday.slice(5, 7);
  } else {
    year = formateBirthday.slice(0, 4);
    month = formateBirthday.slice(4, 6);
    day = formateBirthday.slice(6, 8);
  }
  let birthDate = new Date(`${year}/${month}/${day}`);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  const dayDiff = today.getDate() - birthDate.getDate();

  // 如果當前月份早於出生月份，或者當前日期早於出生日期，則需要減去一年
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    age--;
  }
  return age;
}

/**
 * 判斷是否超過指定年齡（僅比較日期）
 * @param {Date|string} birthDate 生日日期
 * @param {number} age 要比較的年齡（預設 60）
 * @returns {boolean} 是否超過指定年齡
 */
export function isOverAgeDateOnly(birthDate, age = 60) {
  const birth = birthDate instanceof Date ? birthDate : new Date(birthDate);
  const thisDay = new Date();

  if (isNaN(birth)) {
    throw new Error(`Invalid date ${birthDate}`);
  }

  if (birth > thisDay) return false;

  birth.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let yearDiff = today.getFullYear() - birth.getFullYear();
  const monthDiff = today.getMonth() - birth.getMonth();
  const dayDiff = today.getDate() - birth.getDate();
  if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
    yearDiff--;
  }

  return yearDiff >= age;
}

/**
 * 日期轉格式加上星期
 * yyyy-mm-dd -> yyyy/mm/dd(w)
 * @param {string} dateInput
 * @returns yyyy/mm/dd(w)
 */
export function formatDateLabel(dateInput) {
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];

  const date = new Date(dateInput);
  const day = weekdays[date.getDay()];
  return dateInput.replace(/-/g, "/") + `(${day})`;
}

/**
 * 輸入民國年回復西元年
 * @param {string} rocDate 民國日期（如 0810101）
 * @returns {string} 西元日期（如 19920101）
 */
export function rocToDateString(rocDate) {
  const rocYear = parseInt(rocDate.slice(0, 3), 10);
  const year = rocYear + 1911;
  const month = rocDate.slice(3, 5);
  const day = rocDate.slice(5, 7);
  return `${year}${month}${day}`; // 例如 "19910822"
}

/**
 * 將西元日期字串（YYYYMMDD）轉成民國年（YYY/MM/DD）
 * 範例：19940105 -> 83/01/05
 */
export function toROCDate(yyyymmdd) {
  const s = String(yyyymmdd).trim();
  if (!/^\d{8}$/.test(s)) {
    return s;
  }

  const year = Number(s.slice(0, 4));
  const month = Number(s.slice(4, 6));
  const day = Number(s.slice(6, 8));

  // 基本有效性檢查
  const date = new Date(year, month - 1, day);
  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isValid) {
    throw new Error("不是有效日期。");
  }

  const rocYear = year - 1911;
  if (rocYear <= 0) {
    throw new Error("民國紀年僅適用於 1912 年（民國 1 年）之後。");
  }

  const mm = String(month).padStart(2, "0");
  const dd = String(day).padStart(2, "0");

  return `${rocYear}/${mm}/${dd}`;
}

/**
 * 將西元日期字串（YYYY-MM-DD）轉成民國年（YYY/MM/DD）
 * 範例：1994-01-05 -> 083/01/05
 */
export function toROCDateType2(yyyymmdd) {
  const [year, month, day] = yyyymmdd.split('-');
  const rocYear = String(Number(year) - 1911).padStart(3, "0");
  return `${rocYear}/${month}/${day}`
}
