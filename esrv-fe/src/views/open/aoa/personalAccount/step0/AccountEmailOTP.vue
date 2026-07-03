<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">Email驗證</div>
    </div>
    <emailOTP
      v-model:email="pageInfo.email"
      :cust-id="pageInfo.custId"
      :phone-otp-id="pageInfo.phoneOtpId"
      :apply-case-no="pageInfo.applyCaseNo"
      case-type="APT"
      :msg-id="
        pageInfo.hasCif === 'Y'
          ? 'cifAccountOpenBookingPersonal'
          : 'accountOpenBookingPersonal'
      "
      @verified="handleEmailVerified"
    />
  </div>
</template>

<script setup>
import { reactive, onMounted, inject } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";
import { getNewDateTimeFormat } from "@/utils/dateUtils";

import apptService from "@/apis/appt.js";

// inject
const goNext = inject("goNext", () => {});

// Pinia
const { setGlobalLoading } = useGlobalStore();

const userInfoStore = useUserInfoStore();
const reservationUser = userInfoStore.reservationUser;

// --- States ---
// 頁面資料
const initialPageInfo = {
  hasCif: "",
  maskEmailAddr: "",
  email: "",
  applyCaseNo: reservationUser.applyCaseNo,
  phoneOtpId: reservationUser.phoneOtpId,
  custId: reservationUser.custId,
  birthday: reservationUser.birthday,
  foreigner: false,
};

// 頁面資料
const pageInfo = reactive({ ...initialPageInfo });

const setPageInfo = (newPageInfo) => {
  Object.assign(pageInfo, newPageInfo);
};

/** 取得email 頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.otpGetEmail(payload);
    return response;
  } catch (error) {
    console.error("otpGetEmail error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** email 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    email: pageInfo.hascif === "Y" ? pageInfo.maskEmailAddr : pageInfo.email,
    emailSuccessTime: getNewDateTimeFormat().replaceAll("/", "-"),
  };
  setGlobalLoading(true);
  try {
    await apptService.emailRecordTime(payload);
    return true;
  } catch (error) {
    console.error("emailRecordTime error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

/** Email OTP 驗證成功後的處理 */
const handleEmailVerified = async () => {
  // 儲存頁面資料
  const success = await savePageData();
  if (!success) return;
  //下一步
  goNext(3); // 選擇你想開的帳戶類型
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const data = {
    maskEmailAddr: response.body.maskEmailAddr,
    hasCif: response.body.oldCust,
  };
  setPageInfo(data);
};

// --- lifecycle ---
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();

  // 初始化頁面
  initPage(response);
});
</script>
