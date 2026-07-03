<template>
  <div class="item-group-40">
    <div class="title-container">
      <div class="color-block"></div>
      <div class="main-title">辨識成功，查看你的證件</div>
    </div>
    <div>
      <div class="heading-h6">身分證正面</div>
      <BrowseIdCard :url="card.front"></BrowseIdCard>
    </div>
    <div>
      <div class="heading-h6">身分證反面</div>
      <BrowseIdCard :url="card.back"></BrowseIdCard>
    </div>
    <div
      class="heading-h6 text-center info-message"
      style="color: var(--highlight-color)"
    >
      請接續填寫個人基本資料
    </div>
  </div>
  <!-- Buttons -->
  <div class="item-group-16">
    <div class="item-group-landscape">
      <Button @click="nextStep" style="max-width: 100%">完成</Button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue";
import { useRouter } from "vue-router";
import Button from "@/components/Button.vue";
import BrowseIdCard from "@/components/BrowseIdCard.vue";
import { useUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import faceMeService from "@/apis/faceme.js";
const userInfoStore = useUserInfoStore();

const faceMeInfo = computed(() => userInfoStore.faceMeInfo);

const card = ref({
  front: "",
  back: "",
});

const router = useRouter();

const nextStep = () => {
  router.push({ name: "CreditLoanApply_DataInput2" });
};

function blobToUrl(blob) {
  let photoUrl = "";

  try {
    photoUrl = URL.createObjectURL(blob);
  } catch (error) {
    console.log(error);
  }

  return photoUrl;
}

onMounted(async () => {
  let frontPic = await faceMeService.getFAuthIDImages({
    taskUuid: faceMeInfo.value.taskUuid,
    type: "front",
  });
  let backPic = await faceMeService.getFAuthIDImages({
    taskUuid: faceMeInfo.value.taskUuid,
    type: "back",
  });

  const update = {
    front: blobToUrl(frontPic),
    back: blobToUrl(backPic),
  };

  if (update.front) {
    card.value = { ...update };
  }
});
</script>

<style scoped>
.container {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.left {
  color: #005bac;
  font-size: 16px;
}

.right {
  font-size: 16px;
}

.color-red {
  color: var(--error-color);
}

.info-message {
  padding-bottom: 1rem;
}
</style>
