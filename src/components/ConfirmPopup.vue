<template>
  <div v-if="isVisible" class="dialog-overlay">
    <div class="dialog">
      <div class="card-header">
        <p class="heading-h5">{{ title }}</p>
        <button
          v-if="cancelAble"
          class="close-button"
          @click="handleClose"
        ></button>
      </div>
      <div class="card-body">
        <div class="image-container" v-if="image">
          <img
            :src="require('@/assets/images/icon/' + image)"
            alt="Dialog Image"
          />
        </div>
        <div class="paragraph-body1 content-container">
          <div v-html="content"></div>
        </div>
        <div class="item-group-landscape">
          <Button
            class="button"
            outlined
            v-if="buttonText1"
            @click="handleButtonClick1"
            >{{ buttonText1 }}</Button
          >
          <Button
            class="button"
            v-if="buttonText2"
            @click="handleButtonClick2"
            >{{ buttonText2 }}</Button
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useConfirmPopupStore } from "../stores/confirmPopup";
import Button from "./Button.vue"; // Import the Button component

const confirmPopupStore = useConfirmPopupStore();

const isVisible = computed(() => confirmPopupStore.isVisible);
const title = computed(() => confirmPopupStore.title);
const content = computed(() => confirmPopupStore.content);
const image = computed(() => confirmPopupStore.image);
const buttonText1 = computed(() => confirmPopupStore.buttonText1);
const buttonText2 = computed(() => confirmPopupStore.buttonText2);
const cancelAble = computed(() => confirmPopupStore.cancelAble);

const handleClose = () => {
  confirmPopupStore.hideDialog();
};

const handleButtonClick1 = () => {
  if (typeof confirmPopupStore.buttonAction1 === "function") {
    confirmPopupStore.buttonAction1();
  }
  // handleClose();
};

const handleButtonClick2 = () => {
  if (typeof confirmPopupStore.buttonAction2 === "function") {
    confirmPopupStore.buttonAction2();
  }
  // handleClose();
};
</script>

<style scoped>
.item-group-landscape {
  padding: 0 32px;
}

.button {
  max-width: 100%;
}

.card-body {
  border-top: 1px solid var(--disabled-border-color);
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 16px;
  overflow-y: auto;
  padding: 16px 0 24px 0;
}

.card-body img {
  height: auto;
  max-width: 100%;
}

.card-header {
  align-items: center;
  background-color: var(--white-color);
  border-bottom: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  display: flex;
  height: 59px;
  justify-content: center;
  padding: 0 16px;
  position: sticky;
  text-align: center;
  top: 0;
  z-index: 1;
}

.close-button {
  background-image: url("@/assets/images/btns/close.svg");
  background-repeat: no-repeat;
  background-size: cover;
  border: none;
  cursor: pointer;
  height: 16px;
  position: absolute;
  right: 16px;
  width: 16px;
}

.content-container {
  overflow: auto;
  padding: 0 32px;
  text-align: left;
}

.dialog {
  background-color: var(--white-color);
  border: 1px solid var(--disabled-border-color);
  border-radius: 16px;
  display: flex;
  flex-direction: column;
  margin: 0 16px;
  max-height: 75vh;
  max-width: 540px;
  width: calc(100% - 32px);
  overflow: hidden;
}

.dialog-overlay {
  align-items: center;
  background: rgba(50, 50, 50, 0.9);
  display: flex;
  height: 100%;
  justify-content: center;
  left: 0;
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 9999;
}

.image-container {
  display: flex;
  justify-content: center;
  padding: 0 16px;
}

@media (min-width: 768px) and (max-width: 1023px) {
  .close-button {
    background-size: contain;
    background-color: #fff;
    height: 13px;
    width: 13px;
  }
}

@media (max-width: 767px) {
  .close-button {
    background-size: contain;
    background-color: #fff;
    height: 10px;
    width: 10px;
  }
}
</style>
