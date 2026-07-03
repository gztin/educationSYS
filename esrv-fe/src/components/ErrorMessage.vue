<template>
  <slot>
    <p v-if="props.message" class="message">{{ message }}</p>
  </slot>
</template>

<script setup>
const props = defineProps({
  message: {
    type: String,
    default: "",
  },
});
</script>

<style scoped>
.message {
  color: var(--error-color);
  font-family: var(--font-family);
  font-size: 15px;
  font-weight: 400;
  line-height: 22px;
  margin: 0px;
  text-align: left;
}
</style>
