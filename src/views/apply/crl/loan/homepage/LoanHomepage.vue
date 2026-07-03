<template>
  <div class="image-container">
    <img
      src="@/assets/images/homepage/loanhomepage-w1.svg"
      alt="Logo"
      class="homepage-image"
    />
  </div>
  <TabView :tabs="tabs" class="body-container">
    <template #tab-0>
      <div class="card">
        <div class="item-group-40 section">
          <div class="item-group-24">
            <div class="content-wrapper">
              <div class="image">
                <img
                  src="@/assets/images/homepage/reading.svg"
                  alt="Logo"
                  class="card-image"
                />
              </div>
              <div class="text">
                <span class="paragraph-body1 description"
                  >你的資金週轉神隊友！</span
                >
                <h1 class="title">元氣馬上貸線上申辦</h1>
                <span class="subtitle"
                  >使用股票庫存認定財力，輕鬆取得資金。</span
                >
              </div>
            </div>
            <img
              src="@/assets/images/homepage/credit-installment-apply-3steps-m.svg"
              alt="Logo"
              class="credit-installment-apply-steps-image"
            />
            <Accordion>
              <template #header> 產品資訊 </template>
              <template #body>
                <ul>
                  <li>
                    申請額度：本信貸產品最高額度為新臺幣1000萬元，最低申請金額為新臺幣2萬元。本行將依您的還款能力與信用狀況綜合評估您的貸款額度。
                  </li>
                  <li>利率資訊：優惠利率2.2%起、手續費最低新臺幣2,888元。</li>
                  <li>貸款年限：最長10年</li>
                  <li>
                    為維護您的權益，提供<a
                      class="contract-link"
                      :href="creditInstallmentApplyContractUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      >「個人金融信用貸款契約書」</a
                    >審閱。
                  </li>
                </ul>
                備註：最快20分鐘撥款僅適用於「快速申請流程」，最終時效依本行實際作業時間為準。
              </template>
            </Accordion>
            <Accordion>
              <template #header> 申辦資格 </template>
              <!-- 申請年齡資格 -->
              <template #body>
                <ul>
                  <li>本國國民年滿20歲且未滿70歲</li>
                  <li>持元大銀行有效臨櫃帳戶</li>
                  <li>持元大證券有效帳號</li>
                </ul>
              </template>
            </Accordion>
          </div>
          <div class="button-container">
            <Button @click="openPage1">立即申請</Button>
          </div>
        </div>
      </div>
    </template>
    <template #tab-1>
      <div class="card">
        <div class="item-group-40 section">
          <div class="item-group-24">
            <div class="content-wrapper">
              <div class="image">
                <img
                  src="@/assets/images/homepage/pig.svg"
                  alt="Logo"
                  class="card-image"
                />
              </div>
              <div class="text">
                <span class="paragraph-body1 description"
                  >你的資金週轉神隊友！</span
                >
                <h1 class="title">元氣循環貸線上申辦</h1>
                <span class="subtitle"
                  >使用股票庫存認定財力，輕鬆取得備用金額度，臨時週轉沒煩惱。</span
                >
              </div>
            </div>
            <img
              src="@/assets/images/homepage/credit-loan-apply-3steps-m.svg"
              alt="Logo"
              class="credit-loan-apply-steps-image"
            />
            <Accordion>
              <template #header> 產品資訊 </template>
              <template #body>
                <ul>
                  <li>
                    申請額度：循環信貸最高額度為新臺幣400萬元，最低申請金額為新臺幣2萬元。本行將依您的還款能力與信用狀況綜合評估您的貸款額度。
                  </li>
                  <li>利率資訊：優惠利率3.88%起、手續費最低新臺幣2,888元。</li>
                  <li>貸款年限：5年</li>
                  <li>
                    為維護您的權益，提供<a
                      class="contract-link"
                      :href="creditLoanApplyContractUrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      >「個人金融信用貸款契約書(集團客戶專案版)」</a
                    >審閱。
                  </li>
                </ul>
                備註：開通最快20分鐘取得額度僅適用於「快速申請流程」，最終時效依本行實際作業時間為準。
              </template>
            </Accordion>
            <Accordion>
              <template #header> 申辦資格 </template>
              <!-- 申請年齡資格 -->
              <template #body>
                <ul>
                  <li>本國國民年滿20歲且未滿70歲</li>
                  <li>持元大銀行有效臨櫃帳戶</li>
                  <li>持元大證券有效帳號</li>
                </ul>
              </template>
            </Accordion>
          </div>
          <div class="button-container">
            <Button @click="openPage2">立即申請</Button>
          </div>
        </div>
      </div>
    </template>
    <template #tab-2>
      <div class="card">
        <div class="item-group-40 section">
          <div class="item-group-24">
            <div class="content-wrapper">
              <div class="image">
                <img
                  src="@/assets/images/homepage/growth.svg"
                  alt="Logo"
                  class="card-image"
                />
              </div>
              <div class="text">
                <span
                  class="paragraph-body1 description online-comfirm-description"
                  >線上同意快速撥貸！</span
                >
                <h1 class="title">貸款條件確認</h1>
                <span class="subtitle"
                  >案件核准即可線上同意取得資金，撥款只差臨門一腳。</span
                >
              </div>
            </div>
            <img
              src="@/assets/images/homepage/online-comfirm-3steps-m.svg"
              alt="Logo"
              class="online-comfirm-steps-image"
            />
          </div>
          <div class="button-container">
            <Button @click="openPage3">立即開始</Button>
          </div>
        </div>
      </div>
    </template>
  </TabView>
</template>

<script setup>
import { ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import TabView from "@/components/TabView.vue";
import Accordion from "@/components/Accordion.vue";
import Button from "@/components/Button.vue";
import { useUserInfoStore as useCreditLoanUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useUserInfoStore as useOnlineComfirmUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";

import { useStorage } from "@/utils/useStorage";

const creditLoanUserInfoStore = useCreditLoanUserInfoStore();
const { resetAll: creditLoanUserResetAll } = creditLoanUserInfoStore;
const onlineComfirmUserInfoStore = useOnlineComfirmUserInfoStore();
const { resetAll: onlineComfirmUserResetAll } = onlineComfirmUserInfoStore;

const route = useRoute();
const router = useRouter();
const { deleteSession } = useStorage();

const tabs = [
  { header: "元氣馬上貸" },
  { header: "元氣循環貸" },
  { header: "確認貸款條件" },
];

const openPage1 = () => {
  creditLoanUserResetAll(); //清空 store 資料
  deleteSession(["token", "id"]);
  let payload = {};
  payload["empid"] = route.query?.empid || "";
  payload["bankEmpNo"] = route.query?.bankEmpNo || "";
  payload["Recommender"] = route.query?.Recommender || "";
  router.push({
    name: "CreditLoanApply_Reservation",
    query: payload,
    params: { product: "creditInstallmentApply" },
  });
};

const openPage2 = () => {
  creditLoanUserResetAll(); //清空 store 資料
  deleteSession(["token", "id"]);
  let payload = {};
  payload["empid"] = route.query?.empid || "";
  payload["bankEmpNo"] = route.query?.bankEmpNo || "";
  payload["Recommender"] = route.query?.Recommender || "";
  router.push({
    name: "CreditLoanApply_Reservation",
    query: payload,
    params: { product: "creditLoanApply" },
  });
};

const openPage3 = () => {
  onlineComfirmUserResetAll();
  deleteSession(["token", "id"]);
  router.push({ name: "OnlineComfirmReservation" });
};

const creditInstallmentApplyContractUrl = ref(
  "https://www.education.example.com/bank/download/download.do?id=56a7afa11c000002bb39"
);

const creditLoanApplyContractUrl = ref(
  "https://www.education.example.com/bank/download/download.do?id=61a3ff716f000003a8b4"
);
</script>

<style scoped>
.body-container {
  align-items: center;
  background-color: var(--field-color);
  display: flex;
  flex-direction: column;
}

.button-container {
  text-align: center;
}

.card {
  background-color: var(--white-color);
  border-radius: 16px;
}

.card-image {
  height: 210px;
  width: 280px;
}

.content-wrapper {
  align-items: center;
  display: flex;
  justify-content: space-between;
}

.description {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 270px;
  height: 45px;
  font-family: Roboto;
  font-weight: 600;
  font-size: 24px;
  color: var(--highlight-color);
  background-color: var(--orange-50-color);
  border-radius: 100px;
}

.online-comfirm-description {
  width: 246px;
}

.image {
  flex: 1;
}

.image-container {
  margin-bottom: -6px;
  text-align: center;
}

.homepage-image {
  height: auto;
  width: 100%;
}

.subtitle {
  font-family: var(--font-family);
  font-size: 18px;
  font-weight: 400;
  line-height: 24px;
  text-align: left;
}

.text {
  flex: 2;
  padding-left: 40px;
}

.title {
  font-family: var(--font-family);
  font-size: 36px;
  font-weight: 600;
  line-height: 54px;
  margin: 12px 0;
  text-align: left;
}

.title-2 {
  font-family: var(--font-family);
  font-size: 33px;
  font-weight: 600;
  line-height: 54px;
  margin: 12px 0;
  text-align: left;
}

.info-container {
  width: 102px;
}

.info-label {
  display: inline-flex;
  font-weight: bolder;
  background-color: var(--white-color);
  border: 1px solid var(--primary-color);
  color: var(--primary-color);
  padding: 6px 18px;
  border-radius: 21px;
}

.info-container .content {
  color: var(--neutral-500-color);
  margin: 4px 0;
  text-align: center;
}

.content-container {
  margin: 0 auto;
}

.contract-link {
  text-decoration: none;
  color: var(--primary-color);
}

.contract-link:hover {
  text-decoration: underline;
}

/* For screens 1024px and above */
@media (min-width: 1024px) {
  .card {
    width: 960px;
    margin: 32px auto;
  }

  .card-image {
    height: 210px;
    width: 280px;
  }

  .homepage-image {
    content: url("@/assets/images/homepage/loanhomepage-w1.svg");
  }

  .section {
    padding: 64px 120px;
  }

  .credit-installment-apply-steps-image {
    content: url("@/assets/images/homepage/credit-installment-apply-3steps-w.svg");
  }

  .credit-loan-apply-steps-image {
    content: url("@/assets/images/homepage/credit-loan-apply-3steps-w.svg");
  }

  .online-comfirm-steps-image {
    content: url("@/assets/images/homepage/online-comfirm-3steps-w.svg");
  }
}

/* For screens between 678px and 1023px */
@media (min-width: 678px) and (max-width: 1023px) {
  .card {
    width: 704px;
    margin: 32px auto;
  }

  .card-image {
    height: 162px;
    width: 216px;
  }

  .homepage-image {
    content: url("@/assets/images/homepage/loanhomepage-p1.svg");
  }

  .section {
    padding: 32px 24px 32px 24px;
  }

  .credit-installment-apply-steps-image {
    content: url("@/assets/images/homepage/credit-installment-apply-3steps-p.svg");
  }

  .credit-loan-apply-steps-image {
    content: url("@/assets/images/homepage/credit-loan-apply-3steps-p.svg");
  }

  .online-comfirm-steps-image {
    content: url("@/assets/images/homepage/online-comfirm-3steps-p.svg");
  }

  .text {
    flex: 2;
    padding-left: 24px;
  }
}

/* For screens below 768px */
@media (max-width: 767px) {
  .card {
    width: calc(100% - 32px);
    margin: 24px auto;
  }

  .card-image {
    padding-top: 24px;
  }

  .content-wrapper {
    flex-direction: column-reverse;
    text-align: left;
  }

  .homepage-image {
    content: url("@/assets/images/homepage/loanhomepage-m1.svg");
  }

  .section {
    padding: 16px;
  }

  .text {
    padding-left: 0;
    padding-top: 16px;
  }
}
</style>
