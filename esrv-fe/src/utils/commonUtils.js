import { ref, watch } from "vue";
import { useTimeoutPopupStore } from "@/stores/timeoutPopup";
import { useRouter, useRoute } from "vue-router";
// import { isString } from "@/utils/helperUtils";
import { productRedirect } from "@/utils/productRedirect";
// import CryptoJS from "crypto-js";

export function generateRandomOTPCode() {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let code = "";

  const usedLetters = new Set();

  while (code.length < 4) {
    // 使用 crypto.getRandomValues 生成安全隨機數
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    const randomIndex = array[0] % letters.length;
    const randomLetter = letters[randomIndex];

    if (!usedLetters.has(randomLetter)) {
      code += randomLetter;
      usedLetters.add(randomLetter);
    }
  }

  return code;
}

//調整json格式
export function upJsonFormat(dateArray, name1, name2) {
  if (dateArray.length === 0) return;
  let arr = [];
  dateArray.forEach((e) => {
    let item = { value: e[name1], label: e[name2] };
    arr.push(item);
  });
  return arr;
}

// base64ToBlob
export function base64ToBlob(base64, mime) {
  const byteString = atob(base64?.split(",")[1]);
  const arrayBuffer = new ArrayBuffer(byteString.length);
  const uint8Array = new Uint8Array(arrayBuffer);

  for (let i = 0; i < byteString.length; i++) {
    uint8Array[i] = byteString.charCodeAt(i);
  }

  return new Blob([arrayBuffer], { type: mime });
}

const countdown = ref(600);
let countdownInterval = null;
let isCounting = false;

export function useCountdown() {
  const route = useRoute();
  const router = useRouter();
  let timeoutPopupStore = null;

  // start timer
  const startCountdown = () => {
    if (isCounting || countdown.value === 0) {
      return;
    }

    timeoutPopupStore = useTimeoutPopupStore();
    isCounting = true;

    countdownInterval = setInterval(() => {
      if (countdown.value > 0) {
        countdown.value--;
      }

      if (countdown.value === 60) {
        timeoutPopupStore.showDialog();
      }

      if (countdown.value === 0) {
        clearCountdown();
        closeTimeoutPopup();
        // router.push({ name: "Homepage" });
        // 改成判斷 route 為哪個產品轉導向各自首頁
        productRedirect(route?.path);
      }
    }, 1000);
  };

  const clearCountdown = () => {
    if (countdownInterval) {
      clearInterval(countdownInterval);
      countdownInterval = null;
      isCounting = false;
    }
  };

  const resetCountdown = () => {
    clearCountdown();
    countdown.value = 600;
    startCountdown();
  };

  const closeTimeoutPopup = () => {
    timeoutPopupStore.hideDialog();
  };

  watch(
    () => router.currentRoute.value.name,
    (newRoute) => {
      // 不執行timeout計時頁面
      if (
        [
          "Homepage",
          "AccountReservation_digital",
          "AccountReservation",
          "AccountReservation_salary",
          "LoanHomepage",
          "CreditLoanApply_Reservation",
          "MarketingNotifications",
          "MarketingNotifications_EbankLogin",
          "MarketingNotifications_AccountLogin",
          "MarketingNotifications_CreditCardLogin",
          "MarketingNotifications_DebitCardLogin",
          "MarketingNotifications_LoginOtp",
          undefined,
        ].includes(newRoute)
      ) {
        clearCountdown();
      } else {
        resetCountdown();
      }
    }
  );

  return {
    countdown,
    startCountdown,
    resetCountdown,
    clearCountdown,
  };
}

/**
 * 字串遮罩
 * @param str {string} 要轉換的字串
 * @param s {number} 起始位置(陣列位置)
 * @param e {number} 結束位置(陣列位置)
 */
// export function stringMask(str, s = 0, e) {
//   if (!isString(str)) return str;

//   const start = s;
//   const end = e ?? str.length - 1;
//   return str.replace(/./g, (m, o, str) => {
//     // m : 匹配的文字; o : 位置
//     return o >= start && o <= end ? "*" : m;
//   });
// }

/**
 * Email 遮罩
 * @param {*} str
 * @param {*} s
 * @param {*} e
 * @returns
 */
// export function emailMask(str, s = 0, e) {
//   if (!isString(str)) return str;

//   return str.replace(/(.*?)(@.*)/g, (m, $1, $2) => {
//     return maskString($1).concat($2);
//   });
// }

/**
 * 解密 AES
 * @param encryptedData 加密資料 Base64
 * @param password 密碼
 * @param iv IV(16進制)
 * @returns
 */
// export function decryptData(encryptedData, password, iv) {
//   // iv to 16進制
//   const ivHex = stringToHex(iv);

//   // 將 IV 轉換為 CryptoJS 格式
//   const ivBytes = CryptoJS.enc.Hex.parse(ivHex);

//   // 解密
//   const decrypted = CryptoJS.AES.decrypt(
//     encryptedData,
//     CryptoJS.enc.Utf8.parse(password),
//     {
//       iv: ivBytes,
//       mode: CryptoJS.mode.CBC,
//       padding: CryptoJS.pad.Pkcs7,
//     }
//   );
//   // 將解密後資料轉換為字串
//   const decryptedStr = decrypted.toString(CryptoJS.enc.Utf8);

//   // 將解密後JSON 字串資料轉換為物件
//   try {
//     return JSON.parse(decryptedStr);
//   } catch (e) {
//     console.error("JSON type error", e);
//     return null;
//   }
// }

/**
 * 加密
 * @param data object
 * @param password 密碼
 * @param iv
 * @returns
 */
// export function encryptData(data, password, iv) {
//   // iv to 16進制
//   const ivHex = stringToHex(iv);

//   // 資料轉換為JSON字串
//   const plainText = JSON.stringify(data);

//   // 將 IV 轉換為 CryptoJS 格式
//   const ivBytes = CryptoJS.enc.Hex.parse(ivHex);

//   // 加密
//   const encrypted = CryptoJS.AES.encrypt(
//     plainText,
//     CryptoJS.enc.Utf8.parse(password),
//     {
//       iv: ivBytes,
//       mode: CryptoJS.mode.CBC,
//       padding: CryptoJS.pad.Pkcs7,
//     }
//   );

//   // return 加密後字串,使用 Base64 格式
//   return encrypted.toString();
// }

/**
 * 金額 數字轉中文大寫
 * @param alaberNumber {string} 要轉換的金額
 * @returns
 */
export function chineseNumber(alaberNumber) {
  let chineseNumber = "零壹貳參肆伍陸柒捌玖".split("");
  let amountSmallUnit = ["", "拾", "佰", "仟"];
  let amountBigUnit = [
    "",
    "萬",
    "億",
    "兆",
    "京",
    "垓",
    "秭",
    "穰",
    "溝",
    "澗",
    "正",
    "載",
  ];
  let alaberNumberSplit = new Array();
  let alaberNumberSplitCount = parseInt(alaberNumber.length / 4);
  for (let i = 0; i <= alaberNumberSplitCount; i++) {
    if (i == 0 && alaberNumber.length % 4 != 0) {
      alaberNumberSplit[i] = alaberNumber.substr(0, alaberNumber.length % 4);
      alaberNumber = alaberNumber.slice(alaberNumber.length % 4);
    } else if (alaberNumber != "") {
      alaberNumberSplit[i] = alaberNumber.substr(0, 4);
      alaberNumber = alaberNumber.slice(4);
    }
  }
  let chineseBigNumber = "";
  for (let i = 0; i < alaberNumberSplit.length; i++) {
    for (let j = 0; j < alaberNumberSplit[i].length; j++) {
      if (
        alaberNumberSplit[i][0] != 0 &&
        j == 1 &&
        alaberNumberSplit[i][j] == 0 &&
        alaberNumberSplit[i].length == 4 &&
        alaberNumberSplit[i][2] != 0
      ) {
        chineseBigNumber += chineseNumber[alaberNumberSplit[i][j]];
      } else if (alaberNumberSplit[i][j] != 0) {
        chineseBigNumber += chineseNumber[alaberNumberSplit[i][j]];
        chineseBigNumber +=
          amountSmallUnit[alaberNumberSplit[i].length - 1 - j];
      } else if (
        alaberNumberSplit[i][j] == 0 &&
        alaberNumberSplit[i][j - 1] != 0
      ) {
        if (alaberNumberSplit[i][alaberNumberSplit[i].length - 1] != 0) {
          chineseBigNumber += chineseNumber[alaberNumberSplit[i][j]];
        }
      }
    }
    if (parseInt(alaberNumberSplit[i]) != 0) {
      chineseBigNumber += amountBigUnit[alaberNumberSplit.length - 1 - i];
    }
  }
  return chineseBigNumber;
}

/** 加密使用者帳號 */
export const getEncUserId = (userId) => {
  function getSecureRandomIndex(maxExclusive) {
    const UINT32_MAX_PLUS_ONE = 0x100000000;
    const randomArray = new Uint32Array(1);
    const maxUnbiasedValue =
      UINT32_MAX_PLUS_ONE - (UINT32_MAX_PLUS_ONE % maxExclusive);

    let randomValue;
    do {
      window.crypto.getRandomValues(randomArray);
      randomValue = randomArray[0];
    } while (randomValue >= maxUnbiasedValue);

    return randomValue % maxExclusive;
  }

  function genRandomNum(length) {
    var result = "";
    var characters = "0123456789";
    var charactersLength = characters.length;
    for (var i = 0; i < length; i++) {
      result += characters.charAt(getSecureRandomIndex(charactersLength));
    }
    return result;
  }
  userId = userId.split("").reverse().join("");
  var str = "";
  var ary = userId.split("");
  for (var i = 0; i < ary.length; i++) str += ary[i] + genRandomNum(2);
  return stringToBase64(str);
};

/** 字串轉換為 base64 編碼 */
export const stringToBase64 = (str) => {
  // 將字串轉換為 UTF-8 編碼的位元陣列
  const bytes = new TextEncoder().encode(str);
  // 將位元陣列轉換為 base64 編碼的字串
  const base64 = btoa(String.fromCharCode(...bytes));
  return base64;
};

/** 英文數字轉換為全形字元 */
export const toFullWidth = (str) => {
  if (!str) return "";
  return str.replace(/[A-Za-z0-9]/g, (char) => {
    return String.fromCharCode(char.charCodeAt(0) + 0xfee0);
  });
};

/** 英文數字轉換為半形字元 */
export const toHalfWidth = (str) => {
  if (!str) return "";
  return str.replace(/[\uFF01-\uFF5E]/g, (char) => {
    return String.fromCharCode(char.charCodeAt(0) - 0xfee0);
  });
};

export const isProduction = process.env.NODE_ENV === "production";
