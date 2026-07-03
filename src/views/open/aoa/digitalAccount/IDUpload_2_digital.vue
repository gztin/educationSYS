<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">上傳你的證件</div>
      </div>
      <div class="item-group-8">
        <div class="heading-h5">貼心提醒</div>
        <ul class="paragraph-body1 content">
          <li>
            若選擇檔案格式上傳，格式須為JPG、JPEG、HEIC，且檔案大小低於8MB。
          </li>
          <li>請提供彩色清晰之證件，並以橫式拍攝滿版避免反光。</li>
        </ul>
      </div>
      <div>
        <PhotoCard
          :key="'front-id'"
          :title="'身分證正面'"
          :enableRotate="true"
          @photoCaptured="handlePhotoCapturedFrontID"
        ></PhotoCard>
      </div>
      <div>
        <PhotoCard
          :key="'back-id'"
          :title="'身分證反面'"
          :enableRotate="true"
          @photoCaptured="handlePhotoCapturedBackID"
        ></PhotoCard>
      </div>
      <!-- <div>
        <div class="heading-h6">第二證件正面</div>
        <DataUpload :key="'second-id'" @photoCaptured="handlePhotoCapturedSecondID"></DataUpload>
      </div> -->
    </div>
    <div class="item-group-16">
      <div class="paragraph-body1" style="color: var(--highlight-color)">
        請確認證件的文字與照片都清晰
      </div>
      <div class="item-group-landscape">
        <Button outlined @click="goBack">上一步</Button>
        <!-- <Button class="l-parent" :disabled="isLoading" @click="nextStep">        
          <Loader 
            v-if="isLoading" 
            v-model="isLoading" 
            backgroundColor="transparent" 
            color="var(--primary-color)" 
            :width="30" 
            :height="30"
            :isFullPage="false"
            :canCancel="false"
          ></Loader>
          <template v-else>下一步</template>        
        </Button> -->
        <Button @click="nextStep">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from "vue-router";
import { useUserInfoStore } from "@/stores/open/aoa/digitalAccount/userInfoStore";
import { aoaDataUpload } from "@/stores/open/aoa/digitalAccount/aoaDataUpload";
import { useConstantsStore } from "@/stores/constantsStore";
import { useGlobalStore } from "@/stores/globalStore";

import ocrService from "@/apis/ocr.js";
import Button from "@/components/Button.vue";
import PhotoCard from "@/components/PhotoCard.vue";

// Pinia
const userInfoStore = useUserInfoStore();

const { getIdCardStatusList, getIssuingCityList } = useConstantsStore();
const { setGlobalLoading } = useGlobalStore();
const { setOcrInfo, setUserInfo } = userInfoStore;

const router = useRouter();

// --- States ---

const handlePhotoCapturedFrontID = async (photoSrc) => {
  userInfoStore.userInfo.idCardPhoto1 = photoSrc;
  const data = {
    fileBase64: photoSrc,
  };
  await base64Front(data);
};

const handlePhotoCapturedBackID = (photoSrc) => {
  userInfoStore.userInfo.idCardPhoto2 = photoSrc;
};

// const handlePhotoCapturedSecondID = (photoSrc) => {
//   userInfoStore.userInfo.secondIdCardPhoto = photoSrc;
// };

// OCR 身分辨識(前)
const base64Front = async (data) => {
  setGlobalLoading(true);
  try {
    const response = await ocrService.base64Front(data);
    console.log("response", response);

    const resData = response.body;

    setOcrInfo(resData);
    const userInfo = {
      personalName: resData.userCName, //中文姓名
      birthYear: resData.birthYear
        ? {
            value: resData.birthYear.replace(/\D/g, ""),
            label: resData.birthYear,
          }
        : "", //出生年
      birthMonth: resData.birthMoon
        ? {
            value: resData.birthMoon.replace(/\D/g, ""),
            label: resData.birthMoon,
          }
        : "", //出生月
      birthDay: resData.birthDay
        ? {
            value: resData.birthDay.replace(/\D/g, ""),
            label: resData.birthDay,
          }
        : "", //出生日
      registrationYear: resData.idIssueYear
        ? {
            value: resData.idIssueYear.replace(/\D/g, ""),
            label: resData.idIssueYear,
          }
        : "", //發證年
      registrationMonth: resData.idIssueMoon
        ? {
            value: resData.idIssueMoon.replace(/\D/g, ""),
            label: resData.idIssueMoon,
          }
        : "", //發證月
      registrationDay: resData.idIssueDay
        ? {
            value: resData.idIssueDay.replace(/\D/g, ""),
            label: resData.idIssueDay,
          }
        : "", //發證日
      registrationPlace:
        getIssuingCityList().find(
          (item) => item.label === resData.idIssueCity
        ) || "", //發證地點
      idStatus:
        getIdCardStatusList().find(
          (item) => item.label === resData.idIssueType
        ) || "", //補換發狀態
    };
    setUserInfo(userInfo);
  } catch (error) {
    console.error("Error fetching users:", error);
  } finally {
    setGlobalLoading(false);
  }
};

const goBack = () => {
  router.push({ name: "IDUpload_1_digital" });
};

const nextStep = () => {
  aoaDataUpload("2");

  router.push({ name: "IDUpload_3_digital" });
};
</script>

<style scoped>
.content {
  text-align: left;
}
</style>
