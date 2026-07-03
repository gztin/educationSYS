<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">身分驗證</div>
    </div>
    <div class="heading-h5">選擇登入方式</div>
    <div class="item-group-login grid-login">
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(1)"
        v-if="loginFlag.ebank"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img src="@/assets/images/icon/ebank.svg" alt="trust icon" />
            <div class="item-group-4 py-1">
              <div class="heading-h6">我有個人網路銀行</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(2)"
        v-if="loginFlag.creditCard"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img
              src="@/assets/images/icon/credit-card.svg"
              alt="credit-card icon"
            />
            <div class="item-group-4 py-1">
              <div class="heading-h6">我有元大信用卡</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(3)"
        v-if="loginFlag.account"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img src="@/assets/images/icon/account.svg" alt="account icon" />
            <div class="item-group-4 py-1">
              <div class="heading-h6">我有元大帳號</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(4)"
        v-if="loginFlag.fastId"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img src="@/assets/images/icon/account.svg" alt="account icon" />
            <div class="item-group-4 py-1">
              <div class="heading-h6">我有他行Fast-ID</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(5)"
        v-if="!isPhone && loginFlag.debitCard"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img
              src="@/assets/images/icon/debit-card.svg"
              alt="debit-card icon"
            />
            <div class="item-group-4 py-1">
              <div class="heading-h6">我有晶片金融卡</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(6)"
        v-if="loginFlag.otherAccount"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img
              src="@/assets/images/icon/debit-card.svg"
              alt="debit-card icon"
            />
            <div class="item-group-4 py-1">
              <div class="heading-h6">我不是元大銀行客戶</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
      <SelectedCard
        type="toggle"
        :modelValue="false"
        @select="handleLoginType(7)"
        v-if="loginFlag.otherAtm"
      >
        <template #header>
          <div class="item-group-landscape align-center">
            <img
              src="@/assets/images/icon/debit-card.svg"
              alt="debit-card icon"
            />
            <div class="item-group-4 py-1">
              <div class="heading-h6">跨行ATM申辦</div>
              <div class="paragraph-body2"></div>
            </div>
          </div>
        </template>
      </SelectedCard>
    </div>
  </div>
</template>
<script setup>
import {
  onMounted,
  ref,
  watch,
  computed,
  onBeforeUnmount,
  reactive,
} from "vue";
import { useRoute, useRouter } from "vue-router";
import { useLoginInfoStore } from "@/stores/login/loginInfoStore";
import { useStorage } from "@/utils/useStorage";
import esrvService from "@/apis/esrv";

const router = useRouter();
const route = useRoute();
const loginInfoStore = useLoginInfoStore();
const { setLoginInfo } = loginInfoStore;
const { deleteSession } = useStorage();

const mq = window.matchMedia("(max-width: 767px)");
const isPhone = ref(mq.matches);
let cancelTokenSource = null;
const loginType = computed(() => route.name ?? "default");

const loginFlag = reactive({
  ebank: false,
  creditCard: false,
  account: false,
  fastId: false,
  debitCard: false,
  otherAccount: false,
  otherAtm: false,
});

watch(() => loginType);

async function fetchByLoginType(type) {
  // 取消前一個尚未完成的請求（避免快速切換）
  if (cancelTokenSource) {
    cancelTokenSource.cancel("route changed; cancel previous request");
    cancelTokenSource = null;
  }
  try {
    const response = await esrvService.getLoginTypeByFunctionpage({
      functionPage: type.toLowerCase(),
    });
    if (response.status === 200) {
      if (response.body.ebank === "Y") {
        loginFlag.ebank = true;
      } else {
        loginFlag.ebank = false;
      }
      if (response.body.creditCard === "Y") {
        loginFlag.creditCard = true;
      } else {
        loginFlag.creditCard = false;
      }
      if (response.body.account === "Y") {
        loginFlag.account = true;
      } else {
        loginFlag.account = false;
      }
      if (response.body.debitCard === "Y") {
        loginFlag.debitCard = true;
      } else {
        loginFlag.debitCard = false;
      }
      if (response.body.fastId === "Y") {
        loginFlag.fastId = true;
      } else {
        loginFlag.fastId = false;
      }
      if (response.body.otherAccount === "Y") {
        loginFlag.otherAccount = true;
      } else {
        loginFlag.otherAccount = false;
      }
      if (response.body.otherAtm === "Y") {
        loginFlag.otherAtm = true;
      } else {
        loginFlag.otherAtm = false;
      }
    } else {
      console.log("500");
    }
  } catch (error) {
    console.log(error);
  }
}

onBeforeUnmount(() => {
  if (cancelTokenSource) {
    cancelTokenSource.cancel("component unmounted; cancel request");
  }
});

onMounted(() => {
  deleteSession(["token", "id"]);
  fetchByLoginType(loginType.value);
});

const handleLoginType = (type) => {
  // 紀錄身分驗證方式
  setLoginInfo({ loginType: type });

  switch (type) {
    case 1:
      router.push({ name: loginType.value + "_EbankLogin" });
      break;
    case 2:
      router.push({ name: loginType.value + "_CreditCardLogin" });
      break;
    case 3:
      router.push({ name: loginType.value + "_AccountLogin" });
      break;
    case 4:
      router.push({ name: loginType.value + "_FastIdLogin" });
      break;
    case 5:
      router.push({ name: loginType.value + "_DebitCardLogin" });
      break;
    case 6:
      router.push({ name: loginType.value + "_OtherAccountLogin" });
      break;
    case 7:
      window.location.href =
        "https://www.education.example.com/bankwebIMG/event/Bank_Act2025/ATMCardless/";
      break;
  }
};
</script>
<style scoped>
.paragraph-body2 {
  color: var(--neutral-500-color);
}
.item-group-landscape {
  align-items: center;
}
.item-group-login {
  gap: 8px;
}
.item-group-login.grid-login {
  display: grid;
  grid-template-columns: 1fr;
}
@media (min-width: 767px) {
  .item-group-login.grid-login {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
