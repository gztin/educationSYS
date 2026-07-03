<template>
  <div class="exercise" v-if="config">
    <div class="back-navigation">
      <router-link to="/DemoPage" class="back-link">🗺️ 返回學習地圖</router-link>
    </div>
    <h2>{{ config.name }} 練習題（互動挑戰）</h2>
    <p v-if="currentLevel === 1" class="subtitle-text">
      第一步：認識語法結構 — 學習如何閱讀專案元件的程式碼、查詢可用屬性以找出所需的規格。
    </p>
    <p v-else-if="currentLevel === 2" class="subtitle-text">
      第二步：複習語法知識 — 請根據先前閱讀的規格，回答複習測驗問題。
    </p>
    <p v-else class="subtitle-text">
      第三步：程式碼實戰 — 在左側編輯區填入元件標籤，並執行驗證。
    </p>

    <!-- 關卡進度條 -->
    <div class="level-progress">
      <div 
        :class="['progress-step', { active: currentLevel === 1, completed: currentLevel > 1 }]"
        @click="currentLevel = 1"
      >
        <span class="step-num">1</span> 認識語法結構
      </div>
      <div class="progress-line" :class="{ active: currentLevel > 1 }"></div>
      <div 
        :class="['progress-step', { active: currentLevel === 2, completed: currentLevel > 2 }]"
        @click="(hasReadProps && hasReadEmits) ? currentLevel = 2 : null"
      >
        <span class="step-num">2</span> 複習語法知識
      </div>
      <div class="progress-line" :class="{ active: currentLevel > 2 }"></div>
      <div 
        :class="['progress-step', { active: currentLevel === 3, completed: passed }]"
        @click="level1Correct ? currentLevel = 3 : null"
      >
        <span class="step-num">3</span> 程式碼實戰
      </div>
    </div>

    <!-- 關卡內容 -->
    <!-- 步驟一：認識語法結構 -->
    <div v-if="currentLevel === 1" class="level-page fade-in">
      <div class="level-card">
        <h3>🔍 步驟一：認識語法結構</h3>
        <p class="tutorial-desc-large" style="margin-top: 8px; margin-bottom: 16px;">
          {{ config.phase1.desc }}
        </p>
        
        <div class="challenge-main">
          <!-- 左半邊：展示原始碼（元件規格教室） -->
          <div class="challenge-code-section">
            <div class="code-title">🏫 元件規格教室 — 規格說明書（請點選黃色虛線框看詳細拆解）：</div>
            <div class="code-explorer">
              <pre class="explorer-code"><code>&lt;script setup&gt;
<span class="code-hl" :class="{ selected: activeCodeSection === 'emits' }" @click="selectCodeSection('emits')">// {{ activeSpec.emitsLabel || '1. 宣告事件與連動 (點擊展開說明)' }}
{{ activeSpec.emitsCode }}</span>
<span class="code-hl" :class="{ selected: activeCodeSection === 'props' }" @click="selectCodeSection('props')">// {{ activeSpec.propsLabel || '2. 定義屬性 Props (點擊展開說明)' }}
{{ activeSpec.propsCode }}</span>
&lt;/script&gt;</code></pre>
            </div>
          </div>

          <!-- 右半邊：詳細說明與解鎖引導 -->
          <div class="challenge-question-section">
            <!-- 語法說明區 -->
            <div class="explanation-container-right">
              <div v-if="activeCodeSection === 'props'" class="detail-card-right fade-in">
                <div class="detail-tag tag-props">{{ activeSpec.propsTitle || '屬性 (Props) 定義說明' }}</div>
                <p v-html="activeSpec.sections.props.desc"></p>
                <div class="props-explanation-card">
                  <div v-for="(item, idx) in activeSpec.sections.props.items" :key="idx" class="prop-exp-item" v-html="item"></div>
                </div>
                <p v-if="activeSpec.sections.props.tip" class="summary-tip" v-html="activeSpec.sections.props.tip"></p>
              </div>
              
              <div v-else-if="activeCodeSection === 'emits'" class="detail-card-right fade-in">
                <div class="detail-tag tag-emits">{{ activeSpec.emitsTitle || '事件 (Emits) 定義說明' }}</div>
                <p v-html="activeSpec.sections.emits.desc"></p>
                <div class="props-explanation-card" v-if="activeSpec.sections.emits.items && activeSpec.sections.emits.items.length">
                  <div v-for="(item, idx) in activeSpec.sections.emits.items" :key="idx" class="prop-exp-item" v-html="item"></div>
                </div>
              </div>
              
              <div v-else class="explorer-placeholder-right">
                👉 請點選左方的黃色虛線框（宣告事件 或 定義屬性）查看規格拆解！
              </div>
            </div>

            <!-- 解鎖引導 -->
            <div class="intro-card" style="margin-top: 16px;">
              <div class="intro-icon">💡</div>
              <h4>第一步：閱讀程式規格</h4>
              <p>在開始進行複選測驗之前，請先解讀左側元件規格書的內容。請點選程式碼中黃色的虛線框區塊（包含事件宣告與屬性定義）進行查閱。</p>
              
              <div class="read-status-box" style="display: flex; flex-direction: column; gap: 8px;">
                <div class="read-status-item" :class="{ completed: hasReadEmits }">
                  <span class="status-icon">{{ hasReadEmits ? '✅' : '⏳' }}</span>
                  <span>1. 點擊閱讀「{{ activeSpec.emitsTitle || '宣告事件與連動' }}」</span>
                </div>
                <div class="read-status-item" :class="{ completed: hasReadProps }">
                  <span class="status-icon">{{ hasReadProps ? '✅' : '⏳' }}</span>
                  <span>2. 點擊閱讀「{{ activeSpec.propsTitle || '定義屬性 Props' }}」宣告</span>
                </div>
              </div>

              <div class="level-actions">
                <button 
                  class="verify-btn" 
                  :disabled="!(hasReadProps && hasReadEmits)" 
                  @click="goToStep2"
                >
                  {{ (hasReadProps && hasReadEmits) ? '解鎖並開始複習測驗 ➡️' : '🔒 請閱讀完上方所有規格以解鎖' }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 步驟二：複習語法知識 -->
    <div v-else-if="currentLevel === 2" class="level-page fade-in">
      <div class="level-card">
        <h3>✏️ 步驟二：複習語法知識</h3>
        <p class="tutorial-desc-large">
          請根據你剛才閱讀的元件屬性規格，回答下方的測驗問題：
        </p>
        
        <div class="challenge-main">
          <!-- 左半邊：展示原始碼（元件規格教室作為參考） -->
          <div class="challenge-code-section">
            <div class="code-title">🏫 元件規格對照參考（可再次點擊閱讀）：</div>
            <div class="code-explorer">
              <pre class="explorer-code"><code>&lt;script setup&gt;
<span class="code-hl" :class="{ selected: activeCodeSection === 'emits' }" @click="selectCodeSection('emits')">// {{ activeSpec.emitsLabel || '1. 宣告事件與連動 (點擊展開說明)' }}
{{ activeSpec.emitsCode }}</span>
<span class="code-hl" :class="{ selected: activeCodeSection === 'props' }" @click="selectCodeSection('props')">// {{ activeSpec.propsLabel || '2. 定義屬性 Props (點擊展開說明)' }}
{{ activeSpec.propsCode }}</span>
&lt;/script&gt;</code></pre>
              
              <div class="explorer-detail">
                <div v-if="activeCodeSection === 'props'" class="fade-in">
                  <div class="detail-tag tag-props">{{ activeSpec.propsTitle || '屬性 (Props) 定義說明' }}</div>
                  <p v-html="activeSpec.sections.props.desc"></p>
                  <div class="props-explanation-card">
                    <div v-for="(item, idx) in activeSpec.sections.props.items" :key="idx" class="prop-exp-item" v-html="item"></div>
                  </div>
                  <p v-if="activeSpec.sections.props.tip" class="summary-tip" v-html="activeSpec.sections.props.tip"></p>
                </div>
                
                <div v-else-if="activeCodeSection === 'emits'" class="fade-in">
                  <div class="detail-tag tag-emits">{{ activeSpec.emitsTitle || '事件 (Emits) 定義說明' }}</div>
                  <p v-html="activeSpec.sections.emits.desc"></p>
                  <div class="props-explanation-card" v-if="activeSpec.sections.emits.items && activeSpec.sections.emits.items.length">
                    <div v-for="(item, idx) in activeSpec.sections.emits.items" :key="idx" class="prop-exp-item" v-html="item"></div>
                  </div>
                </div>
                
                <div v-else class="explorer-placeholder">
                  👉 點選上方黃色虛線區塊可叫出規格詳解
                </div>
              </div>
            </div>
          </div>

          <!-- 右半邊：測驗作答 -->
          <div class="challenge-question-section">
            <p class="challenge-title-large">任務問題：{{ config.phase1.question }}</p>
            
            <div class="options-container">
              <label 
                v-for="opt in config.phase1.options" 
                :key="opt.value" 
                class="option-item-large" 
                :class="{ selected: level1Answer === opt.value }"
              >
                <input 
                  type="radio" 
                  :value="opt.value" 
                  v-model="level1Answer" 
                  :disabled="level1Correct" 
                />
                <span class="option-label"><code>{{ opt.value }}</code></span>
                <span class="option-desc">{{ opt.desc }}</span>
              </label>
            </div>

            <div class="level-actions">
              <button 
                v-if="!level1Correct" 
                class="verify-btn" 
                :disabled="!level1Answer" 
                @click="checkLevel1"
              >
                送出答案
              </button>
              <button 
                v-else 
                class="next-btn fade-in" 
                @click="goToStep3"
              >
                答對了！解鎖並進入實戰挑戰 ➡️
              </button>
            </div>

            <div 
              v-if="level1Checked" 
              :class="['level-feedback', level1Correct ? 'correct' : 'incorrect']"
            >
              {{ level1Feedback }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 步驟三：知識實戰（兩欄工作區版面） -->
    <div v-else class="container fade-in">
      <!-- 左側：編輯與預覽區 -->
      <div class="left">
        <h3 style="margin-top: 0;">
          請在此輸入你的 template
          <span class="sub-label">
            （請利用下方支援的元件拼湊實作）
          </span>
        </h3>
        
        <!-- 📋 任務需求面版：當使用者輸入資料時，此處提示絕不消失 -->
        <div v-if="config.phase2 && config.phase2.rules" class="task-spec-box">
          <div class="task-spec-title">📋 實戰任務需求：</div>
          <ol class="task-spec-list">
            <li v-for="rule in config.phase2.rules" :key="rule.id">
              {{ rule.desc }}
            </li>
          </ol>
        </div>

        <textarea
          v-model="code"
          :placeholder="config.phase2.editorPlaceholder"
        ></textarea>

        <div class="actions">
          <button class="run" @click="runCheck">執行並驗證</button>
          <button class="hint" @click="showHint = !showHint">
            顯示/隱藏 提示
          </button>
        </div>

        <div class="result" :class="{ pass: passed, fail: !passed && checked }">
          <div v-if="!checked">尚未執行驗證</div>
          <div v-else-if="passed">
            🎉 驗證通過：你已成功實作符合規格的挑戰！
          </div>
          <div v-else>
            ❌ 驗證失敗：
            <ul>
              <li v-for="(m, i) in messages" :key="i">{{ m }}</li>
            </ul>
          </div>
        </div>

        <h3>實時預覽</h3>
        <div class="preview">
          <div v-if="parsed.length === 0" class="empty">
            無可預覽的元件標籤
          </div>
          <!-- 實時預覽區：依據挑戰類型決定排版 -->
          <div class="preview-row" :class="{ 'composite-layout': config.id.includes('form') || config.id.includes('composite') }">
            <!-- 模擬 API Loading & Dialog UI 狀態展示 -->
            <Spinner v-if="isLoading" label="載入中..." />
            <Dialog 
              v-if="showErrorDialog" 
              title="系統錯誤" 
              :visible="showErrorDialog"
              @close="showErrorDialog = false"
            >
              <div style="padding: 12px; color: #dc2626; font-weight: bold;">
                {{ apiErrorText || '未知錯誤' }}
              </div>
            </Dialog>

            <component
              v-for="(item, idx) in parsed"
              :key="idx"
              :is="getComponentInstance(item.tagName)"
              v-bind="item.attrs"
              @click="onPreviewClick(idx)"
            >
              {{ item.content }}
            </component>
          </div>
        </div>

        <h3>執行紀錄</h3>
        <pre class="log">{{ log }}</pre>
      </div>

      <!-- 右側：輔助面板 -->
      <div class="right">
        <!-- 頁籤導覽 -->
        <div class="tab-header">
          <button 
            :class="{ active: activeTab === 'rules' }" 
            @click="activeTab = 'rules'"
          >
            📋 檢核與範例
          </button>
          <button 
            :class="{ active: activeTab === 'tutorial' }" 
            @click="activeTab = 'tutorial'"
          >
            🔍 共用元件速查
          </button>
        </div>

        <!-- 頁籤一：檢核與範例 -->
        <div v-if="activeTab === 'rules'" class="tab-content fade-in">
          <h3 style="margin-top: 0;">提示 / 檢核規則</h3>
          <div v-if="showHint" class="hint-box">
            <p>需要檢查：</p>
            <ol>
              <li v-for="rule in config.phase2.rules" :key="rule.id">
                {{ rule.desc }}
              </li>
            </ol>
          </div>
        </div>

        <!-- 頁籤二：共用元件速查 -->
        <div v-else class="tab-content fade-in">
          <div class="section-title" style="margin-top: 0;">共用元件速查手冊</div>
          <p class="tutorial-desc">輸入關鍵字（例如：按鈕、輸入框、單選、核取），尋找適合的共用元件與其對應屬性：</p>
          
          <div class="search-box">
            <input 
              v-model="searchQuery" 
              type="text" 
              placeholder="搜尋元件，例如：按鈕, Input, Checkbox..." 
              class="search-input"
            />
          </div>

          <div class="component-list">
            <div 
              v-for="comp in filteredComponents" 
              :key="comp.name" 
              class="component-card"
            >
              <div class="comp-header">
                <span class="comp-name">{{ comp.name }}</span>
                <span class="comp-file">{{ comp.file }}</span>
              </div>
              <div class="comp-desc">{{ comp.desc }}</div>
              <div class="comp-usage">
                <strong>常用屬性：</strong>
                <code>{{ comp.props }}</code>
              </div>
              <div class="comp-demo">
                <strong>示範頁面：</strong>
                <a :href="comp.demoUrl" target="_blank">{{ comp.demoName }}</a>
              </div>
            </div>
            <div v-if="filteredComponents.length === 0" class="no-results">
              找不到相符的元件，試試搜尋其他關鍵字
            </div>
          </div>
        </div>

        <div style="margin-top: 20px; border-top: 1px solid #eee; padding-top: 12px; text-align: center;">
          <button class="back-level-btn" @click="prevLevel">⬅️ 返回上一關卡</button>
        </div>
      </div>
    </div>
  </div>
  <div v-else class="loading-state">
    載入中...
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, defineAsyncComponent } from "vue";
import { useRoute } from "vue-router";
import { challengeCatalog } from "./challenges/catalog.js";

const route = useRoute();
const config = ref(null);

const Spinner = defineAsyncComponent(() => import("@/components/Spinner.vue"));
const Dialog = defineAsyncComponent(() => import("@/components/Dialog.vue"));

const code = ref("");
const parsed = ref([]);
const messages = ref([]);
const passed = ref(false);
const checked = ref(false);
const log = ref("");
const showHint = ref(true);

// 模擬 API & Router & Dialog 互動狀態
const isLoading = ref(false);
const currencies = ref([]);
const showErrorDialog = ref(false);
const apiErrorText = ref("");

// 關卡一狀態
const currentLevel = ref(1);
const level1Answer = ref("");
const level1Checked = ref(false);
const level1Correct = ref(false);
const level1Feedback = ref("");
const hasReadProps = ref(false);
const hasReadEmits = ref(false);

function selectCodeSection(section) {
  activeCodeSection.value = section;
  if (section === 'props') {
    hasReadProps.value = true;
  } else if (section === 'emits') {
    hasReadEmits.value = true;
  }
}

const goToStep2 = () => {
  currentLevel.value = 2;
  activeCodeSection.value = "";
  appendLog("已學習語法結構，進入步驟二複習測驗");
};

const goToStep3 = () => {
  currentLevel.value = 3;
  activeCodeSection.value = "";
  appendLog("步驟二測驗通過，進入步驟三程式碼實戰");
};

// 關卡二頁籤與規格教室狀態
const activeTab = ref("rules");
const activeCodeSection = ref("");
const searchQuery = ref("");

// 元件規格教室各元件詳細定義資料庫
const componentSpecDatabase = {
  button: {
    title: "Button (按鈕)",
    emitsCode: 'const emit = defineEmits(["click"]);',
    propsCode: `const props = defineProps({
  disabled: { type: Boolean, default: false },
  outlined: { type: Boolean, default: false },
  debounceTime: { type: Number, default: 2000 }
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 用於定義元件會向外部父元件傳送的事件：",
        items: [
          "<code>click</code>：當使用者點擊按鈕時發送，通常配合連擊防抖（debounce）。例如：<code>&lt;Button @click=\"handleClick\"&gt;</code>。"
        ]
      },
      props: {
        desc: "<code>defineProps</code> 定義了外部可傳入按鈕的參數，以控制其樣式與狀態：",
        items: [
          "<strong>disabled (禁用狀態)</strong>：布林值（<code>Boolean</code>），預設為 <code>false</code>。設為 <code>true</code> 時按鈕不可點擊並呈現灰化效果。",
          "<strong>outlined (空心按鈕)</strong>：布林值（<code>Boolean</code>），預設為 <code>false</code>。設為 <code>true</code> 時按鈕為線框空心樣式。",
          "<strong>debounceTime (防重連防抖時間)</strong>：數值（<code>Number</code>），單位為毫秒，預設為 <code>2000</code>。限制點擊後的重複點擊冷卻時間。"
        ],
        tip: "💡 <strong>新手指南</strong>：在 Vue 中，若屬性型態是布林值（Boolean），只要在標籤直接寫屬性名稱（如 <code>disabled</code>）就代表傳入 <code>true</code>。如果是數值等其他型態，則必須加上冒號（如 <code>:debounce-time=\"3000\"</code>）！"
      }
    }
  },
  "progress-bar": {
    title: "ProgressBar (進度條)",
    emitsCode: "// 此元件僅作數據展示，無宣告 emits 事件",
    propsCode: `const props = defineProps({
  percent: {
    type: [Number, String],
    default: 0
  },
  label: String
});`,
    sections: {
      emits: {
        desc: "此元件為純展示型元件，未定義對外發送的事件（無 emits）。"
      },
      props: {
        desc: "<code>defineProps</code> 定義了進度條所接收的參數：",
        items: [
          "<strong>percent (進度百分比)</strong>：接收數字或字串（<code>Number</code> 或 <code>String</code>），預設為 <code>0</code>。用以控制進度填充長度。",
          "<strong>label (說明文字)</strong>：字串（<code>String</code>），顯示在進度條上方的標題說明字樣。"
        ],
        tip: "💡 <strong>新手指南</strong>：<code>percent</code> 支援 <code>[Number, String]</code>，這意味著你可以傳入靜態字串 <code>percent=\"80\"</code>，也可以傳入動態數值 <code>:percent=\"80\"</code>。"
      }
    }
  },
  checkbox: {
    title: "Checkbox (複選框)",
    emitsCode: 'const emit = defineEmits(["update:modelValue"]);',
    propsCode: `const props = defineProps({
  modelValue: [Boolean, Array],
  label: String,
  disabled: Boolean
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 定義了狀態變更事件，以支援雙向綁定機制：",
        items: [
          "<code>update:modelValue</code>：勾選狀態改變時，會發送此事件通知父元件，並自動更新 <code>v-model</code> 綁定的變數。"
        ]
      },
      props: {
        desc: "<code>defineProps</code> 定義了複選框的控制屬性：",
        items: [
          "<strong>modelValue (雙向綁定值)</strong>：布林值或陣列，表示複選框的選取狀態。通常與 <code>v-model</code> 自動連接。",
          "<strong>label (標題文字)</strong>：字串（<code>String</code>），顯示在核取方塊旁的說明文字。",
          "<strong>disabled (是否禁用)</strong>：布林值（<code>Boolean</code>），禁用勾選行為。"
        ],
        tip: "💡 <strong>新手指南</strong>：Vue 3 中 <code>v-model</code> 的底層就是 <code>modelValue</code> 屬性配上 <code>update:modelValue</code> 事件！"
      }
    }
  },
  "radio-button": {
    title: "RadioButton (單選按鈕)",
    emitsCode: 'const emit = defineEmits(["update:modelValue"]);',
    propsCode: `const props = defineProps({
  modelValue: [String, Number, Boolean],
  value: [String, Number, Boolean],
  label: String,
  disabled: Boolean
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 宣告了與 <code>v-model</code> 雙向綁定連動的事件：",
        items: [
          "<code>update:modelValue</code>：選取此單選鈕時，將向父元件發送當前選取的 value。"
        ]
      },
      props: {
        desc: "<code>defineProps</code> 定義了單選按鈕的核心參數：",
        items: [
          "<strong>modelValue (組選中值)</strong>：當前這組單選鈕所選取的值。通常由 <code>v-model</code> 自動管理。",
          "<strong>value (代表實體值)</strong>：此單選按鈕本身所代表的資料值。選中時會將此值更新給 modelValue。",
          "<strong>label (顯示說明)</strong>：單選鈕旁的中文說明字眼。",
          "<strong>disabled (禁用)</strong>：是否限制使用者點選該單選項目。"
        ],
        tip: "💡 <strong>新手指南</strong>：只要多個 RadioButton 元件綁定同一個 <code>v-model</code> 變數，並賦予不同的 <code>value</code>，它們就能自動實現互斥單選功能！"
      }
    }
  },
  "toggle-button": {
    title: "ToggleButton (切換開關)",
    emitsCode: 'const emit = defineEmits(["update:modelValue"]);',
    propsCode: `const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  disabled: {
    type: Boolean,
    default: false
  },
  label: String
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 宣告了雙向綁定更新事件：",
        items: [
          "<code>update:modelValue</code>：切換開關狀態時發送最新選中 Boolean 狀態給父元件。"
        ]
      },
      props: {
        desc: "<code>defineProps</code> 包含開關的狀態與文字設定：",
        items: [
          "<strong>modelValue (開關狀態)</strong>：布林值，預設為 <code>false</code>。控制開關的開啟與關閉狀態。",
          "<strong>disabled (禁用)</strong>：是否鎖定開關不允許使用者切換。",
          "<strong>label (欄位標籤)</strong>：開關旁的說明文字（如：『開啟自動更新』）。"
        ],
        tip: "💡 <strong>新手指南</strong>：開關與 Checkbox 行為基本一致，都是針對單一布林值狀態進行來回切換的 UI 元件。"
      }
    }
  },
  "field-input": {
    title: "FieldInput (輸入框)",
    emitsCode: 'const emit = defineEmits(["update:modelValue", "clear"]);',
    propsCode: `const props = defineProps({
  label: String,
  placeholder: String,
  disabled: Boolean,
  errorText: String,
  showClear: Boolean
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 定義了輸入框變更與一鍵清除的事件：",
        items: [
          "<code>update:modelValue</code>：文字變更時向外通知，支援 <code>v-model</code> 運作。",
          "<code>clear</code>：使用者點擊清除 icon時，向外發送清除通知。"
        ]
      },
      props: {
        desc: "<code>defineProps</code> 包含了輸入框在各種交互狀態下的控制屬性：",
        items: [
          "<strong>label (輸入框標籤)</strong>：字串（<code>String</code>），顯示於輸入框上方的說明文字。",
          "<strong>placeholder (預設占位字)</strong>：當輸入為空時，呈淺灰色顯示的引導提示字。",
          "<strong>disabled (禁用狀態)</strong>：布林值（<code>Boolean</code>），禁用輸入功能。",
          "<strong>errorText (錯誤訊息)</strong>：輸入紅色警告文字。若傳入，會自動顯示紅色警告並呈紅框狀態。",
          "<strong>showClear (顯示清除鍵)</strong>：是否在有文字時，於右側顯示 X 清除按鈕。"
        ],
        tip: "💡 <strong>新手指南</strong>：當屬性命名採用駝峰式（如 <code>errorText</code>, <code>showClear</code>），在 HTML/Vue 模板撰寫時，可以使用連字號命名（kebab-case）傳入（如 <code>error-text=\"...\"</code>, <code>show-clear</code>）！"
      }
    }
  },
  dropdown: {
    title: "Dropdown (下拉選單)",
    emitsCode: 'const emit = defineEmits(["update:modelValue"]);',
    propsCode: `const props = defineProps({
  options: {
    type: Array,
    default: () => []
  },
  label: String,
  placeholder: String,
  disabled: Boolean,
  multiple: Boolean
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 定義了狀態變更事件，讓選取的值能即時更新給父元件。"
      },
      props: {
        desc: "<code>defineProps</code> 定義了選單選項與行為參數：",
        items: [
          "<strong>options (資料陣列)</strong>：陣列類型（<code>Array</code>），提供下拉選單可選取的列表。如 <code>[{label:'選項一',value:'1'}]</code>。",
          "<strong>label (選單標題)</strong>：欄位頂部標籤文字。",
          "<strong>placeholder (占位提示)</strong>：未選取任何項目時的展示字樣。",
          "<strong>disabled (是否禁用)</strong>：控制選單是否允許下拉開啟。",
          "<strong>multiple (多選模式)</strong>：設為 <code>true</code> 時，支援複選（多選），modelValue 會以陣列型態傳回選取結果。"
        ],
        tip: "💡 <strong>新手指南</strong>：傳入靜態選項陣列時，必須使用冒號綁定屬性 <code>:options</code>，例如：<code>:options=\"[{label:'男', value:'M'}, {label:'女', value:'F'}]\"</code>。"
      }
    }
  },
  accordion: {
    title: "Accordion (摺疊面板)",
    emitsCode: "// 摺疊動作由元件內部狀態自動控制，無宣告 emits 事件",
    propsCode: `const props = defineProps({
  title: String,
  isOpen: {
    type: Boolean,
    default: false
  }
});`,
    sections: {
      emits: {
        desc: "此元件未定義 emits 事件。摺疊開合行為完全由元件內部邏輯接管。"
      },
      props: {
        desc: "<code>defineProps</code> 包含摺疊面板標題與預設折疊狀態控制：",
        items: [
          "<strong>title (面板標題)</strong>：顯示在摺疊面板頂部的標題列文字。",
          "<strong>isOpen (預設展開)</strong>：布林值，設為 <code>true</code> 時，面板在載入時會預設展開展示內容。"
        ],
        tip: "💡 <strong>新手指南</strong>：夾在 Accordion 標籤中的內容會透過插槽（<code>&lt;slot&gt;</code>）呈現，當 <code>isOpen</code> 為 true 時，插槽內容將被渲染出來。"
      }
    }
  },
  dialog: {
    title: "Dialog (對話彈窗)",
    emitsCode: 'const emit = defineEmits(["close", "confirm"]);',
    propsCode: `const props = defineProps({
  title: {
    type: String,
    default: ""
  },
  visible: {
    type: Boolean,
    default: true
  }
});`,
    sections: {
      emits: {
        desc: "<code>defineEmits</code> 宣告了彈窗的基本操作回饋事件：",
        items: [
          "<code>close</code>：點擊關閉按鈕或取消按鈕時觸發，通知父元件隱藏彈窗。",
          "<code>confirm</code>：點擊確認按鈕時觸發的事件。"
        ]
      },
      props: {
        desc: "<code>defineProps</code> 定義了彈窗的標題與可見狀態：",
        items: [
          "<strong>title (彈窗標題)</strong>：對話彈窗頂部顯示的標題文字。",
          "<strong>visible (是否可見)</strong>：控制彈窗的開啟與隱藏，預設為 <code>true</code>。"
        ],
        tip: "💡 <strong>新手指南</strong>：在實際專案中，通常會以父元件的變數來綁定彈窗的 <code>visible</code> 屬性或使用 <code>v-if</code> 進行顯示控制。"
      }
    }
  },
  "registration-form": {
    title: "綜合挑戰：使用者註冊表單",
    emitsCode: "// 綜合表單連動：子元件雙向綁定 update:modelValue",
    propsCode: `// 複合規格 (將多個原子元件組合在一起)：
// 1. 帳號輸入框 -> FieldInput (label="帳號")
// 2. 密碼輸入框 -> FieldInput (label="密碼", type="password")
// 3. 信箱輸入框 -> FieldInput (label="電子郵件")
// 4. 同意服務條款 -> Checkbox (label="我同意服務條款")
// 5. 註冊按鈕 -> Button (傳入 :disabled="!isAgreed")`,
    sections: {
      emits: {
        desc: "在綜合表單中，我們透過 <code>v-model</code> 收集每個欄位的輸入，並在提交時整合出表單物件。"
      },
      props: {
        desc: "這是一個整合型關卡，引導初學者理解如何利用各個子元件的 Props 來拼裝出具有資料邏輯的複合式表單：",
        items: [
          "每個 <code>FieldInput</code> 的 label 屬性都會被渲染為對應欄位標題。",
          "<code>Checkbox</code> 綁定同意狀態（如：<code>v-model=\"isAgreed\"</code>），並控制按鈕的禁用狀態。",
          "<code>Button</code> 的 <code>disabled</code> 屬性綁定 <code>!isAgreed</code>。如此一來，使用者必須先勾選同意，按鈕才會解鎖啟用。"
        ],
        tip: "💡 <strong>表單防呆心法</strong>：在 Vue 中進行資料連動時，我們透過 <code>:disabled=\"!isAgreed\"</code>，讓按鈕的禁用狀態完全被勾選狀態所主導，這正是響應式程式設計（Reactive Programming）的精髓！"
      }
    }
  },
  "feedback-form": {
    title: "綜合挑戰：問卷回饋表單",
    emitsCode: "// 綜合表單連動：包含 FieldInput, RadioButton, Dropdown, InputTextArea, Button",
    propsCode: `// 複合規格 (組合多重類型元件)：
// 1. 姓名輸入框 -> FieldInput (label="姓名")
// 2. 滿意度單選 -> RadioButton (label="滿意", value="good")
// 3. 得知管道 -> Dropdown (label="得知管道")
// 4. 意見回饋 -> InputTextArea (placeholder="請輸入意見")
// 5. 提交按鈕 -> Button (包含文字 "提交")`,
    sections: {
      emits: {
        desc: "多種欄位（輸入框、單選鈕、下拉選單、多行文字）的資料類型不同，皆能通過 <code>v-model</code> 與父元件的 state 雙向同步。"
      },
      props: {
        desc: "回饋問卷包含多種輸入形式，其中多行文字框（InputTextArea）為新加入的規格：",
        items: [
          "<code>FieldInput</code> 與 <code>InputTextArea</code> 用於輸入姓名與詳細建議文字。",
          "<code>RadioButton</code> 的 value 用來標記點選的滿意度狀態值。",
          "<code>Dropdown</code> 用於管道的單選列表。",
          "<code>Button</code>則放置在最底端，觸發提交事件。"
        ],
        tip: "💡 <strong>複合挑戰提示</strong>：在此關卡中，你需要合理編排 <code>FieldInput</code>、<code>RadioButton</code>、<code>Dropdown</code> 與 <code>InputTextArea</code> 這些不同功能的表單元件，並在最下方放置一個 <code>Button</code> 元件用作提交！"
      }
    }
  },
  "occupation-form": {
    title: "綜合挑戰：職業資料表單",
    emitsCode: "// 綜合表單連動：利用 v-show 進行條件連動展示",
    propsCode: `// 複合規格 (模擬本專案 OccupationInfoForm.vue 結構)：
// 1. 行業別 -> Dropdown (label="行業別")
// 2. 職業類別 -> Dropdown (label="職業類別")
// 3. 請敘明職業 -> FieldInput (label="請敘明職業", 僅在職業類別為 '其他' 時 v-show)
// 4. 職務類別 -> Dropdown (label="職務類別")
// 5. 任職公司 -> FieldInput (label="任職公司", 僅在職業類別非學生/無業時 v-show)
// 6. 上一步 -> Button (outlined, 文字包含 "上一步")
// 7. 下一步 -> Button (普通, 文字包含 "下一步")`,
    sections: {
      emits: {
        desc: "在註冊流程的職業資料表單中，多個下拉選單的變更（如更新行業別）會清空或篩選其子選單的選項（透過 <code>update:modelValue</code> 連動事件）。"
      },
      props: {
        desc: "本挑戰引導學習如何設計有『欄位連動與動態條件顯示邏輯』的複合式表單：",
        items: [
          "<strong>條件顯示一（自訂職業）</strong>：當職業類別選擇為『其他』（value 為 <code>99</code>）時，<code>FieldInput（請敘明職業）</code> 才會顯示在畫面上。",
          "<strong>條件顯示二（公司名稱）</strong>：當職業類別不是『學生』（value 為 <code>12</code>）且不是『無業』（value 為 <code>13</code>）時，才需要顯示並輸入 <code>FieldInput（任職公司）</code> 公司名稱。",
          "<strong>流程導覽按鈕</strong>：底部使用 <code>Button outlined</code> 作為「上一步」按鈕，普通 <code>Button</code> 作為「下一步」按鈕。"
        ],
        tip: "💡 <strong>實務心法</strong>：使用 <code>v-show</code>（或 <code>v-if</code>）可以輕鬆地基於資料狀態控制表單區塊的可見度，免去手動操作 DOM 的複雜邏輯！"
      }
    }
  }
};

// 根據當前關卡 id 獲取規格教學資料
const activeSpec = computed(() => {
  if (config.value?.spec) {
    return config.value.spec;
  }
  const id = config.value?.id || "button";
  if (componentSpecDatabase[id]) {
    return componentSpecDatabase[id];
  }
  // Fallback
  const formattedName = id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join("");
  return {
    title: `${formattedName} 元件`,
    emitsCode: `// 查閱 @/components/${formattedName}.vue 的 defineEmits 內容`,
    propsCode: `// 查閱 @/components/${formattedName}.vue 的 defineProps 內容`,
    sections: {
      emits: {
        desc: `請打開 <code>src/components/${formattedName}.vue</code> 查閱 <code>defineEmits</code> 的定義，了解該元件支援的自訂事件。`
      },
      props: {
        desc: `請打開 <code>src/components/${formattedName}.vue</code> 查閱 <code>defineProps</code> 的定義，了解該元件的輸入屬性與預設值。`,
        items: [
          "開啟原始碼查看 Props 是前端開發的核心技能，點擊左側第一關說明取得更多提示。"
        ]
      }
    }
  };
});

// 計算當前元件基本名稱（如 Button.vue -> Button）
const compBaseName = computed(() => {
  return config.value?.file?.replace(".vue", "") || "";
});

// 動態導入任何元件
function getComponentInstance(name) {
  if (!name) return null;
  const knownTags = ["Button", "FieldInput", "Checkbox", "RadioButton", "ToggleButton", "ProgressBar", "Accordion", "Dialog", "InputTextArea", "Dropdown", "Spinner"];
  if (!knownTags.includes(name) && name === name.toLowerCase()) {
    return name;
  }
  let resolvedName = name;
  if (name === "DatetimePickerInput" || name === "datetimePickerInput") {
    resolvedName = "datetimePickerInput";
  }
  return defineAsyncComponent(() => import(`@/components/${resolvedName}.vue`));
}


// 載入關卡配置
function loadChallenge(id) {
  // 重設所有狀態
  code.value = "";
  parsed.value = [];
  messages.value = [];
  passed.value = false;
  checked.value = false;
  log.value = "";
  currentLevel.value = 1;
  level1Answer.value = "";
  level1Checked.value = false;
  level1Correct.value = false;
  level1Feedback.value = "";
  activeCodeSection.value = "";
  hasReadProps.value = false;
  hasReadEmits.value = false;

  // 重設模擬狀態
  isLoading.value = false;
  currencies.value = [];
  showErrorDialog.value = false;
  apiErrorText.value = "";

  if (challengeCatalog[id]) {
    config.value = challengeCatalog[id];
  } else {
    // 預設動態 Fallback 配置 (任何未加入 catalog 的 vue 元件均可動態支援)
    const formattedName = id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join("");
    config.value = {
      id: id,
      name: `${formattedName} 元件挑戰`,
      file: `${formattedName}.vue`,
      phase1: {
        title: "第一階段：閱讀規格並答題",
        desc: `這是共用元件 src/components/${formattedName}.vue 的學習關卡。在進入第二階段實作前，請先查閱該元件的 Props 定義。`,
        code: `// 請在您的 IDE 中打開 @/components/${formattedName}.vue 查看 defineProps 內容：\n// 若已經查閱完畢，請在右側作答確認。`,
        question: `您是否已經查閱過 ${formattedName}.vue 的原始碼，並準備好進入實戰演練了？`,
        options: [
          { value: "yes", desc: "是，我已查閱完畢並準備好實作", isCorrect: true },
          { value: "no", desc: "否，我再去看看" }
        ],
        feedbacks: {
          yes: "🎉 很好！開啟檔案閱讀 Props 規格是開發者的優良習慣！點擊下方按鈕開始實作吧！",
          no: "❌ 沒關係，建議先開啟該元件原始碼看一眼，了解它的設計結構後再來點選是喔。"
        }
      },
      phase2: {
        title: "第二階段：實戰挑戰",
        rules: [
          { id: "hasInstance", desc: `在編輯區中填入至少一個 <${formattedName}> 標籤` }
        ],
        solution: `<${formattedName} />`,
        editorPlaceholder: `<!-- 請在此輸入你的 ${formattedName} 元件實作 -->\n<${formattedName} />`
      }
    };
  }
  
  // 將編輯器的初始程式碼預設填入範本結構，而非僅作浮水印 placeholder，提供「既定存在」的開發環境
  code.value = config.value.phase2?.editorPlaceholder || "";

  appendLog(`已載入關卡: ${config.value.name}`);
}

onMounted(() => {
  loadChallenge(route.params.id || "button");
});

// 監聽路由 id 變更 (例如從 Button 切換到 FieldInput)
watch(() => route.params.id, (newId) => {
  if (newId) loadChallenge(newId);
});

const componentCatalog = [
  {
    name: "Button (按鈕)",
    file: "Button.vue",
    desc: "用於點擊觸發操作或表單送出。",
    props: "disabled, outlined, debounceTime",
    demoName: "ButtonDemo.vue",
    demoUrl: "#/DemoPage/button",
    keywords: "按鈕, button, outlined, disabled, click"
  },
  {
    name: "FieldInput (輸入框)",
    file: "FieldInput.vue",
    desc: "單行文字輸入框，支援密碼顯示/隱藏與字數上限限制。",
    props: "label, placeholder, type, maxLength, disabled",
    demoName: "DemoFieldInput.vue",
    demoUrl: "#/DemoPage/field-input",
    keywords: "輸入框, field, input, text, password, textinput"
  },
  {
    name: "Dropdown (下拉選單)",
    file: "Dropdown.vue",
    desc: "單選或多選的下拉式選單，支援搜尋過濾與選項停用。",
    props: "options, label, placeholder, disabled, multiple",
    demoName: "DemoDropdown.vue",
    demoUrl: "#/DemoPage/dropdown",
    keywords: "下拉選單, select, dropdown, options"
  },
  {
    name: "Checkbox (複選框)",
    file: "Checkbox.vue",
    desc: "核取方塊，常用於同意條款與多選設定。",
    props: "modelValue, label, disabled",
    demoName: "DemoCheckbox.vue",
    demoUrl: "#/DemoPage/checkbox",
    keywords: "複選框, checkbox, 核取方塊"
  },
  {
    name: "RadioButton (單選按鈕)",
    file: "RadioButton.vue",
    desc: "互斥選項組中的單一選擇。",
    props: "modelValue, value, label, disabled",
    demoName: "DemoRadioButton.vue",
    demoUrl: "#/DemoPage/radio-button",
    keywords: "單選按鈕, radio, radiobutton"
  },
  {
    name: "ToggleButton (切換開關)",
    file: "ToggleButton.vue",
    desc: "二元狀態（如開/關）的滑動式切換開關。",
    props: "modelValue, disabled, label",
    demoName: "DemoToggle.vue",
    demoUrl: "#/DemoPage/toggle",
    keywords: "切換開關, toggle, switch"
  },
  {
    name: "Accordion (摺疊面板)",
    file: "Accordion.vue",
    desc: "可摺疊收納的區域，常用於常見問答 (FAQ) 或進階資訊隱藏。",
    props: "title, isOpen",
    demoName: "DemoAccordion.vue",
    demoUrl: "#/DemoPage/accordion",
    keywords: "摺疊面板, accordion, 手風琴, collapse"
  },
  {
    name: "ProgressBar (進度條)",
    file: "ProgressBar.vue",
    desc: "呈現載入進度或流程完成百分比。",
    props: "percent, label",
    demoName: "DemoProgressBar.vue",
    demoUrl: "#/DemoPage/progress-bar",
    keywords: "進度條, progress, progressbar"
  }
];

const filteredComponents = computed(() => {
  const query = searchQuery.value.trim().toLowerCase();
  if (!query) return componentCatalog;
  return componentCatalog.filter(
    (c) =>
      c.name.toLowerCase().includes(query) ||
      c.desc.toLowerCase().includes(query) ||
      c.keywords.toLowerCase().includes(query)
  );
});

function appendLog(msg) {
  log.value = new Date().toLocaleTimeString() + " — " + msg + "\n" + log.value;
}

const checkLevel1 = () => {
  level1Checked.value = true;
  const isCorrect = config.value.phase1.options.find(o => o.value === level1Answer.value)?.isCorrect === true;
  
  if (isCorrect) {
    level1Correct.value = true;
    level1Feedback.value = config.value.phase1.feedbacks[level1Answer.value];
    appendLog(`完成第一關：成功答對知識測驗`);
  } else {
    level1Correct.value = false;
    level1Feedback.value = config.value.phase1.feedbacks[level1Answer.value] || "❌ 答錯囉，請再仔細看一下 Props 定義說明。";
  }
};

const prevLevel = () => {
  if (currentLevel.value === 3) {
    currentLevel.value = 2;
  } else if (currentLevel.value === 2) {
    currentLevel.value = 1;
  } else {
    currentLevel.value = 1;
  }
  activeCodeSection.value = "";
};

// 屬性通用解析引擎 (支援多重不同元件 tag 解析)
function parseHTML(input, defaultTagName) {
  const arr = [];
  const knownTags = ["Button", "FieldInput", "Checkbox", "RadioButton", "ToggleButton", "ProgressBar", "Accordion", "Dialog", "InputTextArea", "Dropdown", "Spinner"];
  
  const tagsToMatch = new Set([...knownTags, defaultTagName].filter(Boolean));
  const nativeTags = ["div", "span", "input", "button", "ul", "li", "p", "h3", "h4", "label"];
  nativeTags.forEach(t => tagsToMatch.add(t));
  
  const tagPatterns = Array.from(tagsToMatch).join("|");
  
  const re = new RegExp(`<(?:(${tagPatterns}))\\b([^>]*)(?:>([\\s\\S]*?)<\\/\\1>|\\/>)`, 'gi');
  let m;
  while ((m = re.exec(input)) !== null) {
    const tagNameMatch = m[1];
    const rawAttrs = m[2] || "";
    const content = (m[3] || "").trim();
    
    const attrs = {};
    const attrRe = /(\b[a-zA-Z0-9:-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    let am;
    while ((am = attrRe.exec(rawAttrs)) !== null) {
      const key = am[1];
      const val = am[2] !== undefined ? am[2] : (am[3] !== undefined ? am[3] : (am[4] !== undefined ? am[4] : true));
      
      if (key.startsWith(':')) {
        const propName = key.slice(1);
        let resolvedVal = val;
        if (val === 'true') resolvedVal = true;
        if (val === 'false') resolvedVal = false;
        if (!isNaN(val) && val.trim() !== '') resolvedVal = Number(val);
        attrs[propName] = resolvedVal;
      } else {
        const camelKey = key.replace(/-([a-z])/g, (g) => g[1].toUpperCase());
        attrs[camelKey] = val === 'true' ? true : (val === 'false' ? false : val);
      }
    }
    arr.push({
      tagName: tagNameMatch,
      attrs,
      content: content
    });
  }
  return arr;
}

function runCheck() {
  checked.value = false;
  messages.value = [];

  // 0. 結構完整性檢查
  const hasScriptTag = /<script\b[^>]*>/i.test(code.value);
  const hasScriptSetup = /<script\s+setup\b[^>]*>/i.test(code.value);
  const hasEndScriptTag = /<\/script>/i.test(code.value);
  const hasTemplateTag = /<template\b[^>]*>/i.test(code.value);
  const hasEndTemplateTag = /<\/template>/i.test(code.value);

  if (!hasScriptTag || !hasEndScriptTag) {
    messages.value.push("❌ SFC 結構錯誤：找不到完整成對的 <script> 與 </" + "script> 標籤，請檢查是否不小心刪除了！");
  } else if (!hasScriptSetup) {
    messages.value.push("❌ SFC 結構錯誤：在 Vue 3 中，請務必使用 <script setup> 屬性進行宣告（請加上 setup 關鍵字，例如：<script setup>）。");
  }

  if (!hasTemplateTag || !hasEndTemplateTag) {
    messages.value.push("❌ SFC 結構錯誤：找不到完整成對的 <template> 與 </template> 標籤，請檢查是否不小心刪除了！");
  }

  // 1. JS 語法編譯檢查器 (Syntax Checker)
  const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/i;
  const scriptMatch = code.value.match(scriptRegex);
  if (scriptMatch) {
    const scriptContent = scriptMatch[1];
    try {
      // 移除 import 語句以利進行 new Function 語法解析
      const cleanScript = scriptContent
        .replace(/import\s+[\s\S]*?from\s+['"].*?['"]/g, '')
        .replace(/import\s+['"].*?['"]/g, '');
      new Function(cleanScript);
    } catch (e) {
      if (e instanceof SyntaxError) {
        messages.value.push(`❌ JavaScript 語法錯誤：${e.message}`);
        appendLog("JS 語法錯誤：" + e.message);
      }
    }
  }

  // 2. HTML 標籤閉合度與對稱性檢查器
  const templateRegex = /<template\b[^>]*>([\s\S]*?)<\/template>/i;
  const templateMatch = code.value.match(templateRegex);
  if (templateMatch) {
    const templateContent = templateMatch[1];
    const tagRegex = /<\/?([a-zA-Z0-9:-]+)\b[^>]*>/g;
    const stack = [];
    let tagMatch;
    while ((tagMatch = tagRegex.exec(templateContent)) !== null) {
      const fullTag = tagMatch[0];
      const tagName = tagMatch[1];
      const isClosing = fullTag.startsWith('</');
      const isSelfClosing = fullTag.endsWith('/>') || ["input", "img", "br", "hr", "meta", "link"].includes(tagName.toLowerCase());
      
      if (isSelfClosing) {
        continue;
      }
      
      if (!isClosing) {
        stack.push({ name: tagName, tag: fullTag });
      } else {
        if (stack.length === 0) {
          messages.value.push(`❌ HTML 標籤錯誤：發現多餘的閉合標籤 ${fullTag}，先前無對應的開啟標籤。`);
        } else {
          const last = stack.pop();
          if (last.name.toLowerCase() !== tagName.toLowerCase()) {
            messages.value.push(`❌ HTML 標籤錯誤：標籤未對稱閉合，預期閉合 </${last.name}>，卻發現了 ${fullTag}。`);
          }
        }
      }
    }
    while (stack.length > 0) {
      const unclosed = stack.pop();
      messages.value.push(`❌ HTML 標籤錯誤：開啟標籤 ${unclosed.tag} 未能正確閉合，找不到對應的 </${unclosed.name}>。`);
    }
  }

  // 3. 解析 HTML 標籤列表
  const tagBaseName = compBaseName.value;
  parsed.value = parseHTML(code.value, tagBaseName);
  appendLog(`執行驗證，解析到 ${parsed.value.length} 個元件`);

  // 若存在語法錯誤或標籤對稱性錯誤，直接阻斷，不進入後續規格驗證
  if (messages.value.length > 0) {
    passed.value = false;
    checked.value = true;
    appendLog("驗證失敗：程式碼語法檢查未通過");
    return;
  }
  
  // 4. 優先呼叫 catalog.js 中的自訂 validator
  if (config.value && config.value.phase2 && typeof config.value.phase2.validator === 'function') {
    try {
      const errs = config.value.phase2.validator(parsed.value, code.value);
      if (errs && Array.isArray(errs)) {
        messages.value.push(...errs);
      }
    } catch (e) {
      messages.value.push("驗證執行出錯，請檢查程式碼語法結構。");
      appendLog("驗證執行出錯：" + e.message);
    }
  } else {
    // 預設 fallback 驗證
    if (parsed.value.length === 0) {
      messages.value.push(`請至少輸入一個 <${tagBaseName}> 元件以完成實作挑戰`);
    }
  }

  // 對於非元件的關卡（例如 ref/reactive/directives/router/api 挑戰），我們只要 messages 為空，且 code 有輸入即視為通過
  const isNoComponentLevel = config.value.id.startsWith('ref-') || 
                             config.value.id.startsWith('computed-') || 
                             config.value.id.startsWith('directive-') || 
                             config.value.id.startsWith('router-') || 
                             config.value.id.startsWith('api-') ||
                             config.value.id.startsWith('js-');
  
  passed.value = messages.value.length === 0 && (parsed.value.length > 0 || (isNoComponentLevel && code.value.trim().length > 0));
  checked.value = true;

  if (passed.value) {
    localStorage.setItem(`challenge_completed_${config.value.id}`, "true");
    appendLog("關卡挑戰成功！已儲存進度。");
  }

  appendLog(passed.value ? "驗證通過" : "驗證失敗");
}

function onPreviewClick(idx) {
  const item = parsed.value[idx];
  if (!item) return;
  appendLog(`預覽元件 ${idx + 1} (${item.tagName}) 被點擊`);
  
  // 優先呼叫 catalog.js 中的自訂點擊互動處理
  if (config.value && config.value.phase2 && typeof config.value.phase2.onPreviewClick === 'function') {
    try {
      config.value.phase2.onPreviewClick(item, idx, {
        appendLog,
        showErrorDialog,
        apiErrorText,
        isLoading,
        currencies,
        passed
      });
    } catch (e) {
      appendLog("互動預覽執行異常：" + e.message);
    }
  }
}
</script>

<style scoped>
.back-navigation {
  margin-bottom: 16px;
  text-align: left;
}
.back-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #2563eb;
  font-weight: 500;
  font-size: 14px;
  text-decoration: none;
  transition: color 0.2s ease;
}
.back-link:hover {
  color: #1d4ed8;
  text-decoration: underline;
}

.exercise {
  padding: 20px 12px;
}
h3 {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-top: 24px;
  margin-bottom: 8px;
}
.left > h3:first-child,
.right > h3:first-child {
  margin-top: 0;
}
.sub-label {
  font-size: 13px;
  font-weight: normal;
  color: #666;
  margin-left: 6px;
}
.subtitle-text {
  font-size: 14px;
  color: #64748b;
  margin-top: -4px;
  margin-bottom: 20px;
}
.loading-state {
  padding: 60px;
  text-align: center;
  color: #64748b;
}

/* 兩欄響應式網格：編輯區 1fr，右側面板固定寬度 */
.container {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  align-items: start;
}
.left {
  min-width: 0;
}
.right {
  width: 300px;
}

/* 關卡進度條 */
.level-progress {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 12px 24px;
  margin-bottom: 24px;
  gap: 16px;
}
.progress-step {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}
.progress-step.active {
  color: #076ed7;
  font-weight: bold;
}
.progress-step.completed {
  color: #2ecc71;
}
.step-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #cbd5e1;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: bold;
}
.progress-step.active .step-num {
  background: #076ed7;
}
.progress-step.completed .step-num {
  background: #2ecc71;
}
.progress-line {
  flex: 1;
  height: 2px;
  background: #e2e8f0;
  max-width: 80px;
}
.progress-line.active {
  background: #076ed7;
}

/* 第一關整頁版面樣式 */
.level-page {
  width: 100%;
}
.level-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
.tutorial-desc-large {
  font-size: 15px;
  color: #475569;
  line-height: 1.6;
  margin-top: 8px;
  margin-bottom: 24px;
  text-align: left;
}
.challenge-main {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 32px;
  align-items: start;
}
.challenge-code-section {
  text-align: left;
  min-width: 0;
}
.code-title {
  font-size: 14px;
  font-weight: bold;
  color: #64748b;
  margin-bottom: 8px;
}
.challenge-question-section {
  text-align: left;
  min-width: 0;
}
.challenge-title-large {
  font-size: 15px;
  font-weight: bold;
  color: #1e293b;
  margin-top: 0;
  margin-bottom: 16px;
  line-height: 1.5;
}
.options-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
  margin-bottom: 16px;
}
.option-item-large {
  display: flex;
  flex-direction: column;
  padding: 14px 18px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
  background: #fff;
}
.option-item-large:hover {
  background: #f8fafc;
  border-color: #94a3b8;
}
.option-item-large.selected {
  border-color: #076ed7;
  background: #f0f7ff;
  box-shadow: 0 0 0 2px rgba(7, 110, 215, 0.12);
}
.option-item-large input[type="radio"] {
  display: none;
}
.option-label {
  font-size: 15px;
  font-weight: bold;
  color: #0f172a;
}
.option-label code {
  background: rgba(15, 23, 42, 0.05);
  padding: 2px 6px;
  border-radius: 4px;
}
.option-desc {
  font-size: 12px;
  color: #64748b;
  margin-top: 4px;
}
.level-actions {
  display: flex;
  margin-top: 20px;
}
.verify-btn, .next-btn {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  border: none;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s ease;
}
.verify-btn {
  background: #076ed7;
  color: #fff;
}
.verify-btn:disabled {
  background: #cbd5e1;
  cursor: not-allowed;
}
.next-btn {
  background: #2ecc71;
  color: #fff;
}
.level-feedback {
  margin-top: 14px;
  padding: 12px;
  border-radius: 8px;
  font-size: 13px;
  line-height: 1.5;
}
.level-feedback.correct {
  background: #ecfdf5;
  border: 1px solid #10b981;
  color: #065f46;
}
.level-feedback.incorrect {
  background: #fef2f2;
  border: 1px solid #ef4444;
  color: #991b1b;
}

.task-spec-box {
  background: #f0f7ff;
  border-left: 4px solid #0076d6;
  padding: 12px 16px;
  border-radius: 4px;
  margin-bottom: 16px;
}
.task-spec-title {
  font-weight: bold;
  color: #004b8d;
  margin-bottom: 8px;
  font-size: 15px;
}
.task-spec-list {
  margin: 0;
  padding-left: 20px;
  color: #333333;
  font-size: 14px;
  line-height: 1.6;
}
.task-spec-list li {
  margin-bottom: 4px;
}

textarea {
  width: 100%;
  height: 260px;
  font-family: monospace;
  padding: 10px;
  box-sizing: border-box;
  border-radius: 6px;
  border: 1px solid #e6e6e6;
}

.actions {
  margin-top: 12px;
  display: flex;
  gap: 8px;
  align-items: center;
}
.actions .run {
  background: #076ed7;
  color: white;
  border: none;
  padding: 10px 14px;
  border-radius: 8px;
  cursor: pointer;
}
.actions .hint {
  background: #f3f4f6;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}
.actions .solution {
  background: #f7f8fa;
  border: none;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}

.result {
  margin-top: 14px;
  padding: 12px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid #eee;
}
.result.pass {
  border-color: #2ecc71;
  color: #2ecc71;
}
.result.fail {
  border-color: #e74c3c;
  color: #e74c3c;
}

.preview {
  margin-top: 12px;
  padding: 14px;
  border: 1px dashed #ddd;
  border-radius: 8px;
  min-height: 72px;
  background: #fafafa;
}
.preview-row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: center;
}
.preview-row.composite-layout {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 16px;
  width: 100%;
}
.empty {
  color: #777;
}
.log {
  background: #f7f7f7;
  padding: 10px;
  border-radius: 8px;
  min-height: 80px;
  max-height: 200px;
  overflow: auto;
}
.hint-box {
  background: #fff;
  padding: 10px;
  border-radius: 8px;
  border: 1px solid #eee;
}
.sample {
  background: #f6f8fa;
  padding: 8px;
  border-radius: 6px;
  font-size: 13px;
}

/* 頁籤導覽 */
.tab-header {
  display: flex;
  border-bottom: 2px solid #eee;
  margin-bottom: 16px;
  gap: 8px;
}
.tab-header button {
  flex: 1;
  background: none;
  border: none;
  padding: 10px 4px;
  font-size: 14px;
  font-weight: bold;
  color: #666;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: all 0.2s ease;
}
.tab-header button:hover {
  color: #076ed7;
}
.tab-header button.active {
  color: #076ed7;
  border-bottom: 2px solid #076ed7;
}

.tab-content {
  text-align: left;
}

/* 漸入動畫 */
.fade-in {
  animation: fadeIn 0.25s ease;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* 區塊標題 */
.section-title {
  font-size: 15px;
  font-weight: bold;
  color: #076ed7;
  margin-top: 16px;
  margin-bottom: 6px;
  border-left: 3px solid #076ed7;
  padding-left: 8px;
}
.tutorial-desc {
  font-size: 13px;
  color: #666;
  margin-top: 0;
  margin-bottom: 12px;
  line-height: 1.5;
}

/* 程式碼檢視器 */
.code-explorer {
  background: #1e1e1e;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
}
.explorer-code {
  margin: 0;
  padding: 14px;
  background: #1e1e1e;
  color: #d4d4d4;
  font-family: monospace;
  font-size: 12px;
  line-height: 1.5;
  overflow-x: auto;
}
.code-hl {
  background: rgba(253, 224, 71, 0.08);
  border: 1px dashed rgba(253, 224, 71, 0.3);
  padding: 4px 6px;
  border-radius: 4px;
  cursor: pointer;
  display: block;
  margin: 4px 0;
  transition: all 0.2s ease;
}
.code-hl:hover {
  background: rgba(253, 224, 71, 0.2);
  border-color: rgba(253, 224, 71, 0.6);
}
.code-hl.selected {
  background: rgba(253, 224, 71, 0.25);
  border-color: rgba(253, 224, 71, 0.9);
}
.explorer-detail {
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  padding: 12px;
  font-size: 13px;
  color: #334155;
  min-height: 100px;
}
.explorer-detail p {
  margin: 0 0 8px 0;
}
.explorer-detail ul {
  margin: 0;
  padding-left: 20px;
}
.explorer-detail li {
  margin-bottom: 4px;
}
.explorer-placeholder {
  color: #94a3b8;
  text-align: center;
  padding-top: 24px;
}
.detail-tag {
  display: inline-block;
  font-size: 11px;
  font-weight: bold;
  padding: 2px 6px;
  border-radius: 4px;
  margin-bottom: 8px;
}
.tag-props {
  background: #dbeafe;
  color: #1e40af;
}
.tag-emits {
  background: #fef3c7;
  color: #92400e;
}

/* 搜尋框 */
.search-box {
  margin-bottom: 12px;
}
.search-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
  box-sizing: border-box;
  transition: border-color 0.2s ease;
}
.search-input:focus {
  border-color: #076ed7;
  box-shadow: 0 0 0 2px rgba(7, 110, 215, 0.1);
}

/* 元件清單 */
.component-list {
  max-height: 320px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 4px;
}
.component-card {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 12px;
  transition: border-color 0.2s ease;
}
.component-card:hover {
  border-color: #cbd5e1;
}
.comp-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.comp-name {
  font-weight: bold;
  color: #1e293b;
  font-size: 13px;
}
.comp-file {
  font-family: monospace;
  color: #64748b;
  font-size: 11px;
}
.comp-desc {
  color: #475569;
  margin-bottom: 6px;
}
.comp-usage, .comp-demo {
  color: #64748b;
  margin-bottom: 4px;
}
.comp-usage code {
  background: #f1f5f9;
  padding: 1px 4px;
  border-radius: 4px;
  color: #0f172a;
}
.comp-demo a {
  color: #076ed7;
  text-decoration: none;
  font-weight: bold;
}
.comp-demo a:hover {
  text-decoration: underline;
}
.no-results {
  text-align: center;
  color: #94a3b8;
  padding: 24px 0;
  font-size: 13px;
}
.back-level-btn {
  background: none;
  border: none;
  color: #64748b;
  cursor: pointer;
  font-size: 12px;
  transition: color 0.2s ease;
}
.back-level-btn:hover {
  color: #076ed7;
  text-decoration: underline;
}

/* Props 解說卡片樣式 */
.props-explanation-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px;
  margin: 10px 0;
}
.prop-exp-item {
  border-bottom: 1px dashed #e2e8f0;
  padding-bottom: 8px;
}
.prop-exp-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}
.prop-exp-item strong {
  font-size: 13px;
  color: #0f172a;
}
.prop-exp-item ul {
  margin: 4px 0 0 0;
  padding-left: 18px;
  font-size: 12px;
  color: #475569;
}
.summary-tip {
  background: #f0fdf4;
  border-left: 3px solid #2ecc71;
  padding: 10px;
  border-radius: 0 6px 6px 0;
  font-size: 12px;
  color: #1e3a1e;
  line-height: 1.5;
  margin-top: 12px;
}

/* 小螢幕調整：右側收至下方，編輯區佔滿 */
@media (max-width: 900px) {
  .container {
    grid-template-columns: 1fr;
  }
  .right {
    width: auto;
  }
  textarea {
    height: 200px;
  }
}

@media (max-width: 480px) {
  .actions {
    flex-direction: column;
    align-items: stretch;
  }
  .actions .run {
    width: 100%;
  }
}

/* 步驟一/二相關卡片樣式 */
.intro-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02);
}
.intro-icon {
  font-size: 32px;
  background: #eff6ff;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: #3b82f6;
}
.intro-card h4 {
  font-size: 16px;
  font-weight: bold;
  color: #1e293b;
  margin: 0;
}
.intro-card p {
  font-size: 14px;
  color: #475569;
  line-height: 1.6;
  margin: 0;
}
.read-status-box {
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 12px 16px;
}
.read-status-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
  transition: all 0.2s ease;
}
.read-status-item.completed {
  color: #10b981;
}
.status-icon {
  font-size: 16px;
}
.locked-overlay-card {
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  border-radius: 12px;
  padding: 32px 24px;
  text-align: center;
  color: #64748b;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  min-height: 280px;
}
.lock-icon {
  font-size: 36px;
  background: #f1f5f9;
  border-radius: 50%;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #94a3b8;
  box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
  animation: pulse 2s infinite ease-in-out;
}
@keyframes pulse {
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(148, 163, 184, 0.2); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(148, 163, 184, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(148, 163, 184, 0); }
}

/* 右側語法說明區 */
.explanation-container-right {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
  min-height: 140px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02);
}
.explorer-placeholder-right {
  color: #94a3b8;
  text-align: center;
  padding: 36px 0;
  font-size: 13px;
}
.detail-card-right {
  text-align: left;
}
</style>
