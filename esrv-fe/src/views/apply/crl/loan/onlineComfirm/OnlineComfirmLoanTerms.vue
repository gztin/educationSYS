<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">請確認您的貸款條件</div>
    </div>

    <!-- C3階段才需要顯示公司名稱 -->
    <!-- <div class="item-group-16">
            <div class="item-group">
                <div class="heading-h5">公司名稱</div>
            </div>
            <div class="heading-h6" style="color: var(--highlight-color)">
                薪資所得申報公司需為現職公司
            </div>
            <div class="item-group-20">
                <div class="item-group">
                    <div class="paragraph-body1-EN">名稱</div>
                    <div class="paragraph-body1">元大商業銀行</div>
                </div>
            </div>
        </div>

        <div class="divider"></div> -->

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">貸款金額</div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">金額</div>
          <div class="paragraph-body1">
            新台幣(以下同) {{ formatExamAmt }} 元整
          </div>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">貸款交付方式</div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">銀行</div>
          <div class="paragraph-body1">{{ comfirmlData.grantBank }}</div>
        </div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">戶名</div>
          <div class="paragraph-body1">{{ comfirmlData.custName }}</div>
        </div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">帳號</div>
          <div class="paragraph-body1">{{ comfirmlData.grantAccount }}</div>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">貸款期限</div>
      </div>
      <div class="heading-h6" style="color: var(--highlight-color)">
        實際貸款期間起訖日授權本行依實際撥款日填載
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">期限</div>
          <div class="paragraph-body1">{{ backupCheck }}</div>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">貸款利率</div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">利率</div>
          <div class="paragraph-body1">{{ app1Int }}</div>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">本息攤還及還款</div>
      </div>
      <div class="item-group-20">
        <div>{{ repaymentContent }}</div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">授權扣款繳交本息及相關費用等之特約條款</div>
      </div>
      <div class="heading-h6" style="color: var(--highlight-color)">
        本貸款應負擔各項費用
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">查詢費</div>
          <div class="paragraph-body1">
            {{ comfirmlData.searchFee ? comfirmlData.searchFee : "0" }}元
          </div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">貸款手續費</div>
          <div class="paragraph-body1">
            {{ comfirmlData.handFee ? comfirmlData.handFee : "0" }}元
          </div>
        </div>
      </div>
    </div>

    <div class="item-group-landscape justify-center">
      <Button @click="nextStep">{{ nextStepText }}</Button>
    </div>
  </div>
</template>
<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import loanService from "@/apis/loan.js";

import { useGlobalStore } from "@/stores/globalStore";
import { useUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";
import { useLoanPopupStore } from "@/stores/apply/crl/creditLoanApply/popupStore";
import { chineseNumber } from "@/utils/commonUtils";
import { getNewDateTimeFormat } from "@/utils/dateUtils";

const router = useRouter();
const userInfoStore = useUserInfoStore();
const personalData = computed(() => userInfoStore.personalData);
const comfirmlData = computed(() => userInfoStore.comfirmlData);
const backupCheck = ref(""); // 貸款期限
const app1Int = ref(""); // 貸款利率
const alreadySendNextStep = ref(false); // 是否已發送下一步
const repaymentContent = computed(() =>
  comfirmlData.value.prdCode === "6C"
    ? "自實際動用日起，按日計息，每月二十日結算利息乙次，於每月二十一日由本行逕記入您的「循環動支貸款帳戶」，以滾入動用餘額或扣減存款。"
    : `自實際撥款日起，以壹個月為一期共${comfirmlData.value.backupCheck1}期，依年金法按期平均攤還本息，於每月約定繳款日前繳付。`
); // 本息攤還及還款
const nextStepText = computed(() =>
  comfirmlData.value.prdCode === "6C" ? "同意，進行額度開通" : "同意，進行撥款"
); // 本息攤還及還款

const loanPopupStore = useLoanPopupStore();
const { handleLoanErrorCode } = loanPopupStore;

const { setGlobalLoading } = useGlobalStore();

// 轉換貸款金額
const formatExamAmt = computed(() => {
  const examAmt3 = comfirmlData.value.examAmt3;
  if (examAmt3 < 10000) return "-";
  else return chineseNumber(examAmt3);
});

// 轉換貸款期限
const formatBackupCheck1 = () => {
  const backupCheckMonths = +comfirmlData.value.backupCheck1 || 0;
  const years = Math.floor(backupCheckMonths / 12);
  const months = backupCheckMonths % 12;
  backupCheck.value = `${years}年 ${months}月`;
};

// 轉換貸款利率
const formatApp1Int = () => {
  const backupCheckMonths = comfirmlData.value.backupCheck1 || "-";
  const app1IntX = comfirmlData.value.app1IntX || "-";
  app1Int.value = `第一段第1個月~第${backupCheckMonths}個月${app1IntX}%(機動計息)`;
};

const nextStep = () => {
  if (alreadySendNextStep.value) {
    return;
  }
  alreadySendNextStep.value = true;
  // 元氣貸更新對保明細資料
  const request = {
    custId: personalData.value.personalId,
    applyCaseNo: comfirmlData.value.applyCaseNo,
  };

  loanService
    .getOnlineConfirmDetailUpdate(request)
    .then((response) => {
      if (response.status !== 9999) {
        let params = {
          txnDate: getNewDateTimeFormat(),
          txnCode: "",
          verified: true,
        };
        if (response.status === 200) {
          params = {
            ...params,
            txnResult: "success",
          };
        } else {
          params = {
            ...params,
            txnResult: "error",
            txnCode: response.body.code ? response.body.code : "",
          };
        }
        router.push({ name: "OnlineComfirmResult", state: { params } });
      } else {
        handleLoanErrorCode(response.body?.code, {
          verified: true,
          code: response.body?.code,
          msg: response.body?.message,
        });
      }
    })
    .catch((error) => {
      handleLoanErrorCode(error.body?.code, {
        verified: true,
        code: error.body?.code,
        msg: error.body?.message,
      });
    })
    .finally(() => {
      setGlobalLoading(false);
    });
};

onMounted(() => {
  formatBackupCheck1();
  formatApp1Int();
});
</script>

<style scoped>
.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.paragraph-body0 {
  justify-self: end;
  text-align: right;
  cursor: pointer;
  color: #076ed7;
}
.paragraph-body1 {
  justify-self: end;
  text-align: right;
  color: var(--text-color);
}
.paragraph-body1-EN {
  min-width: 20%;
  justify-self: start;
  text-align: left;
  color: var(--neutral-500-color);
}
.content {
  color: #737373;
  font-size: 16px;
}
.content samp {
  color: #005bac;
}
.highlightedText {
  color: #005bac;
  font-size: 16px;
}
</style>
