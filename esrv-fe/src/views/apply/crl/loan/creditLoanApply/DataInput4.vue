<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">請確認您的資料</div>
    </div>
    <div class="heading-h5">請再次檢查內容，檢查無誤後，點選下一步。</div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">申請項目</div>
        <div
          class="paragraph-body0"
          style="color: var(--primary-color)"
          @click="goBackDataInput('CreditLoanApply_DataInput1')"
        >
          修改
        </div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">貸款類型</div>
          <div class="paragraph-body1">
            <div>{{ loanType }}</div>
          </div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">貸款期數</div>
          <div class="paragraph-body1">{{ applyDetails.loanMonths }}</div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">貸款金額</div>
          <div class="paragraph-body1">
            NT$ {{ applyDetails.debtdollar }}萬 元整
          </div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">{{ deductionAccountTitle }}</div>
          <div class="paragraph-body1">{{ applyDetails.bankAccount }}</div>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-16">
      <div class="item-group">
        <div class="heading-h5">契約書收受方式</div>
        <div
          class="paragraph-body0"
          style="color: var(--primary-color)"
          @click="goBackDataInput('CreditLoanApply_DataInput1')"
        >
          修改
        </div>
      </div>
      <div class="item-group-20">
        <div class="item-group">
          <div class="paragraph-body1-EN">提供方式</div>
          <div class="paragraph-body1">
            <div>以電子契約書提供</div>
            <div>{{ personalData.email }}</div>
          </div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">契約起日</div>
          <div class="paragraph-body1">{{ applyDetails.startDate }}</div>
        </div>
        <div class="item-group" v-if="productParam === 'creditLoanApply'">
          <div class="paragraph-body1-EN">繳款日</div>
          <div class="paragraph-body1">{{ applyDetails.payDate }}</div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">授扣帳戶</div>
          <div class="paragraph-body1">{{ deductionAccountType }}</div>
        </div>
        <div class="item-group">
          <div class="paragraph-body1-EN">利率調整<br />通知方式</div>
          <div class="paragraph-body1">
            {{
              applyDetails.noticeMethod === "1"
                ? "簡訊"
                : applyDetails.noticeMethod === "2"
                ? "元大e櫃檯"
                : applyDetails.noticeMethod === "3"
                ? "網銀"
                : ""
            }}
          </div>
        </div>
      </div>
    </div>

    <div class="divider"></div>

    <div class="item-group-24">
      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">個人資料</div>
          <div
            class="paragraph-body0"
            style="color: var(--primary-color)"
            @click="goBackDataInput('CreditLoanApply_DataInput2')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">中文姓名</div>
            <div class="paragraph-body1" data-astar="Display">
              {{ custInfo.name }}
            </div>
          </div>
          <div class="item-group" v-if="personalData.romanNameFlag === 'Y'">
            <div class="paragraph-body1-EN">羅馬拼音</div>
            <div class="paragraph-body1">{{ personalData.romanName }}</div>
          </div>
          <!-- <div class="item-group">
              <div class="paragraph-body1-EN">出生地</div>
              <div class="paragraph-body1">{{ personalData.birthPlace.label }}</div>
            </div> -->
          <div class="item-group">
            <div class="paragraph-body1-EN">發證日期</div>
            <div class="paragraph-body1">
              {{ personalData.issueYear.label
              }}{{ personalData.issueMonth.label
              }}{{ personalData.issueDay.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">發證地點</div>
            <div class="paragraph-body1">
              {{ personalData.issuePlace.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">換補發</div>
            <div class="paragraph-body1">
              {{ personalData.cardStatus.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">性別</div>
            <div class="paragraph-body1">
              {{ personalData.gender === "M" ? "男" : "女" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">婚姻狀況</div>
            <div class="paragraph-body1">
              {{ personalData.marriage === "2" ? "已婚" : "未婚" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">學歷</div>
            <div class="paragraph-body1">
              {{ personalData.education.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">戶籍地址</div>
            <div class="paragraph-body1">{{ personalData.householdAddr }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">戶籍電話</div>
            <div class="paragraph-body1">{{ showData.householdTelPhone }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">通訊地址</div>
            <div class="paragraph-body1">{{ personalData.contactAddr }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">現居電話</div>
            <div class="paragraph-body1">{{ showData.contactTelPhone }}</div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div class="item-group-16">
        <div class="item-group">
          <div class="heading-h5">職業及收入資料</div>
          <div
            class="paragraph-body0"
            style="color: var(--primary-color)"
            @click="goBackDataInput('CreditLoanApply_DataInput3')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20">
          <div class="item-group">
            <div class="paragraph-body1-EN">公司名稱</div>
            <div class="paragraph-body1">
              {{ employmentInformation.company }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">公司統編</div>
            <div class="paragraph-body1">
              {{ employmentInformation.companyId }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">行業類別</div>
            <div class="paragraph-body1">
              {{ employmentInformation.industryCode.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">職務類別</div>
            <div class="paragraph-body1">
              {{ employmentInformation.jobType.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">公司地址</div>
            <div class="paragraph-body1">
              {{ employmentInformation.companyAddr }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">公司電話</div>
            <div class="paragraph-body1">{{ showData.companyPhone }}</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">職稱</div>
            <div class="paragraph-body1">
              {{ employmentInformation.jobTitle }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">到職日</div>
            <div class="paragraph-body1">
              {{ employmentInformation.arrivalDateYear.label
              }}{{ employmentInformation.arrivalDateMonth.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">雇用型態</div>
            <div class="paragraph-body1">
              {{ employmentInformation.employeeType.label }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">月收入</div>
            <div class="paragraph-body1">
              NT${{ employmentInformation.monthIncome }}元整
            </div>
          </div>
        </div>
      </div>

      <div class="divider"></div>

      <div
        class="item-group-16"
        v-if="applyDetails.debtdollar > 200 && personalData.relationFlag"
      >
        <div class="item-group">
          <div class="heading-h5">同一關係人資料表</div>
          <div
            class="paragraph-body0"
            style="color: var(--primary-color)"
            @click="goBackDataInput('CreditLoanApply_DataInput6')"
          >
            修改
          </div>
        </div>
        <div class="item-group-20" v-if="personalData.marriage === '2'">
          <div class="item-accountName">
            <div class="heading-h6">配偶資料</div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">姓名</div>
            <div class="paragraph-body1">
              {{ personalData.relation.spouseName || "-" }}
            </div>
          </div>
          <div class="item-group">
            <div class="paragraph-body1-EN">身分證字號</div>
            <div class="paragraph-body1">
              {{ personalData.relation.spouseIdNo || "-" }}
            </div>
          </div>
        </div>
        <div
          v-for="(person, index) in personalData.relation?.otherPerson"
          :key="index"
        >
          <div class="item-group-20">
            <div class="item-accountName">
              <div class="heading-h6">二等親以內血親</div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">稱謂</div>
              <div class="paragraph-body1">{{ person.title || "-" }}</div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">姓名</div>
              <div class="paragraph-body1">{{ person.name || "-" }}</div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">身分證字號</div>
              <div class="paragraph-body1">{{ person.idNo || "-" }}</div>
            </div>
          </div>
        </div>
        <div
          v-for="(applicantCompany, index) in personalData.relation
            ?.applicantCompany"
          :key="index"
        >
          <div class="item-group-20">
            <div class="item-accountName">
              <div class="heading-h6">本人擔任負責人之企業資料</div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">名稱</div>
              <div class="paragraph-body1">
                {{ applicantCompany.company || "-" }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">營利事業統一編號</div>
              <div class="paragraph-body1">
                {{ applicantCompany.companyId || "-" }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">擔任職務</div>
              <div class="paragraph-body1">
                {{ applicantCompany.jobTitle || "-" }}
              </div>
            </div>
            <div class="item-group">
              <div class="paragraph-body1-EN">備註</div>
              <div class="paragraph-body1">
                {{ applicantCompany.remark || "-" }}
              </div>
            </div>
          </div>
        </div>
        <div v-if="personalData.marriage === '2'">
          <div
            v-for="(spouseCompany, index) in personalData.relation
              ?.spouseCompany"
            :key="index"
          >
            <div class="item-group-20">
              <div class="item-accountName">
                <div class="heading-h6">配偶擔任負責人之企業資料</div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">名稱</div>
                <div class="paragraph-body1">
                  {{ spouseCompany.company || "-" }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">營利事業統一編號</div>
                <div class="paragraph-body1">
                  {{ spouseCompany.companyId || "-" }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">擔任職務</div>
                <div class="paragraph-body1">
                  {{ spouseCompany.jobTitle || "-" }}
                </div>
              </div>
              <div class="item-group">
                <div class="paragraph-body1-EN">備註</div>
                <div class="paragraph-body1">
                  {{ spouseCompany.remark || "-" }}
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
import { computed, ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";
import Button from "@/components/Button.vue";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { convertADtoROCYear } from "@/utils/dateUtils";
import { isOverAgeDateOnly } from "@/utils/dateUtils";

const router = useRouter();
const route = useRoute();
const userInfoStore = useUserInfoStore();
const custInfo = computed(() => userInfoStore.custInfo);
const personalData = computed(() => userInfoStore.personalData);
const employmentInformation = computed(
  () => userInfoStore.employmentInformation
);
const applyDetails = computed(() => userInfoStore.applyDetails);

const isOverAge = ref(false);
const productParam = route.params.product;

const loanType = computed(() =>
  productParam === "creditLoanApply" ? "循環型" : "分期型"
);
const deductionAccountTitle = computed(() =>
  productParam === "creditLoanApply" ? "透支帳戶" : "撥款帳戶"
);
const deductionAccountType = computed(() =>
  productParam === "creditLoanApply" ? "同透支帳戶" : "同撥款帳戶"
);

const showData = ref({
  householdTelPhone: "",
  contactTelPhone: "",
  companyPhone: "",
});

const getCpmbinationData = () => {
  if (personalData.value.householdZip && personalData.value.householdTel) {
    showData.value.householdTelPhone =
      "(" +
      personalData.value.householdZip +
      ")" +
      personalData.value.householdTel;
  }
  if (personalData.value.currentZip && personalData.value.currentTel) {
    showData.value.contactTelPhone =
      "(" + personalData.value.currentZip + ")" + personalData.value.currentTel;
  }
  if (
    employmentInformation.value.companyZip &&
    employmentInformation.value.companyTel
  ) {
    if (employmentInformation.value.companyExt) {
      showData.value.companyPhone =
        "(" +
        employmentInformation.value.companyZip +
        ")" +
        employmentInformation.value.companyTel +
        "#" +
        employmentInformation.value.companyExt;
    } else {
      showData.value.companyPhone =
        "(" +
        employmentInformation.value.companyZip +
        ")" +
        employmentInformation.value.companyTel;
    }
  }
};

const goBackDataInput = (url) => {
  router.push({ name: url });
};

// 取今日日期(民國年月日)
const getNewROCDate = computed(() => {
  const date = new Date();
  const year = convertADtoROCYear(date.getFullYear());
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
});

const goBack = () => {
  router.push({ name: "CreditLoanApply_DataInput3" });
};

const nextStep = () => {
  if (personalData.value.education.value === "6" || isOverAge.value) {
    router.push({ name: "CreditLoanApply_DataInput5" });
  } else {
    router.push({ name: "CreditLoanApply_Preview" });
  }
};

onMounted(() => {
  getCpmbinationData();

  // 重組資料
  if (!applyDetails.value.startDate) {
    // 契約起日
    if (productParam === "creditLoanApply") {
      applyDetails.value.startDate = `預計額度開通日：${getNewROCDate.value}（依本行實際額度開通日期為準）`;
    } else {
      applyDetails.value.startDate = `預計撥款日：${getNewROCDate.value}（依本行實際撥款日期為準）`;
    }
  }
  if (!applyDetails.value.payDate) {
    // 繳款日
    applyDetails.value.payDate =
      "自實際動用日起，按日計息，每月二十日結算利息乙次";
  }

  const birthday = custInfo.value.birthday || personalData.value.birthday;
  /** 判斷有無超過年齡跳轉關懷問卷 */
  if (birthday) {
    isOverAge.value = isOverAgeDateOnly(birthday, 65);
  }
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

.item-accountName {
  display: flex;
  align-items: center;
  background-color: #f6f7f8;
  padding: 2px 8px;
  height: 28px;
}
</style>
