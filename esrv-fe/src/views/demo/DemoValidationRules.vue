<template>
  <div class="inner-container">
    <h2>ValidationRules</h2>

    <div class="description">
      <p>此區塊提供 <code>ValidationRules</code> 的使用方式：</p>
      <ul>
        <li><code>inputValue</code>：目前輸入的字串，用於即時驗證</li>
        <li>
          <code>type</code>：<code>pwd</code>（密碼，6-16碼）/
          <code>act</code>（帳號，6-12碼）
        </li>
        <li>
          <code>personalInfoConditions</code
          >：個人資訊物件，用於不得與個資相同的驗證
          <ul>
            <li><code>custId</code>：身分證字號</li>
            <li><code>mobile</code>：手機號碼</li>
            <li><code>birthday</code>：生日</li>
            <li><code>email</code>：Email</li>
          </ul>
        </li>
      </ul>
    </div>

    <h3>密碼規則（type = "pwd"）</h3>
    <FieldInput v-model="password" title="密碼" placeholder="請輸入密碼" />
    <ValidationRules :inputValue="password" type="pwd" />

    <h3>帳號規則（type = "act"）</h3>
    <FieldInput v-model="account" title="帳號" placeholder="請輸入帳號" />
    <ValidationRules :inputValue="account" type="act" />

    <div class="back-home">
      <Button @click="goHome">回首頁</Button>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import FieldInput from "@/components/FieldInput.vue";
import ValidationRules from "@/components/ValidationRules.vue";

const router = useRouter();
const goHome = () => router.push({ name: "demoHomePage" });

const password = ref("");
const account = ref("");
</script>

<style scoped>
.back-home {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid #eee;
}
</style>
