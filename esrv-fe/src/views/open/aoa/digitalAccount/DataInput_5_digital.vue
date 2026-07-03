<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">確認資料</div>
    </div>
    <div class="item-group-24">
      <div class="heading-h5">
        請確認資料是否正確，若後續資料有異動，到分行臨櫃還可修改，毋須擔心！
      </div>

      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">個人資料</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goBackDataInput('DataInput_1_digital')"
          >
            修改
          </div>
        </div>

        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">中文姓名</div>
            <div class="paragraph-body1 break-word">
              {{ personalData.chineseName }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">英文姓名</div>
            <div class="paragraph-body1 break-word">
              {{ personalData.englishName }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">職業類別</div>
            <div class="paragraph-body1 break-word">
              {{ personalData.occupation.label }}
            </div>
          </div>
          <div class="item-group" v-show="personalData.employer">
            <div class="paragraph-body1-EN">任職公司</div>
            <div class="paragraph-body1 break-word">
              {{ personalData.employer }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">職務類別</div>
            <div class="paragraph-body1 break-word">
              {{ personalData.jobType.label }}
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <!-- 法定代理人 全部 start-->
      <div
        v-if="
          (legalGuardian1.id != undefined &&
            legalGuardian1.id != '' &&
            legalGuardian1.id != null) ||
          (legalGuardian2.id != undefined &&
            legalGuardian2.id != '' &&
            legalGuardian2.id != null)
        "
        class="item-group-16"
      >
        <div class="item-group">
          <div class="heading-h5">法定代理人</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goBackDataInput('DataInput_2_digital')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <!--法定代理人1區塊START-->
          <div class="item-group-16" v-if="legalGuardian1.id">
            <div class="item-group-20">
              <div class="item-accountName" v-if="legalGuardian2.id">
                <div class="paragraph-body1 break-word">法定代理人(一)</div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">國籍</div>
                <div class="paragraph-body1 break-word"></div>
                <div>
                  {{ legalGuardian1.isROC ? "中華民國" : "非中華民國" }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">身分證字號</div>
                <div class="paragraph-body1 break-word">
                  {{ legalGuardian1.id }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">中文姓名</div>
                <div class="paragraph-body1 break-word">
                  {{ legalGuardian1.chineseName }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">英文姓名</div>
                <div class="paragraph-body1 break-word">
                  {{ legalGuardian1.engName }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">出生年月日</div>
                <div class="paragraph-body1 break-word">
                  {{
                    legalGuardian1.YOB.label +
                    legalGuardian1.MOB.label +
                    legalGuardian1.DOB.label
                  }}
                </div>
              </div>
            </div>
          </div>
          <!--法定代理人1區塊END-->

          <!--法定代理人2區塊START-->
          <div class="item-group-16" v-if="legalGuardian2.id">
            <div class="item-accountName">
              <div class="paragraph-body1 break-word">法定代理人(二)</div>
            </div>
            <div class="item-group-20">
              <div class="item-group">
                <div class="paragraph-body1-EN">國籍</div>
                <div class="paragraph-body1 break-word"></div>
                <div>
                  {{ legalGuardian2.isROC ? "中華民國" : "非中華民國" }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">身分證字號</div>
                <div class="paragraph-body1 break-word">
                  {{ legalGuardian2.id }}
                </div>
              </div>

              <div class="item-group">
                <div class="paragraph-body1-EN">中文姓名</div>
                <div class="paragraph-body1 break-word">
                  {{ legalGuardian2.chineseName }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">英文姓名</div>
                <div class="paragraph-body1 break-word">
                  {{ legalGuardian2.engName }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">出生年月日</div>
                <div class="paragraph-body1 break-word">
                  {{
                    legalGuardian2.YOB.label +
                    legalGuardian2.MOB.label +
                    legalGuardian2.DOB.label
                  }}
                </div>
              </div>
            </div>
          </div>
          <!--法定代理人2區塊END-->
        </div>
      </div>

      <div
        v-if="
          (legalGuardian1.id != undefined &&
            legalGuardian1.id != '' &&
            legalGuardian1.id != null) ||
          (legalGuardian2.id != undefined &&
            legalGuardian2.id != '' &&
            legalGuardian2.id != null)
        "
        class="divider"
      ></div>

      <!-- 法定代理人 全部 start-->

      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">開戶目的</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goBackDataInput('DataInput_3_digital')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">存款資金來源</div>
            <div class="paragraph-body1 break-word">
              {{ accountPurpose.wealthSource.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">資產財富來源</div>
            <div class="paragraph-body1 break-word">
              {{ accountPurpose.fundsSourcePurpose.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">預期交易金額</div>
            <div class="paragraph-body1 break-word">
              {{ accountPurpose.expectedTransactionAmount.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">預計交易頻率</div>
            <div class="paragraph-body1 break-word">
              {{ accountPurpose.expectedTransactionFrequency.label }}
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>
      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">帳戶升級</div>
          <div
            class="paragraph-body1-Link hover-pointer"
            style="color: var(--primary-color)"
            @click="goBackDataInput('DataInput_4_digital')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <div v-if="existAccountUpgrade">
            <div class="item-accountName">
              <div class="heading-h6">臺幣帳戶</div>
            </div>
            <div
              v-for="(account, index) in accountUpgrade.accountList"
              :key="index"
            >
              <template v-if="account.upgradeTwAccount">
                <div class="item-group">
                  <div class="paragraph-body1-EN">帳戶</div>
                  <div class="paragraph-body1 break-word">
                    <div class="item-group-4">
                      <div>{{ account.productDesc }}</div>
                      <div>{{ account.account }}</div>
                    </div>
                  </div>
                </div>
                <div class="item-group">
                  <div class="paragraph-body1-EN">升級項目</div>
                  <div class="paragraph-body1 break-word">
                    {{ renderProductType(account) }}
                  </div>
                </div>
                <div class="item-group">
                  <div class="paragraph-body1-EN">是否需要存摺</div>
                  <div class="paragraph-body1 break-word">
                    {{ account.booktype === "Y" ? "需要" : "不需要" }}
                  </div>
                </div>
              </template>
            </div>
          </div>

          <div v-if="existFcAccountUpgrade">
            <div class="item-accountName">
              <div class="heading-h6">外幣帳戶</div>
            </div>
            <div
              v-for="(account, index) in fcAccountUpgrade.accountList"
              :key="index"
            >
              <template v-if="account.upgradeFceAccount">
                <div class="item-group">
                  <div class="paragraph-body1-EN">帳戶</div>
                  <div class="paragraph-body1 break-word">
                    <div div class="item-group-4">
                      <div>{{ account.prodName }}</div>
                      <div>{{ account.fcAccount }}</div>
                    </div>
                  </div>
                </div>
                <div class="item-group">
                  <div class="paragraph-body1-EN">升級項目</div>
                  <div class="paragraph-body1 break-word">
                    {{ "綜合活期存款" }}
                  </div>
                </div>
                <div class="item-group">
                  <div class="paragraph-body1-EN">是否需要存摺</div>
                  <div class="paragraph-body1 break-word">
                    {{ account.fcBookType === "Y" ? "需要" : "不需要" }}
                  </div>
                </div>
              </template>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="item-group-landscape">
      <Button outlined @click="goBack">上一步</Button>
      <Button @click="nextStep">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";

// Pinia

const router = useRouter();
const userInfoStore = useUserInfoStore();
const personalData = computed(() => userInfoStore.personalData);
const legalGuardian1 = computed(() => userInfoStore.legalGuardian1);
const legalGuardian2 = computed(() => userInfoStore.legalGuardian2);
const accountPurpose = computed(() => userInfoStore.accountPurpose);
const accountUpgrade = computed(() => userInfoStore.accountUpgrade);
const fcAccountUpgrade = computed(() => userInfoStore.fcAccountUpgrade);
const existAccountUpgrade = computed(() =>
  userInfoStore.accountUpgrade.accountList.some((i) => i.upgradeTwAccount)
);
const existFcAccountUpgrade = computed(() =>
  userInfoStore.fcAccountUpgrade.accountList.some((i) => i.upgradeFceAccount)
);

//check var have value,if null set blank
userInfoStore.legalGuardian1.YOB = userInfoStore.legalGuardian1.YOB
  ? userInfoStore.legalGuardian1.YOB
  : "";

userInfoStore.legalGuardian1.MOB = userInfoStore.legalGuardian1.MOB
  ? userInfoStore.legalGuardian1.MOB
  : "";

userInfoStore.legalGuardian1.DOB = userInfoStore.legalGuardian1.DOB
  ? userInfoStore.legalGuardian1.DOB
  : "";

// 根據產品類別顯示
const renderProductType = (account) => {
  const { productType = "" } = account;

  if (["2102", "2002"].includes(productType)) return "活期儲蓄存款";

  if (["2104", "2004"].includes(productType)) return "綜合活期儲蓄存款";

  return "";
};

const goBackDataInput = (url) => {
  router.push({ name: url });
};

const goBack = () => {
  router.push({ name: "DataInput_4_digital" });
};

const nextStep = () => {
  aoaDataUpload("8");
  router.push({ name: "BookBank_digital" });
};
</script>

<style scoped>
.item-accountName {
  display: flex;
  align-items: center;
  background-color: #f6f7f8;
  padding: 2px 8px;
  width: 100%;
  height: 28px;
}

.item-group {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 8px; /* 可選，讓左右有間距 */
}

.item-group-4 {
  align-items: flex-end;
}

.paragraph-body1 {
  max-width: 100%;
  color: var(--text-color);
  text-align: right;
}

.paragraph-body1-EN {
  white-space: nowrap; /* 不換行 */
  flex-shrink: 0; /* 不被壓縮 */
  color: var(--neutral-500-color);
}

.break-word {
  overflow-wrap: break-word;
  word-break: break-all;
  white-space: normal;
}
</style>
