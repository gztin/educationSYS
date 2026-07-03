<template>
  <div class="demo-home">
    <div class="header-section">
      <h1>Vue 元件學習地圖 🗺️</h1>
      <p class="subtitle">循序漸進解鎖關卡，掌握專案實戰開發的 Vue 共用元件與拼湊技能！</p>
    </div>

    <!-- 頂部進度看板 (固定置頂且精簡無斷行) -->
    <div class="progress-banner-sticky">
      <div class="progress-info-compact">
        <span class="banner-title-compact">學習進度:</span>
        <span class="stats-compact">
          已完成 <strong>{{ completedCount }}</strong> / {{ totalCount }} 關
          <span class="percentage-compact">({{ progressPercentage }}%)</span>
        </span>
      </div>
      <div class="banner-progress-bar-wrapper-compact">
        <div class="banner-progress-bar-compact" :style="{ width: progressPercentage + '%' }"></div>
      </div>
      <div class="banner-actions-compact">
        <button class="reset-btn-compact" @click="resetProgress" title="重設所有關卡進度">
          🔄 重設進度
        </button>
      </div>
    </div>

    <!-- 成長地圖軌道 -->
    <div class="roadmap-wrapper">
      <div v-for="level in levels" :key="level.num" class="level-section">
        <!-- 階段標頭 -->
        <div class="level-header">
          <span class="level-badge">Level {{ level.num }}</span>
          <h2>{{ level.title }}</h2>
          <p class="level-desc">{{ level.subtitle }}</p>
        </div>

        <!-- 軌道卡片容器 -->
        <div class="roadmap-container">
          <!-- 垂直連接線 -->
          <div class="roadmap-line"></div>
          <div class="roadmap-line-progress" :style="{ height: getLevelProgressHeight(level.num) }"></div>

          <!-- 關卡節點 -->
          <div 
            v-for="(c, index) in getChallengesByLevel(level.num)" 
            :key="c.id" 
            :class="['roadmap-item', index % 2 === 0 ? 'left' : 'right']"
          >
            <!-- 左/右側的內容卡片 -->
            <div class="roadmap-card-wrapper">
              <div :class="['roadmap-card', getStatusClass(c.id)]">
                <div class="card-header">
                  <span class="card-icon-title">
                    <span class="card-emoji">{{ c.icon }}</span>
                    <span class="card-name">{{ c.name }}</span>
                  </span>
                  <span :class="['status-badge', getStatusClass(c.id)]">
                    {{ getStatusText(c.id) }}
                  </span>
                </div>
                <p class="card-desc">{{ c.desc }}</p>
                
                <div class="card-footer-actions">
                  <!-- 挑戰按鈕：依狀態決定 -->
                  <button 
                    v-if="isChallengeUnlocked(c)"
                    class="action-btn challenge-btn"
                    @click="goChallenge(c.id)"
                  >
                    {{ isCompleted(c.id) ? '重新挑戰 🏆' : '開始挑戰 🏆' }}
                  </button>
                  <button 
                    v-else
                    class="action-btn locked-btn"
                    disabled
                  >
                    🔒 尚未解鎖
                  </button>

                </div>

                <!-- 鎖定狀態下的覆蓋提示 -->
                <div v-if="!isChallengeUnlocked(c)" class="lock-overlay">
                  <div class="lock-info">
                    <span class="lock-icon">🔒</span>
                    <p class="lock-text">需完成前置關卡：</p>
                    <div class="req-badges">
                      <span 
                        v-for="req in c.preRequisites" 
                        :key="req" 
                        class="req-badge"
                      >
                        {{ getChallengeNameById(req) }}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 置中的圓形標記節點 -->
            <div :class="['roadmap-node-dot', getStatusClass(c.id)]">
              <span v-if="isCompleted(c.id)" class="dot-completed-check">✓</span>
              <span v-else-if="isChallengeUnlocked(c)" class="dot-unlocked-dot">●</span>
              <span v-else class="dot-locked-lock">🔒</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useRouter } from "vue-router";
import { challengesList, levelsList } from "./challenges/catalog.js";

const router = useRouter();

const challenges = challengesList;
const levels = levelsList;

// 完成的關卡 Set
const completedChallenges = ref(new Set());

// 計算屬性
const totalCount = computed(() => challenges.length);
const completedCount = computed(() => completedChallenges.value.size);
const progressPercentage = computed(() => {
  if (totalCount.value === 0) return 0;
  return Math.round((completedCount.value / totalCount.value) * 100);
});

// 初始化載入通關紀錄
function loadProgress() {
  completedChallenges.value.clear();
  challenges.forEach((c) => {
    if (localStorage.getItem(`challenge_completed_${c.id}`) === "true") {
      completedChallenges.value.add(c.id);
    }
  });
}

// 判斷該關卡是否解鎖
function isChallengeUnlocked(c) {
  if (!c.preRequisites || c.preRequisites.length === 0) {
    return true; // 無前置相依，預設解鎖
  }
  // 必須所有前置關卡皆已完成
  return c.preRequisites.every((reqId) => completedChallenges.value.has(reqId));
}

// 判斷是否完成
function isCompleted(id) {
  return completedChallenges.value.has(id);
}

// 取得關卡狀態類別
function getStatusClass(id) {
  if (isCompleted(id)) return "completed";
  const c = challenges.find((x) => x.id === id);
  if (c && isChallengeUnlocked(c)) return "active";
  return "locked";
}

// 取得關卡狀態文字
function getStatusText(id) {
  if (isCompleted(id)) return "已通關 ✓";
  const c = challenges.find((x) => x.id === id);
  if (c && isChallengeUnlocked(c)) return "已解鎖";
  return "未解鎖";
}

// 依等級篩選關卡
function getChallengesByLevel(levelNum) {
  return challenges.filter((c) => c.level === levelNum);
}

// 依 ID 取得元件名稱
function getChallengeNameById(id) {
  const c = challenges.find((x) => x.id === id);
  return c ? c.name : id;
}

// 取得該階段的進度條長度比例
function getLevelProgressHeight(levelNum) {
  const levelChallenges = getChallengesByLevel(levelNum);
  const completedInLevel = levelChallenges.filter((c) => isCompleted(c.id)).length;
  if (levelChallenges.length === 0) return "0%";
  
  // 計算在該階段中，已完成的挑戰比例
  const ratio = completedInLevel / levelChallenges.length;
  return `${ratio * 100}%`;
}

// 重設進度
function resetProgress() {
  if (confirm("您確定要重設所有關卡的通關紀錄嗎？這會重新將除 Level 1 以外的關卡鎖定。")) {
    challenges.forEach((c) => {
      localStorage.removeItem(`challenge_completed_${c.id}`);
      localStorage.removeItem(`challenge_level1_correct_${c.id}`);
      localStorage.removeItem(`challenge_code_${c.id}`);
    });
    loadProgress();
  }
}

// 路由跳轉
const goChallenge = (id) => {
  router.push({ name: "demoExercise", params: { id } });
};

onMounted(() => {
  loadProgress();
});
</script>

<style scoped>
/* 滿版學習地圖排版 */
.demo-home {
  padding: 40px 24px;
  max-width: 100%;
  margin: 0 auto;
  text-align: left;
  background: radial-gradient(120% 120% at 50% 10%, #f8fafc 40%, #e2e8f0 100%);
  min-height: 100vh;
  box-sizing: border-box;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}

.header-section {
  text-align: center;
  margin-bottom: 32px;
}

.header-section h1 {
  font-size: 32px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 8px;
  background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.subtitle {
  font-size: 16px;
  color: #64748b;
  max-width: 600px;
  margin: 0 auto;
}

/* ===== 固定置頂進度條 ===== */
.progress-banner-sticky {
  position: sticky;
  top: 0;
  z-index: 100;
  background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
  color: white;
  padding: 14px 24px;
  border-radius: 12px;
  margin-bottom: 36px;
  box-shadow: 0 4px 20px rgba(15, 23, 42, 0.15);
  display: flex;
  align-items: center;
  gap: 20px;
  box-sizing: border-box;
}

.progress-info-compact {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
  white-space: nowrap;
}

.banner-title-compact {
  font-size: 13px;
  font-weight: bold;
  color: #94a3b8;
}

.stats-compact {
  font-size: 14px;
  font-weight: 600;
  color: #f1f5f9;
}

.stats-compact strong {
  color: #3b82f6;
  font-size: 17px;
}

.percentage-compact {
  color: #10b981;
  margin-left: 6px;
  font-weight: bold;
}

.banner-progress-bar-wrapper-compact {
  background: #334155;
  height: 8px;
  border-radius: 9999px;
  flex: 1;
  overflow: hidden;
}

.banner-progress-bar-compact {
  background: linear-gradient(90deg, #3b82f6 0%, #10b981 100%);
  height: 100%;
  border-radius: 9999px;
  transition: width 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.banner-actions-compact {
  flex-shrink: 0;
}

.reset-btn-compact {
  background: rgba(255, 255, 255, 0.08);
  color: #cbd5e1;
  border: 1px solid rgba(255, 255, 255, 0.15);
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.reset-btn-compact:hover {
  background: rgba(255, 255, 255, 0.15);
  color: white;
}

/* 等級區段樣式 */
.level-section {
  margin-bottom: 60px;
}

.level-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 32px;
}

.level-badge {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  font-size: 11px;
  font-weight: 800;
  padding: 4px 12px;
  border-radius: 9999px;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.2);
  margin-bottom: 8px;
}

.level-header h2 {
  font-size: 22px;
  color: #1e293b;
  margin: 0;
  font-weight: 700;
}

.level-desc {
  font-size: 14px;
  color: #64748b;
  margin: 4px 0 0 0;
}

/* 學習地圖路線容器 */
.roadmap-container {
  position: relative;
  max-width: 1200px;
  margin: 0 auto;
  padding: 16px 0;
}

.roadmap-line {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: 4px;
  background: #cbd5e1;
  transform: translateX(-50%);
  z-index: 1;
}

.roadmap-line-progress {
  position: absolute;
  left: 50%;
  top: 0;
  width: 4px;
  background: linear-gradient(to bottom, #3b82f6, #10b981);
  transform: translateX(-50%);
  z-index: 2;
  transition: height 0.5s ease;
}

/* 單個關卡項目 */
.roadmap-item {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 40px;
  position: relative;
  width: 100%;
  z-index: 3;
}

.roadmap-card-wrapper {
  width: 46%;
  display: flex;
}

.roadmap-item.left .roadmap-card-wrapper {
  justify-content: flex-end;
  padding-right: 32px;
}

.roadmap-item.right .roadmap-card-wrapper {
  justify-content: flex-start;
  padding-left: 32px;
}

/* 核心節點圓點 */
.roadmap-node-dot {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: white;
  border: 4px solid #cbd5e1;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 4;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.roadmap-node-dot.completed {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  border-color: #ecfdf5;
  color: white;
  box-shadow: 0 0 16px rgba(16, 185, 129, 0.4);
}

.roadmap-node-dot.active {
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-color: #eff6ff;
  color: white;
  box-shadow: 0 0 16px rgba(59, 130, 246, 0.5);
  animation: pulseGlow 2s infinite;
}

.roadmap-node-dot.locked {
  background: #f1f5f9;
  border-color: #e2e8f0;
  color: #94a3b8;
}

.dot-completed-check {
  font-size: 20px;
  font-weight: 800;
}

.dot-unlocked-dot {
  font-size: 18px;
}

.dot-locked-lock {
  font-size: 14px;
}

/* 關卡卡片設計 */
.roadmap-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 20px;
  width: 100%;
  max-width: 480px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;
}

.roadmap-card.completed {
  border-color: #a7f3d0;
  background: linear-gradient(to bottom right, #ffffff, #f0fdf4);
}

.roadmap-card.active {
  border-color: #bfdbfe;
  box-shadow: 0 10px 15px -3px rgba(59, 130, 246, 0.05), 0 4px 6px -2px rgba(59, 130, 246, 0.05);
}

.roadmap-card.locked {
  opacity: 0.8;
  background: #f8fafc;
}

.roadmap-card:hover:not(.locked) {
  transform: translateY(-4px);
  box-shadow: 0 12px 20px -8px rgba(0, 0, 0, 0.1);
  border-color: #3b82f6;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.card-icon-title {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-emoji {
  font-size: 20px;
}

.card-name {
  font-weight: 700;
  font-size: 15px;
  color: #0f172a;
}

.status-badge {
  font-size: 11px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 9999px;
}

.status-badge.completed {
  background: #d1fae5;
  color: #065f46;
}

.status-badge.active {
  background: #dbeafe;
  color: #1e40af;
}

.status-badge.locked {
  background: #f1f5f9;
  color: #64748b;
}

.card-desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
  margin: 0 0 16px 0;
  min-height: 38px;
}

.card-desc {
  font-size: 13px;
  color: #64748b;
  line-height: 1.5;
  margin: 0 0 16px 0;
  min-height: 38px;
}

.card-footer-actions {
  display: flex;
  gap: 8px;
  width: 100%;
}

.action-btn {
  flex: 1;
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 700;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: center;
}

.challenge-btn {
  background: #3b82f6;
  color: white;
}

.challenge-btn:hover {
  background: #2563eb;
}

.demo-btn {
  background: #f1f5f9;
  color: #475569;
}

.demo-btn:hover {
  background: #e2e8f0;
}

.locked-btn {
  background: #e2e8f0;
  color: #94a3b8;
  cursor: not-allowed;
}

/* 鎖定遮罩樣式 */
.lock-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(248, 250, 252, 0.9);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  text-align: center;
  box-sizing: border-box;
}

.lock-info {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.lock-icon {
  font-size: 24px;
  margin-bottom: 6px;
}

.lock-text {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
  margin: 0 0 8px 0;
}

.req-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  justify-content: center;
}

.req-badge {
  background: #e2e8f0;
  color: #475569;
  font-size: 10px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 4px;
}

/* 動畫定義 */
@keyframes pulseGlow {
  0% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4);
  }
  70% {
    box-shadow: 0 0 0 10px rgba(59, 130, 246, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(59, 130, 246, 0);
  }
}

/* 小螢幕響應式適配 */
@media (max-width: 768px) {
  .roadmap-line {
    left: 24px;
  }
  
  .roadmap-line-progress {
    left: 24px;
  }
  
  .roadmap-item {
    justify-content: flex-start;
    padding-left: 64px;
    margin-bottom: 30px;
  }
  
  .roadmap-item.left .roadmap-card-wrapper,
  .roadmap-item.right .roadmap-card-wrapper {
    width: 100%;
    justify-content: flex-start;
    padding: 0;
  }
  
  .roadmap-node-dot {
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
  }
  
  .roadmap-card {
    max-width: 100%;
  }

  .progress-banner-sticky {
    padding: 10px 16px;
    gap: 12px;
  }

  .banner-title-compact {
    display: none;
  }
}
</style>
