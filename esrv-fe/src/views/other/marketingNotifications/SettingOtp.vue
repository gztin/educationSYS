<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">手機驗證</div>
    </div>
    <phoneOTP
      :hasCif="userInfo.hasCif"
      :maskMobileNo="userInfo.maskMobileNo"
      v-model:mobileNo="userInfo.mobileNo"
      :custId="userInfo.custId"
      msg-id="marketingNotifications"
      @verified="handleVerified"
    />
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import userService from "@/apis/user";
import { useGlobalStore } from "@/stores/globalStore";
import { useMarketingNotificationsStore } from "@/stores/other/marketingNotifications/marketingNotificationsStore";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";

const router = useRouter();
const { setGlobalLoading } = useGlobalStore();
const loginInfoStore = useLoginInfoStore();
const marketingNotificationsStore = useMarketingNotificationsStore();
const { setResultData } = marketingNotificationsStore;
const userInfo = computed(() => loginInfoStore.userInfo);
const marketingInfo = computed(() => marketingNotificationsStore.marketingInfo);

// 更新是否接受行銷通知
const saveMarketingConsent = async () => {
  setGlobalLoading(true);
  const mapChannelAccepted = (channelValue) => {
    if (channelValue === "D") return "D";
    return marketingInfo.value.isAccepted ? "Y" : "N";
  };

  const request = {
    custId: userInfo.value.custId,
    isTwdAccepted: mapChannelAccepted(marketingInfo.value.isTwdAccepted),
    isCardAccepted: mapChannelAccepted(marketingInfo.value.isCardAccepted),
  };

  try {
    const response = await userService.saveMarketingConsent(request);
    if (response.status === 200 && response.body?.status === "OK") {
      if (marketingInfo.value.isAccepted) {
        setResultData({ status: "0" });
      } else {
        setResultData({ status: "1" });
      }
    } else {
      setResultData({ status: "2" });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

const handleVerified = async () => {
  await saveMarketingConsent();
  router.push({ name: "MarketingNotifications_Result" });
};
</script>
