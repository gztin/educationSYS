<template>
  <div class="wrapper">
    <div class="item-group-24" v-if="props.mode === 'create'">
      <div>
        <div class="heading-h5">{{ headerMessage }}</div>
        <div class="paragraph-body1">請滑動至少6個點以設定圖形</div>
      </div>
      <div class="paragraph-body1">
        請自設一組圖形,並需再確認一次你設定的這組圖形，將作為登入鑽金APP的圖形密碼。
      </div>
    </div>

    <div
      class="lock-container"
      ref="container"
      @touchstart.prevent="start"
      @touchmove.prevent="move"
      @touchend="end"
      @mousedown.prevent="start"
      @mousemove.prevent="move"
      @mouseup="end"
      @mouseleave="end"
    >
      <!-- SVG line -->
      <svg
        v-if="!hideTrack"
        class="lines"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <polyline
          v-if="drawLine"
          :points="dynamicSvgPoints"
          fill="none"
          stroke="#2f6fd6"
          stroke-width="3"
          stroke-linecap="round"
          storke-linejoin="round"
          vector-effect="non-scaling-stroke"
        />
      </svg>

      <!-- 九宮格 -->
      <div
        v-for="node in nodes"
        :key="node.id"
        class="node"
        :style="getStyle(node)"
      >
        <img
          :src="getNodeIcon(node.id)"
          class="icon"
          draggable="false"
          alt="Pattern lock node"
        />
      </div>
    </div>

    <div class="bottom-area">
      <div class="message" :class="{ error: errorState }">
        {{ message }}
      </div>

      <div class="switch">
        <span>隱藏圖形軌跡</span>
        <input type="checkbox" v-model="hideTrack" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

import diamondSelect from "@/assets/images/icon/diamond-selected.svg";
import diamondFail from "@/assets/images/icon/diamond-fail.svg";
import diamondDefault from "@/assets/images/icon/diamond-default.svg";

const props = defineProps({
  mode: { type: String, default: "create" },
  password: { type: Array, default: () => [] },
  minPoints: { type: Number, default: 6 },
});

const emit = defineEmits(["complete", "success", "fail"]);

const container = ref(null);
const selected = ref([]);
const points = ref([]);
const currentPos = ref(null);
const drawing = ref(false);
const errorState = ref(false);
const message = ref("");
const hideTrack = ref(false);

const step = ref(1);
let firstInput = null;

const headerMessage = computed(() => {
  if (props.mode === "verify") {
    return "請輸入圖形密碼";
  } else {
    return step.value === 1 ? "請輸入圖形密碼" : "再次輸入圖形密碼";
  }
});

/* 九宮格 */
const nodes = [
  { id: 1, x: 16.6, y: 16.6 },
  { id: 2, x: 50, y: 16.6 },
  { id: 3, x: 83.3, y: 16.6 },
  { id: 4, x: 16.6, y: 50 },
  { id: 5, x: 50, y: 50 },
  { id: 6, x: 83.3, y: 50 },
  { id: 7, x: 16.6, y: 83.3 },
  { id: 8, x: 50, y: 83.3 },
  { id: 9, x: 83.3, y: 83.3 },
];

const getStyle = (node) => ({
  left: node.x + "%",
  top: node.y + "%",
});

/* 是否顯示線條 */
const drawLine = computed(() => {
  return points.value.length && !errorState.value;
});

/* 動態線條 */
const dynamicSvgPoints = computed(() => {
  let allPoints = [...points.value];

  if (drawing.value && currentPos.value) {
    allPoints.push(currentPos.value);
  }

  return allPoints.map((p) => `${p.x},${p.y}`).join(" ");
});

const getNodeIcon = (id) => {
  if (errorState.value) return diamondFail;
  if (hideTrack.value) return diamondDefault;
  if (selected.value.includes(id)) return diamondSelect;
  return diamondDefault;
};

/* 位置計算 */
const getRelativePos = (e) => {
  const rect = container.value.getBoundingClientRect();
  const touch = e.touches?.[0] || e;
  return {
    x: ((touch.clientX - rect.left) / rect.width) * 100,
    y: ((touch.clientY - rect.top) / rect.height) * 100,
  };
};

const getNodeAtPosition = (pos) => {
  for (let node of nodes) {
    const distance = Math.hypot(pos.x - node.x, pos.y - node.y);
    if (distance < 12) return node.id;
  }
  return null;
};

const addNode = (id) => {
  if (!selected.value.includes(id)) {
    selected.value.push(id);
    const node = nodes.find((n) => n.id === id);
    points.value.push({ x: node.x, y: node.y });
  }
};

/* 觸控 */
const start = (e) => {
  errorState.value = false;
  resetDraw();
  drawing.value = true;

  const pos = getRelativePos(e);
  currentPos.value = pos;

  const id = getNodeAtPosition(pos);
  if (id) addNode(id);
};

const move = (e) => {
  if (!drawing.value) return;

  const pos = getRelativePos(e);
  currentPos.value = pos;

  const id = getNodeAtPosition(pos);
  if (id) addNode(id);
};

const end = () => {
  if (!drawing.value) return;

  if (selected.value.length < props.minPoints) {
    if (props.mode === "create") {
      showError("至少需6個連續點, 請重新再試一次");
    } else {
      showError("您輸入的圖形密碼錯誤");
      emit("fail");
    }
    return;
  }

  if (props.mode === "create") handleCreate();
  if (props.mode === "verify") handleVerify();
};

/* create mode */
const handleCreate = () => {
  if (step.value === 1) {
    firstInput = [...selected.value];
    step.value = 2;
    resetDraw();
  } else {
    const match =
      selected.value.length === firstInput.length &&
      selected.value.every((v, i) => v === firstInput[i]);

    if (match) {
      emit("complete", selected.value);
      resetAll();
    } else {
      showError("與第一次輸入不一致，請重新輸入");
    }
  }
};

/* verify mode */
const handleVerify = () => {
  const match =
    selected.value.length === props.password.length &&
    selected.value.every((v, i) => v === props.password[i]);

  if (match) {
    emit("success");
    resetDraw();
  } else {
    showError("您輸入的圖形密碼錯誤");
    emit("fail");
  }
};

/* reset */
const showError = (msg) => {
  errorState.value = true;
  message.value = msg;
  resetDraw();
};

const resetDraw = () => {
  selected.value = [];
  points.value = [];
};

const resetAll = () => {
  step.value = 1;
  firstInput = null;
  errorState.value = false;
  message.value = "";
  resetDraw();
};
</script>

<style scoped>
.wrapeer {
  width: clamp(260px, 90vw, 328px);
  margin: 0 auto;
  user-select: none;
}

.lock-container {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
}

.lines {
  position: absolute;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.node {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 14.6%;
  height: 14.6%;
}

.icon {
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.bottom-area {
  margin-top: 24px;
  text-align: center;
}

.message {
  margin-bottom: 12px;
  text-align: center;
}

.message.error {
  color: #e53935;
}

.switch {
  display: flex;
  justify-content: center;
  gap: 8px;
}

.heading-h5 {
  text-align: center;
}
</style>
