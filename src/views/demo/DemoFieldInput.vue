<template>
  <div class="inner-container">
    <h2>FieldInput</h2>

    <div class="description">
      <p>此區塊提供 <code>FieldInput</code> 的使用方式：</p>
      <ul>
        <li><code>v-model</code>：綁定輸入值</li>
        <li><code>title</code>（可選）：欄位標題</li>
        <li><code>placeholder</code>（可選）：提示文字</li>
        <li>
          <code>type</code>：欄位狀態，可為 <code>default</code> /
          <code>error</code> / <code>warning</code> / <code>disabled</code>
        </li>
        <li><code>message</code>（可選）：顯示在輸入框下方的說明或錯誤訊息</li>
        <li><code>maxLength</code>（可選）：最大輸入長度</li>
        <li>
          <code>inputmode</code>（可選）：鍵盤類型，例如 <code>numeric</code>
        </li>
        <li><code>@onBlur</code>：失焦事件</li>
        <li><code>@update:modelValue</code>：值變更事件</li>
      </ul>
    </div>

    <h3>基本輸入</h3>
    <FieldInput placeholder="Input" v-model="fieldValue1" />
    <p>輸入值：{{ fieldValue1 }}</p>

    <h3>帶標題 + 錯誤狀態</h3>
    <FieldInput
      title="Title-error"
      placeholder="Input"
      type="error"
      message="說明文字"
      v-model="fieldValue2"
    />

    <h3>日期格式輸入（民國年月日）</h3>
    <FieldInput
      v-model="fieldValue3"
      title="Title-date"
      placeholder="民國年月日(例:0800101)"
      maxLength="7"
      inputmode="numeric"
      :type="errors.birthday.type"
      :message="errors.birthday.message"
      @onBlur="blurHandler"
    />
    <p>日期輸入值：{{ fieldValue3 }}</p>

    <h3>Warning 狀態</h3>
    <FieldInput
      title="Title-warning"
      placeholder="Input"
      type="warning"
      message="說明文字"
      v-model="fieldValue4"
    />

    <h3>Disabled 狀態</h3>
    <FieldInput
      title="Title-disabled"
      placeholder="Input"
      type="disabled"
      message="說明文字"
      v-model="fieldValue5"
    />

    <h3>特殊字元驗證</h3>
    <FieldInput
      title="Title-memo"
      placeholder="Input"
      :type="errors.memo.type"
      :message="errors.memo.message"
      v-model="fieldValue6"
      @update:modelValue="updateError(errors, 'memo')"
    />

    <h3>Input Group（多欄位並排）</h3>
    <div class="input-group">
      <FieldInput
        title="欄位一"
        placeholder="Input"
        :type="errors.memo.type"
        :message="errors.memo.message"
        v-model="fieldValue6"
        @update:modelValue="updateError(errors, 'memo')"
      />
      <FieldInput
        title="欄位二"
        placeholder="Input"
        :type="errors.memo.type"
        :message="errors.memo.message"
        v-model="fieldValue6"
        @update:modelValue="updateError(errors, 'memo')"
      />
      <FieldInput
        title="欄位三"
        placeholder="Input"
        :type="errors.memo.type"
        :message="errors.memo.message"
        v-model="fieldValue6"
        @update:modelValue="updateError(errors, 'memo')"
      />
    </div>

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import { isEmpty, updateError } from "@/utils/helperUtils";
import {
  isValidRocDate,
  isPastRocDate,
  hasIllegalChars,
} from "@/utils/verificationUtils";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const fieldValue1 = ref("");
const fieldValue2 = ref("");
const fieldValue3 = ref("");
const fieldValue4 = ref("");
const fieldValue5 = ref("");
const fieldValue6 = ref("");

const errors = reactive({
  birthday: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () => !isEmpty(fieldValue3.value) || "請輸入出生年月日",
      () => fieldValue3.value.length === 7 || "請輸入正確的日期長度",
      () => isValidRocDate(fieldValue3.value) || "請輸入正確的日期格式",
      () => isPastRocDate(fieldValue3.value) || "出生年月日不可大於今天",
    ],
  },
  memo: {
    type: "default",
    message: "",
    valid: true,
    validator: [
      () =>
        !hasIllegalChars(fieldValue6.value) ||
        "輸入內容包含不允許的字元或符號（例如 \\n、\\t 或 <、>），請修改後再試。",
    ],
  },
});

const blurHandler = (e) => {
  let rawData = e.target.value;
  if (rawData.length === 6) rawData = "0" + rawData;
  fieldValue3.value = rawData;
  updateError(errors, "birthday");
};
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
.back-home-link {
  font-size: 13px;
  color: #999;
  cursor: pointer;
}
.back-home-link:hover {
  color: var(--primary-color, #007acc);
}
</style>
