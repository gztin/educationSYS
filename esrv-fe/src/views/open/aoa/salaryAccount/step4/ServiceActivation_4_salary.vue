<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">確認資料</div>
      </div>
      <div class="item-group-20">
        <div class="heading-h5">
          請確認資料是否正確，若後續資料有異動，到分行臨櫃還可修改，毋須擔心！
        </div>
        <div class="item-group">
          <div class="heading-h5">服務功能</div>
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
            <div class="paragraph-body1-EN">是否需要臺幣存摺</div>
            <div class="paragraph-body1"></div>
            <div>
              {{ pageInfo.passbook === "Y" ? "需要" : "不需要" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">是否需要外幣存摺</div>
            <div class="paragraph-body1">
              {{
                pageInfo.passbook === "Y" && pageInfo.openAccountType === "1"
                  ? "需要"
                  : "不需要"
              }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">帳單寄送方式</div>
            <div class="paragraph-body1">
              {{ pageInfo.billType === "1" ? "電子帳單" : "紙本帳單" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">晶片金融卡</div>
            <div class="paragraph-body1">
              {{ pageInfo.debitCard === "3" ? "不申請" : "申請" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">約定轉帳功能</div>
            <div class="paragraph-body1">
              {{ pageInfo.agreedTransfer === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">非約定轉帳功能</div>
            <div class="paragraph-body1">
              {{ pageInfo.nonAgreedTransfer === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">國內消費扣款功能</div>
            <div class="paragraph-body1">
              {{ pageInfo.domesticConsumption === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">國外消費刷卡功能</div>
            <div class="paragraph-body1">
              {{
                pageInfo.internationalConsumption === "Y" ? "開啟" : "不開啟"
              }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">國外提款功能</div>
            <div class="paragraph-body1">
              {{ pageInfo.internationalWithdrawal === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
        </div>
        <div class="divider" v-if="pageInfo.isNnbApply !== 'N'"></div>
        <div class="item-group" v-if="pageInfo.isNnbApply === 'Y'">
          <div class="heading-h5">網路銀行</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goToStep(1, 'modify')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20" v-if="pageInfo.isNnbApply === 'Y'">
          <div class="item-group">
            <div class="paragraph-body1-EN">使用者代號</div>
            <div class="paragraph-body1"></div>
            <div>{{ pageInfo.networkUsername }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">本人本行轉帳功能</div>
            <div class="paragraph-body1">
              {{ pageInfo.networkTransfer === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">約定轉帳功能</div>
            <div class="paragraph-body1">
              {{ pageInfo.networkAgreedTransfer === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">OTP簡訊密碼服務</div>
            <div class="paragraph-body1">
              {{ pageInfo.networkOTPService === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">語音服務</div>
            <div class="paragraph-body1">
              {{ pageInfo.networkVoiceService === "Y" ? "開啟" : "不開啟" }}
            </div>
          </div>
        </div>
        <div
          class="divider"
          v-if="hasTransAgreedAccount && pageInfo.accountList.length > 0"
        ></div>
        <div
          class="item-group"
          v-if="hasTransAgreedAccount && pageInfo.accountList.length > 0"
        >
          <div class="heading-h5">約定轉入帳號</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goToStep(2, 'modify')"
          >
            修改
          </div>
        </div>
        <div v-if="hasTransAgreedAccount && pageInfo.accountList.length > 0">
          <div v-for="(account, index) in pageInfo.accountList" :key="index">
            <div class="item-group-20">
              <div class="item-accountName">
                <div class="paragraph-body1">{{ account.custName }}</div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">銀行</div>
                <div class="paragraph-body1">
                  {{ account.branch }} {{ account.branchInfo?.bankFullName }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">帳號</div>
                <div class="paragraph-body1">{{ account.account }}</div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">與此帳號受款人關係</div>
                <div class="paragraph-body1">{{ account.relation }}</div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">約定此帳號之目的</div>
                <div class="paragraph-body1">{{ account.purpose }}</div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">是否認識約定帳戶的受款人?</div>
                <div class="paragraph-body1">
                  {{ account.knowPayee === "Y" ? "認識" : "不認識" }}
                </div>
              </div>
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
import { computed, inject, onMounted, reactive } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/salaryAccount/userInfoStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useConstantsStore } from "@/stores/constantsStore";

import apptService from "@/apis/appt.js";
// Pinia
const userInfoStore = useUserInfoStore();
const { setGlobalLoading } = useGlobalStore();
const { getBankList, setBankList } = useConstantsStore();
const reservationUser = userInfoStore.reservationUser;

// inject
const goNext = inject("goNext", () => {});
const nextStep6 = inject("nextStep6", () => {});
const goToStep = inject("goToStep", () => {});

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  // applyProject
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  applyCreditCard: "",
  //  actServ
  passbook: "Y", //是否需要存摺
  billType: "", //帳單格式
  debitCard: "", //金融卡
  agreedTransfer: "", //約定轉帳功能
  nonAgreedTransfer: "", //非約定轉帳功能  年滿18歲預設開啟、未滿18歲預設不開啟
  domesticConsumption: "Y", //國內消費扣款功能
  internationalConsumption: "Y", //國外消費刷卡功能 年滿18歲預設開啟、未滿18歲不顯示此欄位
  internationalWithdrawal: "Y", //國外提款功能 年滿18歲預設開啟、未滿18歲不顯示此欄位
  // actOnlineBank
  networkUsername: "", //使用者代號
  networkTransfer: "Y", //本人本行轉帳功能
  networkAgreedTransfer: "", //網路約定轉帳功能
  networkOTPService: "Y", //OTP簡訊密碼服務
  networkVoiceService: "N", //語音服務
  isNnbApply: "N", //是否開通網路銀行
  // actTransferAcct
  accountList: [], // 約定轉入帳號清單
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
    const response = await apptService.sActConfirm(payload);
    return response;
  } catch (error) {
    console.error("sActConfirm error", error);
  } finally {
    setGlobalLoading(false);
  }
};

// --- methods ---
/** to 服務開通 */
const goBackServiceActivation_1 = () => {
  goNext(0);
};

/** to 網路銀行 */
const goBackServiceActivation_2 = () => {
  goNext(1);
};

/** to 約定轉入帳號 */
const goBackServiceActivation_3 = () => {
  goNext(2);
};

/** 有申請約定轉入帳號 */
const hasTransAgreedAccount = computed(
  () =>
    pageInfo.agreedTransfer === "Y" || pageInfo.networkAgreedTransfer === "Y"
);

/** 有申請網路銀行 */
const isOnlineBankingApply = computed(() => pageInfo.isNnbApply === "Y");

/** 上一步 */
const goBack = () => {
  if (hasTransAgreedAccount.value) {
    goBackServiceActivation_3(); // to 約定轉入帳號
    return;
  }
  if (isOnlineBankingApply.value) {
    goBackServiceActivation_2(); // to 網路銀行
    return;
  }
  goBackServiceActivation_1();
};

/** 下一步 */
const nextStep = async () => {
  if (pageInfo.applyCreditCard === "Y") {
    // to 申辦信用卡
    goNext(4);
  } else {
    // to 預約服務
    nextStep6();
  }
};

const setFetchBankList = async (response) => {
  let arr = response.body.bankRsDatas.map((item) => {
    return {
      ...item,
      value: item.bankId,
      label: item.bankId,
      label_right: item.bankFullName,
    };
  });
  setBankList(arr);
};

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { applyProject, actServ, actOnlineBank, actTransferAcct } = response.body;
  const accountServiceInfoData = {
    // applyProject
    applyCreditCard: applyProject?.needOpenCreditCard,
    openAccountType: applyProject?.needOpenAccount,
    // actServ
    passbook: actServ?.needPassbook, //需要存摺(Y=有摺,N=無摺)
    billType: actServ?.billSendWay, //帳單寄送方式(0=電子帳單,1=紙本帳單)
    debitCard: actServ?.atmCard, //金融卡(2=VISA金融卡,1=晶片金融卡,0=不申請)
    agreedTransfer: actServ?.enableSchdTrans, //啟用約定轉帳功能(Y:是 N:否)
    nonAgreedTransfer: actServ?.enableUnschdTrans, //啟用非約定轉帳功能(Y:是 N:否)
    domesticConsumption: actServ?.enableDmscDebit, //國內消費扣款功能(Y:是 N:否)
    internationalConsumption: actServ?.enableIntlCardPayment, //國外消費刷卡功能(Y:是 N:否)
    internationalWithdrawal: actServ?.enableIntlWithdrawal, //國外提款功能(Y:是 N:否)
    // actOnlineBank
    isNnbApply: actOnlineBank?.needApplyNib, //是否開通網路銀行(Y:是 N:否) ????
    networkUsername: actOnlineBank?.userId, //使用者代號
    networkTransfer: actOnlineBank?.enableNibTransfer, //啟用網銀本人本行轉帳功能(Y:是 N:否)
    networkAgreedTransfer: actOnlineBank?.enableNibSchdTransfer, //網銀約定轉帳功能(Y:是 N:否)
    networkOTPService: actOnlineBank?.enableNibOtpSms, //OTP簡訊密碼服務(Y:是 N:否)
    networkVoiceService: actOnlineBank?.enableNibVoice, //網銀語音服務(Y:是 N:否)

    // actTransferAcct
    accountList: actTransferAcct.transferAccts, //約定轉入銀行
  };
  setPageInfo(accountServiceInfoData);

  if (pageInfo.accountList && pageInfo.accountList.length > 0) {
    pageInfo.accountList.forEach((account) => {
      account.branchInfo = getBankList().find(
        (item) => item.bankId === account.branch
      );
    });
  }
};

// --- lifecycle ---
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();
  await setFetchBankList(response);

  // 初始化頁面
  initPage(response);
});
</script>

<style scoped>
.item-accountName {
  display: flex;
  align-items: center;
  background-color: #f6f7f8;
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
