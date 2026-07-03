<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">行銷推廣服務通知設定</div>
    </div>

    <div class="heading-h5">
      本人茲向貴行透過以下記載之設定，傳達或寄送貴行相關金融產品/服務/理財規劃及推廣等訊息予本人：
    </div>

    <div class="item-group-8">
      <div class="heading-h6">是否同意收到本行行銷推廣服務通知？</div>
      <div class="item-group-landscape">
        <ToggleGroup
          v-model="marketingInfo.isAccepted"
          type="single"
          :options="toggleGroupList"
        />
      </div>
    </div>

    <div class="heading-h6" style="color: var(--highlight-color)">
      本功能將同步開啟或關閉銀行及信用卡之行銷推廣服務，如需分別設定電話、簡訊、電子郵件或廣告信函，請電洽本行客服。
    </div>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button :disabled="!hasSelectedConsent" @click="nextStep(false)"
          >下一步</Button
        >
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useMarketingNotificationsStore } from "@/stores/other/marketingNotifications/marketingNotificationsStore";
import Button from "@/components/Button.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";
import userService from "@/apis/user.js";

const router = useRouter();
const { setGlobalLoading } = useGlobalStore();
const { showDialog } = useConfirmPopupStore();
const loginInfoStore = useLoginInfoStore();
const { resetAll: resetAllLoginInfo } = loginInfoStore;
const marketingNotificationsStore = useMarketingNotificationsStore();
const {
  setMarketingInfo,
  setResultData,
  resetAll: resetAllMarketingNotifications,
} = marketingNotificationsStore;
const loginInfo = computed(() => loginInfoStore.loginInfo);
const userInfo = computed(() => loginInfoStore.userInfo);
const marketingInfo = computed(() => marketingNotificationsStore.marketingInfo);
const hasSelectedConsent = computed(
  () => typeof marketingInfo.value.isAccepted === "boolean"
);

const toggleGroupList = [
  { value: true, label: "我同意" },
  { value: false, label: "我不同意" },
];

// 查是否接受行銷通知
const getMarketingConsent = async () => {
  setGlobalLoading(true);
  const request = {
    custId: userInfo.value.custId,
  };

  try {
    const response = await userService.getMarketingConsent(request);
    if (response.status === 200 && response.body) {
      const isTwdAccepted = response.body?.isTwdAccepted || "";
      const isCardAccepted = response.body?.isCardAccepted || "";
      const deriveIsAccepted = (twdAccepted, cardAccepted) => {
        if ([twdAccepted, cardAccepted].includes("Y")) return true;

        const isAllUnset = twdAccepted === "U" && cardAccepted === "U";
        const isUnsetAndNoData =
          (twdAccepted === "U" && cardAccepted === "D") ||
          (twdAccepted === "D" && cardAccepted === "U");

        if (isAllUnset || isUnsetAndNoData) return null;
        return false;
      };

      /*
       * 顯示邏輯
       * 若台幣或信用卡主機任一通路為開啟(Y)，前台顯示【我同意】
       * 若台幣與信用卡所有通路皆未開啟(N)，則顯示【我不同意】
       */
      setMarketingInfo({
        isAccepted: deriveIsAccepted(isTwdAccepted, isCardAccepted),
        isTwdAccepted,
        isCardAccepted,
      });
    }
  } catch (error) {
    console.error(error);
  } finally {
    setGlobalLoading(false);
  }
};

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

const goBack = () => {
  showDialog({
    title: "貼心提醒",
    content: "將會回到身分驗證頁，是否確認？",
    buttonText1: "取消",
    buttonText2: "確認",
    buttonAction1: () => {},
    buttonAction2: () => {
      resetAllLoginInfo();
      resetAllMarketingNotifications();
      router.push({ name: "MarketingNotifications" });
    },
  });
};

const nextStep = async (skipCloseConfirm = false) => {
  const shouldSkipCloseConfirm = skipCloseConfirm === true;
  if (!hasSelectedConsent.value) return;
  if (!marketingInfo.value.isAccepted && !shouldSkipCloseConfirm) {
    showDialog({
      title: "貼心提醒",
      content:
        "親愛的顧客溫馨提醒您，於完成關閉行銷推廣服務通知設定後，將無法再收到您個人的專屬優惠，本行經常不定期推出金融商品及相關優惠活動，您可隨時開啟行銷推廣服務通知，才不會錯過優惠訊息。<br>\
          為保障您的權益，本行仍會進行「重要權益通知」，例如:定型化契約修訂、防制詐騙宣導等資訊，本行仍會發送推播、簡訊或電子郵件給您。<br>\
          由於部分行銷業務已入相關排程內，未來10個工作天內，您仍有可能接到相關行銷訊息或聯繫，造成不便之處，尚祈見諒。<br>\
          倘台端仍有相關問題，歡迎多加利用智能客服即時問答服務、線上留言或24小時服務專線:02-2182-1988與本行聯繫。",
      cancelAble: false,
      buttonText1: "取消",
      buttonText2: "確認",
      buttonAction1: () => {},
      buttonAction2: () => {
        nextStep(true);
      },
    });
    return;
  }
  if ([2, 3].includes(loginInfo.value.loginType)) {
    await saveMarketingConsent();
    return router.push({ name: "MarketingNotifications_Result" });
  }
  if (userInfo.value.hasCif === "Y") {
    return router.push({ name: "MarketingNotifications_SettingOtp" });
  }
  // 無手機
  setResultData({ status: "3" });
  router.push({ name: "MarketingNotifications_Result" });
};

onMounted(async () => {
  setMarketingInfo({ isAccepted: null });
  await getMarketingConsent();
});
</script>

<style scoped></style>
