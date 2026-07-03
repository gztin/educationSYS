<template>
  <div v-if="isVisible" class="dialog-overlay">
    <div class="dialog">
      <div class="card-body">
        <div class="image-container" v-if="image">
          <img
            :src="require('@/assets/images/icon/' + image)"
            alt="Dialog Image"
          />
        </div>
        <span class="heading-h4">{{ title }}</span>
        <div class="paragraph-body1 content-container">
          <span>{{ content }}</span>
        </div>
        <div class="button-container item-group-landscape">
          <Button outlined @click="handleButton1Click">{{
            button1Text
          }}</Button>
          <Button @click="handleButton2Click">{{ button2Text }}</Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useErrorPageStore } from "@/stores/errorPage";
import Button from "./Button.vue"; // Import the Button component

const errorPageStore = useErrorPageStore();

const isVisible = computed(() => errorPageStore.isVisible);
const title = computed(() => errorPageStore.title);
const content = computed(() => errorPageStore.content);
const image = computed(() => errorPageStore.image);
const button1Text = computed(() => errorPageStore.button1Text);
const button2Text = computed(() => errorPageStore.button2Text);

const handleButton1Click = () => {
  if (typeof errorPageStore.buttonAction === "function") {
    errorPageStore.button1Action();
  }
  if (typeof errorPageStore.button2Action === "function") {
    errorPageStore.button2Action();
  }
  errorPageStore.hideErrorPage();
};
const handleButton2Click = () => {
  if (typeof errorPageStore.button2Action === "function") {
    errorPageStore.button2Action();
  }
  errorPageStore.hideErrorPage();
};
</script>

<style scoped>
.button-container {
  margin: 0 auto;
  width: 296px;
}

.card-body {
  align-items: center;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  justify-content: center;
  overflow-y: auto;
}

.card-body img {
  height: auto;
  max-width: 100%;
}

.content-container {
  overflow: auto;
  text-align: left;
}

.dialog {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 0 16px;
  max-height: 75vh;
  min-height: 338px;
  width: calc(100% - 32px);
}

.dialog-overlay {
  align-items: center;
  /* background: rgba(50, 50, 50, 0.9); */
  display: flex;
  height: 100%;
  justify-content: center;
  left: 0;
  position: fixed;
  top: 0;
  width: 100%;
}

.image-container {
  display: flex;
  justify-content: center;
  padding: 0 16px;
}

/* RWD settings */
@media (max-width: 768px) {
  .button-container {
    margin: 0 auto;
    width: 296px;
  }

  .content-container {
    margin: 0 auto;
    width: 296px;
  }

  .dialog {
    margin: 0 16px;
    width: 100%;
  }
}

@media (min-width: 768px) and (max-width: 1023px) {
  .button-container {
    margin: 0 auto;
    width: 296px;
  }

  .content-container {
    margin: 0 auto;
    width: 296px;
  }

  .dialog {
    width: 704px;
  }
}

@media (min-width: 1024px) {
  .button-container {
    margin: 0 auto;
    width: 296px;
  }

  .content-container {
    margin: 0 auto;
    width: 296px;
  }

  .dialog {
    width: 960px;
  }
}
</style>
