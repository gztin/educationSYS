<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container" v-if="hasTransAgreedAccount">
        <div class="color-block"></div>
        <div class="main-title">約定轉入帳號</div>
      </div>

      <div v-if="hasTransAgreedAccount">
        <div
          v-for="(account, index) in pageInfo.accountList"
          :key="index"
          class="account-item account-item-wrap"
        >
          <div class="item-group-20">
            <div class="item-group">
              <div class="heading-h5">
                {{ getOrdinalNumber(index + 1) }}個約定轉入帳號
              </div>
              <div
                class="paragraph-body1-Link hover-pointer"
                style="color: var(--primary-color)"
                @click="deleteAccount(index)"
              >
                移除
              </div>
            </div>
            <Dropdown
              title="銀行"
              placeholder="請輸入銀行代碼/名稱"
              :filter="true"
              :options="getBankList()"
              v-model="account.branchInfo"
              :type="errors[index]?.branchInfo ? 'error' : 'default'"
              :message="errors[index]?.branchInfo"
            />
            <FieldInput
              title="帳號"
              placeholder="請輸入"
              v-model="account.account"
              :type="errors[index]?.account ? 'error' : 'default'"
              :message="errors[index]?.account"
              :isNumeric="true"
              inputmode="numeric"
              pattern="[0-9]*"
            />
            <FieldInput
              title="帳號戶名"
              placeholder="請輸入"
              v-model="account.custName"
              maxLength="15"
              :type="errors[index]?.custName ? 'error' : 'default'"
              :message="errors[index]?.custName"
            />
            <FieldInput
              title="與此帳號受款人關係"
              placeholder="例如：家人、同事或廠商"
              v-model="account.relation"
              maxLength="15"
              :type="errors[index]?.relation ? 'error' : 'default'"
              :message="errors[index]?.relation"
            />
            <FieldInput
              title="約定此帳號之目的"
              placeholder="例如：卡費、生活費或捐款"
              v-model="account.purpose"
              maxLength="15"
              :type="errors[index]?.purpose ? 'error' : 'default'"
              :message="errors[index]?.purpose"
            />
            <div class="item-group-4">
              <span class="heading-h6">是否認識約定帳戶的受款人?</span>
              <div class="item-group-landscape">
                <ToggleGroup
                  v-model="account.knowPayee"
                  type="single"
                  :options="toggleGroupList"
                />
              </div>
            </div>
            <div class="divider" v-if="pageInfo.accountList.length < 3"></div>
          </div>
        </div>
      </div>

      <div
        v-if="hasTransAgreedAccount && pageInfo.accountList.length < 3"
        class="item-group-landscape add-account-btn"
        @click="addNewAccount"
      >
        <img
          title="This is a tooltip"
          src="@/assets/images/btns/add.svg"
          alt="info icon"
        />
        <div class="paragraph-body1-Link add-account-text hover-pointer">
          再新增一個帳號
        </div>
      </div>
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="pageType !== 'modify'">
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
    <div class="item-group-16" v-else>
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">完成</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import {
  computed,
  onMounted,
  ref,
  reactive,
  watch,
  nextTick,
  inject,
} from "vue";

import { useUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";

import { isOnlyNumber, containsEmoji } from "@/utils/verificationUtils";
import { scrollToFirstError } from "@/utils/helperUtils";

import apptService from "@/apis/appt.js";

// Pinia
const userInfoStore = useUserInfoStore();
const confirmPopupStore = useConfirmPopupStore();

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});
const pageType = inject("pageType");

const errors = ref([]);

const reservationUser = userInfoStore.reservationUser;

const { getBankList, setBankList } = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();

// --- state ---
const initialPageInfo = {
  custId: reservationUser.custId,
  applyCaseNo: reservationUser.applyCaseNo,
  openAccountType: "", //開戶類別: 0 台幣/ 1  台幣+外幣
  agreedTransfer: "", //啟用約定轉帳功能(Y:是 N:否)
  networkAgreedTransfer: "", //網路約定轉帳功能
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
    const response = await apptService.nActTransferAcct(payload);
    return response;
  } catch (error) {
    console.error("nActTransferAcct error", error);
  } finally {
    setGlobalLoading(false);
  }
};

/** 儲存頁面資料 */
const savePageData = async () => {
  const payload = {
    custId: pageInfo.custId,
    applyCaseNo: pageInfo.applyCaseNo,
    transferAccts: pageInfo.accountList, //約定轉入銀行
  };

  setGlobalLoading(true);
  try {
    await apptService.nActTransferAcctNext(payload);
    return true;
  } catch (error) {
    console.error("nActTransferAcctNext error", error);
    return false;
  } finally {
    setGlobalLoading(false);
  }
};

const toggleGroupList = [
  { value: "Y", label: "認識" },
  { value: "N", label: "不認識" },
];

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

const addNewAccount = () => {
  if (pageInfo.accountList.length < 3) {
    pageInfo.accountList.push({
      branch: "", //銀行
      branchInfo: "", //銀行物件
      account: "", //帳號
      custName: "", //帳號姓名
      relation: "", //與此帳號受款人關係
      purpose: "", //約定此帳號之目的
      knowPayee: "Y", //是否認識約定帳戶的受款人
    });
    errors.value.push({}); //移除對應錯誤狀態
  } else {
    if (!initialized.value) return;
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "最多約定三個帳號，如需新增請洽本行臨櫃辦理。",
      buttonText2: "我知道了",
      buttonAction2: async () => {},
    });
  }
};

const deleteAccount = (index) => {
  pageInfo.accountList.splice(index, 1);
  errors.value.splice(index, 1); //移除對應錯誤狀態
};

const getOrdinalNumber = (number) => {
  const ordinalNumbers = ["第一", "第二", "第三"];
  return ordinalNumbers[number - 1] || `${number}`;
};

const validateContainsEmoji = (data = [], errorObj = {}) => {
  if (data.length) {
    Object.keys(data).forEach((key) => {
      const val = data[key];
      errorObj[key] = val && containsEmoji(val) ? "不可輸入表情符號" : "";
    });
  }
};

watch(
  () => pageInfo.accountList,
  (newAccountList) => {
    newAccountList?.forEach((account, index) => {
      if (errors.value[index]) {
        if (account.branchInfo) {
          errors.value[index].branchInfo = "";
        }
        if (account.account) {
          errors.value[index].account = "";
          if (!isOnlyNumber(account.account)) {
            errors.value[index].account = "只能輸入半形數字";
          }
        }

        const pickKeys = ["custName", "relation", "purpose"];
        const subset = pickKeys.reduce((obj, kIndex) => {
          obj[kIndex] = account[kIndex];
          return obj;
        }, {});
        validateContainsEmoji(subset, errors.value[index]);
        if (account.knowPayee) {
          errors.value[index].knowPayee = "";
        }
      }
    });
  },
  { deep: true }
);

/** 空值檢核 下一步是否開啟 */
const validateInputs = () => {
  let isValid = true;
  pageInfo.accountList = pageInfo.accountList.filter(
    (item) =>
      item.branchInfo !== "" ||
      item.account !== "" ||
      item.custName !== "" ||
      item.relation !== "" ||
      item.purpose !== ""
  );
  if (pageInfo.accountList.length > 0) {
    errors.value = pageInfo.accountList.map((account) => {
      let error = {
        branch: !account.branchInfo ? "請選擇銀行" : "", //銀行
        account: !account.account ? "請輸入帳號" : "", //帳號
        custName: !account.custName ? "請輸入帳號姓名" : "", //帳號姓名
        relation: !account.relation ? "請輸入帳號受款人關係" : "", //與此帳號受款人關係
        purpose: !account.purpose ? "請輸入約定此帳號之目的" : "", //約定此帳號之目的
        knowPayee: !account.knowPayee ? "請選擇是否認識約定帳戶的受款人" : "", //是否認識約定帳戶的受款人
      };
      if (!isOnlyNumber(account.account)) {
        error.account = "只能輸入半形數字";
      }
      if (containsEmoji(account.custName)) {
        error.account = "不可輸入表情符號";
      }
      if (containsEmoji(account.relation)) {
        error.account = "不可輸入表情符號";
      }
      if (containsEmoji(account.purpose)) {
        error.account = "不可輸入表情符號";
      }
      if (Object.values(error).some(Boolean)) {
        isValid = false;
      }
      return error;
    });
  }
  return isValid;
};

// --- methods ---
/** 上一步 */
const goBack = () => {
  if (pageInfo.isNnbApply === "N") {
    goNext(0);
    return;
  }
  goPrev();
};

/** 下一步 */
const nextStep = async () => {
  if (validateInputs()) {
    // 銀行物件轉為銀行代碼
    pageInfo.accountList = pageInfo.accountList.map((item) => ({
      ...item,
      branch: item.branchInfo.bankId,
    }));

    // 儲存頁面資料
    const success = await savePageData();
    if (!success) return;
    
    pageType.value === "modify" ? goToStep(3, "normal") : goNext(3);
  } else {
    await nextTick();
    scrollToFirstError();
  }
};

/** 有申請約定轉入帳號 */
const hasTransAgreedAccount = computed(
  () =>
    pageInfo.agreedTransfer === "Y" || pageInfo.networkAgreedTransfer === "Y"
);

const initialized = ref(false);

/** 初始化頁面 */
const initPage = (response) => {
  if (response?.status !== 200) return;
  const { actServ, actOnlineBank, actTransferAcct } = response.body;
  const accountServiceInfoData = {
    agreedTransfer: actServ.enableSchdTrans,
    networkAgreedTransfer: actOnlineBank?.enableNibSchdTransfer,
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

// --- lifecycle --- Automatically add a new account when the component is mounted
onMounted(async () => {
  // 取得預約開戶資料
  const response = await getPageData();
  await setFetchBankList(response);
  // 初始化頁面
  initPage(response);

  if (pageInfo.accountList.length === 0) {
    addNewAccount();
  }
  initialized.value = true;
  await nextTick();
});
</script>

<style scoped>
.account-item-wrap:not(:last-of-type) {
  margin-bottom: 2.5rem;
}
.add-account-btn img[alt="info icon"] {
  align-self: center;
}
.add-account-text {
  text-align: left;
  color: var(--primary-color);
}

.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
