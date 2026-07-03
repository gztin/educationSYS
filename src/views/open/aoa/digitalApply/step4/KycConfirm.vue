<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">確認問卷</div>
      </div>
      <div class="item-group-20">
        <!--高齡問卷start-->
        <div
          class="item-group-4"
          v-for="(group, index) in kycQuestions"
          :key="index"
        >
          <div class="item-group">
            <div class="heading-h6">{{ group.groupDesc }}</div>
            <div
              class="paragraph-body1-Link hover-pointer"
              style="color: var(--primary-color)"
              @click="goToStep(0, 'group' + index)"
            >
              修改
            </div>
          </div>
          <SurveyForm v-model="group.questions" :mode="'answer'"></SurveyForm>
        </div>
      </div>
    </div>

    <div>
      <div class="item-group-landscape">
        <Button outlined @click="goPrev">上一步</Button>
        <Button @click="handleSubmit">確認</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useConfirmPopupStore } from "@/stores/confirmPopup";
import userService from "@/apis/user";
import { useRouter } from "vue-router";

// Pinia
const userInfoStore = useUserInfoStore();
const kycQuestions = userInfoStore.kycQuestions;
const userVerificationStore = useUserVerificationStore();
const confirmPopupStore = useConfirmPopupStore();
const faceMeInfo = userVerificationStore.faceMeInfo;
const personalData = userInfoStore.personalData;
const router = useRouter();

// inject
// const goNext = inject("goNext", () => {});
const goPrev = inject("goPrev", () => {});
const goToStep = inject("goToStep", () => {});
const goToResultPage = inject("goToResultPage", () => {});

// API用 答案集合
const answerResult = (groups) =>
  groups?.flatMap((group) =>
    group.questions?.flatMap((question) => ({
      groupNo: question.groupNo,
      kycNo: question.kycNo,
      questionNo: question.questionNo,
      answerNo: question.answer?.answerNo,
      answerScore: question.answer?.score,
    }))
  );

const handleSubmit = async () => {
  const kycData = {
    custId: personalData.custId ?? faceMeInfo.custId,
    applyCaseNo: personalData.applyCaseNo ?? faceMeInfo.applyCaseNo,
    kycVersion: faceMeInfo.kycVersion,
    answers: answerResult(kycQuestions),
  };
  try {
    // 存客戶KYC作答
    const response = await userService.saveKyc(kycData);
    if (response.status === 200) {
      userInfoStore.setResult(response.body);

      const { preKycLevel, nowKycLevel } = response.body;
      const preType = preKycLevel ? preKycLevel.split("-")[0] : null;
      const nowType = nowKycLevel ? nowKycLevel.split("-")[0] : null;
      if (preType && nowType && nowType > preType) {
        confirmPopupStore.showDialog({
          title: "風險屬性等級提升",
          content: `
<p>本人為投資理財所需重新辦理投資屬性評估，因本次投資風險等級評估結果較前次<span style="color: #eb6100">提升達1級以上</span>，茲聲明如下：</p>
<ol>
  <li>本人係依自主意願據實填答客戶投資風險屬性問卷，貴行行員並無引導填答以提高本人投資風險等級之情事。</li>
  <li>本人知悉投資風險等級提升表示風險承擔能力較高，可投資較高風險等級之理財商品，於申購理財商品前應充分了解商品內容及相關投資風險並自行審慎評估判斷。</li>
</ol>
`,
          cancelAble: false,
          buttonText1: "取消",
          buttonText2: "確定",
          buttonAction1: () => {
            router.push({ name: "Homepage" });
          },
          buttonAction2: () => {
            goToResultPage();
          },
        });
        return;
      }
      goToResultPage();
    }
  } catch (error) {
    console.error(error);
  }
};
</script>
<style scoped>
.item-group {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
</style>
