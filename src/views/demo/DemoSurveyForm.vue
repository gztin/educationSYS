<template>
  <div class="inner-container">
    <h2>SurveyForm</h2>

    <div class="description">
      <p>此區塊提供 <code>SurveyForm</code> 的使用方式：</p>
      <ul>
        <li>
          <code>v-model</code>：題目陣列，每題包含
          <code>id</code
          >、<code>questionDesc</code>、<code>answers</code>、<code
            >answer</code
          >
        </li>
        <li>
          <code>mode</code>：<code>question</code>（作答模式）/
          <code>answer</code>（顯示答案模式）
        </li>
        <li><code>validate</code>：是否啟用未答題的錯誤提示</li>
      </ul>
    </div>

    <h3>作答模式</h3>
    <SurveyForm v-model="questions" mode="question" :validate="showValidate" />

    <div class="button-group">
      <Button @click="submit">送出</Button>
      <Button
        outlined
        @click="
          showValidate = false;
          resetAnswers();
        "
        >重置</Button
      >
    </div>

    <p v-if="submitted">
      送出結果：{{
        JSON.stringify(
          questions.map((q) => ({ q: q.questionDesc, a: q.answer?.name }))
        )
      }}
    </p>

    <h3>顯示答案模式</h3>
    <SurveyForm v-model="questions" mode="answer" />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import SurveyForm from "@/components/SurveyForm.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const showValidate = ref(false);
const submitted = ref(false);

const createQuestions = () => [
  {
    id: 1,
    questionDesc: "您的投資風險屬性為何？",
    answers: [
      { key: "q1-A", name: "保守型" },
      { key: "q1-B", name: "穩健型" },
      { key: "q1-C", name: "積極型" },
    ],
    answer: null,
    message: "",
  },
  {
    id: 2,
    questionDesc: "您的投資年限預計為？",
    answers: [
      { key: "q2-A", name: "1 年以內" },
      { key: "q2-B", name: "1-3 年" },
      { key: "q2-C", name: "3 年以上" },
    ],
    answer: null,
    message: "",
  },
];

const questions = ref(createQuestions());

const resetAnswers = () => {
  questions.value = createQuestions();
  submitted.value = false;
};

const submit = () => {
  const hasUnanswered = questions.value.some((q) => !q.answer);
  if (hasUnanswered) {
    showValidate.value = true;
    return;
  }
  submitted.value = true;
};
</script>

<style scoped>
.button-group {
  display: flex;
  gap: 8px;
  margin-top: 16px;
  margin-bottom: 16px;
}
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
