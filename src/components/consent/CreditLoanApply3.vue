<template>
  <!-- 我已詳閱並同意「資料共享同意書」。 -->
  <div class="inner-card-body" v-if="props.agrPro3Data">
    <div class="title">{{ props.agrPro3Data.title }}</div>
    <div class="content">
      <div>
        <p>
          <span
            v-for="(item, index) in props.agrPro3Data.content1"
            :key="`content${index}`"
            :class="{ underline: index === 1 }"
          >
            {{ item }}
          </span>
        </p>
      </div>
      <div
        v-for="(item, index) in props.agrPro3Data.content2"
        :key="`content${index}`"
        class="list"
      >
        <div>{{ chineseNumber(index + 1) }}</div>
        <p>
          {{ item }}
        </p>
      </div>
      <div>
        <p
          v-for="(item, index) in props.agrPro3Data.content3"
          :key="`content${index}`"
          :class="{ 'text-right': index === 2 || index === 3 }"
        >
          <span>{{
            index === 2 || index === 3 ? `${item.split("：")[0]}：` : item
          }}</span>
          <span class="underline" v-if="index === 2 || index === 3">{{
            item.split("：")[1]
          }}</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  agrPro3Data: {
    type: Object,
    // eslint-disable-next-line vue/require-valid-default-prop
    default: {
      title: "",
      content1: [],
      content2: [],
      content3: [],
    },
  },
});

function chineseNumber(number) {
  const nums = {
    1: "一、",
    2: "二、",
    3: "三、",
    4: "四、",
    5: "五、",
    6: "六、",
    7: "七、",
    8: "八、",
    9: "九、",
    10: "十、",
  };
  if (typeof number === "number") {
    return nums[number];
  }
  return "";
}
</script>

<style scoped>
.underline {
  text-decoration: underline;
}
.inner-card-body {
  background-color: var(--field-color);
  margin: 16px 32px 8px 32px;
  padding: 16px; /* 左右32px的内边距 */
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.inner-card-body .title {
  font-weight: 600;
  line-height: 24px;
}
.inner-card-body .content {
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.inner-card-body .content > div,
.inner-card-body .content > div > p {
  margin: 0px;
  line-height: 24px;
}

.list {
  display: flex;
}
</style>
