import { useConstantsStore } from "@/stores/constantsStore";
import {
  deepExtend,
  addressWordTransfer,
  isString,
  isArray,
} from "./helperUtils";
import { toFullWidth } from "@/utils/commonUtils";

const initObj = () => {
  return {
    zipcode: "",
    county: "",
    district: "",
    village: "",
    neighbor: "",
    road: "",
    section: "",
    lane: "",
    alley: "",
    num: "",
    others: "",
    originFullAddress: "",
    fullAddress: "",
    shortAddress: "",
  };
};

/**
 * 地址字串轉換物件
 * @typedef {Object} instance
 * @property {string} zipcode
 * @property {string} county
 * @property {string} district
 * @property {string} village
 * @property {string} neighbor
 * @property {string} road
 * @property {string} section
 * @property {string} lane
 * @property {string} alley
 * @property {string} num
 * @property {string} others
 * @property {string} originFullAddress 原本完整地址字串
 * @property {string} fullAddress 改制後完整地址字串
 * @property {string} shortAddressType1 路名開始的地址字串
 * @property {string} shortAddressType2 里鄰路名開始的地址字串
 */
let instance = initObj();

const constantsStore = useConstantsStore();

/**
 * 解析地址
 * @param {*} addr
 * @return {instance} 地址字串轉換物件
 */
// 以「嚴格順序」解析，任何錯序 → 剩餘全部丟 others
function parseTaiwanAddress(input) {
  let addr = addressWordTransfer(input || "")
    .trim()
    .replace(/\s+/g, "");
  const result = {
    zipcode: "",
    county: "",
    district: "",
    village: "",
    neighbor: "",
    road: "",
    lane: "",
    alley: "",
    num: "",
    floor: "",
    others: "",
  };
  // 可選：最前面的郵遞區號（3~5碼）
  const zipStart = addr.match(/^(\d{3,5})/);
  if (zipStart) {
    result.zipcode = zipStart[1];
    addr = addr.slice(zipStart[1].length);
  }
  // 各欄位的「必須從開頭匹配」規則（^），與欄位順序
  const steps = [
    { key: "county", re: /^((?:臺|台)?[\u4E00-\u9FFF]{1,3}(?:縣|市))/ },
    { key: "district", re: /^([\u4E00-\u9FFF]{1,4}(?:區|鄉|鎮|市))/ },
    { key: "village", re: /^([^\d路街大道]{1,4}(?:里|村))/ }, // 避免「一路」被吃進里名
    { key: "neighbor", re: /^((?:\d+|[一二兩三四五六七八九十百千]+)鄰)/ },
    {
      key: "road",
      re: /^([\u4E00-\u9FFF\d]{1,20}(?:路|街|大道)(?:\d+段|[一二兩三四五六七八九十百千]+段)?)/,
    },
    { key: "lane", re: /^((?:\d+|[一二兩三四五六七八九十百千]+)巷)/ },
    { key: "alley", re: /^((?:\d+|[一二兩三四五六七八九十百千]+)弄)/ },
    {
      key: "num",
      re: /^((?:\d+|[一二兩三四五六七八九十百千]+)(?:之(?:\d+|[一二兩三四五六七八九十百千]+))?號)/,
    },
    {
      key: "floor",
      re: /^((?:\d+|[一二兩三四五六七八九十百千]+)樓(?:之(?:\d+|[一二兩三四五六七八九十百千]+))?)/,
    },
  ];

  for (let i = 0; i < steps.length; i++) {
    const { key, re } = steps[i];
    if (!addr) break; // 沒東西可拆了，結束
    // 期待的這一欄是否在「開頭」？
    const m = addr.match(re);
    if (m) {
      // 嚴格要求「從開頭」；因 re 已有 ^，m 一定從 0 開始
      let val = m[1];
      if (key === "county") val = val.replace(/^台/, "臺"); // 縣市台→臺
      result[key] = val;
      addr = addr.slice(m[0].length);
      continue;
    }
    // 若沒匹配到「預期欄位」，檢查開頭是否有「其他欄位」在搶（= 錯序）
    // 建立剩餘步驟的「任一欄位從開頭」的 OR 規則
    const remainStartRe = new RegExp(
      `^(?:${steps
        .slice(i) // 包含本欄位與之後欄位
        .map((s) => s.re.source.replace(/^\^/, "")) // 去掉 ^ 再 OR
        .join("|")})`
    );
    const anyAtStart = remainStartRe.test(addr);
    if (anyAtStart) {
      // 有其他欄位（或本欄位變形）在開頭，但不是我們預期要的樣子 → 視為順序錯誤
      result.others = addr;
      addr = "";
      break;
    } else {
      // 開頭不是地址 token（可能已經沒有可解析的字了）→ 把餘下塞 others 即可
      result.others = addr;
      addr = "";
      break;
    }
  }
  // 行政區改制
  const countyMap = {
    臺北縣: "新北市",
    臺中縣: "臺中市",
    臺南縣: "臺南市",
    高雄縣: "高雄市",
  };
  if (countyMap[result.county]) {
    result.county = countyMap[result.county];
    if (result.district)
      result.district = result.district.replace(/[鄉鎮市]$/, "區");
    if (result.village) result.village = result.village.replace(/村$/, "里");
  }
  return result;
}

/**
 * 是否為離島
 * @param {array} 離島城市項目
 * @returns {boolean} 是否為離島
 */
const isIslands = (cond) => {
  let result = false;

  Object.keys(instance).forEach((k) => {
    const o = instance[k];
    if (k === "county") {
      result = result || cond.includes(o);
    }
  });

  return result;
};

/**
 * 返回拆分的地址物件
 * @returns {addressObj}
 */
const getParseAddress = () => {
  return instance;
};

/**
 * 轉換為 Pinia ContactData 戶藉資料
 * @returns
 */
const getUserInfoStoreContactData = () => {
  const cityList = constantsStore.getCityList();
  const villageUnitsList = constantsStore.getLocalUnits();

  const city = cityList.find(
    (city) => addressWordTransfer(city.label) === instance.county
  );
  const cityCode = city?.value ?? "";

  const townList = constantsStore.getTownList(cityCode) || [];
  const town = townList.find((town) => town.label === instance.district);

  const villageSpread = instance.village?.split(/(?=[村里])/g);
  const villageUnit = villageUnitsList.find(
    (unit) => unit.label === (villageSpread?.[1] ?? "")
  );

  const neighborSpread = instance.neighbor?.split(/(?=[鄰])/g);

  return {
    registeredZipCode: instance.zipcode, // 戶藉郵遞區號
    registeredCity: city ?? "", // 戶藉城市
    registeredDistrict: town ?? "", // 戶藉行政區
    registeredLocalUnitsName: villageSpread?.[0] || "", // 戶藉里鄉鎮名稱
    registeredLocalUnits: villageUnit ?? "", // 戶藉里鄉鎮單位
    registeredNeighborhood: neighborSpread?.[0]
      ? toFullWidth(neighborSpread?.[0])
      : "", // 戶藉鄰
    registeredAddress: instance.shortAddressType1
      ? toFullWidth(instance.shortAddressType1)
      : "", // 戶藉地址
    registeredFullAddress: instance.fullAddress, // 完整戶藉地址
  };
};

/**
 * 轉換為 Pinia ContactData 通訊資料
 * @returns
 */
const getUserInfoStoreContactMailingData = () => {
  const cityList = constantsStore.getCityList();
  const villageUnitsList = constantsStore.getLocalUnits();

  const city = cityList.find(
    (city) => addressWordTransfer(city.label) === instance.county
  );
  const cityCode = city?.value ?? "";

  const townList = constantsStore.getTownList(cityCode) || [];
  const town = townList.find((town) => town.label === instance.district);

  const villageSpread = instance.village?.split(/(?=[村里])/g);
  const villageUnit = villageUnitsList.find(
    (unit) => unit.label === (villageSpread?.[1] ?? "")
  );

  const neighborSpread = instance.neighbor?.split(/(?=[鄰])/g);

  return {
    mailingZipCode: instance.zipcode, // 通訊郵遞區號
    mailingCity: city ?? "", // 通訊城市
    mailingDistrict: town ?? "", // 通訊行政區
    mailingLocalUnitsName: villageSpread?.[0] || "", // 通訊里鄉鎮名稱
    mailingLocalUnits: villageUnit ?? "", // 通訊里鄉鎮單位
    mailingNeighborhood: neighborSpread?.[0]
      ? toFullWidth(neighborSpread?.[0])
      : "", // 通訊鄰
    mailingAddress: instance.shortAddressType2
      ? toFullWidth(instance.shortAddressType2)
      : "", // 通訊地址
    mailingFullAddress: instance.fullAddress, // 完整通訊地址
  };
};

/**
 * 轉換為 Pinia ContactData 通訊資料
 * @returns
 */
const getCreditCardOfficeData = () => {
  const cityList = constantsStore.getCityList();
 
  const city = cityList.find(
    (city) => addressWordTransfer(city.label) === instance.county
  );
  const cityCode = city?.value ?? "";

  const townList = constantsStore.getTownList(cityCode) || [];
  const town = townList.find((town) => town.label === instance.district);

  return {
    zipcode: instance.zipcode, // 通訊郵遞區號
    city: city ?? "", // 通訊城市
    district: town ?? "", // 通訊行政區
    address: instance.shortAddressType2
    ? toFullWidth(instance.shortAddressType2)
    : "", // 通訊地址
  };
};

/**
 * zipcode 工具
 * @param {string} 地址字串
 * @param {object} userOptions
 * @returns
 */
function zipcode(address) {
  // 預設選項
  const DEFAULT_OPTIONS = {
    islands: ["綠島鄉", "蘭嶼鄉", "金門縣", "連江縣", "澎湖縣", "琉球鄉"], // 外島範圍
  };

  // 整併所有選項參數
  // const options = deepExtend(true, DEFAULT_OPTIONS, userOptions);

  // 解析地址後的物件
  if (isString(address)) {
    instance = parseTaiwanAddress(address);
    instance.originFullAddress = address;
    console.log("instance", instance);

    try {
      const fullAddressStr = "";
      const shortAddressStr = "";
      const {
        county = "",
        district = "",
        village = "",
        neighbor = "",
        road = "",
        section = "",
        lane = "",
        alley = "",
        num = "",
        others = "",
      } = instance;

      instance.shortAddressType1 = shortAddressStr.concat(
        road,
        section,
        lane,
        alley,
        num,
        others
      );
      instance.shortAddressType2 = shortAddressStr.concat(
        village,
        neighbor,
        road,
        section,
        lane,
        alley,
        num,
        others
      );
      instance.fullAddress = fullAddressStr.concat(
        county,
        district,
        village,
        neighbor,
        road,
        section,
        lane,
        alley,
        num,
        others
      );
    } catch (error) {
      console.log(error);
      instance.shortAddress = "";
      instance.fullAddress = "";
    }
  }

  return {
    getParseAddress,
    isIslands: (ISLAND_OPTION) => {
      const options = deepExtend(true, DEFAULT_OPTIONS, {
        islands:
          isString(ISLAND_OPTION) || isArray(ISLAND_OPTION)
            ? ISLAND_OPTION
            : DEFAULT_OPTIONS.islands,
      });

      return isIslands(options.islands);
    },
    getUserInfoStoreContactData,
    getUserInfoStoreContactMailingData,
    getCreditCardOfficeData,
  };
}

export default zipcode;
