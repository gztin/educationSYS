<template>
  <div class="item-group-40">
    <div class="item-group-24">
      <div class="item-group-8">
        <div class="title-container">
          <div class="heading-h5">未滿18歲需由法定代理人進行身分驗證</div>
        </div>
        <div class="paragraph-body1-EN">
          請依據你的實際情況選擇，下方舉例提供參考，詳細狀況可詢問家長或查看戶籍謄本
        </div>
      </div>
      <div class="item-group-16">
        <SelectedCard
          v-model="personalData.legalGuardianParent"
          type="no-body"
          @update:modelValue="handleParentOption"
        >
          <template #header>
            <div class="item-group-landscape">
              <img :src="iconParent" alt="trust icon" />
              <div class="item-group-4 py-1">
                <div class="heading-h6">法定代理人為父母雙方</div>
                <div class="paragraph-body2">
                  如：父母未離異或離異後共同養育
                </div>
              </div>
            </div>
          </template>
        </SelectedCard>
        <SelectedCard
          v-model="personalData.legalGuardianOther"
          type="no-body"
          @update:modelValue="handleOtherOption"
        >
          <template #header>
            <div class="item-group-landscape">
              <img :src="iconParent" alt="trust icon" />
              <div class="item-group-4 py-1">
                <div class="heading-h6">其他情況</div>
                <div class="paragraph-body2">
                  如：養育者為父母其中一方或養育者非父母
                </div>
              </div>
            </div>
          </template>
        </SelectedCard>
      </div>
    </div>

    <div>
      <Button class="button" @click="goNext(7)">確認</Button>
    </div>
  </div>
</template>

<script setup>
import { inject } from "vue";
import { useUserInfoStore } from "@/stores/open/aoa/digitalApply/userInfoStore";

// Pinia
const userInfoStore = useUserInfoStore();
const personalData = userInfoStore.personalData;

// inject
const goNext = inject("goNext", () => {});

const iconParent = require("@/assets/images/icon/parent.svg");

const handleParentOption = (state) => {
  // 選項互斥
  if (personalData.legalGuardianParent)
    personalData.legalGuardianOther = !state;
};

const handleOtherOption = (state) => {
  // 選項互斥
  if (personalData.legalGuardianOther)
    personalData.legalGuardianParent = !state;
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

.item-group-landscape {
  align-items: center;
}
</style>
