<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="title-container">
        <div class="color-block"></div>
        <div class="main-title">投資屬性問卷</div>
      </div>
      <div class="item-group-20">
        <div
          class="item-group-20"
          v-for="(group, index) in viewGroups"
          :key="index"
          :id="'group' + index"
        >
          <div class="item-group-4">
            <div class="heading-h6">{{ group.groupDesc }}</div>
            <SurveyForm
              v-model="group.questions"
              :mode="'question'"
              :validate="enableValidate"
              :scroll="enableScroll"
            ></SurveyForm>
          </div>
        </div>
      </div>
    </div>

    <div>
      <div>
        <Button class="button" @click="handleSubmit">下一步</Button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { inject, onMounted, ref, watch } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";
import { useUserVerificationStore } from "@/stores/open/aoa/digitalApply/userVerificationStore";
import { useViewStateStore } from "@/stores/viewState";

import userService from "@/apis/user";

// Pinia
const userInfoStore = useUserInfoStore();
const personalData = userInfoStore.personalData;
const { setKycQuestions } = userInfoStore;
const kycQuestions = userInfoStore.kycQuestions;
const occupationData = userInfoStore.occupationData;
const userVerificationStore = useUserVerificationStore();
const faceMeInfo = userVerificationStore.faceMeInfo;
const contactData = userInfoStore.contactData;
const viewStateStore = useViewStateStore();

// 設定開啟貼心提醒
viewStateStore.setIsReminderVisible(true);
viewStateStore.setReminderType(8);

const viewGroups = ref();
const enableValidate = ref(false);
const enableScroll = ref(false);

// inject
const goToStep = inject("goToStep", () => {});

// 轉換程式
const transformGroups = (groups) => {
  return groups.map((group) => ({
    ...group,
    questions: group.questions.map((question) => ({
      ...question,
      groupNo: group.groupNo,
      answers: question.answers.map((item, index) => ({
        ...item,
        key: group.groupNo + question.questionNo + item.answerNo,
        name:
          item.answerNo === "99"
            ? `${item.answerNo}. ${item.answerDesc}`
            : `${index + 1}. ${item.answerDesc}`,
        disabled: false,
        error: false,
      })),
      answer: null,
    })),
  }));
};

// 選項初始值
const defaultValue = {
  // GroupNo: 0
  0: [],
  // GroupNo: 1
  1: [
    { value: faceMeInfo.ageRange },
    {},
    occupationData.occupation, // Q3 職業類別
  ],
  // GroupNo: 2
  2: [],
};

// 題目後綴詞
const questionDescSuffix = {
  0: "(為了解客戶是否具有辨識不利權益之能力及投資適合性，請據實填答以下內容)",
  1: "",
  2: "",
};

// 設定選項初始值
const updateGroupsDefaultValue = (groups) => {
  return groups.map((group) => ({
    ...group,
    questions: group.questions.map((question, index) => ({
      ...question,
      questionDesc: `${question.questionDesc}  ${
        questionDescSuffix[group.groupNo]
      }`,
      answers: updateAnswersDisableState(
        question.answers,
        defaultValue[group.groupNo]?.[index]?.value?.replace(/^0+/, "")
      ),
      answer: setDefaultValue(
        question.answers,
        defaultValue[group.groupNo]?.[index]?.value?.replace(/^0+/, "")
      ),
    })),
  }));
};

// 設定初始值
const setDefaultValue = (answers, defaultAnswerNo) => {
  return answers.find((item) => item.answerNo === defaultAnswerNo);
};

// 更新答案選項disabled狀態
const updateAnswersDisableState = (answers, defaultAnswerNo) => {
  if (!defaultAnswerNo) {
    return answers;
  } else {
    return answers.map((a) => ({
      ...a,
      disabled: a.answerNo !== defaultAnswerNo,
    }));
  }
};

// 驗證答案
const validateAnswer = (groups) => {
  const hasInvalid = groups?.some((group) =>
    group.questions?.some((q) => !q.answer)
  );
  return !hasInvalid;
};

onMounted(async () => {
  if (kycQuestions?.length > 0) {
    viewGroups.value = kycQuestions;
  } else {
    const request = {
      birthday: personalData.birthday,
    };
    try {
      const res = await userService.getKyc(request);
      faceMeInfo.kycVersion = res.body.kycVersion;
      const transformData = {
        groups: transformGroups(res.body.groups),
      };

      transformData.groups = updateGroupsDefaultValue(transformData.groups);

      // 客戶基本資料問卷
      const basicInfoGroup = transformData.groups.find(
        (group) => group.groupNo === "1"
      );
      // 如果是高齡且學歷只有國中
      if (
        faceMeInfo.ageRange === "5" &&
        contactData.cifCheckData.telIncorrectInd === "3"
      ) {
        // 設定客戶基本資料第二題(學歷)答案為3，並將整題設為disabled
        const basicInfoQ2 = basicInfoGroup?.questions[1];
        if (basicInfoQ2) {
          // 設定答案為選項3
          basicInfoQ2.answer = basicInfoQ2.answers.find(
            (answer) => answer.answerNo === "3"
          );
          // 將除了答案以外的所有選項設為 disabled
          basicInfoQ2.answers.forEach((answer) => {
            answer.disabled = answer.answerNo !== "3";
          });
        }
      }

      // 客戶基本資料問卷 Q3 答案
      const basicInfoGroupQ3 = basicInfoGroup?.questions[2].answer;
      // 客戶基本資料問卷 Q3 答案組
      const basicInfoGroupQ3Answers = basicInfoGroup?.questions[2].answers;
      // 職業類別選其他 後加入 請敘明職業
      if (basicInfoGroupQ3 && basicInfoGroupQ3.answerNo === "99") {
        const q3 = basicInfoGroupQ3Answers.find(
          (answer) => answer.answerNo === "99"
        );
        q3.name = `${q3.name} (${occupationData.jobOtherDesc})`;
        basicInfoGroupQ3.name = `${basicInfoGroupQ3.name} (${occupationData.jobOtherDesc})`;
      }

      viewGroups.value = transformData.groups;
    } catch (e) {
      console.error("get error", e);
    }
  }
});

// 投資屬性問卷答案選項互動邏輯
watch(
  viewGroups,
  (newVal) => {
    // 高齡客戶投資風險加強評量表
    const elderlyGroup = newVal.find((group) => group.groupNo === "0");

    const basicInfoGroup = newVal.find((group) => group.groupNo === "1");

    // 投資風險屬性問卷
    const investGroup = newVal.find((group) => group.groupNo === "2");

    // 高齡客戶投資風險加強評量表 Q4 答案
    const elderlyQ4 = elderlyGroup?.questions[3].answer?.answerNo;
    // 高齡客戶投資風險加強評量表 Q6 答案
    const elderlyQ6 = elderlyGroup?.questions[5].answer?.answerNo;

    // 客戶基本問卷 Q4 答案
    const basicInfoQ4 = basicInfoGroup?.questions[3].answer?.answerNo;
    // 客戶基本問卷 Q5 答案
    const basicInfoQ5 = basicInfoGroup?.questions[4].answer?.answerNo;

    // 客戶基本問卷 Q2 答案組
    const basicInfoQ2Answers = basicInfoGroup?.questions[1].answers;
    // 客戶基本問卷 Q5 答案組
    const basicInfoQ5Answers = basicInfoGroup?.questions[4].answers;

    // 投資風險屬性問卷 Q3 答案
    const investGroupQ3 = investGroup?.questions[2].answer?.answerNo;
    // 投資風險屬性問卷 Q6 答案組
    const investGroupQ6Answers = investGroup?.questions[5].answers;
    // 投資風險屬性問卷 Q9 答案組
    const investGroupQ9Answers = investGroup?.questions[8].answers;

    // 如果年齡 < 22 只能選到大學
    if (basicInfoQ2Answers && faceMeInfo.age && faceMeInfo.age < 22) {
      basicInfoQ2Answers.forEach((item, idx) => {
        item.disabled = idx === 3;
      });
    }

    // 家庭年收入 >= 個人年收入 選項互動
    // 個人年收入選項：1.30萬(含)以下 2.30-60萬(含) 3.60-150萬(含) 4.150萬以上
    // 家庭年收入選項：1.60萬(含)以下 2.60-120萬(含) 3.120-300萬(含) 4.300萬以上
    basicInfoQ5Answers.forEach((item, idx) => {
      if (!basicInfoQ4) {
        // 未選擇個人年收入時，禁用所有家庭年收入選項
        item.disabled = true;
        // 清空家庭年收入的已選答案
        if (basicInfoQ5) {
          basicInfoGroup.questions[4].answer = "";
        }
      } else {
        // 根據個人年收入限制家庭年收入選項
        switch (basicInfoQ4) {
          case "1": // 個人年收入：30萬(含)以下
          case "2": // 個人年收入：30-60萬(含)
            // 家庭年收入可選所有選項（因為家庭最低60萬 >= 個人最高60萬）
            item.disabled = false;
            break;

          case "3": // 個人年收入：60萬元-150萬元(含)
            item.disabled = [0].includes(idx);
            break;
          case "4": // 個人年收入：150萬以上
            // 家庭年收入不得小於150萬，禁用選項1,2(300萬以下)
            item.disabled = [0, 1].includes(idx);
            // 清除不合規的已選答案
            if (["1", "2"].includes(basicInfoQ5)) {
              basicInfoGroup.questions[4].answer = "";
            }
            break;

          default:
            item.disabled = false;
        }
      }
    });

    // 理財商品投資經驗  提醒文字：若你第3題勾選(1)無投資金經歷，本題僅能勾選(1)；若第3題勾選(2)-(4)，本題不得勾選(1)
    if (investGroupQ3) {
      if (investGroupQ3 === "1") {
        investGroupQ6Answers.forEach((item, idx) => {
          item.disabled = idx !== 0;
        });
        investGroup.questions[5].message =
          "若你第3題勾選(1)無投資金經歷，本題僅能勾選(1)";
      } else {
        investGroupQ6Answers.forEach((item, idx) => {
          item.disabled = idx === 0;
        });
        investGroup.questions[5].message =
          "若第3題勾選(2)-(4)，本題不得勾選(1)";
      }
    }

    // 若你高齡問卷的第4題或第6題非勾選「無」時，則本題僅能勾選(1)，其他選項不得勾選
    if (elderlyQ4 === "1" || elderlyQ6 === "1") {
      investGroupQ9Answers.forEach((item, idx) => {
        item.disabled = idx !== 0;
      });
      investGroup.questions[8].message =
        "若你高齡問卷的第4題或第6題非勾選(1)時，則本題僅能勾選(1)，其他選項不得勾選";
    } else {
      investGroupQ9Answers.forEach((item) => {
        item.disabled = false;
      });
      investGroup.questions[8].message = "";
    }
    enableScroll.value = false;
  },
  { deep: true }
);

const handleSubmit = () => {
  enableValidate.value = true;
  enableScroll.value = true;
  if (validateAnswer(viewGroups.value)) {
    setKycQuestions(viewGroups.value);
    goToStep(1, "normal");
  }
};
</script>

<style scoped>
.button {
  max-width: 100%;
}
</style>
