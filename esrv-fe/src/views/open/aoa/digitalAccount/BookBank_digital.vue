<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">預約服務線上取號</div>
    </div>
    <div class="item-group-20">
      <div class="item-group-8">
        <Dropdown
          title="預約分行"
          placeholder="請選擇"
          :options="constantsStore.getServiceCityList()"
          v-model="bookBankInfo.city"
          @update:modelValue="updateDistrictList"
          :type="errors.city.type"
          :message="errors.city.message"
        />
        <Dropdown
          v-if="constantsStore.getServiceAreaList().length"
          placeholder="請選擇"
          :options="constantsStore.getServiceAreaList()"
          v-model="bookBankInfo.district"
          @update:modelValue="updateBankList"
          :type="errors.district.type"
          :message="errors.district.message"
          :emptyText="'無可選地區'"
        />
      </div>
      <template v-if="bookBankInfo.district">
        <div
          v-if="!constantsStore.getServiceAddressList().length"
          class="bank-null"
        >
          此地區無分行請換其他地區
        </div>
        <RadioButton
          v-else
          :options="constantsStore.getServiceAddressList()"
          :border="true"
          @update:selectedRadio="handleSelectedRadio"
          :showError="errors.bank.type === 'error'"
        />
      </template>

      <Dropdown
        v-if="showDate"
        title="預約日期"
        placeholder="請選擇"
        :options="showData.reservationDateList"
        v-model="bookBankInfo.date"
        :type="errors.date.type"
        :message="errors.date.message"
        @update:modelValue="updateReservationTimeList"
      />
      <Dropdown
        v-if="showTime"
        title="預約時間"
        placeholder="請選擇"
        :options="showData.reservationTimeList"
        v-model="bookBankInfo.time"
        :type="errors.time.type"
        :message="errors.time.message"
        @update:modelValue="updateReservationTime"
      />
      <FieldInput
        title="其它服務"
        placeholder="請輸入"
        v-model="bookBankInfo.other"
        maxLength="20"
        :type="errors.other.type"
        :message="errors.other.message"
        @input="validationOther('other')"
      />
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
import { ref, computed, onMounted, watch } from "vue";
import { useRouter } from "vue-router";

import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";
import { formatDateLabel, getNextDay } from "@/utils/dateUtils";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";
import Dropdown from "@/components/Dropdown.vue";
import RadioButton from "@/components/RadioButton.vue";
import FieldInput from "@/components/FieldInput.vue";
import aoaService from "@/apis/aoa.js";
import bankService from "@/apis/bank.js";

import { containsEmoji } from "@/utils/verificationUtils";
import { isArray } from "@/utils/helperUtils";
import { getSortedUniqueValue } from "@/utils/formatUtils";

// Pinia

const userInfoStore = useUserInfoStore();
const constantsStore = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();

const router = useRouter();

const userInfo = computed(() => userInfoStore.userInfo);
const bookBankInfo = computed(() => userInfoStore.bookBankInfo);
const { setBookBankInfo } = userInfoStore;

const showData = ref({
  reservationDateList: [],
  reservationTimeList: [],
  firstThreeDay: [],
  bankType: false,
});

const errors = ref({
  city: { type: "default", message: "" },
  district: { type: "default", message: "" },
  bank: { type: "default", message: "" },
  date: { type: "default", message: "" },
  time: { type: "default", message: "" },
  other: { type: "default", message: "" },
});

//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    { name: "city", field: bookBankInfo.value.city },
    { name: "district", field: bookBankInfo.value.district },
    { name: "bank", field: bookBankInfo.value.bank },
    { name: "date", field: bookBankInfo.value.date },
  ];

  if (bookBankInfo.value.city.label === "不指定") {
    requiredFields[1].field = true;
    requiredFields[2].field = true;
    bookBankInfo.value.district = "";
    bookBankInfo.value.bank = "";
  }

  if (
    showData.value.firstThreeDay.includes(bookBankInfo.value.date.value) &&
    showTime.value
  ) {
    requiredFields.push({
      name: "time",
      field: bookBankInfo.value.time,
    });
  } else {
    bookBankInfo.value.bookStartTime = "";
    bookBankInfo.value.bookEndTime = "";
  }

  upErrorType(requiredFields);

  return requiredFields.every(({ field }) => Boolean(field));
};

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      nullMessage(e.name);
    }
  });
};

watch(
  () => [bookBankInfo.value.city],
  () => validation("city")
);
watch(
  () => [bookBankInfo.value.district],
  () => validation("district")
);
watch(
  () => [bookBankInfo.value.bank],
  () => validation("bank")
);
watch(
  () => [bookBankInfo.value.date],
  () => validation("date")
);
watch(
  () => [bookBankInfo.value.time],
  () => validation("time")
);
watch(
  () => [bookBankInfo.value.other],
  () => validation("other")
);

const validation = (item) => {
  if (bookBankInfo.value[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";
    switch (item) {
      case "other":
        validationOther(item);
        break;
      case "date":
        if (
          !showData.value.firstThreeDay.includes(bookBankInfo.value.date.value)
        ) {
          errors.value.time.type = "default";
          errors.value.time.message = "";
        }
        break;
      default:
        break;
    }
  }
};

const nullMessage = (item) => {
  switch (item) {
    case "city":
      errors.value[item].message = "請選擇分行縣市";
      break;
    case "district":
      errors.value[item].message = "請選擇分行地區";
      break;
    case "bank":
      errors.value[item].message = "請選擇分行地址";
      break;
    case "date":
      errors.value[item].message = "請輸入預約日期";
      break;
    case "time":
      errors.value[item].message = "請選預約時間";
      break;
    default:
      break;
  }
};

const validationOther = (item) => {
  if (containsEmoji(bookBankInfo.value[item])) {
    errors.value[item].type = "error";
    errors.value[item].message = "請勿輸入表情符號";
  } else {
    errors.value[item].type = "default";
    errors.value[item].message = "";
  }
};

onMounted(async () => {
  await getBusinessDay();
  await cityDistrictWithBranch();
});

// 取得10個營業日下拉選單
const getBusinessDay = async () => {
  // 打 api 取值
  setGlobalLoading(true);
  try {
    const response = await aoaService.businessDay();
    if (response.body) {
      showData.value.reservationDateList = response.body.map((item) => {
        const label = formatDateLabel(item.date);
        return {
          value: item.date,
          label,
        };
      });
      const endDate =
        showData.value.reservationDateList[
          showData.value.reservationDateList.length - 1
        ];
      bookBankInfo.value.expireDueDate = getNextDay(endDate.value);
      showData.value.firstThreeDay = showData.value.reservationDateList
        .slice(0, 3)
        .map((item) => item.value);
    }
  } catch (error) {
    console.error("Error fetching date:", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 取區域列表(縣市/行政區) */
const cityDistrictWithBranch = async () => {
  // 清空欄位資料
  bookBankInfo.value.city = "";
  bookBankInfo.value.district = "";
  bookBankInfo.value.bank = "";
  showData.value.reservationTimeList = [];
  bookBankInfo.value.date = "";
  bookBankInfo.value.time = "";
  // 打 api 取值
  setGlobalLoading(true);
  try {
    const response = await bankService.cityDistrictWithBranch();

    let serviceCityList = [];

    serviceCityList = response.body.map((item) => ({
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
  } catch (error) {
    console.error("Error fetching date:", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 異動縣市，更新行政區清單 */
const updateDistrictList = async (item) => {
  // 資料清空
  bookBankInfo.value.district = "";
  bookBankInfo.value.bank = "";
  showData.value.reservationTimeList = [];
  bookBankInfo.value.time = "";
  bookBankInfo.value.date = "";

  const districtOptions = item
    ? item.districtData.map((item) => ({
        value: item.districtId,
        label: item.districtName,
      }))
    : [];
  let areaList = getSortedUniqueValue(districtOptions);

  const addressObj = await branchesByDistrictId(areaList);
  // 只保留有分行的行政區
  const areaListWithAddressList = areaList.reduce((acc, item) => {
    const addressList = addressObj[item.value] ?? [];
    if (addressList.length > 0) {
      acc.push({
        ...item,
        addressList,
      });
    }
    return acc;
  }, []);

  constantsStore.setServiceAreaList(areaListWithAddressList);
  constantsStore.setServiceAddressList([]);
};

/**
 * 根據選取的行政區代碼取得對應的營業據點清單
 * @param {Array<{ value: string }>} districtIdList - 使用者選取的行政區代碼陣列
 * @returns {Promise<Object>} - 回傳以 districtId 為 key 的營業據點物件
 */
const branchesByDistrictId = async (districtIdList) => {
  try {
    const request = {
      districtId: districtIdList.map(({ value }) => value),
    };

    const response = await bankService.branchesByDistrictId(request);

    // 用 zipCode當物件key，並整理裡面的 branches
    let addressObj = response.body.length
      ? response.body.reduce((obj, { districtId, branches }) => {
          obj[districtId] = branches.map(({ id, name, address, ...rest }) => {
            return {
              ...rest,
              id,
              address,
              key: id,
              name: `${name}<br>${address}`,
            };
          });
          return obj;
        }, {})
      : {};

    return addressObj;
  } catch (error) {
    console.error("Error fetching date:", error);
    return [];
  }
};

/** 異動行政區，更新分行清單 */
const updateBankList = (item) => {
  // 資料清空
  bookBankInfo.value.bank = "";
  showData.value.reservationTimeList = [];
  bookBankInfo.value.date = "";
  bookBankInfo.value.time = "";

  // 取得營業據點
  let addressList = item.addressList;
  constantsStore.setServiceAddressList(addressList);
};

// 如果有分行資料才顯示預約日期
const showDate = computed(
  () => !!bookBankInfo.value.bank || bookBankInfo.value.city.label === "不指定"
);

// 如果有預約日期且是前三天才顯示預約時間
const showTime = computed(
  () =>
    !!bookBankInfo.value.date &&
    showData.value.firstThreeDay.includes(bookBankInfo.value.date.value) &&
    showData.value.reservationTimeList.length > 0
);

const bookDateTime = computed(() => {
  const current = new Date();
  const year = current.getFullYear();
  const month = String(current.getMonth() + 1).padStart(2, "0");
  const day = String(current.getDate()).padStart(2, "0");
  const hours = String(current.getHours()).padStart(2, "0");
  const minutes = String(current.getMinutes()).padStart(2, "0");
  const seconds = String(current.getSeconds()).padStart(2, "0");
  return `${year}-${month}-${day} ${hours}${minutes}${seconds}`;
});

const handleSelectedRadio = (radio) => {
  // 資料清空
  showData.value.reservationTimeList = [];
  bookBankInfo.value.date = "";
  bookBankInfo.value.time = "";

  let param = {
    custId: userInfo.value.personalId,
    code: radio.code,
  };

  aoaService
    .bankService(param)
    .then((response) => {
      if (response.body) {
        let arr = response.body.records.map((item, index) => {
          return {
            ...item,
            value: index,
            label: item.bookStartTime + "~" + item.bookEndTime,
          };
        });

        constantsStore.setReservationTimeList(arr);
      }
    })
    .catch((error) => {
      console.error("Error fetching date:", error);
    });

  bookBankInfo.value.bank = radio;
};

const updateReservationTimeList = (item) => {
  bookBankInfo.value.time = "";
  bookBankInfo.value.bookStartTime = "";
  bookBankInfo.value.bookEndTime = "";
  console.log(constantsStore.getReservationTimeList());
  showData.value.reservationTimeList = constantsStore
    .getReservationTimeList()
    .filter((e) => e.bookDate === item.value && e.currCnt < e.maxCnt);
};

const updateReservationTime = (item) => {
  bookBankInfo.value.bookStartTime = item.bookStartTime;
  bookBankInfo.value.bookEndTime = item.bookEndTime;
};

//預約取號
const getBankBooking = () => {
  let param = {
    custId: userInfo.value.personalId,
    code: bookBankInfo.value.bank.code,
    serviceCode: "101",
    bookDate: bookBankInfo.value.date.value,
    bookStartTime: bookBankInfo.value.bookStartTime,
    bookEndTime: bookBankInfo.value.bookEndTime,
  };
  aoaService
    .bankBooking(param)
    .then((response) => {
      if (
        response.body &&
        response.status === 200 &&
        response.body.resCode === "0000"
      ) {
        setBookBankInfo({
          resCode: response.body.resCode,
          resMsg: response.body.resMsg,
          txnDateTime: response.body.txnDatetime,
          txnDate: bookDateTime.value.split(" ")[0],
          txnTime: bookDateTime.value.split(" ")[1],
          txSeq: response.body.txSeq,
          branchCode: response.body.branchCode,
          serviceCode: response.body.serviceCode,
          bookDateTime: response.body.bookDatetime,
          bookNum: response.body.bookNumber,
          txnResult: "S",
        });
      } else {
        setBookBankInfo({
          txnResult: "F",
        });
      }
      endProcess();
    })
    .catch((error) => {
      console.error("Error fetching date:", error);
    });
};

const goBack = () => {
  router.push({ name: "DataInput_5_digital" });
};

const nextStep = () => {
  if (validateInputs()) {
    if (
      showData.value.firstThreeDay.includes(bookBankInfo.value.date.value) &&
      showTime.value
    ) {
      getBankBooking();
    } else {
      setBookBankInfo({
        txnDate: bookDateTime.value.split(" ")[0],
        txnTime: bookDateTime.value.split(" ")[1],
        txnResult: "S",
      });
      endProcess();
    }
  }
};

const endProcess = () => {
  userInfoStore.setBookBankInfo(bookBankInfo.value);
  if (bookBankInfo.value.txnResult === "S") {
    aoaDataUpload("1");
  } else {
    aoaDataUpload("8");
  }
  router.push({ name: "BookBankResult_digital" });
};
</script>

<style scoped>
.content {
  text-align: left;
}
.warning {
  color: var(--highlight-color);
}

.bank-null {
  color: var(--error-color);
}
</style>
