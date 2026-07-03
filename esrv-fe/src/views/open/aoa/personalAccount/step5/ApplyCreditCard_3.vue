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
      <div class="item-group-20">
        <div class="item-group-16" v-if="pageInfo.cardOption">
          <div class="item-group">
            <div class="heading-h5">選擇卡片</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(0)"
            >
              修改
            </div>
          </div>
          <div class="item-group-8">
            <img :src="selectCardImageUrl" alt="card" class="image" />
            <div class="heading-h6">{{ pageInfo.cardOption.name }}</div>
          </div>
        </div>
        <div class="divider"></div>

        <div
          class="item-group-16"
          v-if="mod1List.includes(pageInfo.cardOption.mod1)"
        >
          <div class="item-group">
            <div class="heading-h5">自動分期設定</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(1, 'modify')"
            >
              修改
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">最低分期金額</div>
            <div class="paragraph-body1"></div>
            <div>NT$ {{ pageInfo.minInstallmentAmt }}</div>
          </div>
        </div>
        <div
          class="divider"
          v-if="mod1List.includes(pageInfo.cardOption.mod1)"
        ></div>

        <div class="item-group-16">
          <div class="item-group">
            <div class="heading-h5">申辦資訊</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(2, 'modify')"
            >
              修改
            </div>
          </div>
          <div class="item-group-20" v-if="pageInfo.cardOption">
            <div class="item-group" v-if="pageInfo.highestEducation">
              <div class="paragraph-body1-EN">最高學歷</div>
              <div class="paragraph-body1"></div>
              <div>{{ pageInfo.highestEducation.label }}</div>
            </div>
            <div class="item-group" v-if="pageInfo.graduationSchool">
              <div class="paragraph-body1-EN">畢業國小</div>
              <div class="paragraph-body1">
                {{ pageInfo.graduationSchool }}
              </div>
            </div>
            <div class="item-group" v-if="pageInfo.maritalStatus">
              <div class="paragraph-body1-EN">婚姻狀況</div>
              <div class="paragraph-body1">
                {{ pageInfo.maritalStatus.label }}
              </div>
            </div>
            <div class="item-group" v-if="pageInfo.houseStatus">
              <div class="paragraph-body1-EN">住宅狀況</div>
              <div class="paragraph-body1">
                {{ pageInfo.houseStatus.label }}
              </div>
            </div>
            <div class="item-group" v-if="pageInfo.industryType">
              <div class="paragraph-body1-EN">行業別</div>
              <div class="paragraph-body1">
                {{ pageInfo.industryType.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">職稱</div>
              <div class="paragraph-body1">{{ pageInfo.jobTitle }}</div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN" v-if="pageInfo.onboardingDate">
                到職日
              </div>
              <div class="paragraph-body1">
                {{ onboardingYM }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN" v-if="pageInfo.annualSalary">
                年收入金額
              </div>
              <div class="paragraph-body1">
                {{ pageInfo.annualSalary }} 萬元
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN" v-if="pageInfo.city">
                公司地址
              </div>
              <div class="paragraph-body1">
                {{ pageInfo.city.label }}{{ pageInfo.district.label
                }}{{ pageInfo.address }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">聯絡或帳單寄送地址</div>
              <div class="paragraph-body1">
                {{ pageInfo.contactType.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">卡片領取方式</div>
              <div class="paragraph-body1">
                {{ pageInfo.deliveryType.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">電子信箱</div>
              <div class="paragraph-body1">{{ pageInfo.email }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, inject, ref, onMounted } from "vue";
import zipcode from "@/utils/zipcodeUtils";
import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { toHalfWidth } from "@/utils/commonUtils";
import { useGlobalStore } from "@/stores/globalStore";
import { upJsonFormat } from "@/utils/commonUtils";
import apptService from "@/apis/appt.js";

const creditCard = require("@/assets/images/card/P125CSJ05.jpg");

const {
  getEducationList,
  getMaritalList,
  getHouseList,
  getContactList,
  getDeliveryList,
  getCreditCardJobcatList,
  setCreditCardJobcatList,
} = useConstantsStore();

// Pinia
const userInfoStore = useUserInfoStore();
const constantsStore = useConstantsStore();
const reservationUser = userInfoStore.reservationUser;

const { setCreditCardList } = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();

// inject
const goPrev = inject("goPrev", () => {});
const goNext = inject("goNext", () => {});
const goToStep = inject("goToStep", () => {});

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  cardName: "", //信用卡名
  cardId: "", //信用卡ID
  cardOption: "",
  minInstallmentAmt: "", //最低分期金額
  highestEducation: "", //最高學歷
  graduationSchool: "", //畢業國小
  maritalStatus: "", //婚姻狀況
  houseStatus: "", //住宅狀況
  industryType: "", //行業別
  creditCardJobCatLock: "", // 行業別鎖定(Y=鎖定)
  jobTitle: "", //職稱
  onboardingDate: "", //到職日
  annualSalary: "", //年收入金額
  city: "", //公司地址-城市
  district: "", //公司地址-區
  address: "", // 公司地址
  contactType: "", //聯絡或帳單寄送地址
  deliveryType: "", //卡片領取方式
  email: "", //電子信箱
  billCheckbox: [], //同意申請電子帳單，但不寄送實體帳單
  billSelectedOptions: [],
  hasYuantaCreditCard: false, //是否有信用卡
};

const pageInfo = reactive({
  ...initialPageInfo,
});

const selectedCard = ref(pageInfo.cardOption);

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
    const response = await apptService.nCardConfirm(payload);
    return response;
  } catch (error) {
    console.error("nCardConfirm error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    await apptService.nCardConfirmNext(payload);
    return true;
  } catch (error) {
    console.error("nCardConfirmNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const mod1List = [
  "CBM06P161",
  "CBM07P162",
  "CBM08P163",
  "CSV05P168",
  "PSV09P169",
];

const creditCardInfo = userInfoStore.creditCardInfo;

const selectCardImageUrl = computed(() => {
  if (!userInfoStore.creditCardInfo.cardOption.imageUrl) return "";
  return process.env.NODE_ENV === "development"
    ? creditCard
    : userInfoStore.creditCardInfo.cardOption.imageUrl;
});

const onboardingYM = ref("");

// --- lifecycle ---
onMounted(() => {
  if (creditCardInfo.onboardingDate) {
    onboardingYM.value = creditCardInfo.onboardingDate.replace("-", "/");
  }
});

// --- methods ---
/** 上一步 */
const goBack = () => {
  goPrev();
};

/** 下一步 預約服務線上取號 */
const nextStep = async () => {
  // 儲存頁面資料
  const success = await savePageData();
  if (!success) return;
  goNext(5);
};

const updateCreditCardData = (res) => {
  const creditCardMap = {
    // 最高學歷
    highestEducation: {
      listFn: () => getEducationList(),
      targetKey: "eduDegree",
    },
    // 婚姻狀況(Y:已婚,N:未婚,O:其他)
    maritalStatus: {
      listFn: () => getMaritalList(),
      targetKey: "marriage",
    },
    // //住宅狀況
    houseStatus: {
      listFn: () => getHouseList(),
      targetKey: "houseStatus",
    },
    // 行業別
    industryType: {
      listFn: () => getCreditCardJobcatList(),
      targetKey: "creditCardJobCat",
    },
    // 聯絡或帳單寄送地址(E:同公司地址,H:同現居地址,R:同戶籍地址)
    contactType: {
      listFn: () => getContactList(),
      targetKey: "sendBillAddr",
    },
    // 卡片領取方式(B:親至元大銀行承德分行領取,E:同公司地址,H:同現居地址,R:同戶籍地址)
    deliveryType: {
      listFn: () => getDeliveryList(),
      targetKey: "cardReceiveMethod",
    },
  };

  // 通訊資料
  const officeAddressData = zipcode(
    toHalfWidth(res.cardApplyInfo?.creditCardCorpAddr) ?? ""
  ).getCreditCardOfficeData();

  const method = (listFn, value) =>
    listFn()?.find((item) => item.value === value) || "";
  const creditCardData = {
    // cardChoose
    cardId: res.cardChoose?.creditCardId, ////信用卡產品別ID
    // cardAutoInst
    minInstallmentAmt: String(res.cardAutoInst?.minInstallmentAmt),
    // cardApplyInfo
    email: res?.emailVerify?.email ?? "",
    hasYuantaCreditCard: res.hasYuantaCreditCard,
    graduationSchool: res.cardApplyInfo?.primarySchool, //畢業國小
    industryType: getCreditCardJobcatList().find(
      (item) => item.value === res.corp?.creditCardJobCatDefault
    ), //職稱
    jobTitle: res.cardApplyInfo?.careerTitle,
    creditCardJobCatLock:
      res.corp?.applyCaseType === "1" ? "Y" : res.corp?.creditCardJobCatLock, //(7)	特殊專案：預設帶入薪轉後台行業別設定值，並依後台設定不可修改或僅預設顯示。
    onboardingDate: res.cardApplyInfo?.careerTime, //到職日
    annualSalary: res.cardApplyInfo?.annualIncomeW, //年收入金額(萬元)
    address: res.cardApplyInfo?.creditCardCorpAddr, //信用卡-公司地址
    checkbox: res.cardApplyInfo?.agreeCreditCardTerm1, // 同意申請電子帳單，但不寄送實體帳單
    ...Object.fromEntries(
      Object.entries(creditCardMap).map(([key, { listFn, targetKey }]) => [
        key,
        method(listFn, res.cardApplyInfo[targetKey]),
      ])
    ),
    ...officeAddressData,
  };

  return creditCardData;
};

/** 信用卡清單 */
const creditCardList = (creditCards) => {
  let arr = creditCards.map((item) => {
    return {
      ...item,
      value: item.id,
      label: item.cardName,
      // image: 'creditCard.svg',
      name: item.cardName,
      // keywordList: item.keyword.split(","),
      // descriptionList: item.description
      //   .replaceAll(" ", "")
      //   .split("<br/>‧"),
      // imageUrl: item.imageUrl,
      imageUrl: creditCard,
      descriptionList: item.description,
    };
  });
  setCreditCardList(arr);
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const res = response.body;

  setCreditCardJobcatList(
    upJsonFormat(res.optionMap.credit_card_jobcat, "key", "value")
  );

  const creditCardInfoData = updateCreditCardData(res);
  setPageInfo(creditCardInfoData);

  creditCardList(res.creditCards);

  pageInfo.cardOption = constantsStore
    .getCreditCardList()
    .find((item) => item.id === pageInfo.cardId);
  selectedCard.value = pageInfo.cardOption;

  if (pageInfo.onboardingDate) {
    onboardingYM.value = `${pageInfo.onboardingDate.slice(
      0,
      4
    )}/${pageInfo.onboardingDate.slice(5, 7)}`;
    pageInfo.onboardingDate = pageInfo.onboardingDate.slice(0, 7);
  }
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
.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.image {
  width: 215px;
}

.paragraph-body1 {
  color: var(--text-color);
}

.paragraph-body1-EN {
  color: var(--neutral-500-color);
}
</style>
