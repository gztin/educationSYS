<template>
  <div class="loader-mask flex-center">
    <div class="loader-animation flex-center">
      <div class="loader-animation-img"></div>
      <!-- 以10個點來平分100% -->
      <div class="loader-animation-progress">
        <div v-for="dot in dots" :key="dot.id" class="dot"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
const dots = Array.from({ length: 10 }, (i) => ({ id: i }));
</script>

<style scoped>
.flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
.loader-mask {
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 9999;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.5);
}
.loader-animation {
  width: 140px;
  height: 140px;
  position: relative;
  z-index: 1;
}
.loader-animation-img {
  width: 82px;
  height: 82px;
  background: url("../assets/images/icon/loader.svg") no-repeat center / contain;
  animation: diamond-scale 2.1s ease-in-out infinite;
  position: relative;
  z-index: 5;
}
.loader-animation-progress {
  position: absolute;
  z-index: 1;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
}
.loader-animation-progress > div {
  width: 10px;
  height: 10px !important;
  border-radius: 10px;
  position: absolute;
  top: 50%;
  left: 50%;
  transition: background-color 0.5s;
  animation: do-active 10s linear infinite;
  background-color: #e9e9e9;
}

.loader-animation-progress > div:nth-child(1) {
  transform: translate(-50%, -50%) rotate(0deg) translateX(70px) rotate(0deg);
  animation-delay: 0s;
}

.loader-animation-progress > div:nth-child(2) {
  transform: translate(-50%, -50%) rotate(36deg) translateX(70px) rotate(-36deg);
  animation-delay: 1s;
}

.loader-animation-progress > div:nth-child(3) {
  transform: translate(-50%, -50%) rotate(72deg) translateX(70px) rotate(-72deg);
  animation-delay: 2s;
}

.loader-animation-progress > div:nth-child(4) {
  transform: translate(-50%, -50%) rotate(108deg) translateX(70px)
    rotate(-108deg);
  animation-delay: 3s;
}

.loader-animation-progress > div:nth-child(5) {
  transform: translate(-50%, -50%) rotate(144deg) translateX(70px)
    rotate(-144deg);
  animation-delay: 4s;
}

.loader-animation-progress > div:nth-child(6) {
  transform: translate(-50%, -50%) rotate(180deg) translateX(70px)
    rotate(-180deg);
  animation-delay: 5s;
}

.loader-animation-progress > div:nth-child(7) {
  transform: translate(-50%, -50%) rotate(216deg) translateX(70px)
    rotate(-216deg);
  animation-delay: 6s;
}

.loader-animation-progress > div:nth-child(8) {
  transform: translate(-50%, -50%) rotate(252deg) translateX(70px)
    rotate(-252deg);
  animation-delay: 7s;
}

.loader-animation-progress > div:nth-child(9) {
  transform: translate(-50%, -50%) rotate(288deg) translateX(70px)
    rotate(-288deg);
  animation-delay: 8s;
}

.loader-animation-progress > div:nth-child(10) {
  transform: translate(-50%, -50%) rotate(324deg) translateX(70px)
    rotate(-324deg);
  animation-delay: 9s;
}
/* 豆豆動畫 */
@keyframes do-active {
  0%,
  80%,
  100% {
    background-color: #076ed7;
  }
  10% {
    background-color: #e9e9e9;
  }
}

@keyframes diamond-scale {
  from {
    transform: scale(1);
  }
  50% {
    transform: scale(0.85);
  }
  to {
    transform: scale(1);
  }
}
</style>
