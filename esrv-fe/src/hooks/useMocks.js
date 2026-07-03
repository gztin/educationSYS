/* eslint-disable no-unused-vars */
import userService from "@/apis/user.js";
import ocaService from "@/apis/oca.js";
import bankService from "@/apis/bank.js";
import ocrService from "@/apis/ocr.js";
import ccService from "@/apis/cc.js";

import { decryptLocalData } from "@/apis/utils.js";

import { useStorage } from "@/utils/useStorage.js";

let localConfig = {};

import { useConstantsStore } from "@/stores/constantsStore.js";

const { getSession } = useStorage();

function sleep(timeout = 0) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, timeout);
  });
}

async function userInfoMock() {
  await sleep(1500);
  return {
    body: {
      birthday: "1993-02-02",
      companyPhoneNo: "44444444",
      companySize: "08",
      contactAddr: "雲林縣西螺鎮２２里２２鄰２２２２２",
      contactAddr1: "雲林縣西螺鎮２２里２２鄰２２２２２",
      contactAddr2: "",
      contactPhoneNo: "0222222222",
      contryOfRisk: "TW",
      cusNational: "TW",
      dutyType: "01",
      sector: "07",
      subsector: "09",
      educationLevel: "",
      educationLevelValue: "無資料",
      emailAddress: "test@yuanta.com",
      employerName: "123",
      englishName: "yyyy",
      expectedTxAmt: "01",
      expectedTxfReq: "01",
      fortuneSource: "01",
      fundSource: "01",
      mobileNo: "0910123456",
      name: "蔡測貸款",
      postcodeRegister: "648",
      registerAdd: "雲林縣西螺鎮２２里２２鄰２２２２２",
      registerAdd1: "雲林縣西螺鎮２２里２２鄰２２２２２",
      registerAdd2: "",
    },
  };
}

async function preOpenAccountQueryMock() {
  let data = window.localStorage.getItem("app_flow_data");

  if (!data || !getSession("id")) {
    console.log("沒 id 或前一筆");
    return { body: { flowStep: "1" } };
  }

  console.log("[loadLocalFlow] cipher", data);

  let saved;
  console.log("[loadLocalFlow] decrypted saved", saved);

  if (saved.userId !== getSession("id")) {
    console.log("id 不同重置資料");
    return { body: { flowStep: "1" } };
  }

  const nowTime = Date.now();
  const expire = saved.expireTime;
  if (expire && Number(expire)) {
    const expDiff = nowTime - Number(expire);
    if (expDiff > 0) {
      console.log("保留十天過期清除");
      return { body: null };
    }
  }

  try {
    await sleep(1500);
    return {
      body: {
        ...data,
      },
    };
  } catch (error) {
    console.log("[loadLocalFlow] error", error);
    return { body: error };
  }
}

async function base64FrontMock() {
  await sleep(1500);
  return {
    body: {
      custId: "D112132146",
      userCName: "測試用",
      birthYear: "民國82年",
      birthMoon: "2月",
      birthDay: "2日",
      idIssueYear: "民國110年",
      idIssueMoon: "1月",
      idIssueDay: "11月",
      idIssueCity: "桃市",
      idIssueType: "換發",
    },
  };
}

async function base64BackMock() {
  await sleep(1500);
  return {
    body: {
      father: "陳德明",
      mother: "吳春美",
      spouse: "金大昇",
      farewell: null,
      born: "臺北市",
      address: "臺北市內湖區葫洲里1鄰民權東路六段283巷165弄218號",
    },
  };
}

async function queryCreditCardMock() {
  await sleep(1500);
  return {
    body: [],
  };
}

export default {
  install(app) {
    // userService.userInfo = (params) => {
    //   console.log("[MOCK] userInfo", params);
    //   return userInfoMock();
    // };

    // ocaService.preOpenAccountQuery = (params) => {
    //   console.log("[MOCK] preOpenAccountQuery", params);
    //   return preOpenAccountQueryMock();
    // };

    // ocrService.base64Front = (params) => {
    //   console.log("[MOCK] base64Front", params);
    //   return base64FrontMock();
    // };

    // ocrService.base64Back = (params) => {
    //   console.log("[MOCK] base64Back", params);
    //   return base64BackMock();
    // };

    ccService.queryCreditCard = () => {
      console.log("[MOCK] queryCreditCard");
      return queryCreditCardMock();
    };
  },
};
