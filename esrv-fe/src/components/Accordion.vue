<template>
  <div class="accordion">
    <div
      class="accordion-header heading-h6"
      :class="{ expanded: isOpen, collapsed: !isOpen }"
      @click="toggle"
      :aria-expanded="isOpen"
    >
      <slot name="header"></slot>
      <button
        class="accordion-button"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="collapseOne"
        :class="{ open: isOpen, closed: !isOpen }"
      ></button>
    </div>
    <div
      id="collapseOne"
      class="accordion-collapse"
      :class="{ show: isOpen }"
      aria-labelledby="headingOne"
    >
      <div class="accordion-body">
        <slot name="body"></slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const isOpen = ref(false);

const toggle = () => {
  isOpen.value = !isOpen.value;
};
</script>

<style scoped>
.accordion {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  width: 100%;
}

.accordion-body {
  border: 1px solid var(--disabled-border-color);
  border-radius: 0 0 16px 16px;
  padding: 16px;
}

.accordion-button {
  background: none;
  background-repeat: no-repeat;
  background-size: contain;
  border: none;
  cursor: pointer;
  font-family: var(--font-family);
  height: 16px;
  outline: none;
  width: 16px;
}

.accordion-button.closed {
  background-image: url("@/assets/images/arrows/down.svg");
}

.accordion-button.open {
  background-image: url("@/assets/images/arrows/up.svg");
}

.accordion-collapse {
  display: none;
}

.accordion-collapse.show {
  display: block;
}

.accordion-header {
  align-items: center;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  padding: 16px;
}

.accordion-header.collapsed {
  border-radius: 16px;
}

.accordion-header.expanded {
  background-color: var(--disabled-border-color);
  border-radius: 16px 16px 0 0;
}
</style>
