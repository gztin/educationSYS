<template>
  <div>
    <div
      v-for="(question, index) in questions"
      :key="question.id"
      class="question-wrapper"
    >
      <div :class="['question-header', { 'is-first': index === 0 }]">
        Q{{ index + 1 }}. {{ question.questionDesc }}
      </div>
      <div
        :class="[
          'question-block',
          { 'is-last': index === modelValue.length - 1 },
          { error: !question.answer && props.validate },
        ]"
      >
        <RadioButton
          v-if="props.mode === 'question'"
          :options="question.answers"
          v-model="question.answer"
          @update:selectedRadio="(val) => updateAnswer(index, val)"
        />

        <div v-else-if="props.mode === 'answer'" class="paragraph-body1">
          {{ question.answer?.name }}
        </div>
        <div
          v-if="question?.message?.length > 0 && props.mode === 'question'"
          class="message"
        >
          {{ question.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import RadioButton from "@/components/RadioButton.vue";

import { defineProps, watch } from "vue";
const questions = defineModel({
  type: Array,
  default: () => [],
});

const props = defineProps({
  mode: {
    type: String,
    required: true,
    default: "question", // 'question' | 'answer'
  },
  validate: {
    type: Boolean,
    default: false,
  },
  scroll: {
    type: Boolean,
    default: false,
  },
});

const updateAnswer = (index, selectedItem) => {
  const updateQuestions = questions.value;
  updateQuestions[index] = { ...updateQuestions[index], answer: selectedItem };

  questions.value = updateQuestions;
};

// scroll to error el
watch(
  () => props.scroll,
  () => {
    if (props.scroll) {
      requestAnimationFrame(() => {
        const el = document.querySelector(".error");
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    }
  }
);
</script>

<style scoped>
.question-wrapper {
  width: 100%;
}
.question-header {
  background-color: var(--disabled-border-color);
  border: 1px solid var(--disabled-border-color);
  padding: 16px;
}

.question-header.is-first {
  border-radius: 16px 16px 0 0;
}

.question-block {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  padding: 8px 0;
}

.question-block.is-last {
  border-radius: 0 0 16px 16px;
}

.question-block.error {
  border: 1px solid var(--error-color);
}

.paragraph-body1 {
  text-align: left;
  padding: 16px;
}

.message {
  color: var(--highlight-color);
  padding-left: 16px;
}
</style>
