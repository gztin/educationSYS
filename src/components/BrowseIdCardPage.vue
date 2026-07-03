<template>
  <div>
    <div class="heading-h6">身分證正面</div>
    <BrowseIdCard :url="card?.front"></BrowseIdCard>
  </div>
  <template v-if="currentStep !== 1">
    <div class="heading-h6">身分證反面</div>
    <BrowseIdCard :url="card?.back"></BrowseIdCard>
    <div v-if="hasSecondID">
      <div class="heading-h6">第二證件</div>
      <BrowseIdCard :url="card?.second"></BrowseIdCard>
    </div>
    <div
      class="heading-h6 text-center info-message"
      style="color: var(--highlight-color)"
    >
      請接續填寫個人基本資料
    </div>
    <!-- Buttons -->
    <div class="item-group-16">
      <div class="item-group-landscape">
        <Button @click="nextStep" style="max-width: 100%">下一步</Button>
      </div>
    </div>
  </template>
</template>

<script setup>
import { ref, onMounted } from "vue";

import faceMeService from "@/apis/faceme.js";

const currentStep = defineModel();

const props = defineProps({
  taskUuid: {
    type: String,
    default: "",
  },
  hasSecondID: {
    type: Boolean,
    default: false,
  },
});
const emits = defineEmits(["nextStep"]);

const card = ref({
  front: "",
  back: "",
});

const nextStep = () => {
  currentStep.value++;
  emits("nextStep");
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
  // 判斷是否需要讀取第二證件
  const types = props.hasSecondID
    ? ["front", "back", "second"]
    : ["front", "back"];
  await getIDCard(types);
});

const getIDCard = async (types) => {
  try {
    const results = await Promise.all(
      types.map((type) =>
        faceMeService.getFAuthIDImages({ taskUuid: props.taskUuid, type })
      )
    );

    card.value = results.reduce((acc, result, index) => {
      if (result) {
        acc[types[index]] = blobToUrl(result);
      }
      return acc;
    }, {});
  } catch (error) {
    console.error("Failed to fetch ID images:", error);
  }
};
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
