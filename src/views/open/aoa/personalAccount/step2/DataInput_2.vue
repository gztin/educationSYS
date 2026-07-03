<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">通訊資料</div>
      </div>
      <div class="item-group-20">
        <!--聯絡電話(選填)start-->
        <div class="item-group-4">
          <div class="heading-h6">聯絡電話(選填)</div>
          <div class="item-group-landscape">
            <Dropdown
              class="two-chars-width"
              placeholder="區碼"
              v-model="pageInfo.areaCode"
              :options="areaCodeList"
              :type="errors.areaCode.type"
              :message="errors.areaCode.message"
              @update:modelValue="validatePhoneRelation"
            />
            <FieldInput
              title=""
              class="eight-chars-width"
              placeholder="電話號碼"
              v-model="pageInfo.telephone"
              inputmode="numeric"
              maxLength="8"
              :type="errors.telephone.type"
              :message="errors.telephone.message"
              @input="validationPhone('telephone')"
              @update:modelValue="validatePhoneRelation"
            />
            <FieldInput
              title=""
              class="four-chars-width"
              placeholder="分機"
              v-model="pageInfo.extensionNumber"
              inputmode="numeric"
              maxLength="5"
              :type="errors.extensionNumber.type"
              :message="errors.extensionNumber.message"
              @input="validationPhone('extensionNumber')"
              @update:modelValue="validatePhoneRelation"
            />
          </div>
        </div>
        <!--聯絡電話(選填)end-->

        <!--戶籍地址start-->
        <div>
          <div class="item-group-4">
            <div class="heading-h6">戶籍地址</div>
            <div class="paragraph-body1" style="color: var(--highlight-color)">
              需與身分證件地址一致
            </div>
          </div>

          <div class="item-group-8">
            <FieldInput
              title=""
              type="disabled"
              class="four-chars-width"
              placeholder="郵遞區號"
              message=""
              v-model="pageInfo.registeredZipCode"
            />
            <Dropdown
              placeholder="請選擇縣市"
              v-model="pageInfo.registeredCity"
              :options="getCityList()"
              :type="errors.registeredCity.type"
              :message="errors.registeredCity.message"
              @update:modelValue="updateRegisteredTownList"
            />
            <div class="item-group-landscape">
              <Dropdown
                placeholder="請選擇區域"
                v-model="pageInfo.registeredDistrict"
                :options="registeredTownList"
                :type="errors.registeredDistrict.type"
                :message="errors.registeredDistrict.message"
                @update:modelValue="updateRegisteredZipCode"
              />
            </div>
            <div class="d-flex align-center">
              <div class="item-group-landscape">
                <FieldInput
                  class="four-chars-width"
                  placeholder="請輸入"
                  maxLength="3"
                  v-model="pageInfo.registeredLocalUnitsName"
                  :type="errors.registeredLocalUnitsName.type"
                  :message="errors.registeredLocalUnitsName.message"
                />
                <Dropdown
                  class="four-chars-width"
                  placeholder="請選擇"
                  v-model="pageInfo.registeredLocalUnits"
                  :options="getLocalUnits()"
                  :type="errors.registeredLocalUnits.type"
                  :message="errors.registeredLocalUnits.message"
                />
                <FieldInput
                  class="four-chars-width"
                  placeholder="請輸入"
                  maxLength="3"
                  v-model="pageInfo.registeredNeighborhood"
                  :type="errors.registeredNeighborhood.type"
                  :message="errors.registeredNeighborhood.message"
                  @update:modelValue="formatRegisteredNeighborhood"
                />
              </div>
              <div>鄰</div>
            </div>
            <FieldInput
              title=""
              placeholder="請輸入詳細地址"
              maxLength="23"
              v-model="pageInfo.registeredAddress"
              :type="errors.registeredAddress.type"
              :message="errors.registeredAddress.message"
              @update:modelValue="formatRegisteredAddress"
            />
          </div>
        </div>
        <!--戶籍地址end-->

        <!--通訊地址start-->
        <div class="item-group-4">
          <div class="d-flex justify-space-between">
            <div class="heading-h6">通訊地址</div>
            <Checkbox
              :options="checkboxItems"
              v-model="pageInfo.mailingSamRegistered"
              @update:modelValue="handleSelectedCheckbox"
            />
          </div>
          <div class="paragraph-body1 highlight">
            若通訊地址與戶籍地址不同，對保當日請攜帶相關證明文件，例如帳單或信件等
          </div>
          <div class="item-group-8">
            <FieldInput
              class="four-chars-width"
              placeholder="郵遞區號"
              v-model="pageInfo.mailingZipCode"
              type="disabled"
              :message="errors.mailingZipCode.message"
            />
            <Dropdown
              placeholder="請選擇縣市"
              v-model="pageInfo.mailingCity"
              :options="getCityList()"
              :type="errors.mailingCity.type"
              :message="errors.mailingCity.message"
              @update:modelValue="updateMailingTownList"
            />
            <Dropdown
              placeholder="請選擇區域"
              v-model="pageInfo.mailingDistrict"
              :type="errors.mailingDistrict.type"
              :message="errors.mailingDistrict.message"
              :options="mailingTownList"
              @update:modelValue="updateMailingTownZipCode"
            />
            <FieldInput
              title=""
              maxLength="23"
              placeholder="請輸入通訊地址"
              v-model="pageInfo.mailingAddress"
              :type="errors.mailingAddress.type"
              :message="errors.mailingAddress.message"
              @update:modelValue="formatMailingAddress"
            />
          </div>
        </div>
        <!--通訊地址end-->
        <!--英文通訊地址start-->
        <div class="item-group-8" v-if="pageInfo.openAccountType === '1'">
          <div class="item-group-landscape">
            <div class="heading-h6">英文通訊地址</div>
            <a
              @click="goQueryEngAddress"
              style="margin-left: auto; color: #0000ee; cursor: pointer"
              >英文地址查詢</a
            >
          </div>
          <FieldInput
            title=""
            placeholder="請輸入樓層、門牌號碼、街道"
            :type="errors.engAddressLine1.type"
            :message="errors.engAddressLine1.message"
            v-model="pageInfo.engAddressLine1"
            maxLength="80"
            @update:modelValue="updateError(errors, 'engAddressLine1')"
          />
          <FieldInput
            title=""
            placeholder="請輸入區域、縣市"
            :type="errors.engAddressLine2.type"
            :message="errors.engAddressLine2.message"
            v-model="pageInfo.engAddressLine2"
            maxLength="35"
            @update:modelValue="updateError(errors, 'engAddressLine2')"
          />
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="pageType !== 'modify'">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
    <div class="item-group-16" v-else>
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">完成</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, nextTick, inject, watch } from "vue";
import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";
import { toFullWidth, toHalfWidth } from "@/utils/commonUtils";
import { formatNumber } from "@/utils/formatUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";
import {
  containsChinese,
  isOnlyChinese,
  isOnlyNumber,
  isOnlyChineseNumber,
  containsEmoji,
} from "@/utils/verificationUtils";
import zipcode from "@/utils/zipcodeUtils";
import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const reservationUser = userInfoStore.reservationUser;

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const pageType = inject("pageType");
const goToStep = inject("goToStep", () => {});

const { getCityList, getTownList, getLocalUnits, areaCodeList } =
  useConstantsStore();

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  openAccountType: "",  //開戶類別: 0 台幣/ 1  台幣+外幣
  countryCode: { value: "886", label: "+886", country: "台灣" }, //電話國碼
  areaCode: "", //電話區碼
  telephone: "", //市話號碼
  extensionNumber: "", //分機號碼

  registeredZipCode: "", //戶籍郵遞區號
  registeredCity: "", //戶籍城市
  registeredDistrict: "", //戶籍行政區
  registeredLocalUnitsName: "", //戶籍里鄉鎮名稱
  registeredLocalUnits: "", //戶籍里鄉鎮單位
  registeredNeighborhood: "", //戶籍鄰
  registeredAddress: "", //戶籍地址
  registeredFullAddress: "", //完整戶籍地址

  mailingSamRegistered: [], //和戶籍地址一樣資料
  mailingZipCode: "", //通訊郵遞區號
  mailingCity: "", //通訊城市
  mailingDistrict: "", //通訊行政區
  mailingLocalUnitsName: "", //通訊里鄉鎮名稱
  mailingLocalUnits: "", //通訊里鄉鎮單位
  mailingNeighborhood: "", //通訊鄰
  mailingAddress: "", //通訊地址
  mailingFullAddress: "", //完整通訊地址

  engZipCode: "", //英文郵遞區號
  engCity: "", //英文城市
  engAddressLine1: "", //英文地址1
  engAddressLine2: "", //英文地址2
  checkbox: [],
};

const pageInfo = reactive({
  ...initialPageInfo,
});

const setPageInfo = (newPageInfo) => {
  Object.assign(pageInfo, newPageInfo);
};

/** 取得頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.nInfoContact(payload);
    return response;
  } catch (error) {
    console.error("nInfoContact error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const fullRegisteredAddress =
    (pageInfo.registeredCity.label || "") +
    (pageInfo.registeredDistrict?.label || "") +
    (pageInfo.registeredLocalUnitsName || "") +
    (pageInfo.registeredLocalUnits?.label || "") +
    (pageInfo.registeredNeighborhood || "") +
    (pageInfo.registeredNeighborhood ? "鄰" : "") +
    (pageInfo.registeredAddress || "");
  const fullMailingAddress =
    (pageInfo.mailingCity.label || "") +
    (pageInfo.mailingDistrict?.label || "") +
    (pageInfo.mailingAddress || "");
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    ctPhoneH: pageInfo.areaCode.value ?? "", //電話區碼
    ctPhone: pageInfo.telephone ?? "", //電話號碼
    ctPhoneE: pageInfo.extensionNumber ?? "", //電話分機
    regAddrZip: pageInfo.registeredZipCode ?? "", //戶籍地址郵遞區號
    regAddr: fullRegisteredAddress ?? "", //戶籍地址戶籍地址
    sameRegAddr: pageInfo.mailingSamRegistered ? "Y" : "N", // 同戶籍地
    contactAddrZip: pageInfo.mailingZipCode ?? "", //通訊地址郵遞區號
    contactAddr: fullMailingAddress ?? "", //通訊地址
    contactAddrEnOther: pageInfo.engAddressLine1 ?? "", // 英文地址樓層門牌街道
    contactAddrEn: pageInfo.engAddressLine2 ?? "", //英文地址縣市
  };
  setGlobalLoading(true);
  try {
    await apptService.nInfoContactNext(payload);
    return true;
  } catch (error) {
    console.error("nInfoContactNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const isOnMounted = ref(false);
const checkboxItems = [
  {
    key: "sameAddr",
    text: "同戶籍地",
    disabled: false,
    error: false,
  },
];
const errors = reactive({
  areaCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePhoneRelation(),
  },
  telephone: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePhoneRelation(),
  },
  extensionNumber: {
    type: "default",
    message: "",
    valid: true,
    validator: () => validatePhoneRelation(),
  },
  registeredZipCode: {
    type: "default",
    message: "",
    valid: true,
    validator: () => true,
  },
  registeredCity: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.registeredCity) || "",
  },
  registeredDistrict: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.registeredDistrict) || "",
  },
  registeredLocalUnitsName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.registeredLocalUnitsName) || "",
      () => validationChinese("registeredLocalUnitsName") || "請輸入中文",
    ],
  },
  registeredLocalUnits: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.registeredLocalUnits) || "",
  },
  registeredNeighborhood: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.registeredNeighborhood) || "",
      () => validationNumber("registeredNeighborhood") || "請輸入數字",
    ],
  },
  registeredAddress: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.registeredAddress) || "請輸入戶籍地址",
      () => !validationAddress("registeredAddress") || "請輸入中文住址",
    ],
  },
  mailingZipCode: {
    type: "default",
    message: "",
    valid: true,
    validator: [() => !isEmpty(pageInfo.mailingZipCode) || "", () => true],
  },
  mailingCity: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.mailingCity) || "",
  },
  mailingDistrict: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.mailingDistrict) || "",
  },
  mailingAddress: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(pageInfo.mailingAddress) || "請輸入通訊地址",
      () => !validationAddress("mailingAddress") || "請輸入中文住址",
    ],
  },
  engAddressLine1: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        pageInfo.openAccountType === "0" ||
        !isEmpty(pageInfo.engAddressLine1) ||
        "請輸入英文樓層、門牌號碼、街道",
      () =>
        validationsEnglishAddress(pageInfo.engAddressLine1) ||
        "請輸入英文樓層、門牌號碼、街道",
    ],
  },
  engAddressLine2: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        pageInfo.openAccountType === "0" ||
        !isEmpty(pageInfo.engAddressLine2) ||
        "請輸入英文區域、縣市",
      () =>
        validationsEnglishAddress(pageInfo.engAddressLine1) ||
        "請輸入英文樓層、門牌號碼、街道",
    ],
  },
});

//英文地址驗證
const validationsEnglishAddress = (item) => {
  let bytes = new TextEncoder().encode(pageInfo[item]).length;
  if (containsChinese(pageInfo[item])) {
    errors[item].type = "error";
    errors[item].message = "請輸入英文住址";
    return false;
  }
  if (containsEmoji(pageInfo[item])) {
    errors[item].type = "error";
    errors[item].message = "不可輸入表情符號";
    return false;
  }
  switch (item) {
    case "engAddressLine1":
      if (bytes > 80) {
        errors[item].type = "error";
        errors[item].message = "不可超過輸入字數";
        return false;
      }
      return true;
    case "engAddressLine2":
      if (bytes > 35) {
        errors[item].type = "error";
        errors[item].message = "不可超過輸入字數";
        return false;
      }
      return true;
    default:
      return true;
  }
};

const validationPhone = (item) => {
  // 使用 formatNumber 直接過濾輸入，只保留數字
  if (pageInfo[item]) {
    const formattedValue = formatNumber(pageInfo[item]);
    // 如果格式化後的值與原值不同，更新值
    if (formattedValue !== pageInfo[item]) {
      pageInfo[item] = formattedValue;
    }
  }

  // 進行區碼和電話號碼的互相驗證
  validatePhoneRelation();
};

const validatePhoneRelation = () => {
  const { areaCode, telephone, extensionNumber } = pageInfo;

  const hasAreaCode = !!areaCode?.value;
  const hasTelephone = !!telephone;
  const hasExtension = !!extensionNumber;

  const setError = (field, type, message) => {
    errors[field].type = type;
    errors[field].message = message;
  };

  // 預設全部清除錯誤
  setError("areaCode", "default", "");
  setError("telephone", "default", "");
  setError("extensionNumber", "default", "");

  // 情況 1 & 2: 區碼 + 電話 或 區碼 + 電話 + 分機 → OK
  if (hasAreaCode && hasTelephone) return true;

  // 情況 3: 只有區碼
  if (hasAreaCode && !hasTelephone) {
    setError("telephone", "error", "請輸入電話號碼");
    return false;
  }

  // 情況 4: 只有電話號碼
  if (!hasAreaCode && hasTelephone) {
    setError("areaCode", "error", "請輸入區碼");
    return false;
  }

  // 情況 5: 只有分機
  if (!hasAreaCode && !hasTelephone && hasExtension) {
    setError("areaCode", "error", "請輸入區碼");
    setError("telephone", "error", "請輸入電話號碼");
    return false;
  }

  // 情況 6: 三個都沒填 → OK（已預設清除錯誤）
  return true;
};
const registeredTownList = ref([]);
const mailingTownList = ref([]);

const updateRegisteredTownList = (item) => {
  if (isOnMounted.value) {
    pageInfo.registeredZipCode = null;
    pageInfo.registeredDistrict = null;
  }
  registeredTownList.value = getTownList(item.value);
  handleRegisteredUpdate("registeredCity");
};

const updateRegisteredZipCode = (item) => {
  pageInfo.registeredZipCode = item.value;
  handleRegisteredUpdate("registeredDistrict");
};

const updateMailingTownZipCode = (item) => {
  pageInfo.mailingZipCode = item.value;
  updateError(errors, "mailingDistrict");
};

const updateMailingTownList = (item) => {
  if (isOnMounted.value) {
    pageInfo.mailingZipCode = null;
    pageInfo.mailingDistrict = null;
  }
  mailingTownList.value = getTownList(item.value);
  updateError(errors, "mailingCity");
};

const syncAddressFromRegistered = () => {
  pageInfo.mailingZipCode = pageInfo.registeredZipCode;
  //通訊城市
  pageInfo.mailingCity = pageInfo.registeredCity;
  //通訊行政區
  pageInfo.mailingDistrict = pageInfo.registeredDistrict;
  //通訊里鄉鎮名稱
  pageInfo.mailingLocalUnitsName = pageInfo.registeredLocalUnitsName;
  //通訊里鄉鎮單位
  pageInfo.mailingLocalUnits = pageInfo.registeredLocalUnits;
  //通訊鄰
  pageInfo.mailingNeighborhood = pageInfo.registeredNeighborhood;
  //通訊地址
  pageInfo.mailingAddress = pageInfo.registeredAddress;
  nextTick(() => {
    // 同戶籍地勾選時，disabled欄位
    errors.mailingZipCode.type = "disabled";
    errors.mailingCity.type = "disabled";
    errors.mailingDistrict.type = "disabled";
    errors.mailingAddress.type = "disabled";
  });
};

const handleRegisteredUpdate = (item) => {
  //如果有勾選，通訊地址一直都跟戶籍地址相通
  if (pageInfo.mailingSamRegistered.length) {
    syncAddressFromRegistered();
  }
  updateError(errors, item);
};

const handleSelectedCheckbox = (checkbox) => {
  //通訊地址和戶籍地址一樣
  if (checkbox[0]?.disabled !== undefined) {
    syncAddressFromRegistered();
  } else {
    pageInfo.mailingSamRegistered = [];
    errors.mailingZipCode.type = "default";
    errors.mailingCity.type = "default";
    errors.mailingDistrict.type = "default";
    errors.mailingAddress.type = "default";
  }
};

/** 上一步 */
const goBack = () => {
  goPrev();
};

// 鄰 轉全形字元
const formatRegisteredNeighborhood = () => {
  handleRegisteredUpdate("registeredNeighborhood"),
    setPageInfo({
      registeredNeighborhood: toFullWidth(pageInfo.registeredNeighborhood),
    });
};

// 戶籍地址 轉全形字元
const formatRegisteredAddress = () => {
  handleRegisteredUpdate("registeredAddress"),
    setPageInfo({
      registeredAddress: toFullWidth(pageInfo.registeredAddress),
    });
};

// 通訊地址 轉全形字元
const formatMailingAddress = () => {
  updateError(errors, "mailingAddress");
  setPageInfo({ mailingAddress: toFullWidth(pageInfo.mailingAddress) });
};

watch(
  () => [pageInfo.registeredLocalUnitsName],
  () => handleRegisteredUpdate("registeredLocalUnitsName")
);
watch(
  () => [pageInfo.registeredLocalUnits],
  () => handleRegisteredUpdate("registeredLocalUnits")
);

//中文地址驗證
const validationAddress = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return !isOnlyChineseNumber(halfStr);
};

//限中文驗證
const validationChinese = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return isOnlyChinese(halfStr);
};

//限數字驗證
const validationNumber = (item) => {
  const halfStr = toHalfWidth(pageInfo[item]);
  return isOnlyNumber(halfStr);
};

/** 進入郵政查詢網頁 */
const goQueryEngAddress = () => {
  const targetUrl = "https://www.post.gov.tw/post/internet/Postal/index.jsp"
  window.open(targetUrl, "_blank", "noopener,noreferrer");
}

const nextStep = async () => {
  console.log(errors)
  if (pageInfo.mailingSamRegistered.length) {
    syncAddressFromRegistered();
  }

  // 欄位驗證
  const formValid = validateInputs(errors);
  console.log('formValid', formValid)
  // 檢查電話號碼的關聯性
  validatePhoneRelation();

  if (formValid) {
    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;
    pageType.value === "modify" ? goToStep(1, "normal", true) : goNext(4);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { applyProject, infoContact } = response.body;
  const registeredAddressData = zipcode(
    toHalfWidth(infoContact?.regAddr) ?? ""
  ).getUserInfoStoreContactData();
  const mailingAddressData = zipcode(
    toHalfWidth(infoContact?.contactAddr) ?? ""
  ).getUserInfoStoreContactMailingData();

  // 連絡電話(區碼)
  const areaCodeItem =
    areaCodeList.find((item) => item.value === infoContact?.ctPhoneH) || "";

  const contactData = {
    openAccountType: applyProject.needOpenAccount,
    areaCode: areaCodeItem,
    telephone: infoContact?.ctPhone, // 連絡電話
    extensionNumber: infoContact?.ctPhoneE, // 連絡電話(分機)
    mailingSamRegistered:
      infoContact?.sameRegAddr === "Y"
        ? [
            {
              key: "sameAddr",
              text: "同戶籍地",
              disabled: false,
              error: false,
            },
          ]
        : [], // 同戶籍地
    engAddressLine1: infoContact?.contactAddrEnOther ?? "",
    engAddressLine2: infoContact?.contactAddrEn ?? "",
    ...registeredAddressData,
    ...mailingAddressData,
  };

  setPageInfo(contactData);

  if (pageInfo.registeredCity) {
    updateRegisteredTownList(pageInfo.registeredCity);
  }
  if (pageInfo.mailingCity) {
    updateMailingTownList(pageInfo.mailingCity);
  }
  if (pageInfo.registeredDistrict) {
    updateRegisteredZipCode(pageInfo.registeredDistrict);
  }
  if (pageInfo.mailingDistrict) {
    updateMailingTownZipCode(pageInfo.mailingDistrict);
  }
  // 若同戶籍地已勾選時，進入頁面預設disabled欄位
  if (pageInfo.mailingSamRegistered?.length === 1) {
    errors.mailingZipCode.type = "disabled";
    errors.mailingCity.type = "disabled";
    errors.mailingDistrict.type = "disabled";
    errors.mailingAddress.type = "disabled";
  }

  isOnMounted.value = true;
};

// --- lifecycle ---
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();

  // 初始化頁面
  initPage(response);
});
</script>

<style scoped>
.button {
  max-width: 100%;
}

.big-dot li::marker {
  font-size: 15px;
}

.eight-chars-width {
  width: 50%;
}

.four-chars-width {
  width: 31%;
  min-width: 90px;
}
.two-chars-width {
  width: 22%;
  min-width: 90px;
}

.font-weight-700 {
  font-weight: 700;
}
.heading-h4 {
  text-align: center;
}
.paragraph-body1-EN {
  text-align: left;
}
.paragraph-body1 {
  text-align: left;
}

.small-dot li::marker {
  font-size: 13px;
}
</style>
