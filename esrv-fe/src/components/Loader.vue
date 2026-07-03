<template>
  <transition :name="transition" ref="loader">
    <div
      v-show="isActive"
      tabindex="0"
      class="l-overlay l-active"
      :class="{ 'l-full-page': isFullPage }"
      :style="{ zIndex }"
    >
      <div class="l-background" @click.prevent="cancel" :style="bgStyle"></div>
      <div class="l-icon">
        <slot>
          <Spinner :color="color" :height="height" :width="width" />
        </slot>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, computed, watch, render } from "vue";
import Spinner from "@/components/Spinner.vue";
import { removeElement } from "@/utils/helperUtils";

const props = defineProps({
  programmatic: Boolean,
  container: [Object, Function, HTMLElement], // parent node add 'l-parent' class manual, if no container
  isFullPage: {
    type: Boolean,
    default: true,
  },
  canCancel: {
    type: Boolean,
    default: true,
  },
  // cancel callback
  onCancel: {
    type: Function,
    default: () => {},
  },
  // 有全螢幕遮罩是否可使用卷軸
  lockScroll: {
    type: Boolean,
    default: false,
  },
  transition: {
    type: String,
    default: "fade",
  },
  color: String,
  backgroundColor: {
    type: String,
    default: "#000",
  },
  opacity: {
    type: Number,
    default: 0.5,
  },
  height: Number,
  width: Number,
  zIndex: Number,
});

const emits = defineEmits(["onHide", "onCancel", "update:modelValue"]);

// --- States ---
const isActive = defineModel();
const loader = ref(null);

const bgStyle = computed(() => {
  return {
    background: props.backgroundColor,
    opacity: props.opacity,
  };
});

// --- Methods ---
// 取消事件
const cancel = () => {
  const { canCancel } = props;
  if (!canCancel || !isActive) return;

  hide();

  props.onCancel.apply(null);
  emits("onCancel");
};

// 關閉事件
const hide = () => {
  emits("onHide");
  emits("update:modelValue", false);

  if (props.programmatic) {
    isActive.value = false;

    setTimeout(() => {
      const currentElement = loader.value;
      const parent = currentElement.parentElement;

      render(null, parent);
      removeElement(parent);
    }, 150);
  }
};

// 關閉卷軸
const disableScroll = () => {
  const { lockScroll, isFullPage } = props;
  if (isFullPage && lockScroll) {
    document.body.classList.add("l-shown");
  }
};

// 開啟卷軸
const enableScroll = () => {
  const { lockScroll, isFullPage } = props;
  if (isFullPage && lockScroll) {
    document.body.classList.remove("l-shown");
  }
};

watch(
  isActive,
  (value) => {
    const { isFullPage, container } = props;
    if (value) {
      if (!isFullPage && container) {
        container.classList.add("l-parent");
      }
      disableScroll();
    } else {
      if (!isFullPage && container) {
        container.classList.remove("l-parent");
      }
      enableScroll();
    }
  },
  { immediate: true }
);

defineExpose({
  hide,
});
</script>

<style>
.l-shown {
  overflow: hidden;
}

.l-overlay {
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
  align-items: center;
  display: none;
  justify-content: center;
  overflow: hidden;
  z-index: 9999;
}

.l-overlay.l-active {
  display: flex;
}

.l-overlay.l-full-page {
  z-index: 9999;
  position: fixed;
}

.l-overlay .l-background {
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
  background: #fff;
  opacity: 0.5;
}

.l-overlay .l-icon,
.l-parent {
  position: relative;
}
</style>
