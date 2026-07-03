const cityAllWord =
  "台北市高雄市新北市台中市台南市桃園市新竹縣苗栗縣彰化縣南投縣雲林縣嘉義縣屏東縣宜蘭縣花蓮縣台東縣澎湖縣基隆市新竹市嘉義市連江縣金門縣";

const areaAllWord =
  "中正區大同區中山區松山區大安區萬華區信義區士林區北投區內湖區南港區文山區仁愛區信義區中正區中山區安樂區暖暖區七堵區萬里區金山區板橋區汐止區深坑區石碇區瑞芳區平溪區雙溪區貢寮區新店區坪林區烏來區永和區中和區土城區三峽區樹林區鶯歌區三重區新莊區泰山區林口區蘆洲區五股區八里區淡水區三芝區石門區南竿鄉北竿鄉莒光鄉東引鄉宜蘭市頭城鎮礁溪鄉壯圍鄉員山鄉羅東鎮三星鄉大同鄉五結鄉冬山鄉蘇澳鎮南澳鄉漁台東區北區香山區竹北市湖口鄉新豐鄉新埔鎮關西鎮芎林鄉寶山鄉竹東鎮五峰鄉橫山鄉尖石鄉北埔鄉峨眉鄉中壢區平鎮區龍潭區楊梅區新屋區觀音區桃園區龜山區八德區大溪區復興區大園區蘆竹區竹南鎮頭份市三灣鄉南庄鄉獅潭鄉後龍鎮通霄鎮苑裡鎮苗栗市造橋鄉頭屋鄉公館鄉大湖鄉泰安鄉銅鑼鄉三義鄉西湖鄉卓蘭鎮中區東區南區西區北區北屯區西屯區南屯區太平區大里區霧峰區烏日區豐原區后里區石岡區東勢區和平區新社區潭子區大雅區神岡區大肚區沙鹿區龍井區梧棲區清水區大甲區外埔區大安區彰化市芬園鄉花壇鄉秀水鄉鹿港鎮福興鄉線西鄉和美鎮伸港鄉員林市社頭鄉永靖鄉埔心鄉溪湖鎮大城鄉埔鹽鄉田中鎮北斗鎮田尾鄉埤頭鄉溪州鄉竹塘鄉二林鎮大村鄉芳苑鄉二水鄉南投市中寮鄉草屯鎮國姓鄉埔里鎮仁愛鄉名間鄉集集鎮水里鄉魚池鄉信義鄉竹山鎮鹿谷鄉西區東區番路鄉梅山鄉竹崎鄉阿里山鄉中埔鄉大埔鄉水上鄉鹿草鄉太保市朴子市東石鄉六腳鄉新港鄉民雄鄉大林鎮溪口鄉義竹鄉布袋鎮斗南鎮大埤鄉虎尾鎮土庫鎮褒忠鄉東勢鄉臺西鄉崙背鄉麥寮鄉斗六市林內鄉古坑鄉莿桐鄉西螺鎮二崙鄉北港鎮水林鄉口湖鄉四湖鄉元長鄉中西區東區南區北區安平區安南區永康區歸仁區新化區左鎮區玉井區楠西區南化區仁德區關廟區龍崎區官田區麻豆區佳里區西港區七股區將軍區學甲區北門區新營區後壁區白河區東山區六甲區下營區柳營區鹽水區善化區大內區山上區新市區安定區新興區前金區苓雅區鹽埕區鼓山區旗津區前鎮區三民區楠梓區小港區左營區仁武區大社區東沙群島南沙群鳥岡山區路竹區阿蓮區田寮區燕巢區橋頭區梓官區彌陀區永安區湖內區鳳山區大寮區林園區鳥松區大樹區旗山區美濃區六龜區內門區杉林區甲仙區桃源區那瑪夏區茂林區茄萣區馬公市西嶼鄉望安鄉七美鄉白沙鄉湖西鄉金沙鎮金湖鎮金寧鄉金城鎮烈嶼鄉烏坵鄉屏東市三地門鄉霧台鄉瑪家鄉九如鄉里港鄉高樹鄉鹽埔鄉長治鄉麟洛鄉竹田鄉內埔鄉萬丹鄉潮州鎮泰武鄉來義鄉萬巒鄉崁頂鄉新埤鄉南州鄉林邊鄉東港鎮琉球鄉佳冬鄉新園鄉枋寮鄉枋山鄉春日鄉獅子鄉車城鄉牡丹鄉恆春鎮滿州鄉台東市綠島鄉蘭嶼鄉延平鄉卑南鄉鹿野鄉關山鎮海端鄉池上鄉東河鄉成功鎮長濱鄉太麻里鄉金峰鄉大武鄉達仁鄉花蓮市新城鄉秀林鄉吉安鄉壽豐鄉鳳林鎮光復鄉豐濱鄉瑞穗鄉萬榮鄉玉里鎮卓溪鄉富里鄉";

//傳入多個地址變數將其組成一個完整地址
export function combineAddress(...addressParts) {
  const postalCodeRegex = /^\d{3}$/; //3位數字的郵遞區號
  let postalCode = ""; //郵遞區號
  let cityOrCounty = ""; //縣市
  let district = ""; //行政區
  let village = ""; //鄉鎮里<=傳入鄉鎮里的值中必需要有鄉鎮里此KEY WORD
  let neighborhood = ""; //鄰<=傳入鄰的值中必需要有鄰此KEY WORD
  let detail = ""; //詳細地址

  addressParts.forEach((part) => {
    if (typeof part === "undefined") {
      return;
    } else if (typeof part === "object") {
      part = part.label;
    }

    if (postalCodeRegex.test(part)) {
      postalCode = part;
    } else if (part.includes(cityAllWord) && part.length == 3) {
      cityOrCounty = part;
    } else if (part.includes(areaAllWord)) {
      district = part;
    } else if (
      part.includes("里") ||
      part.includes("鄉") ||
      part.includes("鎮")
    ) {
      village = part;
    } else if (part.includes("鄰")) {
      neighborhood = part;
    } else {
      detail = part;
    }
  });

  return [postalCode, cityOrCounty, district, village, neighborhood, detail]
    .filter(Boolean)
    .join(" ");
}

export function splitAddress(fullAddress) {
  const postalCodeRegex = /^\d{3}$/; //找3位數字的郵遞區號正規表達式
  let postalCode = ""; //郵遞區號
  let cityOrCounty = ""; //縣市
  let district = ""; //行政區
  let village = ""; //鄉鎮里
  let neighborhood = ""; //鄰
  let detail = ""; //詳細地址

  let addressArr = fullAddress.split(" ");
  addressArr.forEach((part) => {
    console.log(" part = ", part);
    if (postalCodeRegex.test(part)) {
      postalCode = part;
    } else if (part.includes(cityAllWord) && part.length == 3) {
      cityOrCounty = part;
    } else if (part.includes(areaAllWord)) {
      district = part;
    } else if (
      part.includes("里") ||
      part.includes("鄉") ||
      part.includes("鎮")
    ) {
      village = part;
    } else if (part.includes("鄰")) {
      neighborhood = part;
    } else {
      detail = part;
    }
  });
  let resultArr = [];
  resultArr["postalCode"] = postalCode;
  resultArr["cityOrCounty"] = cityOrCounty;
  resultArr["district"] = district;
  resultArr["village"] = village;
  resultArr["neighborhood"] = neighborhood;
  resultArr["detail"] = detail;
  return resultArr;
}

export function concatAddress(
  city,
  district,
  localUnitsName,
  localUnits,
  neighborhood,
  address
) {
  let allAddress = "";
  if (city) {
    allAddress += city;
  }
  if (district) {
    allAddress += district;
  }
  if (localUnitsName) {
    allAddress += localUnitsName;
  }
  if (localUnits) {
    allAddress += localUnits;
  }
  if (neighborhood) {
    allAddress += neighborhood + "鄰";
  }
  if (address) {
    allAddress += address;
  }
  return allAddress;
}
