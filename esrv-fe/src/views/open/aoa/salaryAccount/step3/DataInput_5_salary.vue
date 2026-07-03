<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">確認資料</div>
      </div>

      <div class="heading-h5">
        請確認資料是否正確，若後續資料有異動，到分行臨櫃還可修改，毋須擔心！
      </div>

      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">個人資料</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goToStep(0, 'modify', true)"
          >
            修改
          </div>
        </div>

        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">中文姓名</div>
            <div class="paragraph-body1"></div>
            <div>{{ pageInfo.chineseName }}</div>
          </div>
          <div class="item-group" v-if="pageInfo.openAccountType === '1'">
            <div class="paragraph-body1-EN">英文姓名</div>
            <div class="paragraph-body1">{{ pageInfo.englishName }}</div>
          </div>

          <div class="item-group">
            <div class="paragraph-body1-EN">國籍</div>
            <div class="paragraph-body1">
              {{ pageInfo.countryName.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">出生地</div>
            <div class="paragraph-body1">
              {{ pageInfo.birthplace.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">行業別</div>
            <div class="paragraph-body1">{{ pageInfo.subSector.label }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">職業類別</div>
            <div class="paragraph-body1">
              {{ pageInfo.occupation.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">任職公司</div>
            <div class="paragraph-body1">{{ pageInfo.employer }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">職務類別</div>
            <div class="paragraph-body1">{{ pageInfo.jobType.label }}</div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">通訊資料</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goToStep(1, 'modify', true)"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">聯絡電話</div>
            <div class="paragraph-body1"></div>
            <div v-if="pageInfo.areaCode.value">
              {{
                getPhone(
                  pageInfo.areaCode,
                  pageInfo.telephone,
                  pageInfo.extensionNumber
                )
              }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">戶籍地址</div>
            <div class="paragraph-body1">
              {{ fullRegisteredAddress }}
            </div>
          </div>

          <div class="item-group">
            <div class="paragraph-body1-EN">通訊地址</div>
            <div class="paragraph-body1" v-if="pageInfo.mailingCity.label">
              {{ fullMailingAddress }}
            </div>
          </div>
          <div class="item-group" v-if="pageInfo.openAccountType === '1'">
            <div class="paragraph-body1-EN">英文通訊地址</div>
            <div class="paragraph-body1">
              {{
                pageInfo.engCity +
                pageInfo.engAddressLine1 +
                pageInfo.engAddressLine2
              }}
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">開戶目的</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goToStep(0, 'modify')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">臺幣帳戶開戶目的</div>
            <div class="paragraph-body1">
              {{ pageInfo.twAccountPurpose.label }}
            </div>
          </div>
          <div class="item-group" v-if="pageInfo.openAccountType === '1'">
            <div class="paragraph-body1-EN">外幣帳戶開戶目的</div>
            <div class="paragraph-body1">
              {{ pageInfo.forexAccountPurpose.label }}
            </div>
          </div>

          <div class="item-group">
            <div class="paragraph-body1-EN">存款資金來源</div>
            <div class="paragraph-body1">
              {{ pageInfo.wealthSource.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">資產財富來源</div>
            <div class="paragraph-body1">
              {{ pageInfo.fundsSourcePurpose.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">預期交易金額</div>
            <div class="paragraph-body1">
              {{ pageInfo.expectedTransactionAmount.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">預計交易頻率</div>
            <div class="paragraph-body1">
              {{ pageInfo.expectedTransactionFrequency.label }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="item-group-landscape">
      <Button outlined @click="goBack">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { reactive, inject, onMounted, computed } from "vue";
import { useGlobalStore } from "@/stores/globalStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { upJsonFormat } from "@/utils/commonUtils";
import { toHalfWidth } from "@/utils/commonUtils";
import zipcode from "@/utils/zipcodeUtils";

import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();

const {
  getNationalityList,
  getIndustryCategoryList,
  getJobCategoriesList,
  getJobCategoryList,
  getBirthPlaceList,
  updateIndustryCategoryList,
  updateJobCategoriesList,
  updateJobCategoryList,
  setNationalityList,
  setBirthPlaceList,
  getOpenAnAccountCodeList,
  getOpenAnForeignCurrencyAccountCodeList,
  getFundsCodeList,
  getWealthCodeList,
  getTransactionAmountCodeList,
  getTransactionFrequencyCodeList,
  areaCodeList,
  setNewExptranstims,
  setOpenAnAccountCodeList,
  setOpenAnForeignCurrencyAccountCodeList,
  setExpintransamt,
  setAssetsfrom,
  setNewAmtfrom,
} = useConstantsStore();

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});

// --- state ---
const { setGlobalLoading } = useGlobalStore();
const reservationUser = userInfoStore.reservationUser;

const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  //個人資料
  chineseName: "",
  englishName: "",
  countryName: "",
  birthplace: "",
  subSector: "", //行業別
  occupation: "", //職業類別
  jobType: "", //職務類別
  employer: "", //任職公司

  //通訊資料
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

  //開戶目的
  twAccountPurpose: "", //臺幣帳戶開戶目的
  forexAccountPurpose: "", //外幣帳戶開戶目的
  wealthSource: "", //存款資金來源
  fundsSourcePurpose: "", //資產財富來源
  expectedTransactionAmount: "", //預期交易金額
  expectedTransactionFrequency: "", //預期交易頻率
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
    const response = await apptService.sInfoConfirm(payload);
    return response;
  } catch (error) {
    console.error("sInfoConfirm error", error);
  } finally {
    setGlobalLoading(false);
  }
};

const fullRegisteredAddress = computed(() => {
  return (
    (pageInfo.registeredZipCode || "") +
    " " +
    (pageInfo.registeredCity.label || "") +
    (pageInfo.registeredDistrict?.label || "") +
    (pageInfo.registeredLocalUnitsName || "") +
    (pageInfo.registeredLocalUnits?.label || "") +
    (pageInfo.registeredNeighborhood || "") +
    (pageInfo.registeredNeighborhood ? "鄰" : "") +
    (pageInfo.registeredAddress || "")
  );
});

const fullMailingAddress = computed(() => {
  return (
    (pageInfo.mailingZipCode || "") +
    " " +
    (pageInfo.mailingCity.label || "") +
    (pageInfo.mailingDistrict?.label || "") +
    // (pageInfo.mailingLocalUnitsName || "") +
    // (pageInfo.mailingLocalUnits?.label || "") +
    // (pageInfo.mailingNeighborhood || "") +
    // (pageInfo.mailingNeighborhood ? "鄰" : "") +
    (pageInfo.mailingAddress || "")
  );
});

// --- methods ---
const getPhone = (areaCode, telephone, extensionNumber) => {
  let area = areaCode != "" ? "(" + areaCode.value + ")" : "";
  let phone = areaCode != "" ? telephone : "";
  let extension = extensionNumber ? "分機" + extensionNumber : "";
  return area + phone + extension;
};

/** 上一步 */
const goBack = () => {
  goPrev();
};

/** 下一步 */
const nextStep = () => {
  goNext(2);
};

// 轉換開戶目的 選單資料
const updateAccountPurposeData = (infoPurpose) => {
  const accountPurposeMap = {
    // 臺幣開戶目的
    twAccountPurpose: {
      listFn: () => getOpenAnAccountCodeList(),
      targetKey: "openAcTarget",
    },
    // 外幣開戶目的
    forexAccountPurpose: {
      listFn: () => getOpenAnForeignCurrencyAccountCodeList(),
      targetKey: "openFcTarget",
    },
    // 存款資金來源
    wealthSource: {
      listFn: () => getFundsCodeList(),
      targetKey: "amtFrom",
    },
    // 資產財富的來源
    fundsSourcePurpose: {
      listFn: () => getWealthCodeList(),
      targetKey: "assetsFrom",
    },
    // 預期交易金額
    expectedTransactionAmount: {
      listFn: () => getTransactionAmountCodeList(),
      targetKey: "expTransAmt",
    },
    // 預期交易頻率
    expectedTransactionFrequency: {
      listFn: () => getTransactionFrequencyCodeList(),
      targetKey: "expTransTimes",
    },
  };
  const method = (listFn, value) =>
    listFn()?.find((item) => item.value === value) || "";
  const accountPurposeData = {
    ...Object.fromEntries(
      Object.entries(accountPurposeMap).map(([key, { listFn, targetKey }]) => [
        key,
        method(listFn, infoPurpose[targetKey]),
      ])
    ),
  };
  accountPurposeData.twAccountPurpose = getOpenAnAccountCodeList().find(
    (item) => item.value === "2"
  );
  return accountPurposeData;
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { applyProject, infoPersonal, infoContact, infoPurpose, optionMap } =
    response.body;
  // 個人資料
  updateIndustryCategoryList(
    upJsonFormat(optionMap.industrycode_type, "key", "value")
  );
  updateJobCategoriesList(
    upJsonFormat(optionMap.industry_type, "key", "value")
  );
  updateJobCategoryList(upJsonFormat(optionMap.jobtitle, "key", "value"));
  setNationalityList(upJsonFormat(optionMap.national, "key", "value"));
  setBirthPlaceList(upJsonFormat(optionMap.idbirthplace, "key", "value"));

  //國籍
  const countryNameItem = getNationalityList().find(
    (item) => item.value === infoPersonal.nationality
  );
  //出生地
  const birthplaceItem = getBirthPlaceList().find(
    (item) => item.value === infoPersonal.birthPlace
  );
  //行業別
  const subSectorItem = getIndustryCategoryList().find(
    (item) => item.value === infoPersonal.industryCodeType
  );
  //職業類別
  const jobCatItem = getJobCategoriesList().find(
    (item) => item.value === infoPersonal.jobCat
  );
  //職務類別
  const jobTitleItem = getJobCategoryList().find(
    (item) => item.value === infoPersonal.jobTitle
  );
  const personalData = {
    chineseName: infoPersonal.userCName, //中文姓名
    englishName: infoPersonal.englishName, //英文姓名
    openAccountType: applyProject?.needOpenAccount,
    countryName: countryNameItem, //國籍
    birthplace: birthplaceItem, //出生地
    subSector: subSectorItem, //行業別
    occupation: jobCatItem, //職業類別
    jobType: jobTitleItem, //職務類別
    employer: infoPersonal.corpName, //任職公司
  };
  setPageInfo(personalData);

  // 通訊資料
  const registeredAddressData = zipcode(
    toHalfWidth(infoContact?.regAddr) ?? ""
  ).getUserInfoStoreContactData();
  const mailingAddressData = zipcode(
    toHalfWidth(infoContact?.contactAddr) ?? ""
  ).getUserInfoStoreContactMailingData();

  // 連絡電話(區碼)
  const areaCodeItem =
    areaCodeList.find((item) => item.value === infoContact?.ctPhoneH) || "";

  const pageInfo = {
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

  setPageInfo(pageInfo);

  // 開戶目的
  setNewExptranstims(upJsonFormat(optionMap.new_exptranstimes, "key", "value")); ////預期交易頻率
  setOpenAnAccountCodeList(
    upJsonFormat(optionMap.openactarget, "key", "value")
  ); //台幣開戶目的
  setOpenAnForeignCurrencyAccountCodeList(
    upJsonFormat(optionMap.openactaml, "key", "value") //外幣開戶目的
  );
  setExpintransamt(upJsonFormat(optionMap.expintransamt, "key", "value")); //預期交易金額
  setAssetsfrom(upJsonFormat(optionMap.assetsfrom, "key", "value")); //資產財富來源
  setNewAmtfrom(upJsonFormat(optionMap.new_amtfrom, "key", "value")); // 新版存款資金來源

  const accountPurposeUpdateData = updateAccountPurposeData(infoPurpose);
  setPageInfo(accountPurposeUpdateData);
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
.item-accountName {
  display: flex;
  align-items: center;
  background-color: #f6f7f8;
  padding: 2px 8px;
  width: 100%;
  height: 28px;
}

.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.paragraph-body1 {
  color: var(--text-color);
}

.paragraph-body1-EN {
  color: var(--neutral-500-color);
}
</style>
