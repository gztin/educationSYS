<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">財力證明</div>
    </div>

    <template v-if="isC3TargetOpen">
      <div class="heading-h5">
        本行將依您同意之「資料共享同意書」，以您於元大證券所開立證券交易帳戶已完成交割之最新「台股現股」庫存資料等金融往來資料作為財力證明。
      </div>
      <div class="heading-h5 color-blue">
        <ul>
          <li>
            當您申辦本貸款時，若股票庫存不足認列您所需的申貸額度，建議您申請金融憑證(財力證明)，以利後續申請順利進行。
          </li>
          <li>您的裝置若為安卓系統，請使用Chrome、Firefox、Safari申請。</li>
        </ul>
      </div>
      <div class="divider"></div>

      <div class="item-group-8">
        <div class="heading-h6">需要增加其他財力證明文件嗎？</div>
        <div class="item-group-landscape">
          <ToggleGroup
            v-model="c3Info.addFinancialDoc"
            type="single"
            :options="toggleGroupList"
          />
        </div>
        <div class="item-group-24" v-if="c3Info.addFinancialDoc">
          <Dropdown
            placeholder="請選擇上傳方式"
            :options="getUpdateTypeList()"
            v-model="c3Info.updateType"
          />
          <div class="content">
            申請金融憑證以授權元大銀行透過聯徵中心查詢「財政部個人最新年度所得資料」作為財力證明文件，金融憑證申請須透過本行網路銀行帳密與帳戶驗證通過。
          </div>
        </div>
      </div>
    </template>
    <template v-else>
      <div class="heading-h5">
        本行將依「資料共享同意書」約定的庫存資訊作為財力證明。
      </div>
    </template>

    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import Dropdown from "@/components/Dropdown.vue";
import ToggleGroup from "@/components/ToggleGroup.vue";

import { useConstantsStore } from "@/stores/constantsStore";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";

import c3Service from "@/apis/c3.js";
import { isMobileOrPad } from "@/utils/mobileDetective";

const router = useRouter();

const { getUpdateTypeList } = useConstantsStore();
const userInfoStore = useUserInfoStore();
const c3Info = computed(() => userInfoStore.c3Info);
const isC3TargetOpen = ref(true);
const deviceType = ref("");

const toggleGroupList = [
  { value: true, label: "是" },
  { value: false, label: "否" },
];

// 綜合判斷設備類型
const checkDeviceType = () => {
  const userAgent = navigator.userAgent.toLowerCase();
  const width = window.innerWidth;
  // 手機判斷
  if (
    /mobile|android|iphone|ipod|blackberry|iemobile|opera mini/.test(userAgent)
  ) {
    deviceType.value = "mobile";
  }
  // 平板判斷（含 iPad 與 Android 平板）
  else if (/ipad|tablet/.test(userAgent) || (width >= 768 && width <= 1024)) {
    deviceType.value = "tablet";
  }
  // 電腦判斷
  else {
    deviceType.value = "desktop";
  }
};

// 監聽視窗尺寸變化
const handleResize = () => {
  checkDeviceType();
};

const goBack = () => {
  router.push({ name: "CreditLoanApply_DataInput1" });
};

const nextStep = () => {
  // 是否要走C3驗證流程
  if (c3Info.value.addFinancialDoc) {
    router.push({ name: "CreditLoanApply_C3DataInput2" });
  } else {
    if (isMobileOrPad()) {
      router.push({ name: "CreditLoanApply_Ekyc" });
    } else {
      router.push({ name: "CreditLoanApply_Qrcode" });
    }
  }
};

// 是否顯示C3按鈕
const showC3Btn = async () => {
  const res = await c3Service.showC3Button();
  const showC3Btn = res.body;
  if (!showC3Btn) {
    c3Info.value.addFinancialDoc = false;
    nextStep(); // XXX: 暫時先直接導下一頁，有其他財力證明後再做修改
  }
};

const setPersonalId = () => {
  if (userInfoStore.personalData.personalId == "") {
    const historyParams = history.state.params;
    if (historyParams)
      userInfoStore.setPersonalData({ personalId: historyParams.custId });
  }
};

onMounted(() => {
  showC3Btn();
  c3Info.value.updateType = getUpdateTypeList()[0];
  checkDeviceType();
  window.addEventListener("resize", handleResize);
  setPersonalId();
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", handleResize);
});
</script>

<style scoped>
.content {
  color: #737373;
  font-size: 16px;
}
.color-blue {
  color: var(--primary-color);
  font-size: 1em;
}
</style>
