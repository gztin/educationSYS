<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">確認開戶資料</div>
      </div>

      <div class="item-group-24">
        <div class="item-group-4">
          <div class="heading-h5">
            你的服務分行為{{ personalData.branchName }}
          </div>
          <div class="paragraph-body1 break-word">
            {{ personalData.branchAddr }}
          </div>
        </div>

        <div class="divider"></div>
        <div class="item-group-16">
          <div class="item-group">
            <div class="heading-h5">基本資料</div>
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
              <div class="paragraph-body1-EN">英文姓名</div>
              <div class="paragraph-body1 break-word">
                {{ personalData.englishName }}
              </div>
            </div>

            <div class="item-group">
              <div class="paragraph-body1-EN">原住民姓名</div>
              <div class="paragraph-body1 break-word">
                {{
                  personalData.hasIndigenousName === "Y"
                    ? personalData.indigenousName
                    : "無"
                }}
              </div>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="item-group-16">
          <div class="item-group">
            <div class="heading-h5">通訊資料</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(1, 'modify')"
            >
              修改
            </div>
          </div>
          <div class="item-group-20">
            <div class="item-group">
              <div class="paragraph-body1-EN">聯絡電話</div>
              <div class="paragraph-body1 break-word"></div>
              <div>
                {{
                  getPhone(
                    contactData.areaCode,
                    contactData.telephone,
                    contactData.extensionNumber
                  )
                }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">戶籍地址</div>
              <div class="paragraph-body1 break-word">
                {{ fullRegisteredAddress }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">通訊地址</div>
              <div class="paragraph-body1 break-word">
                {{
                  fullMailingAddress.length === 0 ? "無" : fullMailingAddress
                }}
              </div>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="item-group-16">
          <div class="item-group">
            <div class="heading-h5">職業資料</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(2, 'modify')"
            >
              修改
            </div>
          </div>

          <div class="item-group-20">
            <div class="item-group">
              <div class="paragraph-body1-EN">任職公司</div>
              <div class="paragraph-body1 break-word">
                {{ occupationData.employer }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">職業類別</div>
              <div class="paragraph-body1 break-word">
                {{ occupationData.occupation.label }}
              </div>
            </div>
            <div class="item-group" v-if="occupationData.jobOtherDesc">
              <div class="paragraph-body1-EN">請敘明職業</div>
              <div class="paragraph-body1 break-word">
                {{ occupationData.jobOtherDesc }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">職務類別</div>
              <div class="paragraph-body1 break-word">
                {{ occupationData.jobType.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">行業別</div>
              <div class="paragraph-body1 break-word">
                {{ occupationData.subSector.label }}
              </div>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="item-group-16">
          <div class="item-group">
            <div class="heading-h5">開戶目的</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(3, 'modify')"
            >
              修改
            </div>
          </div>
          <div class="item-group-20">
            <div class="item-group">
              <div class="paragraph-body1-EN">開戶目的</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.accountPurpose?.label }}
              </div>
            </div>
            <div
              class="item-group"
              v-if="accountPurpose.accountPurpose.value === '02'"
            >
              <div class="paragraph-body1-EN">任職公司統一編號</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.unifiedBusinessNumber }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">每月預期交易金額</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.expectedTransactionAmountByMonth?.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">預期交易金額</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.expectedTransactionAmount?.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">預計交易頻率</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.expectedTransactionFrequency?.label }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">存款資金來源</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.wealthSource?.label }}
              </div>
            </div>
            <div
              class="item-group"
              v-if="accountPurpose.wealthSource?.value === '99'"
            >
              <div class="paragraph-body1-EN">其他說明</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.otherInformation }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">資產財富來源</div>
              <div class="paragraph-body1 break-word">
                {{ accountPurpose.fundsSourcePurpose?.label }}
              </div>
            </div>
          </div>
        </div>

        <div class="divider"></div>

        <div class="item-group-16">
          <div class="item-group">
            <div class="heading-h5">服務功能</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(4, 'modify')"
            >
              修改
            </div>
          </div>
          <div class="item-group-20">
            <div class="item-group">
              <div class="paragraph-body1-EN">晶片金融卡</div>
              <div class="paragraph-body1 break-word">
                {{ serviceFunction.debitCard === "Y" ? "申請" : "不申請" }}
              </div>
            </div>
            <div class="item-group" v-if="!serviceFunction.acctTypeThree">
              <div class="paragraph-body1-EN">晶片金融卡非約轉功能</div>
              <div class="paragraph-body1 break-word">
                {{
                  serviceFunction.nonAgreedTransfer === "Y" ? "開啟" : "不開啟"
                }}
              </div>
            </div>
            <!-- <div class="item-group" v-if="faceMeInfo.ageRange !== '5'">
              <div class="paragraph-body1-EN">晶片金融卡繳費功能</div>
              <div class="paragraph-body1 break-word">
                {{ serviceFunction.usePay === "Y" ? "開啟" : "不開啟" }}
              </div>
            </div> -->
            <div class="item-group" v-if="serviceFunction.showTel">
              <div class="paragraph-body1-EN">電話銀行</div>
              <div class="paragraph-body1 break-word">
                {{ serviceFunction.phoneBank === "Y" ? "開啟" : "不開啟" }}
              </div>
            </div>
            <div class="item-group" v-if="serviceFunction.showUser">
              <div class="paragraph-body1-EN">網銀銀行</div>
              <div class="paragraph-body1 break-word">
                {{ serviceFunction.networkUsername ? "開啟" : "不開啟" }}
              </div>
            </div>
            <div class="item-group" v-if="serviceFunction.showSecurities">
              <div class="paragraph-body1-EN">加開證劵帳戶</div>
              <div class="paragraph-body1 break-word">
                {{
                  serviceFunction.applySecuritiesAccount === "Y"
                    ? "同意"
                    : "不同意"
                }}
              </div>
            </div>
            <div
              class="item-group"
              v-if="
                serviceFunction.applySecuritiesAccount === 'Y' &&
                serviceFunction.showSecurities
              "
            >
              <div class="paragraph-body1-EN">專案推廣人</div>
              <div class="paragraph-body1 break-word">
                {{
                  serviceFunction.referrerId ? serviceFunction.referrerId : "無"
                }}
              </div>
            </div>
            <div class="item-group" v-if="serviceFunction.showCoupon">
              <div class="paragraph-body1-EN">優惠代碼</div>
              <div class="paragraph-body1 break-word">
                {{
                  serviceFunction.isCoupon === "Y"
                    ? serviceFunction.couponCode
                    : "無"
                }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div class="item-group-landscape">
        <Button outlined @click="goPrev(4)">上一步</Button>
        <Button @click="handleSubmit">確認</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { inject, computed } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useGlobalStore } from "@/stores/globalStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import userService from "@/apis/user.js";
import { aoaDataUpload } from "@/stores/open/aoa/digitalApply/aoaDataUpload";

const router = useRouter();

// Pinia
const userInfoStore = useUserInfoStore();
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();

const { setGlobalLoading } = useGlobalStore();
const personalData = userInfoStore.personalData;
const contactData = userInfoStore.contactData;
const occupationData = userInfoStore.occupationData;
const accountPurpose = userInfoStore.accountPurpose;
const serviceFunction = userInfoStore.serviceFunction;
const faceMeInfo = userVerificationStore.faceMeInfo;
const stepStatus = userInfoStore.stepStatus;

// inject
const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});
const goToResultPage = inject("goToResultPage", () => {});

const getPhone = (areaCode, telephone, extensionNumber) => {
  let area = areaCode?.value ? `${areaCode.value}-` : "";
  let phone = telephone ? telephone : "";
  let extension = extensionNumber ? ` 分機${extensionNumber}` : "";
  if (!area && !phone && !extension) return "無";
  return area + phone + extension;
};

const fullRegisteredAddress = computed(() => {
  return (
    (contactData.registeredZipCode || "") +
    " " +
    (contactData.registeredCity.label || "") +
    (contactData.registeredDistrict?.label || "") +
    (contactData.registeredLocalUnitsName || "") +
    (contactData.registeredLocalUnits?.label || "") +
    (contactData.registeredNeighborhood || "") +
    (contactData.registeredNeighborhood ? "鄰" : "") +
    (contactData.registeredAddress || "")
  );
});

const fullMailingAddress = computed(() => {
  return (
    (contactData.mailingZipCode || "") +
    " " +
    (contactData.mailingCity.label || "") +
    (contactData.mailingDistrict?.label || "") +
    // (contactData.mailingLocalUnitsName || "") +
    // (contactData.mailingLocalUnits?.label || "") +
    // (contactData.mailingNeighborhood || "") +
    // (contactData.mailingNeighborhood ? "鄰" : "") +
    (contactData.mailingAddress || "")
  );
});

const isAdult = computed(() => {
  return faceMeInfo.ageRange === "1" ? false : true;
});

const reuploadMissingSteps = async (missingSteps) => {
  const REQUIRED_STEPS = [1, 2, 3, 4, 5];
  try {
    setGlobalLoading(true);

    for (const step of missingSteps) {
      const res = await aoaDataUpload(step); // 若拋錯，會直接跳到外層 catch

      const savedStep = res?.body?.savedStep ?? step;

      userInfoStore.setSavedStepList(savedStep);
    }

    const allOk = REQUIRED_STEPS.every((s) =>
      userInfoStore.savedStepList.includes(s)
    );

    if (!allOk) {
      throw new Error("After reupload, required steps still missing.");
    }

    // 全部 OK
    return true;
  } catch (err) {
    // 讓呼叫端決定如何顯示錯誤
    throw new Error(err);
  } finally {
    setGlobalLoading(false);
  }
};

const handleSubmit = async () => {
  // 1) 判斷是否有欄位尚未填寫完成
  const firstError = stepStatus.find((item) => item.value === "N");
  if (firstError) {
    confirmPopupStore.showDialog({
      title: "貼心提醒",
      content: "你尚有部分資料未完成填寫，請補齊並確認後再送出申請！",
      cancelAble: false,
      buttonText2: "確定",

      buttonAction2: () => {
        goToStep(firstError.step, "modify");
      },
    });
    return;
  }
  const REQUIRED_STEPS = [1, 2, 3, 4, 5];
  // 2) 以後端認可的 savedStepList 再做一次保險檢查，如果缺任何一步（1~5），就逐步補打 aoaDataUpload
  const missingSteps = REQUIRED_STEPS.filter(
    (s) => !userInfoStore.savedStepList.includes(s)
  );

  if (missingSteps.length > 0) {
    try {
      await reuploadMissingSteps(missingSteps);
    } catch (error) {
      console.error("補打步驟失敗：", error);
      confirmPopupStore.showDialog({
        title: "系統提醒",
        content: "網路或系統異常，或步驟同步異常，請稍後再試。",
        cancelAble: false,
        buttonText2: "我知道了",
        buttonAction2: () => {},
      });
      return; // 中斷送出
    }
  }

  if (isAdult.value) {
    // 如果是從信託來的就不做 kyc
    if (personalData.displayTrustAct === "N") {
      goToResultPage();
      return;
    }
    // 判別是否進入KYC頁
    const request = {
      custId: personalData.custId ?? faceMeInfo.custId,
      birthday: personalData.birthday,
    };
    setGlobalLoading(true);
    try {
      const response = await userService.checkKycNeeds(request);
      if (response.status === 200 && response.body.isKycNeed === "1") {
        router.push({ name: "KycView" }); // 為導向KYC頁
      } else {
        goToResultPage();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setGlobalLoading(false);
    }
  } else {
    // 未成年導法定代理人頁
    goNext(6);
  }
};
</script>
<style scoped>
.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px; /* 可選，讓左右有間距 */
}

.paragraph-body1 {
  max-width: 100%;
  color: var(--text-color);
  text-align: left;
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
