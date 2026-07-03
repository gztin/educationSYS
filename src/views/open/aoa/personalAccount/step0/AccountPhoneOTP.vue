<template>
  <div class="item-group-24">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <phoneOTP
      :hasCif="pageInfo.hasCif"
      :maskMobileNo="pageInfo.maskMobileNo"
      v-model:mobileNo="pageInfo.mobileNo"
      v-model:phoneOtpId="pageInfo.phoneOtpId"
      :custId="pageInfo.custId"
      :msg-id="
        pageInfo.hasCif === 'Y'
          ? 'cifAccountOpenBookingPersonal'
          : 'accountOpenBookingPersonal'
      "
      @verified="handleVerified"
    />
  </div>
</template>

<script setup>
import { reactive, onMounted, inject } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";
import { getNewDateTimeFormat } from "@/utils/dateUtils";

import apptService from "@/apis/appt.js";

// Pinia
const { setGlobalLoading } = useGlobalStore();

const userInfoStore = useUserInfoStore();
const reservationUser = userInfoStore.reservationUser;

const { setReservationUser } = userInfoStore;

// inject
const goNext = inject("goNext", () => {});

// --- States ---
// 頁面資料
const initialPageInfo = {
  hasCif: "N",
  maskMobileNo: "",
  mobileNo: "",
  phoneOtpId: "",
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
};

// 頁面資料
const pageInfo = reactive({ ...initialPageInfo });

const setPageInfo = (newPageInfo) => {
  Object.assign(pageInfo, newPageInfo);
};

/** 取得OTP 頁面所需資料資料 */
const getPageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
  };
  setGlobalLoading(true);
  try {
    const response = await apptService.otpGetMobile(payload);
    return response;
  } catch (error) {
    console.error("otpGetMobile error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** email 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    mobileNo:
      pageInfo.hascif === "Y" ? pageInfo.maskMobileNo : pageInfo.mobileNo,
    mobileNoSuccessTime: getNewDateTimeFormat().replaceAll("/", "-"),
  };
  setGlobalLoading(true);
  try {
    await apptService.mobileRecordTime(payload);
    return true;
  } catch (error) {
    console.error("mobileRecordTime error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

/** Phone OTP 驗證成功後的處理 */
const handleVerified = async () => {
  setReservationUser({
    phoneOtpId: pageInfo.phoneOtpId,
  });
  // 儲存頁面資料
  const success = await savePageData();
  if (!success) return;
  //下一步
  goNext(2); //進email驗證
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  if (response.body.oldCust === "Y") {
    // 有客戶資料
    setPageInfo({
      maskMobileNo: response.body.maskMobileNo,
      mobileNo: response.body.maskMobileNo,
      hasCif: response.body.oldCust,
    });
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
