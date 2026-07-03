<template>
  <div class="tab-view">
    <div class="background"></div>
    <div class="tabs-container">
      <div class="tab-headers">
        <div
          v-for="(tab, index) in tabs"
          :key="index"
          :class="['tab-header', { active: activeTab === index }]"
          @click="scrollToSection(index)"
        >
          {{ tab.header }}
        </div>
      </div>
      <div class="tab-content">
        <div
          v-for="(tab, index) in tabs"
          :key="index"
          :ref="(el) => (contentSections[index] = el)"
          class="content-section"
        >
          <slot :name="`tab-${index}`"></slot>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";

const props = defineProps({
  tabs: {
    type: Array,
    required: true,
  },
});

const activeTab = ref(0);
const contentSections = ref([]);

const scrollToSection = (index) => {
  activeTab.value = index;
  contentSections.value[index].scrollIntoView({ behavior: "smooth" });
};

onMounted(() => {
  document.documentElement.style.setProperty("--tab-count", props.tabs.length);
});
</script>

<style>
.tab-view {
  align-items: center;
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
}

.background {
  background-color: var(--field-color);
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: -1;
}

.tabs-container {
  align-items: center;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.tab-headers {
  background-color: var(--white-color);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  width: 100%;
}

.tab-header {
  align-items: center;
  background-color: var(--white-color);
  border-bottom: 2px solid transparent;
  color: var(--neutral-500-color);
  cursor: pointer;
  display: flex;
  flex: 1;
  font-family: var(--font-family);
  font-size: 20px;
  font-weight: 500;
  height: 55px;
  justify-content: center;
  line-height: 24px;
  text-align: center;
  transition: color 0.3s ease, border-bottom 0.3s ease;
}

.tab-header.active {
  border-bottom: 2px solid var(--primary-color);
  color: var(--primary-color);
}

.tab-content {
  width: 100%;
}

.content-section {
  width: 100%;
}

@media (min-width: 1024px) {
  .tab-header {
    flex: 1;
    max-width: calc(960px / var(--tab-count));
  }
}

@media (max-width: 768px) {
  .tab-header {
    height: 47px;
    font-size: 16px;
  }
}
</style>
