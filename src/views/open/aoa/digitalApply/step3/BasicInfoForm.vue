<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">基本資料</div>
      </div>
      <div class="item-group-20">
        <!--身分證字號start-->
        <div class="item-group-4">
          <div>
            <div class="heading-h6">身分證字號</div>
            <div class="paragraph-body1-EN">{{ personalData.custId }}</div>
          </div>
        </div>
        <!--身分證字號end-->
        <!--中文姓名start-->
        <div class="item-group-4">
          <div>
            <div class="heading-h6">中文姓名</div>
            <div class="paragraph-body1-EN">{{ personalData.chineseName }}</div>
          </div>
        </div>
        <!--中文姓名end-->
        <!--英文姓名start-->
        <FieldInput
          title="英文姓名"
          placeholder="請輸入護照上的英文羅馬拚音(例: YUAN, TA-TAA)"
          v-model="personalData.englishName"
          maxLength="50"
          :type="errors.englishName.type"
          :message="errors.englishName.message"
          @input="handleEnglishNameInput()"
          @update:modelValue="updateError(errors, 'englishName')"
        />
        <!--英文姓名end-->
        <!--是否具有原住民姓名start-->
        <div class="item-group-4">
          <div class="heading-h6">是否具有原住民姓名</div>
          <div class="item-group-landscape">
            <ToggleGroup
              v-model="personalData.hasIndigenousName"
              type="single"
              :options="toggleGroupList.enable"
            />
          </div>
        </div>
        <!--是否具有原住民姓名end-->
        <!--原住民姓名start-->
        <div class="item-group-4" v-if="hasIndigenousName">
          <div class="d-flex justify-space-between">
            <div class="heading-h6">原住民姓名</div>
            <Checkbox
              :options="checkboxItems"
              v-model="personalData.checkbox"
              @update:modelValue="handleSelectedCheckbox"
            />
          </div>
          <FieldInput
            placeholder="請填寫原住民族文字"
            v-model="personalData.indigenousName"
            maxLength="200"
            :type="errors.indigenousName.type"
            :message="errors.indigenousName.message"
            @update:modelValue="updateError(errors, 'indigenousName')"
          />
          <div class="paragraph-body2">
            <span>本欄位提供本國原住民填寫</span>
            <span style="color: var(--highlight-color)">原住民族文字</span>
            <span>姓名</span>
          </div>
        </div>
        <!--原住民姓名end-->
      </div>
    </div>

    <div>
      <Button class="button" @click="handleSubmit">下一步</Button>
    </div>
  </div>
</template>

<script setup>
import { reactive, computed, inject, watch, nextTick } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import {
  containsChinese,
  containsEmoji,
  hasIllegalChars,
} from "@/utils/verificationUtils";
import { sanitizeInput } from "@/utils/formatUtils";
import {
  isEmpty,
  validateInputs,
  updateError,
  scrollToFirstError,
} from "@/utils/helperUtils";

// Pinia
const userInfoStore = useUserInfoStore();
const personalData = userInfoStore.personalData;

// inject
const pageType = inject("pageType");
const goNext = inject("goNext", () => {});
const goToStep = inject("goToStep", () => {});

const toggleGroupList = computed(() => ({
  enable: [
    { value: "N", label: "否" },
    { value: "Y", label: "是" },
  ],
}));

const checkboxItems = [
  {
    key: "sameName",
    text: "同姓名",
    disabled: false,
    error: false,
  },
];

const hasIndigenousName = computed(() => {
  return personalData.hasIndigenousName === "Y" ? true : false;
});

const handleEnglishNameInput = () => {
  // 英文姓名轉換大寫
  personalData.englishName = sanitizeInput(
    "formatEnglishName",
    personalData.englishName
  );
};

const handleSelectedCheckbox = (checkbox) => {
  if (checkbox[0]?.disabled !== undefined) {
    personalData.indigenousName = personalData.chineseName;
    errors.indigenousName.type = "disabled";
  } else {
    errors.indigenousName.type = "default";
  }
};

const errors = reactive({
  englishName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(personalData.englishName) || "請輸入英文姓名",
      () => !containsChinese(personalData.englishName) || "請輸入英文",
      () => !containsEmoji(personalData.englishName) || "請輸入英文",
    ],
  },
  indigenousName: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !hasIndigenousName.value ||
        !isEmpty(personalData.indigenousName) ||
        "請填寫原住民族文字",
      () =>
        !hasIllegalChars(personalData.indigenousName) ||
        "輸入內容包含不允許的字元或符號（例如 \n、\t 或 <、>），請修改後再試。",
    ],
  },
});

watch(
  () => [personalData.hasIndigenousName],
  () => updateIndigenous()
);

const updateIndigenous = () => {
  if (!hasIndigenousName.value) {
    personalData.indigenousName = "";
    personalData.checkbox = "";
  }
};

const handleSubmit = async () => {
  // 欄位驗證
  const formValid = validateInputs(errors);

  if (formValid) {
    userInfoStore.setStepStatus({ BasicInfoForm: "Y" });
    pageType.value === "modify" ? goToStep(5, "normal") : goNext(1);
  } else {
    userInfoStore.setStepStatus({ BasicInfoForm: "N" });
    await nextTick();
    scrollToFirstError();
  }
};
</script>

<style scoped>
.button {
  max-width: 100%;
}

.paragraph-body1-EN {
  text-align: left;
}

.paragraph-body2 {
  color: var(--neutral-500-color);
}
</style>
