<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">input group</div>
    </div>
    <div class="heading-h5">無限增長欄位功能測試區</div>
    <div class="item-group-20">
      <FieldInput
        v-model="testInfo.birthday"
        title="Title-date"
        placeholder="民國年月日(例:0800101)"
        maxLength="7"
        inputmode="numeric"
        :type="errors.birthday.type"
        :message="errors.birthday.message"
        @onBlur="blurHandler"
      />
      <div
        v-for="group in testInfo.inputGroups"
        :key="group.id"
        class="input-group"
      >
        <FieldInput
          title="Title-memo1"
          placeholder="Input"
          :type="getError(group.id, 'input1').type"
          :message="getError(group.id, 'input1').message"
          v-model="group.values.input1"
          @update:modelValue="
            updateError(errors, 'inputGroups', {
              groupId: group.id,
              fieldName: 'input1',
            })
          "
        />
        <FieldInput
          title="Title-memo2"
          placeholder="Input"
          :type="getError(group.id, 'input2').type"
          :message="getError(group.id, 'input2').message"
          v-model="group.values.input2"
          @update:modelValue="
            updateError(errors, 'inputGroups', {
              groupId: group.id,
              fieldName: 'input2',
            })
          "
        />
        <FieldInput
          title="Title-memo3"
          placeholder="Input"
          :type="getError(group.id, 'input3').type"
          :message="getError(group.id, 'input3').message"
          v-model="group.values.input3"
          @update:modelValue="
            updateError(errors, 'inputGroups', {
              groupId: group.id,
              fieldName: 'input3',
            })
          "
        />
        <button type="button" @click="removeInputGroup(group.id)">
          刪除此區塊
        </button>
      </div>

      <button type="button" @click="addInputGroup">＋ 新增一組</button>
      <button type="button" @click="submit">送出</button>
    </div>
  </div>
</template>
<script setup>
import { ref, reactive } from "vue";

import { isEmpty, updateError, validateInputs } from "@/utils/helperUtils";
import { isValidRocDate, isPastRocDate } from "@/utils/verificationUtils";

const testInfo = reactive({
  birthday: "",
  inputGroups: [],
});

let nextInputGroupId = ref(1);

const errors = reactive({
  birthday: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(testInfo.birthday) || "請輸入出生年月日",
      () => testInfo.birthday.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(testInfo.birthday) || "請輸入正確的日期格式",
      () => isPastRocDate(testInfo.birthday) || "出生年月日不可大於今天",
    ],
  },

  // 重點：動態欄位 errors 變成一個陣列
  inputGroups: [
    // { id, input1: { type, message, valid, validator }, input2: {...}, input3: {...} }
  ],
});

// 共用驗證規則（跟你原本 memo 的一樣）
const createError = (values, key) => {
  const errorsConfig = {
    input1: {
      type: "default",
      message: "",
      valid: true,
      validator: [() => !isEmpty(values[key]) || "請輸入input1"],
    },
    input2: {
      type: "default",
      message: "",
      valid: true,
      validator: [() => !isEmpty(values[key]) || "請輸入input2"],
    },
    input3: {
      type: "default",
      message: "",
      valid: true,
      validator: [() => !isEmpty(values[key]) || "請輸入input3"],
    },
  };
  return errorsConfig[key];
};

const getError = (groupId, fieldName) => {
  const groupError = errors.inputGroups.find((g) => g.id === groupId);
  return (
    groupError?.[fieldName] ?? { type: "default", message: "", valid: true }
  );
};

const addInputGroup = () => {
  const id = nextInputGroupId.value++;

  // 這一組欄位的值
  const values = reactive({
    input1: "",
    input2: "",
    input3: "",
  });

  testInfo.inputGroups.push({ id, values });

  // 這一組欄位對應的 errors（validator 用 closure 抓上面的 values）
  errors.inputGroups.push({
    id,
    input1: createError(values, "input1"),
    input2: createError(values, "input2"),
    input3: createError(values, "input3"),
  });
};

const removeInputGroup = (id) => {
  testInfo.inputGroups = testInfo.inputGroups.filter((g) => g.id !== id);
  errors.inputGroups = errors.inputGroups.filter((g) => g.id !== id);
};

const blurHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) {
    rawData = "0" + rawData;
  }

  testInfo.birthday = rawData;
  updateError(errors, "birthday");
};

function submit() {
  const ok = validateInputs(errors);
  console.log("ok", ok);
  if (!ok) {
    console.log("errors", errors);
  }
  // 送出成功
}
</script>
