<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">同一關係人資料表</div>
    </div>
    <div class="item-group-20">
      <div class="heading-h5">本人資料</div>
      <!--中文姓名start-->
      <div class="item-group">
        <div class="paragraph-body1-EN">中文姓名</div>
        <div class="paragraph-body1">
          <div>{{ faceMeInfo.clientName }}</div>
        </div>
      </div>
      <!--中文姓名end-->
      <!--身分證字號start-->
      <div class="item-group">
        <div class="paragraph-body1-EN">身分證字號</div>
        <div class="paragraph-body1">
          <div>{{ personalData.personalId }}</div>
        </div>
      </div>

      <!--身分證字號end-->

      <div class="divider"></div>

      <!--配偶資料start-->
      <template v-if="personalData.marriage === '2'">
        <div class="heading-h5">配偶資料</div>
        <FieldInput
          title="姓名"
          placeholder="請輸入姓名"
          v-model="personalData.relation.spouseName"
          maxLength="15"
          :type="errors.spouseName.type"
          :message="errors.spouseName.message"
          @update:modelValue="updateError(errors, 'spouseName')"
        />
        <FieldInput
          title="身分證字號"
          placeholder="請輸入身分證字號"
          v-model="personalData.relation.spouseIdNo"
          maxLength="10"
          :type="errors.spouseIdNo.type"
          :message="errors.spouseIdNo.message"
          @input="handleInput"
          @clear="handleIDClear"
        />
      </template>
      <!--配偶資料end-->

      <!--二等親以內血親start-->
      <div
        v-for="(otherPerson, index) in personalData.relation?.otherPerson"
        :key="otherPerson.id"
        class="account-item"
      >
        <div class="item-group-20">
          <div class="item-group">
            <div class="heading-h5">二等親以內血親</div>
            <div
              class="paragraph-body0"
              style="color: var(--primary-color)"
              v-if="personalData.relation?.otherPerson.length >= 2"
              @click="deletePerson(index)"
            >
              移除
            </div>
            <Checkbox
              key="otherPerson"
              :options="checkboxItems"
              v-model="personalData.relation.checkboxState.otherPerson"
              v-if="personalData.relation?.otherPerson.length === 1"
              @update:modelValue="handleOtherPersonCheckbox"
            />
          </div>
          <FieldInput
            title="稱謂"
            placeholder="請輸入稱謂"
            v-model="otherPerson.title"
            :type="getError('otherPerson', otherPerson.id, 'title').type"
            :message="getError('otherPerson', otherPerson.id, 'title').message"
            @update:modelValue="
              updateError(errors, 'otherPerson', {
                groupId: otherPerson.id,
                fieldName: 'title',
              })
            "
          />
          <FieldInput
            title="姓名"
            placeholder="請輸入姓名"
            v-model="otherPerson.name"
            maxLength="15"
            :type="getError('otherPerson', otherPerson.id, 'name').type"
            :message="getError('otherPerson', otherPerson.id, 'name').message"
            @update:modelValue="
              updateError(errors, 'otherPerson', {
                groupId: otherPerson.id,
                fieldName: 'name',
              })
            "
          />

          <FieldInput
            title="身分證字號"
            placeholder="請輸入身分證字號"
            v-model="otherPerson.idNo"
            maxLength="10"
            :type="getError('otherPerson', otherPerson.id, 'idNo').type"
            :message="getError('otherPerson', otherPerson.id, 'idNo').message"
            @input="(e) => handleGroupIDInput(e, otherPerson)"
            @clear="handleGroupIDClear(otherPerson)"
          />
          <div
            v-if="
              index === personalData.relation.otherPerson?.length - 1 &&
              personalData.relation.checkboxState.otherPerson?.length !== 1 &&
              personalData.relation.otherPerson?.length < 20
            "
            class="item-group-landscape"
          >
            <div class="item-group-landscape" @click="addNewPerson">
              <img
                title="This is a tooltip"
                src="@/assets/images/btns/add.svg"
                alt="info icon"
              />
              <div class="paragraph-body1-Link paragraph-body0">再新增一個</div>
            </div>
          </div>
          <div class="divider"></div>
        </div>
      </div>
      <!--二等親以內血親end-->

      <!--本人擔任負責人之企業資料start-->
      <div
        v-for="(applicantCompany, index) in personalData.relation
          ?.applicantCompany"
        :key="index"
        class="account-item"
      >
        <div class="item-group-20">
          <div class="item-group">
            <div class="heading-h5">本人擔任負責人之企業資料</div>
            <div
              class="paragraph-body0"
              style="color: var(--primary-color)"
              v-if="personalData.relation?.applicantCompany.length >= 2"
              @click="deleteApplicantCompany(index)"
            >
              移除
            </div>
            <Checkbox
              key="applicantCompany"
              :options="checkboxItems"
              v-model="personalData.relation.checkboxState.applicantCompany"
              v-if="personalData.relation?.applicantCompany.length === 1"
              @update:modelValue="handleApplicantCompanyCheckbox"
            />
          </div>
          <FieldInput
            title="名稱"
            placeholder="請輸入名稱"
            v-model="applicantCompany.company"
            :type="
              getError('applicantCompany', applicantCompany.id, 'company').type
            "
            :message="
              getError('applicantCompany', applicantCompany.id, 'company')
                .message
            "
            @update:modelValue="
              updateError(errors, 'applicantCompany', {
                groupId: applicantCompany.id,
                fieldName: 'company',
              })
            "
          />
          <FieldInput
            title="營利事業統一編號"
            placeholder="請輸入營利事業統一編號"
            v-model="applicantCompany.companyId"
            maxLength="8"
            inputmode="numeric"
            :type="
              getError('applicantCompany', applicantCompany.id, 'companyId')
                .type
            "
            :message="
              getError('applicantCompany', applicantCompany.id, 'companyId')
                .message
            "
            @update:modelValue="
              updateError(errors, 'applicantCompany', {
                groupId: applicantCompany.id,
                fieldName: 'companyId',
              })
            "
          />
          <FieldInput
            title="擔任職務"
            placeholder="請輸入擔任職務"
            v-model="applicantCompany.jobTitle"
            :type="
              getError('applicantCompany', applicantCompany.id, 'jobTitle').type
            "
            :message="
              getError('applicantCompany', applicantCompany.id, 'jobTitle')
                .message
            "
            @update:modelValue="
              updateError(errors, 'applicantCompany', {
                groupId: applicantCompany.id,
                fieldName: 'jobTitle',
              })
            "
          />
          <FieldInput
            title="備註"
            placeholder="請輸入備註"
            v-model="applicantCompany.remark"
            :type="
              getError('applicantCompany', applicantCompany.id, 'remark').type
            "
            :message="
              getError('applicantCompany', applicantCompany.id, 'remark')
                .message
            "
            @update:modelValue="
              updateError(errors, 'applicantCompany', {
                groupId: applicantCompany.id,
                fieldName: 'remark',
              })
            "
          />
          <div
            class="item-group-landscape"
            v-if="
              index === personalData.relation.applicantCompany?.length - 1 &&
              personalData.relation.checkboxState.applicantCompany?.length !==
                1 &&
              personalData.relation.applicantCompany?.length < 20
            "
          >
            <div class="item-group-landscape" @click="addNewApplicantCompany">
              <img
                title="This is a tooltip"
                src="@/assets/images/btns/add.svg"
                alt="info icon"
              />
              <div class="paragraph-body1-Link paragraph-body0">再新增一個</div>
            </div>
          </div>
          <div
            class="divider"
            v-if="
              personalData.marriage === '2' ||
              index !== personalData.relation?.applicantCompany.length - 1
            "
          ></div>
        </div>
      </div>

      <!--本人擔任負責人之企業資料end-->

      <!--配偶擔任負責人之企業資料start-->
      <div v-if="personalData.marriage === '2'" class="item-group-20">
        <div
          v-for="(spouseCompany, index) in personalData.relation?.spouseCompany"
          :key="index"
          class="account-item"
        >
          <div class="item-group-20">
            <div class="item-group">
              <div class="heading-h5">配偶擔任負責人之企業資料</div>
              <div
                class="paragraph-body0"
                style="color: var(--primary-color)"
                v-if="personalData.relation?.spouseCompany.length >= 2"
                @click="deleteSpouseCompany(index)"
              >
                移除
              </div>
              <Checkbox
                key="spouseCompany"
                :options="checkboxItems"
                v-model="personalData.relation.checkboxState.spouseCompany"
                v-if="personalData.relation?.spouseCompany.length === 1"
                @update:modelValue="handleSpouseCompanyCheckbox"
              />
            </div>
            <FieldInput
              title="名稱"
              placeholder="請輸入名稱"
              v-model="spouseCompany.company"
              :type="
                getError('spouseCompany', spouseCompany.id, 'company').type
              "
              :message="
                getError('spouseCompany', spouseCompany.id, 'company').message
              "
              @update:modelValue="
                updateError(errors, 'spouseCompany', {
                  groupId: spouseCompany.id,
                  fieldName: 'company',
                })
              "
            />
            <FieldInput
              title="營利事業統一編號"
              placeholder="請輸入營利事業統一編號"
              v-model="spouseCompany.companyId"
              maxLength="8"
              inputmode="numeric"
              :type="
                getError('spouseCompany', spouseCompany.id, 'companyId').type
              "
              :message="
                getError('spouseCompany', spouseCompany.id, 'companyId').message
              "
              @update:modelValue="
                updateError(errors, 'spouseCompany', {
                  groupId: spouseCompany.id,
                  fieldName: 'companyId',
                })
              "
            />
            <FieldInput
              title="擔任職務"
              placeholder="請輸入擔任職務"
              v-model="spouseCompany.jobTitle"
              :type="
                getError('spouseCompany', spouseCompany.id, 'jobTitle').type
              "
              :message="
                getError('spouseCompany', spouseCompany.id, 'jobTitle').message
              "
              @update:modelValue="
                updateError(errors, 'spouseCompany', {
                  groupId: spouseCompany.id,
                  fieldName: 'jobTitle',
                })
              "
            />
            <FieldInput
              title="備註"
              placeholder="請輸入備註"
              v-model="spouseCompany.remark"
              :type="getError('spouseCompany', spouseCompany.id, 'remark').type"
              :message="
                getError('spouseCompany', spouseCompany.id, 'remark').message
              "
              @update:modelValue="
                updateError(errors, 'spouseCompany', {
                  groupId: spouseCompany.id,
                  fieldName: 'remark',
                })
              "
            />
            <div
              class="item-group-landscape"
              v-if="
                index === personalData.relation.spouseCompany?.length - 1 &&
                personalData.relation.checkboxState.spouseCompany?.length !==
                  1 &&
                personalData.relation.spouseCompany?.length < 20
              "
            >
              <div class="item-group-landscape" @click="addNewSpouseCompany">
                <img
                  title="This is a tooltip"
                  src="@/assets/images/btns/add.svg"
                  alt="info icon"
                />
                <div class="paragraph-body1-Link paragraph-body0">
                  再新增一個
                </div>
              </div>
            </div>
            <div
              class="divider"
              v-if="index !== personalData.relation?.spouseCompany.length - 1"
            ></div>
          </div>
        </div>
      </div>
      <!--配偶擔任負責人之企業資料end-->
    </div>

    <!-- Buttons -->
    <div class="item-group-16" v-if="!isFormConfirmPage">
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
import { ref, reactive, onMounted, nextTick, computed } from "vue";
import { useRouter } from "vue-router";
import { previousRoute } from "@/router";

import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";

import { isEmpty, updateError, validateInputs } from "@/utils/helperUtils";

import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { formatIDInput } from "@/utils/formatUtils";
import { isValidIDorRCNumber } from "@/utils/verificationUtils";
import { scrollToFirstError } from "@/utils/validation";

// Pinia
const userInfoStore = useUserInfoStore();
const personalData = userInfoStore.personalData;
const faceMeInfo = userInfoStore.faceMeInfo;

const router = useRouter();

const isFormConfirmPage = computed(
  () => previousRoute.name === "CreditLoanApply_DataInput4"
);

const checkboxItems = [
  {
    key: "none",
    text: "無",
    disabled: false,
    error: false,
  },
];

const handleOtherPersonCheckbox = (e) => {
  resetOtherPerson();

  if (e[0]?.disabled !== undefined) {
    addNewPerson({ type: "disabled", validator: [] });
  } else {
    addNewPerson();
  }
};

const handleApplicantCompanyCheckbox = (e) => {
  resetApplicantCompany();
  if (e[0]?.disabled !== undefined) {
    addNewApplicantCompany({ type: "disabled", validator: [] });
  } else {
    addNewApplicantCompany();
  }
};

const handleSpouseCompanyCheckbox = (e) => {
  resetSpouseCompany();
  if (e[0]?.disabled !== undefined) {
    addNewSpouseCompany({ type: "disabled", validator: [] });
  } else {
    addNewSpouseCompany();
  }
};

const errors = reactive({
  spouseName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        personalData.marriage === "1" ||
        !isEmpty(personalData.relation.spouseName) ||
        "請輸入姓名",
    ],
  },
  spouseIdNo: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        personalData.marriage === "1" ||
        validatePersonalId(personalData.relation.spouseIdNo),
    ],
  },

  // 動態欄位 errors 變成一個陣列
  otherPerson: [],
  applicantCompany: [],
  spouseCompany: [],
});

/**
 * 共用驗證規則
 * @param {string} values
 * @param {*} key
 * @param {*} config 可傳入type, validator[]
 */
const createError = (values, key, config = {}) => {
  const errorsConfig = {
    title: [() => !isEmpty(values[key]) || "請輸入稱謂"],
    name: [() => !isEmpty(values[key]) || "請輸入姓名"],
    idNo: [() => validatePersonalId(values[key])],
    company: [() => !isEmpty(values[key]) || "請輸入名稱"],
    companyId: [() => !isEmpty(values[key]) || "請輸入營利事業統一編號"],
    jobTitle: [() => !isEmpty(values[key]) || "請輸入擔任職務"],
    remark: [],
  };
  return {
    type: "default",
    message: "",
    valid: true,
    validator: errorsConfig[key],
    ...config,
  };
};

/** 取得Error狀態 */
const getError = (group, groupId, fieldName) => {
  const groupError = errors[group].find((g) => g.id === groupId);
  return (
    groupError?.[fieldName] ?? { type: "default", message: "", valid: true }
  );
};

let nextInputGroupId = ref(1);

/** 重置二等親以內血親 */
const resetOtherPerson = () => {
  nextInputGroupId.value = 1;
  personalData.relation.otherPerson = [];
  errors.otherPerson = [];
};

/** 新增二等親以內血親 */
const addNewPerson = (config = {}) => {
  const id = nextInputGroupId.value++;

  // 這一組欄位的值
  const values = reactive({
    id,
    title: "",
    name: "",
    idNo: "",
  });

  personalData.relation.otherPerson.push(values);

  errors.otherPerson.push({
    id,
    title: createError(values, "title", config),
    name: createError(values, "name", config),
    idNo: createError(values, "idNo", config),
  });
};

/** 刪除二等親以內血親 */
const deletePerson = (index) => {
  personalData.relation.otherPerson.splice(index, 1);
  errors.otherPerson.splice(index, 1); //移除對應錯誤狀態
};

let nextApplicantCompanyId = ref(1);

/** 重置本人擔任負責人之企業資料 */
const resetApplicantCompany = () => {
  nextApplicantCompanyId.value = 1;
  personalData.relation.applicantCompany = [];
  errors.applicantCompany = [];
};

/** 新增本人擔任負責人之企業資料 */
const addNewApplicantCompany = (config = {}) => {
  const id = nextApplicantCompanyId.value++;
  // 這一組欄位的值
  const values = reactive({
    id,
    company: "", // 公司名稱
    companyId: "", // 公司統編
    jobTitle: "", // 職稱
    remark: "", // 備註
  });

  personalData.relation.applicantCompany.push(values);

  errors.applicantCompany.push({
    id,
    company: createError(values, "company", config),
    companyId: createError(values, "companyId", config),
    jobTitle: createError(values, "jobTitle", config),
    remark: createError(values, "remark", config),
  });
};

/** 刪除本人擔任負責人之企業資料 */
const deleteApplicantCompany = (index) => {
  personalData.relation.applicantCompany.splice(index, 1);
  errors.applicantCompany.splice(index, 1); //移除對應錯誤狀態
};

let nextSpouseCompanyId = ref(1);

/** 重置配偶擔任負責人之企業資料 */
const resetSpouseCompany = () => {
  nextSpouseCompanyId.value = 1;
  personalData.relation.spouseCompany = [];
  errors.spouseCompany = [];
};

/** 新增配偶擔任負責人之企業資料 */
const addNewSpouseCompany = (config = {}) => {
  const id = nextSpouseCompanyId.value++;
  // 這一組欄位的值
  const values = reactive({
    id,
    company: "", // 公司名稱
    companyId: "", // 公司統編
    jobTitle: "", // 職稱
    remark: "", // 備註
  });
  personalData.relation.spouseCompany.push(values);

  // 婚姻狀況 1:未婚 不做檢核
  if (personalData.marriage === "1") {
    config.validator = [];
  }

  errors.spouseCompany.push({
    id,
    company: createError(values, "company", config),
    companyId: createError(values, "companyId", config),
    jobTitle: createError(values, "jobTitle", config),
    remark: createError(values, "remark", config),
  });
};

/** 刪除配偶擔任負責人之企業資料 */
const deleteSpouseCompany = (index) => {
  personalData.relation.spouseCompany.splice(index, 1);
  errors.spouseCompany.splice(index, 1); //移除對應錯誤狀態
};

/** spouseIdNo 身分證輸入事件*/
const handleInput = (e) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  personalData.relation.spouseIdNo = formatted;

  updateError(errors, "spouseIdNo");
};

/** spouseIdNo 身分證清空事件-更新狀態 */
const handleIDClear = () => {
  updateError(errors, "spouseIdNo");
};

/** otherPerson 身分證輸入事件*/
const handleGroupIDInput = (e, otherPerson) => {
  const val = e.target.value;
  const formatted = formatIDInput(val);

  otherPerson.idNo = formatted;

  updateError(errors, "otherPerson", {
    groupId: otherPerson.id,
    fieldName: "idNo",
  });
};

/** otherPerson 身分證清空事件-更新狀態 */
const handleGroupIDClear = (otherPerson) => {
  updateError(errors, "otherPerson", {
    groupId: otherPerson.id,
    fieldName: "idNo",
  });
};

/** 身分證字號驗證 */
const validatePersonalId = (value) => {
  // 只檢查台灣身分證
  let errorStr = isValidIDorRCNumber(value, 1);

  return errorStr.length ? errorStr : true;
};

onMounted(() => {
  // 二等親以內血親
  if (personalData.relation.checkboxState.otherPerson.length === 1) {
    resetOtherPerson();
    addNewPerson({ type: "disabled", validator: [] });
  } else if (personalData.relation.otherPerson.length === 0) {
    // 第一次進入建立資料
    addNewPerson();
  }

  // 本人擔任負責人之企業資料
  if (personalData.relation.checkboxState.applicantCompany.length === 1) {
    resetApplicantCompany();
    addNewApplicantCompany({ type: "disabled", validator: [] });
  } else if (personalData.relation.applicantCompany.length === 0) {
    // 第一次進入建立資料
    addNewApplicantCompany();
  }

  //配偶擔任負責人之企業資料
  // 婚姻狀況 1:未婚
  if (personalData.marriage === "1") return;

  // 婚姻狀況 2:已婚
  if (personalData.marriage === "2" && !personalData.relation.spouseName) {
    personalData.relation.spouseName = faceMeInfo.marriage;
  }
  if (personalData.relation.checkboxState.spouseCompany.length === 1) {
    resetSpouseCompany();
    addNewSpouseCompany({ type: "disabled", validator: [] });
  } else if (personalData.relation.spouseCompany.length === 0) {
    // 第一次進入建立資料
    addNewSpouseCompany();
  }
});

/** 上一步 */
const goBack = () => {
  router.push({ name: "CreditLoanApply_DataInput3" });
};

/** 下一步 */
const nextStep = async () => {
  const formValid = validateInputs(errors);
  if (formValid) {
    router.push({ name: "CreditLoanApply_DataInput4" });
  } else {
    await nextTick();
    scrollToFirstError();
  }
};
</script>

<style scoped>
.add-account-text {
  text-align: left;
  color: var(--primary-color);
}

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
</style>
