<template>
  <div class="image-container">
    <img
      src="@/assets/images/homepage/homepage-m.svg"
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
                  src="@/assets/images/homepage/pig.svg"
                  alt="Logo"
                  class="card-image"
                />
              </div>
              <div class="text">
                <span class="paragraph-body1 description">線上申辦</span>
                <h1 class="title">數位存款帳戶</h1>
                <span class="subtitle"
                  >不必請假跑銀行，線上開戶免出門，快速申請基礎數位帳戶。</span
                >
              </div>
            </div>
            <Accordion>
              <template #header> 申辦資格 </template>
              <template #body>
                限持有中華民國身分證且年滿七歲之本國籍自然人，若為下列情形之一者不可申辦：
                <ul>
                  <li>具他國稅務身分或出生地非中華民國者。</li>
                  <li>受監護或輔助宣告之人。</li>
                </ul>
                如為年滿七歲、未滿十八歲之未成年自然人，於經父母雙方或法定代理人(均須為本國籍)進行線上驗證後，即可完成開戶。
              </template>
            </Accordion>
            <Accordion>
              <template #header> 準備事項 </template>
              <template #body>
                <ul>
                  <li>
                    可驗證的金融工具：自然人憑證、(元大銀行)晶片金融卡、臨櫃開立的存款帳號、信用卡、Fast-ID。
                  </li>
                  <li>
                    能收到OTP驗證簡訊的手機。(舊戶申辦，將以留存於本行的手機號碼進行驗證)。
                  </li>
                  <li>能收到E-mail的電子郵件信箱。</li>
                  <li>
                    彩色、清晰可辨識的身分證件，包含：中華民國身分證及第二證件(下列擇一：健保卡、駕照)。
                  </li>
                </ul>
              </template>
            </Accordion>
          </div>
          <div class="button-container">
            <Button @click="redirect('home1')">立即開戶</Button>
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
                <img src="@/assets/images/homepage/bank.svg" alt="Logo" />
              </div>
              <div class="text">
                <span
                  class="paragraph-body1 description"
                  style="background-color: #ea6f17"
                  >臨櫃預約</span
                >
                <h1 class="title">薪轉帳戶</h1>
                <span class="subtitle"
                  >本行個人戶存款臨櫃開戶採預約制，請先線上預約填寫開戶資料，再來行辦理。</span
                >
              </div>
            </div>
            <img
              src="@/assets/images/homepage/3steps-m.svg"
              alt="Logo"
              class="steps-image"
            />
            <Accordion>
              <template #header> 申辦資格 </template>
              <template #body>
                <ul>
                  <li></li>
                  <li></li>
                  <li></li>
                </ul>
              </template>
            </Accordion>
            <Accordion>
              <template #header> 準備事項 </template>
              <template #body>
                <ul>
                  <li>
                    能收到OTP驗證簡訊的手機。(舊戶申辦，將以留存於本行的手機號碼進行驗證)。
                  </li>
                  <li>能收到E-mail的電子郵件信箱。</li>
                  <li>彩色、清晰可辨識的中華民國身分證。</li>
                  <li>完成預約後請親臨本行分行申辦並留存約定往來印鑑樣式。</li>
                  <li>
                    未成年辦理數位存款帳戶升級一般戶請法定代理人/監護人共同至臨櫃辦理，如法定代理人其中一方無法陪同來行，請由另一位法定代理人持「未成年開戶暨往來事項法定代理人同意書」及雙方雙重身分證明文件代理。
                  </li>
                </ul>
              </template>
            </Accordion>
            <Accordion>
              <template #header> 預約及保留時間 </template>
              <template #body>
                <ul>
                  <li>預約時間：可預約當日(含)起10個營業日止。</li>
                  <li>
                    保留期限：預約開戶申請之保留期限為自預約當日(含)起10個營業日止，若本人於該期限結束前仍未至臨櫃完成開戶手續，則該預約開戶將自動取消並刪除預約資料。如本人仍有需要，需重新申請預約開戶。
                  </li>
                </ul>
              </template>
            </Accordion>
          </div>
          <div class="button-container">
            <Button @click="redirect('home4')">立即預約</Button>
          </div>
        </div>
      </div>
      <div class="card">
        <div class="item-group-40 section">
          <div class="item-group-24">
            <div class="content-wrapper">
              <div class="image">
                <img src="@/assets/images/homepage/bank.svg" alt="Logo" />
              </div>
              <div class="text">
                <span
                  class="paragraph-body1 description"
                  style="background-color: #ea6f17"
                  >臨櫃預約</span
                >
                <h1 class="title">個人存款帳戶</h1>
                <span class="subtitle"
                  >本行個人戶存款臨櫃開戶採預約制，請先線上預約填寫開戶資料，再來行辦理。</span
                >
              </div>
            </div>
            <img
              src="@/assets/images/homepage/3steps-m.svg"
              alt="Logo"
              class="steps-image"
            />
            <Accordion>
              <template #header> 申辦資格 </template>
              <template #body>
                <ul>
                  <li>
                    限持有中華民國身分證之本國籍自然人，未成年自然人，於經父母雙方或法定代理人(均須為本國籍)進行線上驗證後，即可完成預約。
                  </li>
                  <li>
                    如開戶身分為外國人，請直接線上預約開戶分行與時間，並攜帶所需文件，將由臨櫃同仁協助辦理。
                  </li>
                  <li>「受監護或輔助宣告」身分者不得申請。</li>
                </ul>
              </template>
            </Accordion>
            <Accordion>
              <template #header> 準備事項 </template>
              <template #body>
                <ul>
                  <li>
                    能收到OTP驗證簡訊的手機。(舊戶申辦，將以留存於本行的手機號碼進行驗證)。
                  </li>
                  <li>能收到E-mail的電子郵件信箱。</li>
                  <li>彩色、清晰可辨識的中華民國身分證。</li>
                  <li>完成預約後請親臨本行分行申辦並留存約定往來印鑑樣式。</li>
                  <li>
                    未成年辦理數位存款帳戶升級一般戶請法定代理人/監護人共同至臨櫃辦理，如法定代理人其中一方無法陪同來行，請由另一位法定代理人持「未成年開戶暨往來事項法定代理人同意書」及雙方雙重身分證明文件代理。
                  </li>
                </ul>
              </template>
            </Accordion>
            <Accordion>
              <template #header> 預約及保留時間 </template>
              <template #body>
                <ul>
                  <li>預約時間：可預約當日(含)起10個營業日止。</li>
                  <li>
                    保留期限：預約開戶申請之保留期限為自預約當日(含)起10個營業日止，若本人於該期限結束前仍未至臨櫃完成開戶手續，則該預約開戶將自動取消並刪除預約資料。如本人仍有需要，需重新申請預約開戶。
                  </li>
                </ul>
              </template>
            </Accordion>
          </div>
          <div class="button-container">
            <Button @click="redirect('home2')">立即預約</Button>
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
                  src="@/assets/images/homepage/forms.svg"
                  alt="Logo"
                  class="card-image"
                />
              </div>
              <div class="text">
                <span
                  class="paragraph-body1 description"
                  style="background-color: #ea6f17"
                  >臨櫃預約</span
                >
                <h1 class="title-2">數位存款帳戶升級一般帳戶</h1>
                <span class="subtitle"
                  >本行數位存款升級一般帳戶後可享有完整帳戶權限，請先進行預約，再來行辦理。</span
                >
              </div>
            </div>
            <img
              src="@/assets/images/homepage/3steps-m.svg"
              alt="Logo"
              class="steps-image"
            />
            <Accordion>
              <template #header> 申辦資格 </template>
              <template #body>
                <ul>
                  <li>持有數位臺/外幣存款帳戶者。</li>
                  <li>「受監護或輔助宣告」身分者不得申請。</li>
                </ul>
              </template>
            </Accordion>
            <Accordion>
              <template #header> 準備事項 </template>
              <template #body>
                <ul>
                  <li>
                    能收到OTP驗證簡訊的手機。(舊戶申辦，將以留存於本行的手機號碼進行驗證)。
                  </li>
                  <li>彩色、清晰可辨識的中華民國身分證。</li>
                  <li>完成預約後請親臨本行分行申辦並留存約定往來印鑑樣式。</li>
                  <li>
                    未成年辦理數位存款帳戶升級一般戶請法定代理人/監護人共同至臨櫃辦理，如法定代理人其中一方無法陪同來行，請由另一位法定代理人持「未成年開戶暨往來事項法定代理人同意書」及雙方雙重身分證明文件代理。
                  </li>
                </ul>
              </template>
            </Accordion>
            <Accordion>
              <template #header> 預約及保留時間 </template>
              <template #body>
                <ul>
                  <li>預約時間：可預約當日(含)起10個營業日止。</li>
                  <li>
                    保留期限：預約開戶申請之保留期限為自預約當日(含)起10個營業日止，若本人於該期限結束前仍未至臨櫃完成開戶手續，則該預約開戶將自動取消並刪除預約資料。如本人仍有需要，需重新申請預約開戶。
                  </li>
                </ul>
              </template>
            </Accordion>
            <div class="button-container">
              <Button @click="redirect('home3')">立即預約</Button>
            </div>
          </div>
        </div>
      </div>
    </template>
  </TabView>
</template>

<script setup>
import { useRouter } from "vue-router";
import TabView from "@/components/TabView.vue";
import Accordion from "@/components/Accordion.vue";
import Button from "@/components/Button.vue";
import { useUserInfoStore as useDigitalUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useUserInfoStore as usePersonalUserInfoStore } from "@/stores/open/aoa/personalAccount/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useUserInfoStore as useDigitalApplyInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";

import { useStorage } from "@/utils/useStorage";

const userVerificationStore = useUserVerificationStore();
const digitalApplyInfoStore = useDigitalApplyInfoStore();
const digitalUserInfoStore = useDigitalUserInfoStore();
const personalUserInfoStore = usePersonalUserInfoStore();
const { resetAll: digitalUserResetAll } = digitalUserInfoStore;
const { resetAll: personalUserResetAll } = personalUserInfoStore;

const router = useRouter();
const { deleteSession } = useStorage();

const tabs = [
  { header: "數位帳戶" },
  { header: "預約開戶" },
  { header: "帳戶升級" },
];

const redirectMap = {
  home1: {
    name: "ProductSelection",
    method: "href",
  },
  home2: { name: "AccountReservation_personal", method: "router" },
  home3: { name: "AccountReservation_digital", method: "router" },
  home4: { name: "AccountOpeningPortal_salary", method: "router" },
};

const redirect = (id = "") => {
  if (id) {
    const cfg = redirectMap[id];
    switch (id) {
      case "home1":
        userVerificationStore.resetAll();
        digitalApplyInfoStore.resetAll();
        return;
      case "home2":
        personalUserResetAll();
        break;

      default:
        digitalUserResetAll();
        break;
    }
    deleteSession(["token", "id"]);
    if (process.env.NODE_ENV === "development" && id === "home4") {
      router.push({
        name: cfg.name,
        query: { p_bid: "99991111", p_branch: "0220" },
      });
      return;
    }
    router.push({ name: cfg.name });
  }
};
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
  align-items: center;
  background-color: var(--active-color);
  border-radius: 100px;
  color: var(--white-color);
  display: inline-flex;
  font-family: Roboto;
  height: 32px;
  justify-content: center;
  width: 80px;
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
    content: url("@/assets/images/homepage/homepage-w.svg");
  }

  .section {
    padding: 64px 120px;
  }

  .steps-image {
    content: url("@/assets/images/homepage/3steps.svg");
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
    content: url("@/assets/images/homepage/homepage-p.svg");
  }

  .section {
    padding: 32px 24px 32px 24px;
  }

  .steps-image {
    content: url("@/assets/images/homepage/3steps-p.svg");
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
    content: url("@/assets/images/homepage/homepage-m.svg");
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
