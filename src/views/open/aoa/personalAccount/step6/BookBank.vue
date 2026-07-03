<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">開戶分行預約</div>
      </div>
      <div class="item-group-20">
        <div class="item-group-8">
          <Dropdown
            title="預約分行"
            placeholder="請選擇"
            :options="formatServiceCityList"
            v-model="pageInfo.city"
            @update:modelValue="updateDistrictList"
            :type="errors.city.type"
            :message="errors.city.message"
          />
          <Dropdown
            v-if="showAreaList"
            placeholder="請選擇"
            :options="constantsStore.getServiceAreaList()"
            v-model="pageInfo.district"
            @update:modelValue="updateBankList"
            :type="errors.district.type"
            :message="errors.district.message"
            :emptyText="'無可選地區'"
          />
        </div>
        <RadioButton
          v-if="getServiceAddressList().length > 0"
          :options="getServiceAddressList()"
          :border="true"
          @update:selectedRadio="handleSelectedRadio"
          :showError="errors.bank.type === 'error'"
        />
        <FieldInput
          title="其它服務"
          placeholder="請輸入"
          v-model="pageInfo.remark"
          maxLength="20"
        />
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
import { reactive, computed, onMounted, nextTick, inject } from "vue";

import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";

import { isArray } from "@/utils/helperUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";

import apptService from "@/apis/appt.js";
// import aoaService from "@/apis/aoa.js";
// import bankService from "@/apis/bank.js";

// Pinia
const userInfoStore = useUserInfoStore();
const reservationUser = userInfoStore.reservationUser;
const confirmPopupStore = useConfirmPopupStore();
const constantsStore = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();

const { getServiceAddressList } = useConstantsStore();

// inject
const goNext = inject("goNext", () => {});
const prevStep4 = inject("prevStep4", () => {});
const prevStep5 = inject("prevStep5", () => {});

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  city: "",
  district: "",
  bank: "",
  remark: "",
  cityDatas: [],
  branchDatas: [],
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
    const response = await apptService.nApptBranch(payload);
    return response;
  } catch (error) {
    console.error("nApptBranch error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    branchnumber: pageInfo.bank.code,
    branchName: pageInfo.bank.branchName,
    branchAddr: pageInfo.bank.address,
    remark: pageInfo.remark,
  };

  setGlobalLoading(true);
  try {
    await apptService.nApptBranchNext(payload);
    return true;
  } catch (error) {
    console.error("nApptBranchNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

//#region 表單驗證
const errors = reactive({
  city: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.city) || "請選擇分行縣市",
  },
  district: {
    type: "default",
    message: "",
    valid: true,
    validator: () =>
      !showAreaList.value || !isEmpty(pageInfo.district) || "請選擇分行地區",
  },
  bank: {
    type: "default",
    message: "",
    valid: true,
    validator: () => !isEmpty(pageInfo.bank) || "請選擇分行地址",
  },
  other: {
    type: "default",
    message: "",
    valid: true,
    validator: () => true,
  },
});
//#endRegion 表單驗證

const formatServiceCityList = computed(() => {
  const list = constantsStore.getServiceCityList() || [];
  return [{ value: "0", label: "不指定分行" }, ...list];
});

const showAreaList = computed(() =>
  pageInfo.city.value === "0" || pageInfo.city === "" ? false : true
);

const handleSelectedRadio = async (radio) => {
  if (radio) {
    pageInfo.bank = radio;
  }
};

//#endregion

//#region -------- 選擇分行 --------

/**
 * 移除重複的 city 並依照 value 排序
 * @param {Array<{value: number}>} cityList - 原始城市清單
 * @returns {Array<{value: number}>} - 去重並排序後的清單
 */
const getSortedUniqueValue = (arrList) => {
  return arrList
    .reduce((acc, cur) => {
      if (!acc.some((item) => item.value === cur.value)) {
        acc.push(cur);
      }
      return acc;
    }, [])
    .sort((a, b) => a.value - b.value);
};

/** 異動縣市，更新行政區清單 */
const updateDistrictList = (item) => {
  if (!item) return;
  pageInfo.district = "";
  pageInfo.bank = "";

  if (item.districtData) {
    const regionOptions = item.districtData.map((item) => ({
      value: item.districtId,
      label: item.districtName,
    }));
    let areaList = item ? getSortedUniqueValue(regionOptions) : [];
    constantsStore.setServiceAreaList(areaList);
  } else {
    constantsStore.setServiceAreaList([]);
  }
  constantsStore.setServiceAddressList([]);
  updateError(errors, "city");
};

/** 異動行政區，更新分行清單 */
const updateBankList = async (item) => {
  setGlobalLoading(true);
  // 取得營業據點
  // let addressList = await getBranchesByDistrictId(item.value);
  let addressObj = pageInfo.branchDatas.find(
    (data) => data.districtId === item.value
  );

  let addressList = addressObj.branches.map((item) => {
    return {
      ...item,
      key: item.id,
      name: item.name + "<br>" + item.address,
      branchName: item.name,
    };
  });

  try {
    if (addressList?.length) {
      constantsStore.setServiceAddressList(addressList);
    } else {
      confirmPopupStore.showDialog({
        title: "",
        content: "未取得該區分行資料。",
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
    }
  } catch (error) {
    console.log(error);
  } finally {
    setGlobalLoading(false);
  }
  updateError(errors, "district");
};

/** 上一步 */
const goBack = () => {
  if (userInfoStore.accountType.applyCreditCard) {
    prevStep5(3);
  } else {
    prevStep4(3);
  }
};

/** 下一步 */
const nextStep = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    const success = await savePageData();
    if (!success) return;
    goNext(1);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { cityDatas, branchDatas } = response.body;
  const bankData = {
    cityDatas: cityDatas,
    branchDatas: branchDatas,
  };
  setPageInfo(bankData);

  // 區域列表(縣市/行政區)
  let serviceCityList = [];
  serviceCityList = pageInfo.cityDatas.map((item) => ({
    value: item.cityId,
    label: item.cityName,
    districtData: item.districtData,
  }));

  if (isArray(serviceCityList) && serviceCityList.length) {
    // 移除重複 cityId 並重新排序
    serviceCityList = getSortedUniqueValue(serviceCityList);
  }
  constantsStore.setServiceCityList(serviceCityList);
  constantsStore.setServiceAreaList([]);
  constantsStore.setServiceAddressList([]);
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
.content {
  text-align: left;
}

.warning {
  color: var(--highlight-color);
}
</style>
