<template>
  <div class="item-group-24">
    <FieldInput
      title="元大存款帳號"
      placeholder="限本行臺幣存款帳號共14碼"
      :type="errors.yuantaAccount.type"
      :message="errors.yuantaAccount.message"
      v-model="custInfo.yuantaAccount"
      maxLength="14"
      inputmode="numeric"
      @input="transNumber('yuantaAccount')"
    />
  </div>
  <div class="item-group-24 warning-text">
    請將元大晶片卡插入讀卡機，點選下一步進行驗證
  </div>
  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button outlined @click="goPrev">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>
<script setup>
import { reactive, inject, ref } from "vue";

import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import { useGlobalStore } from "@/stores/globalStore";

import { isEmpty, validateInputs, updateError } from "@/utils/helperUtils";
import { formatNumber } from "@/utils/formatUtils";

import {
  ensureInit,
  runTacFlowAndSubmit,
} from "@/utils/cardReader/ServisignCtrl";

import userService from "@/apis/user";

const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const { setGlobalLoading } = useGlobalStore();

// 由 store 提供（保持你原本的用法）
const custInfo = userVerificationStore.custInfo;
const userInfo = userVerificationStore.userInfo;

const goPrev = inject("goPrev", () => {});
const saveData = inject("saveData", () => {});

/* ---------------------------
 * 欄位驗證
 * -------------------------*/
const errors = reactive({
  yuantaAccount: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(custInfo.yuantaAccount) || "請輸入元大帳號",
      () => custInfo.yuantaAccount.length === 14 || "請輸入14碼臺幣存款帳號",
    ],
  },
});
const transNumber = (type) => {
  custInfo[type] = formatNumber(custInfo[type]);
  updateError(errors, type);
};
const nextStep = () => {
  if (validateInputs(errors)) {
    verifyYuantaAccount();
  }
};
/* ---------------------------
 * 單次執行鎖，避免連點
 * -------------------------*/
const _verifying = ref(false);
/* ======================================================
 * 本行金融卡驗證（整體流程）
 * 1) ensureInit() 確認啟動讀卡機元件
 * 2) runTacFlowAndSubmit() 驗證卡片
 * 3) 成功則進行下一步 verifyDebit()
 * ====================================================*/
const verifyYuantaAccount = async () => {
  if (_verifying.value) return; // 避免連點
  _verifying.value = true;
  try {
    ensureInit();

    let result = await runTacFlowAndSubmit();

    if (result.ok) {
      await verifyDebit(result.data);
    } else {
      showAlert(
        "晶片卡驗證失敗：" +
          (result.msg
            ? result.code
              ? `${result.msg}(${result.code})`
              : result.msg
            : "未知錯誤")
      );
    }
    return result;
  } catch (error) {
    const msg = error?.message || "未知錯誤";
    showAlert("晶片卡驗證失敗：" + msg);
    console.error("Servisign 驗證錯誤：", error);
  } finally {
    _verifying.value = false;
  }
};
/* ---------------------------
 * 下一步動作（導頁）
 * -------------------------*/
/**
 * 打 api 驗證金融卡
 * @param {來自AfterAX的資料} result
 */
const verifyDebit = async (data) => {
  setGlobalLoading(true);
  if (data.txProperty.icBank.slice(0, 3) !== "806") {
    showAlert("非元大銀行晶片卡!");
    return;
  }

  const request = {
    rules: ["ATM_CARD"],
    payload: {
      custId: userInfo.custId,
      packet: data.packet,
      account: custInfo.yuantaAccount,
      defaultAccount: data.txProperty.icAcno,
      issuerBankid: data.txProperty.icBank,
      sourceId: "",
      ctype: "",
    },
  };
  try {
    const response = await userService.validCustByItems(request);
    if (response.status === 200) {
      saveData("3");
    }
  } catch (error) {
    console.error("Error fetching Debit data:", error);
  } finally {
    setGlobalLoading(false);
  }
};
/* ---------------------------
 * UI Alert（沿用你的 confirmPopup）
 * -------------------------*/
function showAlert(message) {
  confirmPopupStore.showDialog({
    title: "貼心提醒",
    content: message || "回傳資料有誤",
    cancelAble: false,
    buttonText2: "我知道了",
    buttonAction2: () => {},
  });
}
</script>
<style scoped>
.warning-text {
  display: flex;
  align-items: center;
  color: var(--highlight-color);
  font-weight: bold;
}
</style>
