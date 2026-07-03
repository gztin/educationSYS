import bankService from "@/apis/bank";
import { defineStore } from "pinia";
import { ref } from "vue";

export const useConstantsStore = defineStore("constants", () => {
  // 定義狀態

  const areaCodeList = ref([
    { value: "", label: "區碼" },
    { value: "02", label: "02" }, // 台北、新北、基隆
    { value: "03", label: "03" }, // 桃園、新竹、宜蘭、花蓮
    { value: "037", label: "037" }, // 苗栗
    { value: "04", label: "04" }, // 台中
    { value: "049", label: "049" }, // 南投
    { value: "05", label: "05" }, // 嘉義、雲林
    { value: "06", label: "06" }, // 台南
    { value: "07", label: "07" }, // 高雄
    { value: "08", label: "08" }, // 屏東
    { value: "082", label: "082" }, // 金門
    { value: "0826", label: "0826" }, // 烏坵
    { value: "0836", label: "0836" }, // 馬祖
    { value: "089", label: "089" }, // 台東
  ]);

  //月
  const monthList = ref([
    { value: "1", label: "1月" },
    { value: "2", label: "2月" },
    { value: "3", label: "3月" },
    { value: "4", label: "4月" },
    { value: "5", label: "5月" },
    { value: "6", label: "6月" },
    { value: "7", label: "7月" },
    { value: "8", label: "8月" },
    { value: "9", label: "9月" },
    { value: "10", label: "10月" },
    { value: "11", label: "11月" },
    { value: "12", label: "12月" },
  ]);

  //補換發狀態
  const idCardStatusList = ref([
    { value: "1", label: "初發" },
    { value: "2", label: "補發" },
    { value: "3", label: "換發" },
  ]);

  //職業類別
  const jobCategoriesList = ref([
    { value: "01", label: "金融/證券/保險業" },
    { value: "02", label: "專業人士(會計師/律師)" },
    { value: "03", label: "軍/警/公/教" },
    { value: "04", label: "醫療服務業" },
    { value: "05", label: "一般休閒服務業" },
    { value: "06", label: "運輸倉儲業" },
    { value: "07", label: "製造/營造業" },
    { value: "08", label: "資訊科技業" },
    { value: "09", label: "貿易/自營業" },
    { value: "10", label: "珠寶銀樓典當及民間融資業" },
    { value: "11", label: "批發零售業" },
    { value: "12", label: "家管/無業/待業中/兼職/打工/臨時工/派遣" },
    { value: "13", label: "學生" },
    { value: "14", label: "礦業及土石採取業" },
    { value: "15", label: "資源回收處裡業" },
    { value: "16", label: "有線電視及通訊業" },
    { value: "17", label: "不動產經紀/代銷業" },
    { value: "18", label: "人力派遣/中介業" },
    { value: "19", label: "旅遊業" },
    { value: "20", label: "保全服務業" },
    { value: "21", label: "國防事業" },
    { value: "22", label: "博奕/賭場" },
    { value: "23", label: "其他特殊娛樂業" },
    { value: "24", label: "非營利組織" },
    { value: "25", label: "虛擬通貨平台及交易業務事業" },
    { value: "26", label: "線上遊戲業" },
    { value: "27", label: "第三方支付服務業" },
    { value: "28", label: "藝術品拍賣" },
    { value: "99", label: "其他" },
  ]);

  //職務類別
  const jobCategoryList = ref([
    { value: "01", label: "負責人/高階管理人員" },
    { value: "02", label: "專業人士" },
    { value: "03", label: "一般職員" },
    { value: "04", label: "約聘人員" },
    { value: "05", label: "學生/管家/無業" },
    { value: "06", label: "自雇者" },
  ]);

  //發證地點
  const issuingCityList = ref([
    { value: "09007000", label: "連江" },
    { value: "09020000", label: "金門" },
    { value: "10001000", label: "北縣" },
    { value: "10002000", label: "宜縣" },
    { value: "10003000", label: "桃縣" },
    { value: "10004000", label: "竹縣" },
    { value: "10005000", label: "苗縣" },
    { value: "10006000", label: "中縣" },
    { value: "10007000", label: "彰縣" },
    { value: "10008000", label: "投縣" },
    { value: "10009000", label: "雲縣" },
    { value: "10010000", label: "嘉縣" },
    { value: "10011000", label: "南縣" },
    { value: "10012000", label: "高縣" },
    { value: "10013000", label: "屏縣" },
    { value: "10014000", label: "東縣" },
    { value: "10015000", label: "花縣" },
    { value: "10016000", label: "澎縣" },
    { value: "10017000", label: "基市" },
    { value: "10018000", label: "竹市" },
    { value: "10020000", label: "嘉市" },
    { value: "63000000", label: "北市" },
    { value: "64000000", label: "高市" },
    { value: "65000000", label: "新北市" },
    { value: "66000000", label: "中市" },
    { value: "67000000", label: "南市" },
    { value: "68000000", label: "桃市" },
  ]);

  //出生地
  const birthPlaceList = ref([]);

  //國籍
  const nationalityList = ref([]);

  //行業別1層
  const industryLevelList1 = ref([
    { value: "00", label: "個人" },
    { value: "03", label: "政府機關" },
    { value: "04", label: "社會保險及退休基金" },
    { value: "05", label: "非營利團體" },
    { value: "07", label: "金融機構" },
    { value: "08", label: "產物保險" },
    { value: "09", label: "票券金融" },
    { value: "10", label: "證券金融公司" },
    { value: "11", label: "再保險公司" },
    { value: "12", label: "存款保險公司" },
    { value: "13", label: "國外" },
  ]);

  //行業別2層
  const industryLevelList2 = ref([
    { level: "00", value: "01", label: "工人", code: "6301" },
    { level: "00", value: "02", label: "農漁民", code: "6302" },
    { level: "00", value: "03", label: "教師", code: "6303" },
    { level: "00", value: "04", label: "獨資資本主", code: "6304" },
    { level: "00", value: "05", label: "合夥事業合夥人", code: "6305" },
    { level: "00", value: "06", label: "民營事業受雇人員", code: "6306" },
    { level: "00", value: "07", label: "公營事業受雇人員", code: "6307" },
    { level: "00", value: "08", label: "民意代表", code: "6308" },
    { level: "00", value: "09", label: "會計師", code: "6309" },
    { level: "00", value: "10", label: "律師", code: "6310" },
    { level: "00", value: "11", label: "醫師", code: "6311" },
    { level: "00", value: "12", label: "公務員", code: "6312" },
    { level: "00", value: "13", label: "建築師", code: "6313" },
    { level: "00", value: "14", label: "軍人", code: "6314" },
    { level: "00", value: "99", label: "其他", code: "6319" },
    { level: "03", value: "01", label: "中央政府", code: "0100" },
    { level: "03", value: "02", label: "地方政府", code: "0200" },
    {
      level: "07",
      value: "02",
      label: "外國銀行及大陸銀行在台分行",
      code: "0200",
    },
    { level: "07", value: "04", label: "信用合作社", code: "0400" },
    { level: "07", value: "05", label: "農漁會信用部", code: "0500" },
    { level: "07", value: "06", label: "郵政儲匯處(不含壽險處)", code: "0600" },
    {
      level: "07",
      value: "08",
      label: "人壽保險公司(含郵政儲匯處)",
      code: "0800",
    },
    { level: "07", value: "09", label: "本國銀行", code: "0900" },
    { level: "13", value: "01", label: "國外金融機構", code: "0100" },
    { level: "13", value: "02", label: "國外非金融機構", code: "0200" },
    {
      level: "13",
      value: "03",
      label: "國際證券業務分公司(OSU)",
      code: "0300",
    },
    {
      level: "13",
      value: "04",
      label: "國際保險業務分公司(OIU)",
      code: "0400",
    },
  ]);

  //行業類別
  const industryCategoryList = ref([]);

  //信用卡職業類別
  const creditCardJobcatList = ref([]);

  //國際區號
  const internationalCountryCodeList = ref([
    { value: "1", label: "+1", country: "美國/加拿大" },
    { value: "7", label: "+7", country: "俄羅斯" },
    { value: "20", label: "+20", country: "埃及" },
    { value: "27", label: "+27", country: "南非" },
    { value: "30", label: "+30", country: "希臘" },
    { value: "31", label: "+31", country: "荷蘭" },
    { value: "32", label: "+32", country: "比利時" },
    { value: "33", label: "+33", country: "法國" },
    { value: "34", label: "+34", country: "西班牙" },
    { value: "36", label: "+36", country: "匈牙利" },
    { value: "39", label: "+39", country: "義大利" },
    { value: "41", label: "+41", country: "瑞士" },
    { value: "43", label: "+43", country: "奧地利" },
    { value: "44", label: "+44", country: "英國" },
    { value: "15", label: "+15", country: "丹麥" },
    { value: "16", label: "+16", country: "瑞典" },
    { value: "47", label: "+47", country: "挪威" },
    { value: "48", label: "+48", country: "波蘭" },
    { value: "49", label: "+49", country: "德國" },
    { value: "52", label: "+52", country: "墨西哥" },
    { value: "54", label: "+54", country: "阿根廷" },
    { value: "55", label: "+55", country: "巴西" },
    { value: "56", label: "+56", country: "智利" },
    { value: "57", label: "+57", country: "哥倫比亞" },
    { value: "60", label: "+60", country: "馬來西亞" },
    { value: "61", label: "+61", country: "澳洲" },
    { value: "62", label: "+62", country: "印度尼西亞(印尼)" },
    { value: "63", label: "+63", country: "菲律賓" },
    { value: "64", label: "+64", country: "紐西蘭" },
    { value: "65", label: "+65", country: "新加坡" },
    { value: "66", label: "+66", country: "泰國" },
    { value: "81", label: "+81", country: "日本" },
    { value: "82", label: "+82", country: "南韓" },
    { value: "84", label: "+84", country: "越南" },
    { value: "86", label: "+86", country: "中國" },
    { value: "90", label: "+90", country: "土耳其" },
    { value: "91", label: "+91", country: "印度尼西亞(印尼)" },
    { value: "92", label: "+92", country: "巴基斯坦" },
    { value: "93", label: "+93", country: "阿富汗" },
    { value: "94", label: "+94", country: "斯里蘭卡" },
    { value: "95", label: "+95", country: "緬甸" },
    { value: "98", label: "+98", country: "伊朗" },
    { value: "230", label: "+230", country: "模里西斯" },
    { value: "231", label: "+231", country: "阿爾及利亞" },
    { value: "234", label: "+234", country: "奈及利亞" },
    { value: "254", label: "+254", country: "肯亞" },
    { value: "351", label: "+351", country: "葡萄牙" },
    { value: "353", label: "+353", country: "愛爾蘭" },
    { value: "354", label: "+354", country: "冰島" },
    { value: "358", label: "+358", country: "芬蘭" },
    { value: "377", label: "+377", country: "摩納哥" },
    { value: "502", label: "+502", country: "瓜地馬拉" },
    { value: "504", label: "+504", country: "宏都拉斯" },
    { value: "505", label: "+505", country: "尼加拉瓜" },
    { value: "506", label: "+506", country: "科斯大黎加" },
    { value: "598", label: "+598", country: "烏拉圭" },
    { value: "679", label: "+679", country: "斐濟" },
    { value: "852", label: "+852", country: "香港" },
    { value: "853", label: "+853", country: "澳門" },
    { value: "855", label: "+855", country: "柬埔寨" },
    { value: "886", label: "+886", country: "台灣" },
    { value: "960", label: "+960", country: "馬爾地夫" },
    { value: "977", label: "+977", country: "尼泊爾" },
  ]);

  //臺幣帳戶開戶目的
  const openAnAccountCodeList = ref([
    { value: "01", label: "儲蓄" },
    { value: "02", label: "薪資轉帳" },
    { value: "03", label: "證券" },
    { value: "04", label: "投資" },
    { value: "05", label: "資金調撥" },
    { value: "06", label: "貸款" },
    { value: "99", label: "其他" },
  ]);

  //外幣帳戶開戶目的
  const openAnForeignCurrencyAccountCodeList = ref([
    { value: "01", label: "儲蓄" },
    { value: "02", label: "薪資轉帳" },
    { value: "03", label: "證券" },
    { value: "04", label: "投資" },
    { value: "05", label: "資金調撥" },
    { value: "06", label: "貸款" },
    { value: "99", label: "其他" },
  ]);

  //存款資金來源
  const fundsCodeList = ref([
    { value: "01", label: "薪資/獎金" },
    { value: "02", label: "投資孳息/紅利" },
    { value: "03", label: "退休金" },
    { value: "04", label: "遺產/贈與" },
    { value: "05", label: "保險金所得/信託收入" },
    { value: "06", label: "出售物業/租金收入" },
    { value: "07", label: "營業收入/自營事業/執業所得" },
    { value: "08", label: "家人提供" },
    { value: "99", label: "其他" },
  ]);

  //資產財富來源
  const wealthCodeList = ref([
    { value: "01", label: "薪資" },
    { value: "02", label: "營業所得/執業所得" },
    { value: "03", label: "投資所得" },
    { value: "04", label: "投資孳息-股利/利息/租賃" },
    { value: "05", label: "出售不動產" },
    { value: "06", label: "出售動產(含有價證券)" },
    { value: "07", label: "保險金" },
    { value: "08", label: "退休金" },
    { value: "09", label: "繼承/贈與" },
    { value: "99", label: "其他" },
  ]);

  //每月預期交易金額
  const monthTransactionAmountCodeList = ref([
    { value: "01", label: "5萬元以下(含)" },
    { value: "02", label: "超過5萬元至20萬元(含)" },
    { value: "03", label: "超過20萬元至50萬元(含)" },
    { value: "04", label: "50萬元以上" },
  ]);

  //預期交易金額
  const transactionAmountCodeList = ref([
    { value: "01", label: "50萬元以下(含)" },
    { value: "02", label: "超過50萬元-300萬元(含)" },
    { value: "03", label: "超過300萬元-500萬元(含)" },
    { value: "04", label: "超過500萬元-1000萬元(含)" },
    { value: "05", label: "超過1000萬元-3000萬元(含)" },
    { value: "06", label: "超過3000萬元" },
  ]);

  //預期交易頻率
  const transactionFrequencyCodeList = ref([
    { value: "01", label: "30筆以下" },
    { value: "02", label: "31筆-50筆" },
    { value: "03", label: "51筆-100筆" },
    { value: "04", label: "101筆-500筆" },
    { value: "05", label: "501筆-1000筆" },
    { value: "06", label: "1001筆以上" },
  ]);

  /**
   *  { value: "bank1", label: "806", label_right: "元大銀行" },
    { value: "bank2", label: "004", label_right: "台灣銀行" },
    { value: "bank3", label: "005", label_right: "土地銀行" },
    { value: "bank4", label: "006", label_right: "合庫商銀" },
    { value: "bank5", label: "007", label_right: "第一銀行" },
    { value: "bank6", label: "008", label_right: "華南銀行" },
    { value: "bank7", label: "012", label_right: "台北富邦" },
    { value: "bank8", label: "013", label_right: "國泰世華" },
    { value: "bank9", label: "808", label_right: "玉山銀行" },
    { value: "bank10", label: "822", label_right: "中國信託" },
   */

  //銀行
  const bankList = ref([]);

  //縣市
  const cityList = ref([
    { value: "63000", label: "台北市" },
    { value: "64000", label: "高雄市" },
    { value: "65000", label: "新北市" },
    { value: "66000", label: "台中市" },
    { value: "67000", label: "台南市" },
    { value: "68000", label: "桃園市" },
    { value: "10004", label: "新竹縣" },
    { value: "10005", label: "苗栗縣" },
    { value: "10007", label: "彰化縣" },
    { value: "10008", label: "南投縣" },
    { value: "10009", label: "雲林縣" },
    { value: "10010", label: "嘉義縣" },
    { value: "10013", label: "屏東縣" },
    { value: "10002", label: "宜蘭縣" },
    { value: "10015", label: "花蓮縣" },
    { value: "10014", label: "台東縣" },
    { value: "10016", label: "澎湖縣" },
    { value: "10017", label: "基隆市" },
    { value: "10018", label: "新竹市" },
    { value: "10020", label: "嘉義市" },
    { value: "09007", label: "連江縣" },
    { value: "09020", label: "金門縣" },
  ]);

  //縣市
  const cityChList = ref([
    { value: "63000", label: "臺北市" },
    { value: "64000", label: "高雄市" },
    { value: "65000", label: "新北市" },
    { value: "66000", label: "臺中市" },
    { value: "67000", label: "臺南市" },
    { value: "68000", label: "桃園市" },
    { value: "10004", label: "新竹縣" },
    { value: "10005", label: "苗栗縣" },
    { value: "10007", label: "彰化縣" },
    { value: "10008", label: "南投縣" },
    { value: "10009", label: "雲林縣" },
    { value: "10010", label: "嘉義縣" },
    { value: "10013", label: "屏東縣" },
    { value: "10002", label: "宜蘭縣" },
    { value: "10015", label: "花蓮縣" },
    { value: "10014", label: "臺東縣" },
    { value: "10016", label: "澎湖縣" },
    { value: "10017", label: "基隆市" },
    { value: "10018", label: "新竹市" },
    { value: "10020", label: "嘉義市" },
    { value: "09007", label: "連江縣" },
    { value: "09020", label: "金門縣" },
  ]);

  //區
  const areaList = [
    {
      county: "63000",
      sections: [
        { label: "中正區", value: "100" },
        { label: "大同區", value: "103" },
        { label: "中山區", value: "104" },
        { label: "松山區", value: "105" },
        { label: "大安區", value: "106" },
        { label: "萬華區", value: "108" },
        { label: "信義區", value: "110" },
        { label: "士林區", value: "111" },
        { label: "北投區", value: "112" },
        { label: "內湖區", value: "114" },
        { label: "南港區", value: "115" },
        { label: "文山區", value: "116" },
      ],
    },
    {
      county: "10017",
      sections: [
        { label: "仁愛區", value: "200" },
        { label: "信義區", value: "201" },
        { label: "中正區", value: "202" },
        { label: "中山區", value: "203" },
        { label: "安樂區", value: "204" },
        { label: "暖暖區", value: "205" },
        { label: "七堵區", value: "206" },
      ],
    },
    {
      county: "65000",
      sections: [
        { label: "萬里區", value: "207" },
        { label: "金山區", value: "208" },
        { label: "板橋區", value: "220" },
        { label: "汐止區", value: "221" },
        { label: "深坑區", value: "222" },
        { label: "石碇區", value: "223" },
        { label: "瑞芳區", value: "224" },
        { label: "平溪區", value: "226" },
        { label: "雙溪區", value: "227" },
        { label: "貢寮區", value: "228" },
        { label: "新店區", value: "231" },
        { label: "坪林區", value: "232" },
        { label: "烏來區", value: "233" },
        { label: "永和區", value: "234" },
        { label: "中和區", value: "235" },
        { label: "土城區", value: "236" },
        { label: "三峽區", value: "237" },
        { label: "樹林區", value: "238" },
        { label: "鶯歌區", value: "239" },
        { label: "三重區", value: "241" },
        { label: "新莊區", value: "242" },
        { label: "泰山區", value: "243" },
        { label: "林口區", value: "244" },
        { label: "蘆洲區", value: "247" },
        { label: "五股區", value: "248" },
        { label: "八里區", value: "249" },
        { label: "淡水區", value: "251" },
        { label: "三芝區", value: "252" },
        { label: "石門區", value: "253" },
      ],
    },
    {
      county: "09007",
      sections: [
        { label: "南竿鄉", value: "209" },
        { label: "北竿鄉", value: "210" },
        { label: "莒光鄉", value: "211" },
        { label: "東引鄉", value: "212" },
      ],
    },
    {
      county: "10002",
      sections: [
        { label: "宜蘭市", value: "260" },
        { label: "頭城鎮", value: "261" },
        { label: "礁溪鄉", value: "262" },
        { label: "壯圍鄉", value: "263" },
        { label: "員山鄉", value: "264" },
        { label: "羅東鎮", value: "265" },
        { label: "三星鄉", value: "266" },
        { label: "大同鄉", value: "267" },
        { label: "五結鄉", value: "268" },
        { label: "冬山鄉", value: "269" },
        { label: "蘇澳鎮", value: "270" },
        { label: "南澳鄉", value: "272" },
        { label: "釣魚臺列嶼", value: "290" },
      ],
    },
    {
      county: "10018",
      sections: [
        { label: "東區", value: "300" },
        { label: "北區", value: "300" },
        { label: "香山區", value: "300" },
      ],
    },
    {
      county: "10004",
      sections: [
        { label: "竹北市", value: "302" },
        { label: "湖口鄉", value: "303" },
        { label: "新豐鄉", value: "304" },
        { label: "新埔鎮", value: "305" },
        { label: "關西鎮", value: "306" },
        { label: "芎林鄉", value: "307" },
        { label: "寶山鄉", value: "308" },
        { label: "竹東鎮", value: "310" },
        { label: "五峰鄉", value: "311" },
        { label: "橫山鄉", value: "312" },
        { label: "尖石鄉", value: "313" },
        { label: "北埔鄉", value: "314" },
        { label: "峨眉鄉", value: "315" },
      ],
    },
    {
      county: "68000",
      sections: [
        { label: "中壢區", value: "320" },
        { label: "平鎮區", value: "324" },
        { label: "龍潭區", value: "325" },
        { label: "楊梅區", value: "326" },
        { label: "新屋區", value: "327" },
        { label: "觀音區", value: "328" },
        { label: "桃園區", value: "330" },
        { label: "龜山區", value: "333" },
        { label: "八德區", value: "334" },
        { label: "大溪區", value: "335" },
        { label: "復興區", value: "336" },
        { label: "大園區", value: "337" },
        { label: "蘆竹區", value: "338" },
      ],
    },
    {
      county: "10005",
      sections: [
        { label: "竹南鎮", value: "350" },
        { label: "頭份市", value: "351" },
        { label: "三灣鄉", value: "352" },
        { label: "南庄鄉", value: "353" },
        { label: "獅潭鄉", value: "354" },
        { label: "後龍鎮", value: "356" },
        { label: "通霄鎮", value: "357" },
        { label: "苑裡鎮", value: "358" },
        { label: "苗栗市", value: "360" },
        { label: "造橋鄉", value: "361" },
        { label: "頭屋鄉", value: "362" },
        { label: "公館鄉", value: "363" },
        { label: "大湖鄉", value: "364" },
        { label: "泰安鄉", value: "365" },
        { label: "銅鑼鄉", value: "366" },
        { label: "三義鄉", value: "367" },
        { label: "西湖鄉", value: "368" },
        { label: "卓蘭鎮", value: "369" },
      ],
    },
    {
      county: "66000",
      sections: [
        { label: "中區", value: "400" },
        { label: "東區", value: "401" },
        { label: "南區", value: "402" },
        { label: "西區", value: "403" },
        { label: "北區", value: "404" },
        { label: "北屯區", value: "406" },
        { label: "西屯區", value: "407" },
        { label: "南屯區", value: "408" },
        { label: "太平區", value: "411" },
        { label: "大里區", value: "412" },
        { label: "霧峰區", value: "413" },
        { label: "烏日區", value: "414" },
        { label: "豐原區", value: "420" },
        { label: "后里區", value: "421" },
        { label: "石岡區", value: "422" },
        { label: "東勢區", value: "423" },
        { label: "和平區", value: "424" },
        { label: "新社區", value: "426" },
        { label: "潭子區", value: "427" },
        { label: "大雅區", value: "428" },
        { label: "神岡區", value: "429" },
        { label: "大肚區", value: "432" },
        { label: "沙鹿區", value: "433" },
        { label: "龍井區", value: "434" },
        { label: "梧棲區", value: "435" },
        { label: "清水區", value: "436" },
        { label: "大甲區", value: "437" },
        { label: "外埔區", value: "438" },
        { label: "大安區", value: "439" },
      ],
    },
    {
      county: "10007",
      sections: [
        { label: "彰化市", value: "500" },
        { label: "芬園鄉", value: "502" },
        { label: "花壇鄉", value: "503" },
        { label: "秀水鄉", value: "504" },
        { label: "鹿港鎮", value: "505" },
        { label: "福興鄉", value: "506" },
        { label: "線西鄉", value: "507" },
        { label: "和美鎮", value: "508" },
        { label: "伸港鄉", value: "509" },
        { label: "員林市", value: "510" },
        { label: "社頭鄉", value: "511" },
        { label: "永靖鄉", value: "512" },
        { label: "埔心鄉", value: "513" },
        { label: "溪湖鎮", value: "514" },
        { label: "大村鄉", value: "515" },
        { label: "埔鹽鄉", value: "516" },
        { label: "田中鎮", value: "520" },
        { label: "北斗鎮", value: "521" },
        { label: "田尾鄉", value: "522" },
        { label: "埤頭鄉", value: "523" },
        { label: "溪州鄉", value: "524" },
        { label: "竹塘鄉", value: "525" },
        { label: "二林鎮", value: "526" },
        { label: "大城鄉", value: "527" },
        { label: "芳苑鄉", value: "528" },
        { label: "二水鄉", value: "530" },
      ],
    },
    {
      county: "10008",
      sections: [
        { label: "南投市", value: "540" },
        { label: "中寮鄉", value: "541" },
        { label: "草屯鎮", value: "542" },
        { label: "國姓鄉", value: "544" },
        { label: "埔里鎮", value: "545" },
        { label: "仁愛鄉", value: "546" },
        { label: "名間鄉", value: "551" },
        { label: "集集鎮", value: "552" },
        { label: "水里鄉", value: "553" },
        { label: "魚池鄉", value: "555" },
        { label: "信義鄉", value: "556" },
        { label: "竹山鎮", value: "557" },
        { label: "鹿谷鄉", value: "558" },
      ],
    },
    {
      county: "10020",
      sections: [
        { label: "西區", value: "600" },
        { label: "東區", value: "600" },
      ],
    },
    {
      county: "10010",
      sections: [
        { label: "番路鄉", value: "602" },
        { label: "梅山鄉", value: "603" },
        { label: "竹崎鄉", value: "604" },
        { label: "阿里山鄉", value: "605" },
        { label: "中埔鄉", value: "606" },
        { label: "大埔鄉", value: "607" },
        { label: "水上鄉", value: "608" },
        { label: "鹿草鄉", value: "611" },
        { label: "太保市", value: "612" },
        { label: "朴子市", value: "613" },
        { label: "東石鄉", value: "614" },
        { label: "六腳鄉", value: "615" },
        { label: "新港鄉", value: "616" },
        { label: "民雄鄉", value: "621" },
        { label: "大林鎮", value: "622" },
        { label: "溪口鄉", value: "623" },
        { label: "義竹鄉", value: "624" },
        { label: "布袋鎮", value: "625" },
      ],
    },
    {
      county: "10009",
      sections: [
        { label: "斗南鎮", value: "630" },
        { label: "大埤鄉", value: "631" },
        { label: "虎尾鎮", value: "632" },
        { label: "土庫鎮", value: "633" },
        { label: "褒忠鄉", value: "634" },
        { label: "東勢鄉", value: "635" },
        { label: "臺西鄉", value: "636" },
        { label: "崙背鄉", value: "637" },
        { label: "麥寮鄉", value: "638" },
        { label: "斗六市", value: "640" },
        { label: "林內鄉", value: "643" },
        { label: "古坑鄉", value: "646" },
        { label: "莿桐鄉", value: "647" },
        { label: "西螺鎮", value: "648" },
        { label: "二崙鄉", value: "649" },
        { label: "北港鎮", value: "651" },
        { label: "水林鄉", value: "652" },
        { label: "口湖鄉", value: "653" },
        { label: "四湖鄉", value: "654" },
        { label: "元長鄉", value: "655" },
      ],
    },
    {
      county: "67000",
      sections: [
        { label: "中西區", value: "700" },
        { label: "東區", value: "701" },
        { label: "南區", value: "702" },
        { label: "北區", value: "704" },
        { label: "安平區", value: "708" },
        { label: "安南區", value: "709" },
        { label: "永康區", value: "710" },
        { label: "歸仁區", value: "711" },
        { label: "新化區", value: "712" },
        { label: "左鎮區", value: "713" },
        { label: "玉井區", value: "714" },
        { label: "楠西區", value: "715" },
        { label: "南化區", value: "716" },
        { label: "仁德區", value: "717" },
        { label: "關廟區", value: "718" },
        { label: "龍崎區", value: "719" },
        { label: "官田區", value: "720" },
        { label: "麻豆區", value: "721" },
        { label: "佳里區", value: "722" },
        { label: "西港區", value: "723" },
        { label: "七股區", value: "724" },
        { label: "將軍區", value: "725" },
        { label: "學甲區", value: "726" },
        { label: "北門區", value: "727" },
        { label: "新營區", value: "730" },
        { label: "後壁區", value: "731" },
        { label: "白河區", value: "732" },
        { label: "東山區", value: "733" },
        { label: "六甲區", value: "734" },
        { label: "下營區", value: "735" },
        { label: "柳營區", value: "736" },
        { label: "鹽水區", value: "737" },
        { label: "善化區", value: "741" },
        { label: "大內區", value: "742" },
        { label: "山上區", value: "743" },
        { label: "新市區", value: "744" },
        { label: "安定區", value: "745" },
      ],
    },
    {
      county: "64000",
      sections: [
        { label: "新興區", value: "800" },
        { label: "前金區", value: "801" },
        { label: "苓雅區", value: "802" },
        { label: "鹽埕區", value: "803" },
        { label: "鼓山區", value: "804" },
        { label: "旗津區", value: "805" },
        { label: "前鎮區", value: "806" },
        { label: "三民區", value: "807" },
        { label: "楠梓區", value: "811" },
        { label: "小港區", value: "812" },
        { label: "左營區", value: "813" },
        { label: "仁武區", value: "814" },
        { label: "大社區", value: "815" },
        { label: "東沙群島", value: "817" },
        { label: "南沙群島", value: "819" },
        { label: "岡山區", value: "820" },
        { label: "路竹區", value: "821" },
        { label: "阿蓮區", value: "822" },
        { label: "田寮區", value: "823" },
        { label: "燕巢區", value: "824" },
        { label: "橋頭區", value: "825" },
        { label: "梓官區", value: "826" },
        { label: "彌陀區", value: "827" },
        { label: "永安區", value: "828" },
        { label: "湖內區", value: "829" },
        { label: "鳳山區", value: "830" },
        { label: "大寮區", value: "831" },
        { label: "林園區", value: "832" },
        { label: "鳥松區", value: "833" },
        { label: "大樹區", value: "840" },
        { label: "旗山區", value: "842" },
        { label: "美濃區", value: "843" },
        { label: "六龜區", value: "844" },
        { label: "內門區", value: "845" },
        { label: "杉林區", value: "846" },
        { label: "甲仙區", value: "847" },
        { label: "桃源區", value: "848" },
        { label: "那瑪夏區", value: "849" },
        { label: "茂林區", value: "851" },
        { label: "茄萣區", value: "852" },
      ],
    },
    {
      county: "10016",
      sections: [
        { label: "馬公市", value: "880" },
        { label: "西嶼鄉", value: "881" },
        { label: "望安鄉", value: "882" },
        { label: "七美鄉", value: "883" },
        { label: "白沙鄉", value: "884" },
        { label: "湖西鄉", value: "885" },
      ],
    },
    {
      county: "09020",
      sections: [
        { label: "金沙鎮", value: "890" },
        { label: "金湖鎮", value: "891" },
        { label: "金寧鄉", value: "892" },
        { label: "金城鎮", value: "893" },
        { label: "烈嶼鄉", value: "894" },
        { label: "烏坵鄉", value: "896" },
      ],
    },
    {
      county: "10013",
      sections: [
        { label: "屏東市", value: "900" },
        { label: "三地門鄉", value: "901" },
        { label: "霧台鄉", value: "902" },
        { label: "瑪家鄉", value: "903" },
        { label: "九如鄉", value: "904" },
        { label: "里港鄉", value: "905" },
        { label: "高樹鄉", value: "906" },
        { label: "鹽埔鄉", value: "907" },
        { label: "長治鄉", value: "908" },
        { label: "麟洛鄉", value: "909" },
        { label: "竹田鄉", value: "911" },
        { label: "內埔鄉", value: "912" },
        { label: "萬丹鄉", value: "913" },
        { label: "潮州鎮", value: "920" },
        { label: "泰武鄉", value: "921" },
        { label: "來義鄉", value: "922" },
        { label: "萬巒鄉", value: "923" },
        { label: "崁頂鄉", value: "924" },
        { label: "新埤鄉", value: "925" },
        { label: "南州鄉", value: "926" },
        { label: "林邊鄉", value: "927" },
        { label: "東港鎮", value: "928" },
        { label: "琉球鄉", value: "929" },
        { label: "佳冬鄉", value: "931" },
        { label: "新園鄉", value: "932" },
        { label: "枋寮鄉", value: "940" },
        { label: "枋山鄉", value: "941" },
        { label: "春日鄉", value: "942" },
        { label: "獅子鄉", value: "943" },
        { label: "車城鄉", value: "944" },
        { label: "牡丹鄉", value: "945" },
        { label: "恆春鎮", value: "946" },
        { label: "滿州鄉", value: "947" },
      ],
    },
    {
      county: "10014",
      sections: [
        { label: "台東市", value: "950" },
        { label: "綠島鄉", value: "951" },
        { label: "蘭嶼鄉", value: "952" },
        { label: "延平鄉", value: "953" },
        { label: "卑南鄉", value: "954" },
        { label: "鹿野鄉", value: "955" },
        { label: "關山鎮", value: "956" },
        { label: "海端鄉", value: "957" },
        { label: "池上鄉", value: "958" },
        { label: "東河鄉", value: "959" },
        { label: "成功鎮", value: "961" },
        { label: "長濱鄉", value: "962" },
        { label: "太麻里鄉", value: "963" },
        { label: "金峰鄉", value: "964" },
        { label: "大武鄉", value: "965" },
        { label: "達仁鄉", value: "966" },
      ],
    },
    {
      county: "10015",
      sections: [
        { label: "花蓮市", value: "970" },
        { label: "新城鄉", value: "971" },
        { label: "秀林鄉", value: "972" },
        { label: "吉安鄉", value: "973" },
        { label: "壽豐鄉", value: "974" },
        { label: "鳳林鎮", value: "975" },
        { label: "光復鄉", value: "976" },
        { label: "豐濱鄉", value: "977" },
        { label: "瑞穗鄉", value: "978" },
        { label: "萬榮鄉", value: "979" },
        { label: "玉里鎮", value: "981" },
        { label: "卓溪鄉", value: "982" },
        { label: "富里鄉", value: "983" },
      ],
    },
  ];

  //里鄉鎮
  const localUnits = ref([
    { value: "neighborhood", label: "里" },
    { value: "township", label: "村" },
  ]);

  //學歷
  const educationList = ref([
    { value: "6", label: "博士" },
    { value: "7", label: "碩士" },
    { value: "2", label: "大學" },
    { value: "3", label: "專科" },
    { value: "4", label: "高中職" },
    { value: "5", label: "其他" },
  ]);

  //婚姻狀況
  const maritalList = ref([
    { value: "Y", label: "已婚" },
    { value: "N", label: "未婚" },
    { value: "O", label: "其他" },
  ]);

  //住宅狀況
  const houseList = ref([
    { value: "1", label: "自有無貸款" },
    { value: "2", label: "自有貸款屋" },
    { value: "3", label: "親友" },
    { value: "4", label: "租賃" },
    { value: "5", label: "其他" },
  ]);

  //聯絡或帳單寄送地址
  const contactList = ref([
    { value: "H", label: "同現居地址" },
    { value: "R", label: "同現戶籍地址" },
    { value: "E", label: "同公司地址" },
  ]);

  //卡片領取方式
  const deliveryList = ref([
    { value: "H", label: "同現居地址" },
    { value: "R", label: "同戶籍地址" },
    { value: "E", label: "同公司地址" },
    {
      value: "B",
      label: "親至元大銀行營業部領取",
      subLabel: "台北市大安區仁愛路三段157號",
    },
  ]);

  //卡片種類
  const creditCardList = ref([
    // {
    //   value: "card1",
    //   label: "鑽金智富卡",
    //   image: "creditCard.svg",
    //   name: "鑽金智富icash聯名卡",
    // },
    // {
    //   value: "card2",
    //   label: "鑽石智富卡",
    //   image: "creditCard.svg",
    //   name: "鑽石智富icash聯名卡",
    // },
  ]);

  /** 服務縣市
   *  { value: "1", label: "台北市" },
   *  { value: "2", label: "新北市" },
   */
  const serviceCityList = ref([]);

  /** 服務區
   *   { value: "bank1", label: "不指定" },
   *   { value: "bank2", label: "民生分行" },
   *   { value: "bank3", label: "東台北分行" },
   */
  const bankBranchList = ref([]);

  /** 服務地區
   *   { value: "1", cityId: "1", label: "中山區" },
   *   { value: "2", cityId: "2", label: "松山區" },
   */
  const serviceAreaList = ref([]);

  /** 分行名稱、地址
   *   { key: "radio1", name: "民生分行<br>台北市松山區民生東路4段52之1號" },
   *   { key: "radio2", name: "東台北分行<br>台北市松山區光復北路112號" },
   *   { key: "radio3", name: "民生三民分行<br>台北市松山區民生東路五段167之3號" },
   */
  const serviceAddressList = ref([]);

  //預約時間
  const reservationTimeList = ref([]);

  const digitalAccountRoutes = ref({
    0: "DataInput_0_digital",
    1: "DataInput_0_digital",
    2: "DataInput_0_digital",
    3: "DataInput_1_digital",
    4: "DataInput_2_digital",
    5: "DataInput_3_digital",
    6: "DataInput_4_digital",
    7: "DataInput_5_digital",
    8: "BookBank_digital",
    9: "BookBankResult_digital",
  });

  const preOpenAccountRoutes = ref({
    0: "AccountType_personal",
    1: "EKYCVerification_personal",
    2: "BasicInfoForm_personal",
    3: "ContactInfoForm_personal",
    5: "AccountPurposeForm_personal",
    6: "ServiceInfoForm_personal",
    7: "NetworkBankForm_personal",
    8: "DesignatedAccountForm_personal",
    9: "CreditCardInfoForm_personal",
    10: "AutoInstallmentSetting_personal",
    11: "ApplyCreditCardForm_personal",
  });

  const preOpenSalaryAccountRoutes = ref({
    0: "AccountType_salary",
    1: "EKYCVerification_salary",
    2: "BasicInfoForm_salary",
    3: "ContactInfoForm_salary",
    5: "AccountPurposeForm_salary",
    6: "ServiceInfoForm_salary",
    7: "NetworkBankForm_salary",
    8: "DesignatedAccountForm_salary",
    9: "CreditCardInfoForm_salary",
    10: "AutoInstallmentSetting_salary",
    11: "ApplyCreditCardForm_salary",
  });

  //雇用型態
  const employmentTypeList = ref([
    { value: "A", label: "受雇者" },
    { value: "B", label: "自雇主(含股東)" },
    { value: "C", label: "自由業(無業)" },
    { value: "D", label: "派遣/打工計時人員" },
  ]);

  //財力證明上傳方式
  const updateTypeList = ref([{ value: "A", label: "申請/使用金融憑證" }]);

  // Getter 方法

  // 民國年份列表
  const getYearList = () => {
    const currentYear = new Date().getFullYear() - 1911;
    return Array.from({ length: currentYear }, (_, i) => ({
      value: `${currentYear - i}`,
      label: `民國${currentYear - i}年`,
    }));
  };
  const getMonthList = () => monthList.value;
  const getIdCardStatusList = () => idCardStatusList.value;
  const getJobCategoriesList = () => jobCategoriesList.value;
  const getJobCategoryList = () => jobCategoryList.value;
  const getIssuingCityList = () => issuingCityList.value;
  const getDateDayList = (year, month) => {
    const daysInMonth = new Date(year, month, 0).getDate();
    return Array.from({ length: daysInMonth }, (_, i) => ({
      value: `${i + 1}`,
      label: `${i + 1}日`,
    }));
  };
  const getBirthPlaceList = () => birthPlaceList.value;
  const getNationalityList = () => nationalityList.value;
  const getIndustryLevelList1 = () => industryLevelList1.value;
  const getIndustryLevelList2 = (value) => {
    if (value) {
      let subIndustryLevelList = industryLevelList2.value.filter(
        (item) => item.level === value
      );
      return subIndustryLevelList;
    }
  };
  const getInternationalCountryCodeList = () =>
    internationalCountryCodeList.value;
  const getIndustryCategoryList = () => industryCategoryList.value;
  const getOpenAnAccountCodeList = () => openAnAccountCodeList.value;
  const getOpenAnForeignCurrencyAccountCodeList = () =>
    openAnForeignCurrencyAccountCodeList.value;
  const getFundsCodeList = () => fundsCodeList.value;
  const getWealthCodeList = () => wealthCodeList.value;
  const getTransactionAmountCodeList = () => transactionAmountCodeList.value;
  const getMonthTransactionAmountCodeList = () =>
    monthTransactionAmountCodeList.value;
  const getTransactionFrequencyCodeList = () =>
    transactionFrequencyCodeList.value;
  const getBankList = () => bankList.value;
  const getCityList = () => cityList.value;
  const getCityChList = () => cityChList.value;
  const getTownList = (value) => {
    if (value) {
      let townList = areaList.filter((item) => item.county === value);
      return townList[0]?.sections;
    }
  };
  const getLocalUnits = () => localUnits.value;
  const getEducationList = () => educationList.value;
  const getMaritalList = () => maritalList.value;
  const getHouseList = () => houseList.value;
  const getContactList = () => contactList.value;
  const getDeliveryList = () => deliveryList.value;
  const getCreditCardList = () => creditCardList.value;
  const getServiceCityList = () => serviceCityList.value;
  const getServiceAreaList = () => serviceAreaList.value;
  const getBankBranchList = () => bankBranchList.value;
  const getServiceAddressList = () => serviceAddressList.value;
  const getReservationTimeList = () => reservationTimeList.value;
  const getDigitalAccountRoutes = () => digitalAccountRoutes.value;
  const getPreOpenAccountRoutes = () => preOpenAccountRoutes.value;
  const getPreOpenSalaryAccountRoutes = () => preOpenSalaryAccountRoutes.value;
  const getEmploymentTypeList = () => employmentTypeList.value;
  const getUpdateTypeList = () => updateTypeList.value;
  const getCreditCardJobcatList = () => creditCardJobcatList.value;

  // Actions 方法
  const updateMonthList = (newOptions) => {
    monthList.value = newOptions;
  };

  const updateIdCardStatusList = (newStatusList) => {
    idCardStatusList.value = newStatusList;
  };

  const updateJobCategoriesList = (newCategories) => {
    //職業類別
    jobCategoriesList.value = newCategories;
  };

  const updateJobCategoryList = (newCategories) => {
    // 職務類別
    jobCategoryList.value = newCategories;
  };

  const updateIndustryCategoryList = (newVal) => {
    industryCategoryList.value = newVal;
  }; // 個人行業別

  const setBirthPlaceList = (payload) => {
    birthPlaceList.value = payload;
  };

  const setNationalityList = (payload) => {
    nationalityList.value = payload;
  };

  const setCreditCardJobcatList = (data) => {
    //信用卡職業類別
    creditCardJobcatList.value = data;
  };

  const setIssuingCityList = (idissuecity) => {
    idissuecity.sort((a, b) => Number(b.value) - Number(a.value));
    issuingCityList.value = idissuecity;
  };

  const setExpintransamt = (data) => {
    //預期交易金額
    transactionAmountCodeList.value = data;
  };

  const setAssetsfrom = (data) => {
    //資產財富來源
    wealthCodeList.value = data;
  };

  const setNewAmtfrom = (data) => {
    //存款資金來源
    fundsCodeList.value = data;
  };

  const setNewExptranstims = (data) => {
    //預期交易頻率
    transactionFrequencyCodeList.value = data;
  };

  const setOpenAnAccountCodeList = (data) => {
    //台幣開戶目的
    openAnAccountCodeList.value = data;
  };

  const setOpenAnForeignCurrencyAccountCodeList = (data) => {
    //外幣開戶目的
    openAnForeignCurrencyAccountCodeList.value = data;
  };

  const setServiceCityList = (data) => {
    //分行縣市
    serviceCityList.value = data;
  };

  const setServiceAreaList = (data) => {
    //分行地區
    serviceAreaList.value = data;
  };

  const setServiceAddressList = (data) => {
    //分行地址
    serviceAddressList.value = data;
  };

  const setReservationTimeList = (data) => {
    //預約時間
    reservationTimeList.value = data;
  };

  const setBankList = (data) => {
    //銀行
    bankList.value = data;
  };

  const setCreditCardList = (data) => {
    //卡片種類
    creditCardList.value = data;
  };

  const groupIndustryCode = (sector, subsector) => {
    // 重組行業別代碼
    // 行業別1層
    const group1 = industryLevelList1.value.find(
      (item) => item.value === sector?.value
    );
    // 行業別2層
    const group2 = industryLevelList2.value.find(
      (item) => item.value === subsector?.value
    );
    // 只有一階的group1
    const onlyLevelList = ["04", "05", "08", "09", "10", "11", "12"];

    // 值有缺漏回空字串
    if (
      !group1?.value ||
      (!group2?.code && !onlyLevelList.includes(group1?.value))
    )
      return "";

    return `${group1.value}${group2?.code ? group2.code : "0000"}`;
  };

  // 打 api 取得 bankList
  const getFetchBankList = async () => {
    if (bankList.value.length) return;
    try {
      const response = await bankService.bankList();

      if (response.status === 200 && response.body) {
        let arr = response.body.map((item) => {
          return {
            ...item,
            value: item.code,
            label: item.code,
            label_right: item.fullname,
          };
        });
        setBankList(arr);
      }
    } catch (error) {
      console.error("Error fetching date:", error);
    }
  };

  // 返回狀態、Getter 和 Actions
  return {
    areaCodeList,
    getUpdateTypeList,
    getEmploymentTypeList,
    getYearList,
    getMonthList,
    monthList,
    getDateDayList,
    getBirthPlaceList,
    birthPlaceList,
    getNationalityList,
    getIndustryLevelList1,
    getIndustryLevelList2,
    getIndustryCategoryList,
    industryCategoryList,
    getIdCardStatusList,
    idCardStatusList,
    getJobCategoriesList,
    jobCategoriesList,
    getJobCategoryList,
    jobCategoryList,
    getIssuingCityList,
    issuingCityList,
    getInternationalCountryCodeList,
    internationalCountryCodeList,
    getOpenAnAccountCodeList,
    openAnAccountCodeList,
    getOpenAnForeignCurrencyAccountCodeList,
    getFundsCodeList,
    fundsCodeList,
    getWealthCodeList,
    wealthCodeList,
    getTransactionAmountCodeList,
    transactionAmountCodeList,
    getMonthTransactionAmountCodeList,
    monthTransactionAmountCodeList,
    getTransactionFrequencyCodeList,
    transactionFrequencyCodeList,
    getBankList,
    bankList,
    getCityList,
    cityList,
    getCityChList,
    cityChList,
    getTownList,
    getLocalUnits,
    getEducationList,
    getMaritalList,
    getHouseList,
    getContactList,
    getDeliveryList,
    getCreditCardList,
    getServiceCityList,
    serviceCityList,
    getServiceAreaList,
    serviceAreaList,
    getServiceAddressList,
    serviceAddressList,
    getBankBranchList,
    bankBranchList,
    getReservationTimeList,
    reservationTimeList,
    getDigitalAccountRoutes,
    digitalAccountRoutes,
    creditCardJobcatList,
    getCreditCardJobcatList,
    setCreditCardJobcatList,
    getPreOpenAccountRoutes,
    getPreOpenSalaryAccountRoutes,
    setBirthPlaceList,
    setNationalityList,
    setIssuingCityList,
    setExpintransamt,
    setAssetsfrom,
    setNewAmtfrom,
    setNewExptranstims,
    setOpenAnAccountCodeList,
    setOpenAnForeignCurrencyAccountCodeList,
    updateJobCategoryList,
    updateIndustryCategoryList,
    setServiceCityList,
    setServiceAreaList,
    setServiceAddressList,
    setReservationTimeList,
    setBankList,
    setCreditCardList,
    updateMonthList,
    updateIdCardStatusList,
    updateJobCategoriesList,

    groupIndustryCode,
    getFetchBankList,
  };
});
