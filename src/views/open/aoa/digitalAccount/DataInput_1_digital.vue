<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">個人資料</div>
      </div>

      <div class="item-group-20">
        <div class="item-group-4">
          <div>
            <div class="heading-h6">中文姓名</div>
            <div class="paragraph-body1-EN break-word">
              {{ personalData.chineseName }}
            </div>
          </div>
        </div>
        <div class="item-group-4">
          <div>
            <div class="heading-h6">英文姓名</div>
            <div class="paragraph-body1-EN break-word">
              {{ personalData.englishName }}
            </div>
          </div>
        </div>

        <div class="item-group-4">
          <Dropdown
            placeholder="請選擇"
            title="職業類別"
            :options="getJobCategoriesList()"
            :type="errors.occupation.type"
            :message="errors.occupation.message"
            v-model="personalData.occupation"
          />
        </div>

        <div class="item-group-4" v-show="showData.employer">
          <FieldInput
            title="任職公司"
            placeholder="請輸入公司名稱"
            maxLength="20"
            :type="errors.employer.type"
            :message="errors.employer.message"
            v-model="personalData.employer"
          />
        </div>

        <div class="item-group-4">
          <Dropdown
            placeholder="請選擇"
            title="職務類別"
            :options="showData.jobCategoryList"
            :type="errors.jobType.type"
            :message="errors.jobType.message"
            v-model="personalData.jobType"
          />
        </div>
      </div>
    </div>

    <div>
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { useConstantsStore } from "@/stores/constantsStore";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import Dropdown from "@/components/Dropdown.vue";
// import { isOnlyChinese } from "@/utils/verificationUtils";

// Pinia
const userInfoStore = useUserInfoStore();
const personalData = computed(() => userInfoStore.personalData);
const userInfo = computed(() => userInfoStore.userInfo);

const router = useRouter();

onMounted(() => {
  personalData.value.chineseName = userInfo.value.personalName;
  if (
    userInfoStore.personalData.occupation?.value === "12" ||
    userInfoStore.personalData.occupation?.value === "13"
  ) {
    showData.value.jobCategoryList = getJobCategoryList().filter(
      (e) => e.value === "05"
    );
    showData.value.employer = false;
  } else {
    showData.value.jobCategoryList = getJobCategoryList();
    showData.value.employer = true;
  }
});

const { getJobCategoriesList, getJobCategoryList } = useConstantsStore();

const showData = ref({
  employer: true,
  jobCategoryList: getJobCategoryList(),
});

const errors = ref({
  occupation: { type: "default", message: "" },
  employer: { type: "default", message: "" },
  jobType: { type: "default", message: "" },
});

//空值檢核 下一步是否開啟
const validateInputs = () => {
  const requiredFields = [
    {
      name: "occupation",
      validate: () => true,
      field: userInfoStore.personalData.occupation,
    },
    {
      name: "employer",
      validate: () => true,
      field: userInfoStore.personalData.employer,
    },
    {
      name: "jobType",
      validate: () => true,
      field: userInfoStore.personalData.jobType,
    },
  ];

  if (
    userInfoStore.personalData.occupation?.value === "12" ||
    userInfoStore.personalData.occupation?.value === "13"
  ) {
    //12、13時不用填
    requiredFields[1].field = true;
  }

  upErrorType(requiredFields);
  return requiredFields.every(
    ({ field, validate }) => Boolean(field) && validate()
  );
};

const upErrorType = (item) => {
  item.forEach((e) => {
    if (Boolean(e.field) == true) {
      errors.value[e.name].type = "default";
      errors.value[e.name].message = "";
    } else {
      errors.value[e.name].type = "error";
      switch (e.name) {
        case "occupation":
          errors.value[e.name].message = "請選擇職業類別";
          break;
        case "employer":
          errors.value[e.name].message = "請輸入公司名稱";
          break;
        case "jobType":
          errors.value[e.name].message = "請選擇職務類別";
          break;
        default:
          break;
      }
    }
  });
};

watch(
  () => [userInfoStore.personalData.occupation],
  () => validation("occupation")
);
watch(
  () => [userInfoStore.personalData.employer],
  () => validation("employer")
);
watch(
  () => [userInfoStore.personalData.jobType],
  () => validation("jobType")
);

const validation = (item) => {
  if (userInfoStore.personalData[item]) {
    errors.value[item].type = "default";
    errors.value[item].message = "";

    switch (item) {
      case "occupation":
        if (
          userInfoStore.personalData.occupation?.value === "12" ||
          userInfoStore.personalData.occupation?.value === "13"
        ) {
          errors.value.employer.type = "default";
          errors.value.employer.message = "";
          personalData.value.employer = "";
          personalData.value.jobType = "";
          showData.value.jobCategoryList = getJobCategoryList().filter(
            (e) => e.value === "05"
          );
          showData.value.employer = false;
        } else {
          showData.value.jobCategoryList = getJobCategoryList();
          showData.value.employer = true;
        }
        break;
      default:
        break;
    }
  } else {
    errors.value[item].type = "error";
    switch (item) {
      case "occupation":
        errors.value[item].message = "請選職業類別";
        break;
      case "employer":
        errors.value[item].message = "請輸入任職公司";
        break;
      case "jobType":
        errors.value[item].message = "請選職務類別";
        break;
      default:
        break;
    }
  }
};

//中文姓名驗證
// const validationsChinese = (item) => {
//   if (isOnlyChinese(userInfoStore.personalData[item])) {
//     errors.value[item].type = "default";
//     errors.value[item].message = "";
//   } else {
//     errors.value[item].type = "error";
//     errors.value[item].message = "請輸入中文姓名";
//   }
// };

const goBack = () => {
  router.push({ name: "DataInput_0_digital" });
};

const nextStep = () => {
  if (
    validateInputs() &&
    !Object.values(errors.value).some((error) => error.type === "error")
  ) {
    if (userInfo.value.age > 18) {
      aoaDataUpload("5");
      router.push({ name: "DataInput_3_digital" });
    } else {
      aoaDataUpload("4");
      router.push({ name: "DataInput_2_digital" });
    }
  }
};
</script>

<style scoped>
.content {
  text-align: left;
}

.paragraph-body1-EN {
  text-align: left;
}
.break-word {
  overflow-wrap: break-word;
}
</style>
