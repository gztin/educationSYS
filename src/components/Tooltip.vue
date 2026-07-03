<template>
  <div
    class="tooltip-container"
    ref="tooltipContainer"
    @click.stop="handleClick"
  >
    <slot></slot>
    <div
      class="tooltip-text paragraph-body3"
      ref="tooltipText"
      v-if="props.text"
      v-html="props.text"
    ></div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";

const props = defineProps({
  text: {
    type: String,
    required: false,
  },
});

const tooltipContainer = ref(null);
const tooltipText = ref(null);

onMounted(() => {
  adjustTooltipPosition();
  window.addEventListener("resize", adjustTooltipPosition);
});

onBeforeUnmount(() => {
  window.removeEventListener("resize", adjustTooltipPosition);
});

const adjustTooltipPosition = () => {
  if (tooltipText.value && tooltipContainer.value) {
    const containerRect = tooltipContainer.value.getBoundingClientRect();
    const rightSection = document.querySelector(".right-section");
    const rightSectionRect = rightSection
      ? rightSection.getBoundingClientRect()
      : { left: 0, right: window.innerWidth };

    // 如果 tooltip 的右側超過 rightSection 的右邊界
    if (containerRect.left + 172 > rightSectionRect.right) {
      // 右側空間不足，改為置左、切齊Icon右側
      tooltipText.value.style.left = `-156px`;
    }
  }
};

const emit = defineEmits({ click: null });

const handleClick = () => {
  emit("click");
};
</script>

<style scoped>
.tooltip-container {
  margin: 0 0.2rem;
  position: relative;
  display: inline-block;
  top: 2px;
}

.tooltip-text {
  visibility: hidden;
  width: 172px;
  /* Fixed width */
  background-color: rgba(50, 50, 50, 0.9);
  /* 90% opacity */
  color: var(--white-color);
  border-radius: 4px;
  padding: 4px 8px;
  position: absolute;
  z-index: 1;
  opacity: 0;
  transition: opacity 0.3s;
  pointer-events: none;
  box-sizing: border-box;
}

.tooltip-container:hover .tooltip-text {
  visibility: visible;
  opacity: 1;
}
</style>
