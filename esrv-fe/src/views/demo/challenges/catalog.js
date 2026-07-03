export const challengeCatalog = {
  "vue-sfc-structure": {
    id: "vue-sfc-structure",
    name: "Vue 網頁構造大拆解",
    file: "",
    desc: "認識 Vue 單一檔案元件（SFC）的骨架，理解大腦（邏輯 script）與身體（外觀 template）的分工與變數連動。",
    difficulty: 1,
    preRequisites: [],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "一個 Vue 網頁檔（.vue）就像是一個人，由大腦與身體兩個核心區塊組成：",
      code: "<!-- 1. <script setup> 區塊：大腦（邏輯） -->\n<script setup>\nconst title = '極客軟體學院'; // 大腦裡的記憶（變數）\n</script>\n\n<!-- 2. <template> 區塊：身體（外觀與 HTML） -->\n<template>\n  <div>\n    <h1>歡迎來到 {{ title }}</h1> <!-- 用 {{ }} 把大腦的記憶秀在身體上！ -->\n  </div>\n</template>",
      question: "在 Vue 元件中，負責存放「變數記憶與邏輯運算（大腦）」的標籤區塊是哪一個？",
      options: [
        { value: "script", desc: "<script setup> 標籤區塊", isCorrect: true },
        { value: "template", desc: "<template> 標籤區塊（負責排版與 HTML）" },
        { value: "style", desc: "<style> 標籤區塊（負責美化與 CSS）" }
      ],
      feedbacks: {
        "script": "🎉 答對了！<script setup> 就是網頁的大腦，所有的資料變數宣告、函數邏輯、套件引入通通都在這裡發生！",
        "template": "❌ 答錯囉，<template> 負責的是網頁的「外觀排版（身體）」，用來撰寫 HTML 標籤。",
        "style": "❌ 答錯囉，<style> 負責的是網頁的「衣服與美化（CSS）」，用來調整顏色與間距。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasScript", desc: "保留 <script setup> 區塊" },
        { id: "hasTemplate", desc: "保留 <template> 區塊，並在裡面使用 <div> 包裹 {{ message }} 來讀取變數" }
      ],
      solution: "<script setup>\nconst message = '我的第一個 Vue 網頁';\n</script>\n<template>\n  <div>\n    {{ message }}\n  </div>\n</template>",
      editorPlaceholder: "<!-- 這是一個 Vue 檔案的完整骨架 -->\n<script setup>\n// 1. 大腦（邏輯區）：這裡宣告了一個叫 message 的常數記憶\nconst message = '我的第一個 Vue 網頁';\n</script>\n\n<template>\n  <!-- 2. 身體（外觀區）：請在下方寫一個 <div> 標籤，並在裡面使用雙大括號將 message 秀出來！ -->\n  <!-- 例如：<div>{{ 變數名稱 }}</div> -->\n  \n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/<script\s+setup\b[^>]*>/.test(rawCode) || !/<\/script>/.test(rawCode)) {
          errors.push("❌ SFC 結構錯誤：請保留 <script setup> 與 </script> 標籤！這是網頁的「大腦」。");
        }
        if (!/<template\b[^>]*>/.test(rawCode) || !/<\/template>/.test(rawCode)) {
          errors.push("❌ SFC 結構錯誤：請保留 <template> 與 </template> 標籤！這是網頁的「身體」。");
        }
        if (!/\{\{\s*message\s*\}\}/.test(rawCode)) {
          errors.push("❌ 語法錯誤：請在 <template> 內使用雙大括號 {{ message }} 來將大腦中的變數顯示在畫面上！");
        }
        if (!/<div\b[^>]*>([\s\S]*?)<\/div>/i.test(rawCode)) {
          errors.push("❌ 標籤錯誤：請在 <template> 內使用 <div> 與 </div> 標籤包裹您的內容。");
        }
        return errors;
      }
    },
    spec: {
      title: "Vue 網頁構造大拆解",
      emitsLabel: "1. script setup 大腦與邏輯 (點擊展開說明)",
      emitsTitle: "script setup 大腦",
      emitsCode: `<script setup>\n// 宣告資料（記憶）\nconst name = 'GeekAcademy';\n// 宣告動作（函數）\nfunction greet() {}\n</script>`,
      propsLabel: "2. template 身體與雙大括號 (點擊展開說明)",
      propsTitle: "template 身體與大括號",
      propsCode: `<template>\n  <div>\n    <!-- 💡 雙大括號 {{ }} 就像是一條神經，把大腦的變數讀出秀在畫面上！ -->\n    {{ name }}\n  </div>\n</template>`,
      sections: {
        emits: {
          desc: "<strong>💡 認識 Vue 的大腦：<code>&lt;script setup&gt;</code></strong>",
          items: [
            "<strong>變數宣告</strong>：所有要在網頁上用到的資料、常數（例如：<code>const message = '...'</code>）或響應式變數（如 <code>ref</code>），都必須先在大腦中宣告出來。",
            "<strong>專案導入</strong>：從 Vue 或專案共用資料夾引入功能（如 <code>import { ref } from 'vue'</code>）也是在大腦最上方處理。"
          ]
        },
        props: {
          desc: "<strong>💡 認識 Vue 的身體與神經連動：<code>&lt;template&gt;</code></strong>",
          items: [
            "<strong>HTML 外觀結構</strong>：在 <code>&lt;template&gt;</code> 內，我們使用傳統 HTML 標籤（如 <code>&lt;div&gt;</code>、<code>&lt;p&gt;</code>）進行版面排版。",
            "<strong>雙大括號 <code>{{ }}</code> 插值法</strong>：這叫 **Mustache 語法**，就像是一條神奇的神經連線，它能直接穿透身體，去讀取大腦（script setup）裡的變數值，並把它的內容「動態印在」畫面上！"
          ]
        }
      }
    }
  },

  "js-variables-string": {
    id: "js-variables-string",
    name: "JS 常數與字串宣告",
    file: "",
    desc: "學習使用 const 關鍵字宣告唯讀且不可重新賦值的「常數」，並認識字串（String）資料類型與其引號包裹規則。",
    difficulty: 1,
    preRequisites: ["vue-sfc-structure"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 JavaScript 中，若需要宣告一個在程式執行過程中「不會被修改」的常數（例如：學院名稱或 API 網址），應使用哪一個宣告關鍵字？",
      code: "// 1. const 用於宣告「唯讀且不能換盒」的常數\nconst PI = 3.14;\n// PI = 3.14159; // ❌ 這樣直接修改（重新賦值）會報錯！\n\n// 2. 字串的值必須使用單引號或雙引號包裹起來\nconst bank = 'GeekAcademy';\nconst system = \"eService\";",
      question: "在 JavaScript 中，若宣告一個在後續程式中「絕對不允許修改（重新賦值）」的常數，應該使用哪一個宣告關鍵字？",
      options: [
        { value: "const", desc: "使用 const 關鍵字（例如：const name = 'GeekAcademy';）", isCorrect: true },
        { value: "let", desc: "使用 let 關鍵字（例如：let name = 'GeekAcademy';）" },
        { value: "var", desc: "使用 var 關鍵字（舊時代語法）" }
      ],
      feedbacks: {
        "const": "🎉 答對了！const 用於宣告唯讀且不可重新賦值的「常數」，非常安全！",
        "let": "❌ 答錯囉，let 用於宣告後續「需要重新覆蓋」的變數。對於不需要改變的固定常數，請使用 const。",
        "var": "❌ 答錯囉，var 是舊時代的語法，現代開發已不再推薦使用。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasConstAcademy", desc: "使用 const 宣告名為 academyName 的常數，且值為 'GeekAcademy'" }
      ],
      solution: "<script setup>\nconst academyName = 'GeekAcademy';\n</script>\n<template>\n  <div>\n    <p>學院名稱：{{ academyName }}</p>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 請在此處使用 const 宣告 academyName（值為 'GeekAcademy'） -->\n<script setup>\n\n// 請在此寫你的宣告程式碼\n\n</script>\n\n<template>\n  <div>\n    <p>學院名稱：{{ academyName }}</p>\n  </div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (/const\s+acadmeyName\b/.test(rawCode)) {
          errors.push("❌ 變數拼寫錯誤：您宣告了 acadmeyName，但規格要求的變數名稱是 academyName（請注意 k 與 c 的差別！）。");
        } else if (/const\s+academyname\b/.test(rawCode)) {
          errors.push("❌ 命名大小寫錯誤：JavaScript 的變數名稱區分大小寫。請使用駝峰式命名 academyName（N 必須大寫）。");
        } else if (/const\s+AcademyName\b/.test(rawCode)) {
          errors.push("❌ 命名大小寫錯誤：變數名稱開頭應為小寫，請使用 academyName。");
        } else if (!/const\s+academyName\b/.test(rawCode)) {
          errors.push("請使用 const 宣告常數 academyName。");
        } else {
          const match = rawCode.match(/const\s+academyName\s*=\s*['"]([^'"]*)['"]/);
          if (match) {
            const val = match[1];
            if (val !== 'GeekAcademy') {
              if (val.toLowerCase() === 'geekacademy') {
                errors.push("❌ 數值大小寫錯誤：您設定的值是 'geekacademy'，但規格要求首字母需大寫：'GeekAcademy'。");
              } else if (val === 'Yunata') {
                errors.push("❌ 數值拼寫錯誤：您設定的值是 'Yunata'，請檢查字母順序（應該是 Yu-an-ta 喔！）。");
              } else {
                errors.push(`❌ 數值錯誤：您將 academyName 設定為 '${val}'，與規格要求不符！規格要求值必須為 'GeekAcademy'。`);
              }
            }
          } else {
            errors.push("請正確宣告 academyName 且值為字串 'GeekAcademy'（例如：const academyName = 'GeekAcademy';）");
          }
        }
        return errors;
      }
    },
    spec: {
      title: "JS 常數與字串宣告",
      emitsLabel: "1. const 常數宣告 (點擊展開說明)",
      emitsTitle: "const 宣告與字串格式",
      emitsCode: `const systemName = 'GeekAcademy eService';\n// systemName = 'New Name'; // ❌ 報錯！常數一經宣告不能重貼標籤！`,
      propsLabel: "2. 為什麼字串需要引號？ (點擊展開說明)",
      propsTitle: "字串與引號包裹規則",
      propsCode: `// 💡 字串資料代表純文字，在 JS 中必須用引號包裹！\nconst city = 'Taipei';\nconst company = "GeekAcademy Bank";\n\n// ⚠️ 忘記引號會被當成變數名稱，會報錯找不到該變數喔！`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的 <code>const</code> 置物盒學堂：</strong>",
          items: [
            "<strong>什麼是 const？</strong>：這是「常數（Constant）」的縮寫，代表『一旦租用就不能換盒子』。",
            "<strong>防寫保護</strong>：一旦名牌貼上、放了東西，你就不能把這個標籤撕下來貼到另一個完全不同的物品上。適合放『固定不變的資訊』（如系統標題、API 網址）。"
          ]
        },
        props: {
          desc: "<strong>💡 網頁菜鳥的「字串與引號」學堂：</strong>",
          items: [
            "<strong>為什麼字串要加引號？</strong>：在 JavaScript 中，純文字必須被包裹在單引號 <code>'...'</code> 或雙引號 <code>\"...\"</code> 中，電腦才會知道這是『純文字資料』，而不是程式代碼中的指令或變數名稱！",
            "<strong>拼寫極其關鍵</strong>：開發過程中，哪怕拼錯一個字母（例如將 <code>academyName</code> 寫成 <code>acadmeyName</code>，或是將 <code>'GeekAcademy'</code> 寫成 <code>'Yunata'</code>），都會導致驗證不通過，請務必養成仔細檢查字元的習慣喔！"
          ]
        }
      }
    }
  },

  "js-variables-number": {
    id: "js-variables-number",
    name: "JS 變數與數字宣告",
    file: "",
    desc: "學習使用 let 關鍵字宣告可以重新賦值的「變數」，並認識數值（Number）資料類型與其不加引號的規則。",
    difficulty: 1,
    preRequisites: ["js-variables-string"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 JavaScript 中，若需要宣告一個後續「可能會被重新賦值（修改）」的變數（例如：計數器、使用者年齡），應使用 let。且數值資料類型是不加引號的：",
      code: "// 1. let 用於宣告「可以重新裝東西」的變數\nlet score = 100;\nscore = 105; // 💡 成功重新賦值！\n\n// 2. 數值（數字）直接寫即可，不要用引號包裹！\nlet age = 25;\n// let badAge = '25'; // ⚠️ 注意：加上引號會被當成文字 '25'，無法做數學運算！",
      question: "若您今天宣告了一個變數用來記錄使用者的年齡，且後續會因為使用者過生日而增加數值（例如：userAge = userAge + 1），應該使用哪一個宣告關鍵字？",
      options: [
        { value: "let", desc: "使用 let 關鍵字（例如：let userAge = 25;）", isCorrect: true },
        { value: "const", desc: "使用 const 關鍵字（例如：const userAge = 25;）" },
        { value: "var", desc: "使用 var 關鍵字（舊時代語法）" }
      ],
      feedbacks: {
        "let": "🎉 答對了！let 用於宣告後續『會被重新賦值（覆蓋）』的變數，非常彈性！",
        "const": "❌ 答錯囉，const 宣告的常數無法在後續進行重新賦值，若寫 `userAge = 26` 會直接崩潰報錯！",
        "var": "❌ 答錯囉，現代 JavaScript 開發一律禁用 var，請使用 let。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasLetAge", desc: "使用 let 宣告名為 userAge 的變數，且初始值為 25" }
      ],
      solution: "<script setup>\nlet userAge = 25;\n</script>\n<template>\n  <div>\n    <p>使用者年齡：{{ userAge }}</p>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 請在此處使用 let 宣告 userAge（初始值為 25） -->\n<script setup>\n\n// 請在此寫你的宣告程式碼\n\n</script>\n\n<template>\n  <div>\n    <p>使用者年齡：{{ userAge }}</p>\n  </div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (/const\s+userAge\b/.test(rawCode)) {
          errors.push("❌ 宣告關鍵字錯誤：規格要求使用 let 宣告變數 userAge（因為年齡是會隨時間改變的，不適合用 const 鎖死）。");
        } else if (/let\s+userage\b/.test(rawCode)) {
          errors.push("❌ 命名大小寫錯誤：JavaScript 的變數名稱區分大小寫。請使用駝峰式命名 userAge（A 必須大寫）。");
        } else if (/let\s+UserAge\b/.test(rawCode)) {
          errors.push("❌ 命名大小寫錯誤：變數名稱開頭應為小寫，請使用 userAge。");
        } else if (!/let\s+userAge\b/.test(rawCode)) {
          errors.push("請使用 let 宣告變數 userAge。");
        } else {
          if (/let\s+userAge\s*=\s*['"]([0-9]+)['"]/.test(rawCode)) {
            errors.push("❌ 資料型態錯誤：規格要求宣告『數值』25，您加上了引號寫成了『字串』。請把引號拿掉直接寫數字 25（例如：let userAge = 25;）！");
          } else {
            const match = rawCode.match(/let\s+userAge\s*=\s*([0-9\s]+)/);
            if (match) {
              const val = match[1].trim();
              if (val !== '25') {
                errors.push(`❌ 數值錯誤：您將 userAge 設定為 '${val}'，與規格要求不符！規格要求初始值為 25。`);
              }
            } else {
              errors.push("請正確宣告 userAge 且值為 25（例如：let userAge = 25;）");
            }
          }
        }
        return errors;
      }
    },
    spec: {
      title: "JS 變數與數字宣告",
      emitsLabel: "1. let 變數宣告與重置 (點擊展開說明)",
      emitsTitle: "let 宣告範例與覆蓋",
      emitsCode: `let clickCount = 0;\nclickCount = clickCount + 1; // 💡 成功！變數值可重新覆蓋！`,
      propsLabel: "2. 數值（Number）不需要引號 (點擊展開說明)",
      propsTitle: "數值與字串的差異",
      propsCode: `// 💡 數字直接寫即可，加引號會被視為『文字』喔！\nconst score = 100; // 數值類型 (Number)\nconst scoreText = '100'; // 字串類型 (String)\n\n// ⚠️ score + 5 結果是 105，但 scoreText + 5 會變成文字拼貼 '1005'！`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的 <code>let</code> 置物盒學堂：</strong>",
          items: [
            "<strong>什麼是 let？</strong>：這是用來宣告『值會隨時改變』的普通變數。",
            "<strong>自由覆蓋</strong>：你可以隨時拿新東西覆蓋進去置物盒中（例如：<code>userAge = 26</code>）。",
            "<strong>為什麼不用 var？</strong>：<code>var</code> 是舊時代的 JavaScript 宣告方式，它沒有嚴格的範圍限制且容易出衝突，現代開發一律禁用它！"
          ]
        },
        props: {
          desc: "<strong>💡 網頁菜鳥的「數字與引號」大禁忌：</strong>",
          items: [
            "<strong>數字不加引號</strong>：在 JavaScript 中，數值（例如 <code>25</code>）直接寫數字即可。如果加上單引號或雙引號，它就會從『能加減運算的數字』降級為『單純的文字符號』，千萬不要加錯囉！"
          ]
        }
      }
    }
  },

  "js-variables-reassign": {
    id: "js-variables-reassign",
    name: "JS 變數重新賦值",
    file: "",
    desc: "學習如何修改已宣告的變數值，並理解為何在重新賦值時「不能重複寫宣告關鍵字（let/const）」的防呆規則。",
    difficulty: 1,
    preRequisites: ["js-variables-number"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 JavaScript 中，一旦置物盒用 let 租用過後，我們要改裡面的東西時，千萬不能再重複寫 let。請閱讀以下說明：",
      code: "let clickCount = 0;\n\n// 1. 正確的重新賦值（直接覆蓋內容）：\nclickCount = 5; // 💡 成功！\n\n// 2. 錯誤的重複宣告（電腦會大怒報錯）：\n// let clickCount = 5; // ❌ 錯誤！名為 clickCount 的盒子已經租過了，不能重複租！",
      question: "若您已經宣告了 `let total = 100;`，後續想要將其值修改（覆蓋）為 150，以下哪行程式碼才是正確的？",
      options: [
        { value: "direct", desc: "直接寫：total = 150;", isCorrect: true },
        { value: "relet", desc: "重複寫：let total = 150;" },
        { value: "reconst", desc: "重複寫：const total = 150;" }
      ],
      feedbacks: {
        "direct": "🎉 答對了！重新賦值時，直接寫變數名稱 `=` 新值即可，千萬不能重複寫 let 或 const！",
        "relet": "❌ 答錯囉，這樣做會被當作是重複租用同一個名牌的置物盒，JavaScript 編譯器會當場崩潰報錯！",
        "reconst": "❌ 答錯囉，這樣做除了重複宣告名牌會報錯之外，const 也不能被重新賦值。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasReassignOnly", desc: "只重新賦值 clickCount 為 5，不能重複寫 let 宣告" }
      ],
      solution: "<script setup>\nlet clickCount = 0;\nclickCount = 5;\n</script>\n<template>\n  <button>點擊次數：{{ clickCount }}</button>\n</template>",
      editorPlaceholder: "<!-- 已為您宣告了 clickCount，請在下方將 clickCount 重新賦值（修改）為 5 -->\n<script setup>\nlet clickCount = 0;\n\n// 請在下方修改 clickCount 的值\n\n</script>\n\n<template>\n  <button>點擊次數：{{ clickCount }}</button>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        const cleanCode = rawCode.replace("let clickCount = 0;", "");
        if (/let\s+clickCount\b/.test(cleanCode)) {
          errors.push("❌ 語法錯誤：重新賦值時請「不要重複寫 let 宣告」！直接寫 clickCount = 5; 即可。");
        }
        if (/const\s+clickCount\b/.test(rawCode)) {
          errors.push("❌ 語法錯誤：重新賦值時請「不要使用 const 宣告」！直接寫 clickCount = 5; 即可。");
        }
        
        const match = rawCode.match(/clickCount\s*=\s*([^\s;]+)/);
        if (match) {
          const val = match[1];
          if (val !== '5') {
            errors.push(`❌ 數值錯誤：您重新賦值設定為 '${val}'，與規格要求不符！規格要求的值為 5（即 clickCount = 5;）。`);
          }
        } else if (!errors.length) {
          errors.push("請將 clickCount 重新賦值為 5（例如：clickCount = 5;）。");
        }
        return errors;
      }
    },
    spec: {
      title: "JS 變數重新賦值",
      emitsLabel: "1. 正確的重新賦值語法 (點擊展開說明)",
      emitsTitle: "重新賦值範例",
      emitsCode: `let score = 90;\nscore = 100; // 💡 正確：直接把 100 放進 score 盒子覆蓋舊值`,
      propsLabel: "2. 重複宣告常犯的錯誤 (點擊展開說明)",
      propsTitle: "重複宣告的錯誤示範",
      propsCode: `let score = 90;\n// let score = 100; // ❌ 錯誤！這叫「重複宣告」，在同一個 scope 會直接當機報錯！`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「變數覆蓋」教學：</strong>",
          items: [
            "<strong>重新賦值不用加關鍵字</strong>：<code>let</code> 宣告的變數就像一個普通置物盒。一旦你租用（宣告）了這個盒子，後續要換東西時，**只要直接寫它的名字**（例如 <code>score = 100</code>），就能把裡面的舊東西丟掉、放進新東西！"
          ]
        },
        props: {
          desc: "<strong>💡 為什麼不能寫第二次 let？</strong>",
          items: [
            "<strong>名牌唯一原則</strong>：在同一個房間（JavaScript 作用域）裡，你已經租用了一個叫 <code>score</code> 的置物盒。如果你又寫 <code>let score = 100</code>，就等於是想『再租一個也叫 score 的置物盒』。名牌打架的結果，就是電腦會立刻報錯擺爛！",
            "<strong>複習 const 的例外</strong>：常數 <code>const</code> 宣告的置物盒是自帶安全密碼鎖的，即使你直接寫名字（如 <code>PI = 3</code>）不加關鍵字，它也會因為安全鎖而拒絕讓你重新賦值喔！"
          ]
        }
      }
    }
  },

  // Stage 1: Vue 3 Core (4 levels)
  "ref-reactive": {
    id: "ref-reactive",
    name: "Ref & Reactive 響應式基礎",
    file: "",
    desc: "學習 Vue 3 響應式資料的核心宣告方法。ref 用於單一值，reactive 用於物件/陣列。",
    difficulty: 1,
    preRequisites: ["js-variables-reassign"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 Vue 3 <script setup> 中，我們宣告響應式狀態來與畫面同步。請閱讀下方的程式碼宣告方式：",
      code: "import { ref, reactive } from 'vue';\n\n// 1. ref 用於包裹基本型態值\nconst count = ref(0);\n\n// 2. reactive 用於包裹物件/陣列\nconst state = reactive({\n  user: 'GeekAcademyUser',\n  isLoggedIn: false\n});",
      question: "在 script setup 中，若要修改或取得由 `ref` 宣告的變數（如 count）的值，必須使用哪一個屬性？",
      options: [
        { value: "count.value", desc: "使用 .value 屬性（例如 count.value = 1）", isCorrect: true },
        { value: "count.data", desc: "使用 .data 屬性" },
        { value: "count.state", desc: "使用 .state 屬性" }
      ],
      feedbacks: {
        "count.value": "🎉 答對了！在 <script setup> 的 JavaScript 中，ref 變數必須透過 .value 讀寫，但在 template 中會自動解包，不需寫 .value！",
        "count.data": "❌ 答錯囉，.data 是 Vue 2 Options API 的舊設計方式。",
        "count.state": "❌ 答錯囉，Vue 3 沒有此屬性，不要和 React state 搞混囉。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasRef", desc: "使用 ref 宣告變數 count 且初始值為 0" },
        { id: "hasIncrement", desc: "宣告 increment 函數，每次呼叫時將 count 遞增 1" }
      ],
      solution: "<script setup>\nimport { ref } from 'vue';\nconst count = ref(0);\nfunction increment() {\n  count.value++;\n}\n</script>\n<template>\n  <button @click=\"increment\">點擊次數：{{ count }}</button>\n</template>",
      editorPlaceholder: "<!-- 請使用 ref 宣告 count（初始為 0），並實作 increment() 函數使 count 加 1 -->\n<script setup>\nimport { ref } from 'vue';\n\n// 請在此處宣告 count 與 increment\n\n</script>\n\n<template>\n  <button @click=\"increment\">點擊次數：{{ count }}</button>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/count\b/.test(rawCode)) {
          errors.push("❌ 變數缺失：找不到 count 變數宣告。");
        } else if (!/ref\s*\(/.test(rawCode)) {
          errors.push("❌ 宣告錯誤：count 必須使用 ref 宣告（例如：const count = ref(0);）。");
        } else {
          const match = rawCode.match(/count\s*=\s*ref\s*\(([^)]*)\)/);
          if (match) {
            const val = match[1].trim();
            if (val !== '0') {
              errors.push(`❌ 初始值錯誤：您的 count 初始值設定為 '${val}'，與規格不符！初始值必須為 0（即 ref(0)）。`);
            }
          }
        }
        
        if (!/function\s+increment\b|const\s+increment\s*=\s*(\(\s*\))?\s*=>/.test(rawCode)) {
          errors.push("❌ 函數缺失：請宣告 increment 函數以執行遞增。");
        } else {
          if (!/count\.value/.test(rawCode)) {
            errors.push("❌ 修改值錯誤：在 <script setup> 的 JS 中修改 ref 變數必須加蓋子 .value 屬性（例如：count.value++）。");
          }
        }
        return errors;
      }
    },
    spec: {
      title: "Ref & Reactive 宣告",
      emitsLabel: "1. ref 響應式變數宣告 (點擊展開說明)",
      emitsTitle: "ref 變數宣告",
      emitsCode: `import { ref } from 'vue';\n\nconst count = ref(0); // 包裝數字 0 為響應式變數\nconst username = ref('GeekAcademy');\n\nfunction update() {\n  count.value = 10; // ⚠️ 注意：必須加上 .value 才能打開盒子改數值！\n}`,
      propsLabel: "2. reactive 響應式物件宣告 (點擊展開說明)",
      propsTitle: "reactive 物件宣告",
      propsCode: `import { reactive } from 'vue';\n\nconst state = reactive({\n  age: 18,\n  role: 'admin'\n});\n\nfunction updateState() {\n  state.age = 20; // 💡 提示：物件不需要使用 .value\n}`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的 <code>ref</code> 魔法學堂：</strong>",
          items: [
            "<strong>什麼是 ref？</strong>：它就像一個「自動感應水晶盒」，把你的資料（如數字 0）包裝起來。只要盒內的資料一變，畫面上用到它的地方都會自動更新！",
            "<strong>為什麼要寫 <code>.value</code>？</strong>：<code>.value</code> 就像是盒子的「蓋子」。在 JavaScript 代碼中，你必須『打開蓋子』才能修改或讀取裡面的資料（例如：<code>count.value = 10</code>）。",
            "<strong>小撇步</strong>：在網頁畫面的 <code>&lt;template&gt;</code> 中，Vue 聰明到會幫你自動開蓋，所以直接寫 <code>{{ count }}</code> 就行，不需寫 <code>count.value</code> 喔！"
          ]
        },
        props: {
          desc: "<strong>💡 網頁菜鳥的 <code>reactive</code> 魔法學堂：</strong>",
          items: [
            "<strong>什麼是 reactive？</strong>：它和 <code>ref</code> 類似，但專門用來包裝「整組物件」或「陣列清單」。（例如包含姓名、年齡的個人資料物件）。",
            "<strong>不需寫 <code>.value</code></strong>：因為它包裹的是一整組資料，操作起來非常像普通的 JavaScript 物件，直接修改屬性即可（如：<code>state.age = 20</code>），不需要加 <code>.value</code> 蓋子！"
          ]
        }
      }
    }
  },

  "computed-basic": {
    id: "computed-basic",
    name: "Computed 屬性基礎",
    file: "",
    desc: "基於現有響應式狀態，計算出新的衍生值。具有緩存特性，只有當依賴狀態變更時才會重新計算。",
    difficulty: 1,
    preRequisites: ["ref-reactive"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在處理金額計算、資料格式化等需要連動變更的資料時，應使用 computed 計算屬性：",
      code: "import { ref, computed } from 'vue';\n\nconst price = ref(100);\nconst quantity = ref(2);\n\n// 宣告衍生計算變數\nconst total = computed(() => price.value * quantity.value);",
      question: "當 price.value 為 100，quantity.value 為 2 時，total.value 為 200。若此時 quantity.value 改為 3，total.value 會如何變化？",
      options: [
        { value: "keep-200", desc: "保持 200，必須手動重新計算才能更新" },
        { value: "auto-300", desc: "自動變成 300，因為 computed 會追蹤依賴並自動更新", isCorrect: true },
        { value: "error", desc: "拋出異常錯誤" }
      ],
      feedbacks: {
        "keep-200": "❌ 答錯囉，computed 是動態響應的，不需要手動計算。",
        "auto-300": "🎉 答對了！computed 具有快取與自動追蹤特性，只要 price 或 quantity 變更，它就會自動重新計算最新值！",
        "error": "❌ 答錯囉，這在 Vue 3 中是完全合法且最推薦的運算方式。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasComputed", desc: "使用 computed 宣告變數 doubleCount，值恆為 count 的 2 倍" }
      ],
      solution: "<script setup>\nimport { ref, computed } from 'vue';\nconst count = ref(5);\nconst doubleCount = computed(() => count.value * 2);\n</script>\n<template>\n  <div>兩倍數值為：{{ doubleCount }}</div>\n</template>",
      editorPlaceholder: "<!-- 請宣告一個 computed 屬性 doubleCount，其值恆為 count 的兩倍 -->\n<script setup>\nimport { ref, computed } from 'vue';\nconst count = ref(5);\n\n// 請在此處宣告 doubleCount\n\n</script>\n\n<template>\n  <div>兩倍數值為：{{ doubleCount }}</div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/computed\s*\(/.test(rawCode)) {
          errors.push("請使用 computed 宣告計算屬性");
        }
        if (!/const\s+doubleCount\b/.test(rawCode)) {
          errors.push("請宣告名為 doubleCount 的計算屬性變數");
        }
        if (!/count\.value\s*\*\s*2/.test(rawCode) && !/2\s*\*\s*count\.value/.test(rawCode)) {
          errors.push("doubleCount 的計算內容應為 count 的兩倍（例如：count.value * 2）");
        }
        return errors;
      }
    },
    spec: {
      title: "Computed 屬性宣告",
      emitsLabel: "1. computed 智慧計算機宣告 (點擊展開說明)",
      emitsTitle: "computed 計算屬性",
      emitsCode: `import { ref, computed } from 'vue';\n\nconst num = ref(10);\n// 💡 提示：以 computed 包裹一個「計算公式」\nconst formattedNum = computed(() => {\n  return '$' + num.value.toFixed(2);\n});`,
      propsLabel: "2. computed 唯讀與智慧快取特性 (點擊展開說明)",
      propsTitle: "computed 特性說明",
      propsCode: `// ⚠️ 注意：computed 的結果是唯讀的！\n// formattedNum.value = '$20.00'; // ❌ 這樣直接修改會報錯！\n// 只要 num.value 改變，它就會自動幫你重新計算。`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的 <code>computed</code> 魔法學堂：</strong>",
          items: [
            "<strong>什麼是 computed？</strong>：它就像一台「自動連動智慧計算機」。你給它一個計算公式（配方），它就會盯著公式裡的所有原料（例如 <code>num.value</code>）。",
            "<strong>自動更新</strong>：只要原料一變，這台計算機就會瞬間開機、重新計算最新數值並更新到網頁畫面上！",
            "<strong>什麼是快取（Cache）？</strong>：如果原料沒有變，不論你讀取它幾百次，它都只會直接告訴你上次算好的結果，不會浪費任何電腦效能重新計算，效率極高！"
          ]
        },
        props: {
          desc: "<strong>💡 <code>computed</code> 唯讀大原則：</strong>",
          items: [
            "<strong>不能直接改結果</strong>：<code>computed</code> 回傳的值是「唯讀的保護狀態」。你不能直接用 <code>formattedNum.value = ...</code> 去改它，就像你不能直接動手改計算機螢幕上的數字一樣。",
            "<strong>如何修改？</strong>：你必須去修改那些被計算的「原料」（例如 <code>num.value = 20</code>），計算機（computed）就會自動把螢幕上的數字更新成最新結果囉！"
          ]
        }
      }
    }
  },

  "computed-filter": {
    id: "computed-filter",
    name: "Computed 搜尋與過濾",
    file: "",
    desc: "實務上非常常見的場景：根據使用者輸入的關鍵字，動態過濾商品或清單資料。",
    difficulty: 2,
    preRequisites: ["computed-basic"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "要動態篩選符合輸入內容的清單，我們會利用 computed 結合 JavaScript 陣列的 filter 與 includes 方法：",
      code: "const search = ref('金');\nconst cards = ref(['前端實戰班', 'Python基礎班', '微服務架構班']);\n\nconst filtered = computed(() => {\n  return cards.value.filter(card => card.includes(search.value));\n});",
      question: "在上面的程式碼中，`filtered.value` 最終會篩選出哪一個商品卡片？",
      options: [
        { value: "all", desc: "全部卡片都會被篩選出來" },
        { value: "gold", desc: "『前端實戰班』（因為它包含關鍵字『金』）", isCorrect: true },
        { value: "none", desc: "沒有任何卡片符合條件" }
      ],
      feedbacks: {
        "all": "❌ 答錯囉，filter 只有當條件成立時才會保留該元素。",
        "gold": "🎉 答對了！因為只有『前端實戰班』包含字元『金』，所以 filtered 陣列中只會留下這一筆！",
        "none": "❌ 答錯囉，『前端實戰班』符合 contains('金') 條件。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasFilter", desc: "使用 computed 宣告 filteredProducts，篩選出 name 包含 searchQuery 的商品" }
      ],
      solution: "<script setup>\nimport { ref, computed } from 'vue';\nconst searchQuery = ref('極客');\nconst products = ref([\n  { id: 1, name: '極客Python基礎班' },\n  { id: 2, name: '極客前端實戰班' },\n  { id: 3, name: 'UX設計班' }\n]);\n\nconst filteredProducts = computed(() => {\n  return products.value.filter(p => p.name.includes(searchQuery.value));\n});\n</script>\n<template>\n  <ul>\n    <li v-for=\"p in filteredProducts\" :key=\"p.id\">{{ p.name }}</li>\n  </ul>\n</template>",
      editorPlaceholder: "<!-- 請使用 computed 篩選 products，將包含 searchQuery 的商品過濾並存入 filteredProducts -->\n<script setup>\nimport { ref, computed } from 'vue';\nconst searchQuery = ref('極客');\nconst products = ref([\n  { id: 1, name: '極客Python基礎班' },\n  { id: 2, name: '極客前端實戰班' },\n  { id: 3, name: 'UX設計班' }\n]);\n\n// 請在此處宣告 filteredProducts 計算屬性\n\n</script>\n\n<template>\n  <ul>\n    <li v-for=\"p in filteredProducts\" :key=\"p.id\">{{ p.name }}</li>\n  </ul>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/filteredProducts\s*=\s*computed/.test(rawCode)) {
          errors.push("請使用 computed 宣告變數 filteredProducts");
        }
        if (!/\.filter\b/.test(rawCode)) {
          errors.push("請使用 JavaScript 陣列的 .filter() 方法來過濾資料");
        }
        if (!/includes\b/.test(rawCode)) {
          errors.push("請使用 .includes() 方法來判斷商品名稱是否包含關鍵字");
        }
        return errors;
      }
    },
    spec: {
      title: "Computed 過濾模式",
      emitsLabel: "1. 智慧篩選漏斗寫法 (點擊展開說明)",
      emitsTitle: "filter 篩選與 includes 包含",
      emitsCode: `const list = ref([\n  { name: 'Apple' },\n  { name: 'Banana' }\n]);\nconst keyword = ref('App');\n\n// 💡 提示：篩選出包含關鍵字的項目\nconst match = computed(() => {\n  return list.value.filter(item => item.name.includes(keyword.value));\n});`,
      propsLabel: "2. 為什麼不用寫手動事件？ (點擊展開說明)",
      propsTitle: "自動連動的好處",
      propsCode: `// 💡 不需要寫 @input="search" 或 onChange！\n// 只要 keyword 或 list 變更，\n// match 會像漏斗一樣自動流出最新的篩選結果。`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「智慧篩選漏斗」：</strong>",
          items: [
            "<strong>filter 與 includes 拍檔</strong>：<code>list.value.filter(...)</code> 是 JavaScript 的陣列過濾器，它會逐一檢查清單。<code>item.name.includes(...)</code> 則是檢查名字裡是否「包含」我們搜尋的關鍵字。",
            "<strong>完美組合</strong>：把這段代碼放在 <code>computed</code> 裡，就變成了一個「智慧篩選漏斗」，能自動篩選符合的卡片或商品清單！"
          ]
        },
        props: {
          desc: "<strong>💡 宣告式程式設計的威力：</strong>",
          items: [
            "<strong>自動追蹤變化</strong>：在 Vue 中，你不需要為輸入框寫 <code>onChange</code> 監聽事件、再去手動過濾陣列。Vue 非常聰明，會自動幫你追蹤輸入框和列表的變化。",
            "<strong>網頁畫面自動更新</strong>：只要使用者在搜尋框打字，漏斗就會即時過濾出最新清單，並立刻更新在網頁畫面上，開發起來超級輕鬆！"
          ]
        }
      }
    }
  },

  "computed-validation": {
    id: "computed-validation",
    name: "Computed 表單啟用狀態",
    file: "",
    desc: "使用 computed 檢查表單欄位填寫狀態，動態判定表單是否可以送出。",
    difficulty: 2,
    preRequisites: ["computed-filter"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在實務開發中，我們常用 computed 來計算表單是否驗證成功，藉此綁定按鈕的 disabled 屬性：",
      code: "const username = ref('');\nconst password = ref('');\n\n// 計算表單是否可以提交：當 username 不為空，且 password 長度 >= 6 時才可提交\nconst isFormValid = computed(() => {\n  return username.value.trim() !== '' && password.value.length >= 6;\n});",
      question: "在 Vue template 中，要如何把按鈕的禁用狀態（disabled）與 isFormValid 進行連動綁定？",
      options: [
        { value: "v-disabled", desc: "<button v-disabled=\"isFormValid\">" },
        { value: "colon-disabled", desc: "<button :disabled=\"!isFormValid\">（表單無效時禁用，所以需取相反值）", isCorrect: true },
        { value: "static", desc: "<button disabled=\"isFormValid\">" }
      ],
      feedbacks: {
        "v-disabled": "❌ 答錯囉，Vue 沒有 v-disabled 這個內建指令。",
        "colon-disabled": "🎉 答對了！我們使用 :disabled 屬性綁定，當表單無效時（!isFormValid 為 true）將按鈕禁用，非常完美！",
        "static": "❌ 答錯囉，這會被當作靜態字串，無法與變數狀態響應式連動。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "isValid", desc: "使用 computed 宣告 isValid，當 username 長度 >= 4 且 password 長度 >= 6 時為 true，否則為 false" }
      ],
      solution: "<script setup>\nimport { ref, computed } from 'vue';\nconst username = ref('');\nconst password = ref('');\nconst isValid = computed(() => username.value.length >= 4 && password.value.length >= 6);\n</script>\n<template>\n  <button :disabled=\"!isValid\">送出</button>\n</template>",
      editorPlaceholder: "<!-- 請實作 computed 屬性 isValid，並將按鈕的 disabled 綁定為 !isValid -->\n<script setup>\nimport { ref, computed } from 'vue';\nconst username = ref('');\nconst password = ref('');\n\n// 請在此處宣告 isValid\n\n</script>\n\n<template>\n  <button :disabled=\"!isValid\">送出</button>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/isValid\s*=\s*computed/.test(rawCode)) {
          errors.push("請使用 computed 宣告變數 isValid");
        }
        if (!/username\.value\.length\s*>=\s*4/.test(rawCode)) {
          errors.push("isValid 必須包含 username 長度大於等於 4 的檢查邏輯");
        }
        if (!/password\.value\.length\s*>=\s*6/.test(rawCode)) {
          errors.push("isValid 必須包含 password 長度大於等於 6 的檢查邏輯");
        }
        if (!/:disabled\s*=\s*["']!isValid["']/.test(rawCode)) {
          errors.push("請在按鈕標籤上綁定 :disabled=\"!isValid\"");
        }
        return errors;
      }
    },
    spec: {
      title: "表單狀態計算",
      emitsLabel: "1. 條件防呆警報器 (點擊展開說明)",
      emitsTitle: "多欄位聯合驗證",
      emitsCode: `const phone = ref('');\nconst agree = ref(false);\n\n// 💡 提示：當電話長度足夠，且同意打勾時，才算驗證通過\nconst canSubmit = computed(() => {\n  return phone.value.length === 10 && agree.value === true;\n});`,
      propsLabel: "2. 按鈕禁用屬性連動 (點擊展開說明)",
      propsTitle: "按鈕禁用 :disabled 綁定",
      propsCode: `<template>\n  <!-- 💡 提示：當不能提交時，按鈕呈現禁用狀態 -->\n  <button :disabled="!canSubmit">下一步</button>\n</template>`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「防呆條件警報器」：</strong>",
          items: [
            "<strong>多欄位檢查</strong>：使用 <code>&&</code> (And) 將多個條件綁在一起。比如：「手機號碼必須填滿 10 碼」 並且 「使用者必須勾選同意條款」。",
            "<strong>警報狀態</strong>：<code>canSubmit</code> 會根據這些條件，即時回傳 <code>true</code> (可送出) 或 <code>false</code> (不能送出)。"
          ]
        },
        props: {
          desc: "<strong>💡 網頁安全防呆心法：</strong>",
          items: [
            "<strong>按鈕禁用綁定</strong>：使用 <code>:disabled=\"!canSubmit\"</code>。注意前面的驚嘆號 <code>!</code> 代表「相反」的意思（當不可送出時，禁用按鈕）。",
            "<strong>學院安全基礎</strong>：這能防止使用者漏填資料卻誤按送出，是學院與金融網頁最常用、最核心的防呆設計！"
          ]
        }
      }
    }
  },

  // Stage 2: Directives (4 levels)
  "directive-v-show": {
    id: "directive-v-show",
    name: "v-show 顯示切換",
    file: "",
    desc: "使用 v-show 傳入布林值，控制元素的 CSS display 屬性，在畫面上顯示或隱藏該元素。",
    difficulty: 2,
    preRequisites: ["computed-validation"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "v-show 用於頻繁切換元素的可見性。它只是切換 CSS display: none 屬性，元素仍保留在 DOM 結構中：",
      code: "<div v-show=\"isVisible\">這是一段提示文字</div>\n\n// 當 isVisible.value = false 時，產生的 DOM 結構為：\n// <div style=\"display: none;\">這是一段提示文字</div>",
      question: "當 v-show 綁定的變數為 false 時，該 HTML 元素在瀏覽器中會如何？",
      options: [
        { value: "remove", desc: "整個元素會從 DOM 樹中完全被移除" },
        { value: "hidden", desc: "元素仍在 DOM 中，只是被套用了 display: none 隱藏起來", isCorrect: true },
        { value: "opacity", desc: "元素變成透明 (opacity: 0)，但依然佔據畫面的排版空間" }
      ],
      feedbacks: {
        "remove": "❌ 答錯囉，這是 v-if 的行為，而非 v-show。",
        "hidden": "🎉 答對了！v-show 只是加上 display: none 樣式來隱藏它，效能消耗較低，適合頻繁切換的場景！",
        "opacity": "❌ 答錯囉，display: none 會讓元素完全不佔據任何排版空間。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasVShow", desc: "建立一個 div 元素，內容包含『警告訊息』，並使用 v-show 綁定 isError 變數" }
      ],
      solution: "<script setup>\nimport { ref } from 'vue';\nconst isError = ref(true);\n</script>\n<template>\n  <div v-show=\"isError\">警告訊息</div>\n</template>",
      editorPlaceholder: "<!-- 請建立一個 div 元素，填入內容為『警告訊息』，並使用 v-show 指令綁定 isError 變數 -->\n<script setup>\nimport { ref } from 'vue';\nconst isError = ref(true);\n</script>\n\n<template>\n  <!-- 請在此寫你的 HTML template -->\n  \n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/v-show\s*=\s*["']isError["']/.test(rawCode) && !/v-show\s*=\s*["']!isError["']/.test(rawCode)) {
          errors.push("請使用 v-show=\"isError\" 綁定變數");
        }
        if (!/<div\b[^>]*>([\s\S]*?)<\/div>/.test(rawCode)) {
          errors.push("請使用 <div> 標籤作為警告視窗容器");
        }
        if (rawCode.includes('警告訊息') === false) {
          errors.push("警告視窗的文字內容必須包含『警告訊息』");
        }
        return errors;
      }
    },
    spec: {
      title: "v-show 顯示控制",
      emitsLabel: "1. v-show 隱形斗篷語法 (點擊展開說明)",
      emitsTitle: "v-show 語法範例",
      emitsCode: `<div v-show="showBox" class="alert-box">\n  💡 提示：資料提交成功！\n</div>`,
      propsLabel: "2. 隱形斗篷的特徵 (點擊展開說明)",
      propsTitle: "隱形與切換效能",
      propsCode: `// 💡 頻繁顯示或隱藏時（如彈窗、錯誤警告）最適合使用 v-show。\n// 因為它只是幫元素穿上或脫下隱形斗篷，\n// 避免了重新建造 HTML 元素的開銷！`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「隱形斗篷」教學：</strong>",
          items: [
            "<strong>什麼是 v-show？</strong>：它就像是幫 HTML 元素披上一件「隱形斗篷」。",
            "<strong>底層原理</strong>：當 <code>v-show</code> 綁定的值為 <code>false</code> 時，Vue 會把該元素的 CSS 樣式設為 <code>display: none</code>。這時元素雖然看不見，但它依然躺在網頁的 DOM 樹結構中，沒有被刪除喔！"
          ]
        },
        props: {
          desc: "<strong>💡 隱形斗篷的效能優勢：</strong>",
          items: [
            "<strong>切換極快</strong>：因為元素本體一直在網頁裡，只是單純開關「隱形狀態」，所以切換速度非常快！適合需要反覆顯示、隱藏的按鈕提示或警告框。",
            "<strong>小提醒</strong>：因為一開始載入時元素就會存在於 DOM 中，所以如果裡面有很重的子元件，即使隱藏也會在背景執行初始化喔！"
          ]
        }
      }
    }
  },

  "directive-v-if": {
    id: "directive-v-if",
    name: "v-if 條件渲染",
    file: "",
    desc: "使用 v-if 與 v-else 進行真正的 DOM 條件渲染。條件不成立時，Vue 不會將元素渲染進 DOM 樹中。",
    difficulty: 2,
    preRequisites: ["directive-v-show"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "v-if 用於在執行期條件不常變更的場景。它支持 v-else-if 與 v-else 來處理多重條件分支：",
      code: "<div v-if=\"role === 'admin'\">管理員面板</div>\n<div v-else-if=\"role === 'user'\">一般用戶面板</div>\n<div v-else>訪客面板</div>",
      question: "在使用 v-if 與 v-else 進行排版時，這兩個相鄰的 HTML 元素在結構上有什麼嚴格限制？",
      options: [
        { value: "neighbor", desc: "它們必須是相鄰的兄弟節點（中間不能夾雜其他無關的標籤）", isCorrect: true },
        { value: "parent-child", desc: "v-else 必須是 v-if 的子節點" },
        { value: "none", desc: "完全沒有任何結構限制，可以寫在頁面任意位置" }
      ],
      feedbacks: {
        "neighbor": "🎉 答對了！v-if 與 v-else / v-else-if 必須在 HTML 結構中緊密相鄰，如果中間插入了其他元素，Vue 範本編譯器會報錯！",
        "parent-child": "❌ 答錯囉，它們是平行的兄弟關係，不是父子關係。",
        "none": "❌ 答錯囉，這是有嚴格結構限制的，否則編譯器無法關聯條件分支。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasVIf", desc: "當 isLoggedIn 為 true 時渲染登出按鈕 <button>登出</button>" },
        { id: "hasVElse", desc: "否則 (v-else) 渲染登入按鈕 <button>登入</button>" }
      ],
      solution: "<script setup>\nimport { ref } from 'vue';\nconst isLoggedIn = ref(false);\n</script>\n<template>\n  <div>\n    <button v-if=\"isLoggedIn\">登出</button>\n    <button v-else>登入</button>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 當 isLoggedIn 為 true 時顯示『登出』按鈕，否則使用 v-else 顯示『登入』按鈕 -->\n<script setup>\nimport { ref } from 'vue';\nconst isLoggedIn = ref(false);\n</script>\n\n<template>\n  <!-- 請在此撰寫 v-if 與 v-else 實作 -->\n  \n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/v-if\s*=\s*["']isLoggedIn["']/.test(rawCode)) {
          errors.push("請使用 v-if=\"isLoggedIn\" 綁定登出按鈕");
        }
        if (!/v-else\b/.test(rawCode)) {
          errors.push("請使用 v-else 指令綁定登入按鈕");
        }
        if (!/<button\b[^>]*>登出<\/button>/.test(rawCode)) {
          errors.push("請正確建立 <button>登出</button> 按鈕");
        }
        if (!/<button\b[^>]*>登入<\/button>/.test(rawCode)) {
          errors.push("請正確建立 <button>登入</button> 按鈕");
        }
        return errors;
      }
    },
    spec: {
      title: "v-if 條件渲染",
      emitsLabel: "1. v-if 傳送門分支語法 (點擊展開說明)",
      emitsTitle: "v-if 分支範例",
      emitsCode: `<span v-if="status === 'success'">成功</span>\n<span v-else-if="status === 'loading'">載入中</span>\n<span v-else>失敗</span>`,
      propsLabel: "2. 傳送門 v-if 與隱形斗篷 v-show 的對決 (點擊展開說明)",
      propsTitle: "銷毀與重建節點",
      propsCode: `// 💡 v-if 在條件為 false 時會完全「銷毀」該節點。\n// 條件變為 true 時再從零「重建」。\n// 適合用在不需要頻繁切換、或是含有重度資源加載的完整版塊呈現場景。`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「傳送門」教學：</strong>",
          items: [
            "<strong>什麼是 v-if？</strong>：如果說 <code>v-show</code> 是隱形斗篷，那麼 <code>v-if</code> 就是「傳送門」。條件不成立時，這個元素會完全從網頁 DOM 樹中被抹除、徹底消失！",
            "<strong>緊密排隊規則</strong>：<code>v-if</code>、<code>v-else-if</code> 和 <code>v-else</code> 必須在 HTML 結構中手拉手「緊密相鄰」，中間不能夾雜其他無關的標籤，否則 Vue 會搞不懂而報錯喔！"
          ]
        },
        props: {
          desc: "<strong>💡 傳送門的效能取捨：</strong>",
          items: [
            "<strong>省記憶體</strong>：因為條件不符時元素完全不被建立，所以非常節省瀏覽器的記憶體。適合用在註冊流程中『特定步驟才需要顯示』的大型版塊。",
            "<strong>避開與 v-for 混用</strong>：⚠️ 請不要在同一個 HTML 標籤上同時寫 <code>v-if</code> 和 <code>v-for</code>。因為 Vue 3 的編譯優先級問題，這會導致程式讀不到迴圈變數而報錯！正確做法是先用 computed 過濾好陣列後再做 <code>v-for</code> 渲染。"
          ]
        }
      }
    }
  },

  "directive-v-for": {
    id: "directive-v-for",
    name: "v-for 列表渲染",
    file: "",
    desc: "使用 v-for 走訪陣列以動態生成多個重複節點。務必綁定唯一的 :key 屬性以確保效能與正確性。",
    difficulty: 2,
    preRequisites: ["directive-v-if"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在渲染多個相似的區塊或列表時，我們使用 v-for 語法，並指定 :key 值：",
      code: "const items = ref([\n  { id: 't1', title: '台幣註冊' },\n  { id: 't2', title: '外幣註冊' }\n]);\n\n// 範本渲染：\n<div v-for=\"item in items\" :key=\"item.id\">\n  {{ item.title }}\n</div>",
      question: "在 v-for 指令中，`:key=\"item.id\"` 屬性的主要作用是什麼？",
      options: [
        { value: "style", desc: "提供 CSS 樣式控制類別" },
        { value: "diff", desc: "提供 Vue Virtual DOM 在比對更新時的核心依據，防止狀態錯亂並優化渲染效能", isCorrect: true },
        { value: "event", desc: "綁定滑鼠點擊事件" }
      ],
      feedbacks: {
        "style": "❌ 答錯囉，key 與 CSS 樣式無關。",
        "diff": "🎉 答對了！`:key` 是為了讓 Vue 在資料更新、順序打亂或刪除時，能夠快速識別出哪一個 DOM 項目對應哪一筆資料，避免元件內部 state 錯置！",
        "event": "❌ 答錯囉，事件綁定通常使用 @ 或 v-on。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasVFor", desc: "在 li 標籤上使用 v-for 走訪 items，並正確綁定 :key 為 item.id，li 內容為 item.name" }
      ],
      solution: "<script setup>\nimport { ref } from 'vue';\nconst items = ref([\n  { id: 101, name: '前端實戰班' },\n  { id: 102, name: 'Python基礎班' }\n]);\n</script>\n<template>\n  <ul>\n    <li v-for=\"item in items\" :key=\"item.id\">{{ item.name }}</li>\n  </ul>\n</template>",
      editorPlaceholder: "<!-- 請使用 v-for 走訪 items，動態渲染 <li> 節點並綁定 :key -->\n<script setup>\nimport { ref } from 'vue';\nconst items = ref([\n  { id: 101, name: '前端實戰班' },\n  { id: 102, name: 'Python基礎班' }\n]);\n</script>\n\n<template>\n  <ul>\n    <!-- 請在此處寫你的 li 列表 -->\n    \n  </ul>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/v-for\s*=\s*["']\s*(\(\s*\w+\s*,\s*\w+\s*\)|\w+)\s+in\s+items\s*["']/.test(rawCode)) {
          errors.push("請使用 v-for 遍歷 items（例如：v-for=\"item in items\"）");
        }
        if (!/:key\s*=\s*["']\w+\.id["']/.test(rawCode)) {
          errors.push("請綁定唯一的 :key 屬性（如 :key=\"item.id\"）");
        }
        if (!/<li\b[^>]*v-for\b/.test(rawCode)) {
          errors.push("v-for 指令必須寫在 <li> 標籤上");
        }
        if (!/\{\{\s*\w+\.name\s*\}\}/.test(rawCode)) {
          errors.push("請在 <li> 內使用 Mustache 插值語法渲染產品名稱（如 {{ item.name }}）");
        }
        return errors;
      }
    },
    spec: {
      title: "v-for 列表渲染",
      emitsLabel: "1. 影分身術列表複製 (點擊展開說明)",
      emitsTitle: "v-for 與索引寫法",
      emitsCode: `<div v-for="(item, index) in list" :key="item.id">\n  第 {{ index + 1 }} 項：{{ item.text }}\n</div>`,
      propsLabel: "2. 為什麼一定要綁定唯一的 :key？ (點擊展開說明)",
      propsTitle: "key 識別名牌的重要性",
      propsCode: `// ⚠️ 警告：避免使用陣列索引 index 作為 :key！\n// 應該使用資料本身自帶的唯一 ID（如 item.id）。\n// 當清單順序被打亂或刪除時，Vue 才能正確更新對應的 DOM。`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「影分身術」教學：</strong>",
          items: [
            "<strong>什麼是 v-for？</strong>：它就像是 Vue 的「影分身之術」。你只要寫一個 HTML 標籤作為樣板，<code>v-for=\"item in list\"</code> 就會根據你的資料陣列，自動複製出好幾個一模一樣的標籤分身！",
            "<strong>取得索引位置</strong>：寫成 <code>(item, index) in list</code> 還可以額外拿到 <code>index</code>（陣列的第幾項，從 0 開始算起），方便做編號排序。"
          ]
        },
        props: {
          desc: "<strong>💡 為什麼分身需要「識別名牌 :key」？</strong>",
          items: [
            "<strong>什麼是 :key？</strong>：它就像是貼在每個分身額頭上的「身分證字號名牌」。Vue 用它來追蹤每個分身的狀態。",
            "<strong>不要用 index 當名牌</strong>：如果列表裡的項目會被新增、刪除或重新排序，千萬不要用 <code>index</code> 作為 <code>:key</code>！否則 Vue 在更新畫面時會搞錯分身，導致畫面渲染錯誤或效能低落。請務必使用資料自帶的唯一碼（如 <code>item.id</code>）！"
          ]
        }
      }
    }
  },

  "directive-composite": {
    id: "directive-composite",
    name: "綜合指令挑戰：待辦清單",
    file: "",
    desc: "結合 v-model、v-for 與點擊事件，實作一個能動態新增項目的待辦清單元件。",
    difficulty: 3,
    preRequisites: ["directive-v-for"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在拼湊一個小系統時，我們會整合 input 輸入綁定、按鈕點擊事件以及列表渲染，達成資料同步新增的流程：",
      code: "const newText = ref('');\nconst todos = ref([]);\n\nfunction add() {\n  todos.value.push({ id: Date.now(), text: newText.value });\n  newText.value = ''; // 清空輸入框\n}\n\n// 範本結構：\n<input v-model=\"newText\" />\n<button @click=\"add\">新增</button>",
      question: "在 addTodo 類似的新增函數執行完 push 後，為什麼要將輸入框綁定的 Ref 值（如 newText.value）重設為空字串 '' ？",
      options: [
        { value: "clear", desc: "為了自動清空網頁輸入框，方便使用者繼續輸入下一筆資料", isCorrect: true },
        { value: "error", desc: "如果不清空，Vue 會拋出 runtime 錯誤" },
        { value: "format", desc: "是為了將陣列格式化為字串" }
      ],
      feedbacks: {
        "clear": "🎉 答對了！雙向資料綁定 `v-model` 連動下，我們只要在 JS 中將變數清空，畫面上的輸入框就會同步被清空，這是最基本的使用者體驗設計！",
        "error": "❌ 答錯囉，不清空並不會報錯，只是輸入框內容會一直留著，影響再次輸入。",
        "format": "❌ 答錯囉，這純粹是為了清空輸入文字狀態。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasVModel", desc: "input 標籤上需使用 v-model 綁定 newTodo" },
        { id: "hasClickAdd", desc: "button 標籤上需點擊時觸發 addTodo 函數" },
        { id: "hasVForTodos", desc: "li 標籤上使用 v-for 遍歷 todos 列表" }
      ],
      solution: "<script setup>\nimport { ref } from 'vue';\nconst newTodo = ref('');\nconst todos = ref([\n  { id: 1, text: '學習 Vue 3' }\n]);\nfunction addTodo() {\n  if (!newTodo.value.trim()) return;\n  todos.value.push({ id: Date.now(), text: newTodo.value });\n  newTodo.value = '';\n}\n</script>\n<template>\n  <div>\n    <input v-model=\"newTodo\" type=\"text\" />\n    <button @click=\"addTodo\">新增</button>\n    <ul>\n      <li v-for=\"t in todos\" :key=\"t.id\">{{ t.text }}</li>\n    </ul>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 請完成待辦清單的新增連動：綁定 input 的 v-model，並在 button 綁定點擊事件呼叫 addTodo -->\n<script setup>\nimport { ref } from 'vue';\nconst newTodo = ref('');\nconst todos = ref([\n  { id: 1, text: '學習 Vue 3' }\n]);\n\nfunction addTodo() {\n  if (!newTodo.value.trim()) return;\n  todos.value.push({ id: Date.now(), text: newTodo.value });\n  newTodo.value = '';\n}\n</script>\n\n<template>\n  <div>\n    <!-- 請在此補上 input 與 button 的指令設定，並寫出 v-for 迴圈 -->\n    <input type=\"text\" />\n    <button>新增</button>\n    \n    <ul>\n      \n    </ul>\n  </div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/v-model\s*=\s*["']newTodo["']/.test(rawCode)) {
          errors.push("請在 <input> 標籤上綁定 v-model=\"newTodo\"");
        }
        if (!/@click\s*=\s*["']addTodo["']/.test(rawCode) && !/v-on:click\s*=\s*["']addTodo["']/.test(rawCode)) {
          errors.push("請在 <button> 標籤上綁定點擊事件觸發 addTodo（如 @click=\"addTodo\"）");
        }
        if (!/v-for\s*=\s*["']\s*(\(\s*\w+\s*,\s*\w+\s*\)|\w+)\s+in\s+todos\s*["']/.test(rawCode)) {
          errors.push("請在 <li> 標籤上使用 v-for 遍歷 todos 陣列");
        }
        if (!/:key\s*=\s*["']\w+\.id["']/.test(rawCode)) {
          errors.push("在 v-for 渲染 <li> 時，請記得綁定 :key（如 :key=\"item.id\" 或 :key=\"t.id\"）");
        }
        return errors;
      }
    },
    spec: {
      title: "指令綜合應用",
      emitsLabel: "1. 互動功能與方法參數 (點擊展開說明)",
      emitsTitle: "事件傳參語法",
      emitsCode: `// 💡 提示：點擊刪除時傳送該待辦的唯一 id\nfunction removeTodo(id) {\n  todos.value = todos.value.filter(t => t.id !== id);\n}`,
      propsLabel: "2. 雙向資料傳話筒 (點擊展開說明)",
      propsTitle: "v-model 與視圖同步",
      propsCode: `<li v-for="t in todos" :key="t.id">\n  {{ t.text }}\n  <button @click="removeTodo(t.id)">刪除</button>\n</li>`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「互動傳參」說明：</strong>",
          items: [
            "<strong>動態點擊傳值</strong>：當你使用 <code>@click=\"removeTodo(t.id)\"</code> 時，你可以在點擊時，把當前那一筆待辦事項的 <code>t.id</code> 傳送給 JavaScript 函數，這樣程式才知道你要刪除的是哪一筆資料！"
          ]
        },
        props: {
          desc: "<strong>💡 雙向資料流的自動化魔法：</strong>",
          items: [
            "<strong>無痛同步</strong>：利用 <code>v-model</code>（雙向傳話筒）與 Vue 響應式陣列，你只要在 JavaScript 中把資料刪除或新增，畫面就會在一瞬間自動跟著更新，不需要自己用 JavaScript 去抓取 DOM 標籤做繁瑣的手動操作！"
          ]
        }
      }
    }
  },

  // Stage 3: Common Components (5 levels)
  "component-button": {
    id: "component-button",
    name: "Button 元件的使用",
    file: "Button.vue",
    desc: "學習專案內 Button 元件的 outlined、disabled 屬性與防重複點擊規格。",
    difficulty: 1,
    preRequisites: ["directive-composite"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在處理表單與按鈕時，通常會有空心線框（outlined）與禁用狀態（disabled）的樣式需求。請閱讀 `Button.vue` 的 `defineProps` 定義：",
      code: "// Button.vue 中的 defineProps:\nconst props = defineProps({\n  disabled: { type: Boolean, default: false },\n  outlined: { type: Boolean, default: false },\n  debounceTime: { type: Number, default: 2000 }\n});",
      question: "請找出哪一個屬性可以用來呈現「空心按鈕」？",
      options: [
        { value: "disabled", desc: "disabled (控制禁用狀態)" },
        { value: "outlined", desc: "outlined (控制空心線框樣式)", isCorrect: true },
        { value: "debounceTime", desc: "debounceTime (控制防重複點擊的延遲毫秒數)" }
      ],
      feedbacks: {
        disabled: "❌ 不對，這會讓按鈕被停用，無法點擊。",
        outlined: "🎉 答對了！就是 `outlined`！這會讓按鈕套用 `.btn--outlined` 邊框線樣式。",
        debounceTime: "❌ 答錯囉，這是防連點的延遲毫秒數設定（預設為 2 秒）。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasDefault", desc: "包含一個預設按鈕（無 outlined 與 disabled）" },
        { id: "hasOutlined", desc: "包含一個帶 outlined 的按鈕" },
        { id: "hasDisabled", desc: "包含一個帶 disabled 的按鈕" }
      ],
      solution: "<Button>預設按鈕</Button>\n<Button outlined>空心按鈕</Button>\n<Button disabled>禁用按鈕</Button>",
      editorPlaceholder: "<!-- 請在此輸入你的 Button 實作挑戰 -->\n<Button>按鈕</Button>",
      validator: (parsed) => {
        const errors = [];
        const btns = parsed.filter(b => b.tagName === 'Button');
        if (btns.length === 0) {
          errors.push("請至少輸入一個 <Button> 元件以完成實作挑戰");
          return errors;
        }
        const hasDefault = btns.some(b => !b.attrs.outlined && !b.attrs.disabled);
        const hasOutlined = btns.some(b => b.attrs.outlined);
        const hasDisabled = btns.some(b => b.attrs.disabled);
        if (!hasDefault) errors.push("找不到預設按鈕（無 outlined 且無 disabled 的 Button）");
        if (!hasOutlined) errors.push("找不到空心按鈕（需要帶 outlined 屬性的 Button）");
        if (!hasDisabled) errors.push("找不到禁用按鈕（需要帶 disabled 屬性的 Button）");
        return errors;
      }
    },
    spec: {
      title: "Button 元件",
      emitsCode: `const emit = defineEmits(["click"]);`,
      propsCode: `const props = defineProps({\n  disabled: { type: Boolean, default: false },\n  outlined: { type: Boolean, default: false },\n  debounceTime: { type: Number, default: 2000 }\n});`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「按鈕冷卻發射器」：</strong>",
          items: [
            "<strong>click 事件</strong>：當點擊按鈕時觸發。別擔心使用者手太快狂點！本元件已經在內部塗上了『冷卻防連點藥水』，會自動阻擋重複點擊。"
          ]
        },
        props: {
          desc: "<strong>💡 按鈕外觀與冷卻裝備 (Props)：</strong>",
          items: [
            "<strong>disabled (禁用)</strong>：設為 <code>true</code> 時，按鈕會變成灰色且「失去點擊反應」，防止使用者在表單填錯時亂按送出！",
            "<strong>outlined (空心框)</strong>：設為 <code>true</code> 時，按鈕會變成帥氣的空心外框樣式！在 HTML 傳遞布林值時，直接寫 <code>outlined</code> 即可，不需要寫成 <code>:outlined=\"true\"</code> 喔！",
            "<strong>debounceTime (冷卻時間)</strong>：控制防重複點擊的冷卻毫秒數（預設是 2000 毫秒，即 2 秒）。"
          ]
        }
      }
    }
  },

  "component-progress": {
    id: "component-progress",
    name: "ProgressBar 進度條",
    file: "ProgressBar.vue",
    desc: "呈現載入進度或流程完成百分比。",
    difficulty: 1,
    preRequisites: ["component-button"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "進度條需傳入當前進度的百分比。請閱讀 `ProgressBar.vue` 的 Props 定義：",
      code: "// ProgressBar.vue 屬性宣告：\nconst props = defineProps({\n  percent: {\n    type: [Number, String],\n    default: 0\n  },\n  label: String\n});",
      question: "控制進度條進度長度（如顯示到 80%）的屬性名稱是哪一個？",
      options: [
        { value: "label", desc: "label (標題文字)" },
        { value: "percent", desc: "percent (進度百分比，可傳入數字或字串)", isCorrect: true }
      ],
      feedbacks: {
        label: "❌ 不對，這只是輔助顯示的文字。",
        percent: "🎉 答對了！`percent` 屬性直接決定進度條的百分比進度長度！"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasPercent", desc: "至少包含一個帶有 percent 屬性的 ProgressBar" }
      ],
      solution: "<ProgressBar percent=\"80\" label=\"上傳進度\" />",
      editorPlaceholder: "<!-- 請在此輸入你的 ProgressBar 實作挑戰 -->\n<ProgressBar percent=\"50\" />",
      validator: (parsed) => {
        const errors = [];
        const ok = parsed.some(b => b.tagName === 'ProgressBar' && b.attrs.percent !== undefined);
        if (!ok) errors.push("找不到帶有 percent 屬性的 ProgressBar 元件");
        return errors;
      }
    },
    spec: {
      title: "ProgressBar 元件",
      emitsCode: `// 本元件無 emits 事件宣告。`,
      propsCode: `const props = defineProps({\n  percent: {\n    type: [Number, String],\n    default: 0\n  },\n  label: String\n});`,
      sections: {
        emits: {
          desc: "<strong>💡 狀態說明：</strong>",
          items: [
            "這個進度條只需要靜態展示，所以沒有向外發送任何事件。"
          ]
        },
        props: {
          desc: "<strong>💡 進度加水桶 (Props)：</strong>",
          items: [
            "<strong>percent (加水進度)</strong>：傳入 0 到 100 的數字（如 <code>80</code>），進度條就會自動調整寬度填滿 80%，非常直覺！",
            "<strong>label (提示小招牌)</strong>：顯示在進度條上方的文字，例如「目前進度：基本資料填寫中」。"
          ]
        }
      }
    }
  },

  "component-checkbox": {
    id: "component-checkbox",
    name: "Checkbox 複選核取方塊",
    file: "Checkbox.vue",
    desc: "核取方塊，常用於同意條款與多選設定。",
    difficulty: 2,
    preRequisites: ["component-progress"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在處理複選框勾選時，常需要綁定雙向狀態（Boolean）。請閱讀 `Checkbox.vue` 內的 Props 宣告：",
      code: "// Checkbox.vue 內的屬性宣告：\nconst props = defineProps({\n  modelValue: [Boolean, Array],\n  label: String,\n  disabled: Boolean\n});",
      question: "Vue 3 中元件用於實現雙向綁定（v-model）時，所對應接收的主屬性（Prop）名稱是什麼？",
      options: [
        { value: "label", desc: "label (顯示在複選框旁的文字)" },
        { value: "disabled", desc: "disabled (控制是否可勾選)" },
        { value: "modelValue", desc: "modelValue (與 v-model 對應的雙向綁定數值)", isCorrect: true }
      ],
      feedbacks: {
        label: "❌ 不對，這只是標題文字。",
        disabled: "❌ 不對，這是禁用控制參數。",
        modelValue: "🎉 答對了！在 Vue 3 中，`v-model` 預設對應的屬性就是 `modelValue`！"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasLabel", desc: "包含至少一個帶有 label 屬性的 Checkbox" },
        { id: "hasDisabled", desc: "包含至少一個被禁用的 Checkbox" }
      ],
      solution: "<Checkbox label=\"我同意服務條款\" />\n<Checkbox label=\"已同意但禁用\" disabled />",
      editorPlaceholder: "<!-- 請在此輸入你的 Checkbox 實作挑戰 -->\n<Checkbox label=\"選項一\" />",
      validator: (parsed) => {
        const errors = [];
        const boxes = parsed.filter(b => b.tagName === 'Checkbox');
        if (boxes.length === 0) {
          errors.push("請至少輸入一個 <Checkbox> 元件");
          return errors;
        }
        const hasLabel = boxes.some(b => b.attrs.label);
        const hasDisabled = boxes.some(b => b.attrs.disabled);
        if (!hasLabel) errors.push("找不到有 label 屬性的 Checkbox 元件");
        if (!hasDisabled) errors.push("找不到被禁用的 Checkbox 元件（需加上 disabled）");
        return errors;
      }
    },
    spec: {
      title: "Checkbox 元件",
      emitsCode: `const emit = defineEmits(["update:modelValue"]);`,
      propsCode: `const props = defineProps({\n  modelValue: [Boolean, Array],\n  label: String,\n  disabled: Boolean\n});`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「同意勾選狀態回報」：</strong>",
          items: [
            "<strong>update:modelValue</strong>：當你打勾或取消打勾時，勾選框會自動大聲回報 <code>true</code> 或 <code>false</code> 給父元件，與 <code>v-model</code> 完美同步！"
          ]
        },
        props: {
          desc: "<strong>💡 勾選盒的設定裝備 (Props)：</strong>",
          items: [
            "<strong>modelValue (綁定數值)</strong>：這就是 <code>v-model</code> 對接的暗號！布林值 <code>true</code> 代表打勾，<code>false</code> 代表空白。",
            "<strong>label (標題文字)</strong>：顯示在勾選框右邊的文字，如「我已閱讀並同意註冊條款」。",
            "<strong>disabled (禁用)</strong>：設為 <code>true</code> 時，勾選框會變成不可勾選的灰色鎖定狀態。"
          ]
        }
      }
    }
  },

  "component-radio": {
    id: "component-radio",
    name: "RadioButton 單選按鈕",
    file: "RadioButton.vue",
    desc: "互斥選項組中的單一選擇。",
    difficulty: 2,
    preRequisites: ["component-checkbox"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在單選按鈕中，每個按鈕代表一個特定值。請閱讀 `RadioButton.vue` 內的 Props 宣告：",
      code: "// RadioButton.vue 內的屬性宣告：\nconst props = defineProps({\n  modelValue: [String, Number, Boolean],\n  value: [String, Number, Boolean],\n  label: String,\n  disabled: Boolean\n});",
      question: "決定這個單選按鈕代表的「實體資料值」（選中後會寫回 modelValue 的值）是哪一個屬性？",
      options: [
        { value: "label", desc: "label (顯示的文字)" },
        { value: "value", desc: "value (選取按鈕代表的核心數值)", isCorrect: true },
        { value: "disabled", desc: "disabled (是否禁用狀態)" }
      ],
      feedbacks: {
        label: "❌ 不對，這只是標題文字。",
        value: "🎉 答對了！`value` 屬性用來儲存單選鈕的實際值，選中時會傳遞給 `modelValue`。",
        disabled: "❌ 不對，這只是停用狀態。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasLabel", desc: "包含至少一個帶有 label 屬性的 RadioButton" },
        { id: "hasValue", desc: "包含至少一個帶有自訂 value 值的 RadioButton" }
      ],
      solution: "<RadioButton label=\"男\" value=\"M\" />\n<RadioButton label=\"女\" value=\"F\" />",
      editorPlaceholder: "<!-- 請在此輸入你的 RadioButton 實作挑戰 -->\n<RadioButton label=\"選項一\" value=\"1\" />",
      validator: (parsed) => {
        const errors = [];
        const radios = parsed.filter(b => b.tagName === 'RadioButton');
        if (radios.length === 0) {
          errors.push("請至少輸入一個 <RadioButton> 元件");
          return errors;
        }
        const hasLabel = radios.some(b => b.attrs.label);
        const hasValue = radios.some(b => b.attrs.value !== undefined);
        if (!hasLabel) errors.push("找不到有 label 屬性的 RadioButton 元件");
        if (!hasValue) errors.push("找不到有 value 屬性的 RadioButton 元件");
        return errors;
      }
    },
    spec: {
      title: "RadioButton 元件",
      emitsCode: `const emit = defineEmits(["update:modelValue"]);`,
      propsCode: `const props = defineProps({\n  modelValue: [String, Number, Boolean],\n  value: [String, Number, Boolean],\n  label: String,\n  disabled: Boolean\n});`,
      sections: {
        emits: {
          desc: "<strong>💡 單選切換回報：</strong>",
          items: [
            "<strong>update:modelValue</strong>：當你點下這個單選鈕時，它會發送通知將其專屬的 <code>value</code> 值傳遞給 <code>v-model</code>，同時把同組的其他按鈕關掉。"
          ]
        },
        props: {
          desc: "<strong>💡 互斥遙控器按鈕 (Props)：</strong>",
          items: [
            "<strong>modelValue (組隊綁定變數)</strong>：同組的所有單選鈕都必須綁定同一個 <code>v-model</code> 變數！",
            "<strong>value (專屬按鈕值)</strong>：本按鈕被按下去時代表的真實值（如男性按鈕傳入 <code>'M'</code>，女性按鈕傳入 <code>'F'</code>）。當 modelValue 剛好等於 value 時，該按鈕就會亮起選中狀態！",
            "<strong>label (按鈕文字)</strong>：顯示在單選框右邊的文字（如『男』或『女』）。"
          ]
        }
      }
    }
  },

  "component-input": {
    id: "component-input",
    name: "FieldInput 輸入框元件",
    file: "FieldInput.vue",
    desc: "單行文字輸入框，支援輸入提示、密碼模式與錯誤驗證狀態。",
    difficulty: 3,
    preRequisites: ["component-radio"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在處理表單輸入時，常常需要驗證欄位、顯示錯誤文字，或停用該輸入框。請閱讀 `FieldInput.vue` 內的屬性宣告：",
      code: "// FieldInput.vue 內的屬性宣告：\nconst props = defineProps({\n  label: String,\n  placeholder: String,\n  disabled: Boolean,\n  errorText: String,\n  showClear: Boolean\n});",
      question: "當輸入框「驗證失敗」需要對使用者顯示紅色的錯誤訊息時，應該使用哪一個屬性傳入錯誤文字？",
      options: [
        { value: "placeholder", desc: "placeholder (無輸入時的預設提示文字)" },
        { value: "errorText", desc: "errorText (顯示於輸入框下方的紅色錯誤提示字樣)", isCorrect: true },
        { value: "disabled", desc: "disabled (停用輸入框，不允許輸入)" }
      ],
      feedbacks: {
        placeholder: "❌ 不對，這只會顯示淺灰色提示字，不會觸發紅色錯誤樣式。",
        errorText: "🎉 答對了！`errorText` 被傳入非空字串時，輸入框會亮紅框並在下方顯示警告訊息。",
        disabled: "❌ 不對，這會讓輸入框變成灰色禁用狀態。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasLabel", desc: "至少一個 FieldInput 帶有自訂 label 屬性" },
        { id: "hasError", desc: "至少一個 FieldInput 帶有 error-text 屬性呈現錯誤狀態" },
        { id: "hasClear", desc: "至少一個 FieldInput 帶有 show-clear 提供清除按鈕" }
      ],
      solution: "<FieldInput label=\"使用者名稱\" show-clear />\n<FieldInput label=\"密碼\" error-text=\"密碼格式錯誤\" />",
      editorPlaceholder: "<!-- 請在此輸入你的 FieldInput 實作挑戰 -->\n<FieldInput label=\"姓名\" />",
      validator: (parsed) => {
        const errors = [];
        const inputs = parsed.filter(b => b.tagName === 'FieldInput');
        if (inputs.length === 0) {
          errors.push("請至少輸入一個 <FieldInput> 元件");
          return errors;
        }
        const hasLabel = inputs.some(b => b.attrs.label);
        const hasError = inputs.some(b => b.attrs.errorText || b.attrs['error-text']);
        const hasClear = inputs.some(b => b.attrs.showClear || b.attrs['show-clear']);
        if (!hasLabel) errors.push("找不到有 label 屬性的 FieldInput 元件");
        if (!hasError) errors.push("找不到帶有 error-text 屬性的 FieldInput 元件");
        if (!hasClear) errors.push("找不到帶有 show-clear 屬性的 FieldInput 元件");
        return errors;
      }
    },
    spec: {
      title: "FieldInput 元件",
      emitsCode: `const emit = defineEmits(["update:modelValue", "clear"]);`,
      propsCode: `const props = defineProps({\n  label: String,\n  placeholder: String,\n  disabled: Boolean,\n  errorText: String,\n  showClear: Boolean\n});`,
      sections: {
        emits: {
          desc: "<strong>💡 輸入框的通報事件：</strong>",
          items: [
            "<strong>update:modelValue</strong>：使用者每打一個字，都會通知外部綁定的 <code>v-model</code> 同步更新文字！",
            "<strong>clear</strong>：使用者點擊輸入框右側的 X 按鈕時，會觸發這個事件，用來清空輸入的內容。"
          ]
        },
        props: {
          desc: "<strong>💡 多功能警報輸入框 (Props)：</strong>",
          items: [
            "<strong>label (標題)</strong>：輸入框上方的說明文字（如「手機號碼」）。",
            "<strong>placeholder (預設提示)</strong>：還沒輸入字時顯示的淺灰色暗示文字。",
            "<strong>errorText / error-text (紅色警報)</strong>：這是核心警報！一旦你傳入錯誤訊息（如「格式錯誤」），輸入框邊框會亮起紅色警報，並在下方顯示紅色錯誤字樣！如果沒有錯誤，只需傳入空字串 <code>''</code> 即可自動關閉警報。",
            "<strong>showClear / show-clear (一鍵清除)</strong>：設為 <code>true</code> 時，只要輸入框有字，右側就會出現一鍵清空的小 X 按鈕。"
          ]
        }
      }
    }
  },

  // Stage 4: Form Validation (3 levels)
  "validation-regex": {
    id: "validation-regex",
    name: "正規表示式欄位檢核",
    file: "FieldInput.vue",
    desc: "使用 computed 與 RegExp 檢驗 Email 格式，若不符則顯示 error-text 提示。",
    difficulty: 3,
    preRequisites: ["component-input"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 JS 中我們常使用 RegExp.test() 檢查 Email 格式：",
      code: "const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nconst email = ref('geekacademy@example.com');\n\nconst isValidEmail = computed(() => {\n  return emailRegex.test(email.value);\n});",
      question: "若要檢查 Email 是否符合格式，並在不符時回傳『信箱格式不正確』，符合時回傳空字串，以下哪種 computed 寫法正確？",
      options: [
        { value: "ternary", desc: "computed(() => emailRegex.test(email.value) ? '' : '信箱格式不正確')", isCorrect: true },
        { value: "boolean", desc: "computed(() => !emailRegex.test(email.value))" },
        { value: "static", desc: "computed(() => '信箱格式不正確')" }
      ],
      feedbacks: {
        "ternary": "🎉 答對了！三元運算子寫法非常簡潔，可以直接當作 error-text 屬性的綁定值！",
        "boolean": "❌ 答錯囉，這只會回傳布林值，無法顯示客製化錯誤文字。",
        "static": "❌ 答錯囉，這會使錯誤訊息恆常顯示，即使格式正確也一樣。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasRegexCheck", desc: "實作 emailRegex.test() 檢驗邏輯，並將 errorMsg 綁定給 FieldInput" }
      ],
      solution: "<script setup>\nimport { ref, computed } from 'vue';\nconst email = ref('');\nconst emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nconst errorMsg = computed(() => {\n  if (!email.value) return '';\n  return emailRegex.test(email.value) ? '' : '信箱格式不正確';\n});\n</script>\n<template>\n  <FieldInput label=\"電子郵件\" v-model=\"email\" :error-text=\"errorMsg\" />\n</template>",
      editorPlaceholder: "<!-- 請在 computed 中實作 Email 正規表示式校驗，並綁定 :error-text 到 FieldInput 元件 -->\n<script setup>\nimport { ref, computed } from 'vue';\nconst email = ref('');\nconst emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n\n// 請完成此計算屬性\nconst errorMsg = computed(() => {\n  \n});\n</script>\n\n<template>\n  <!-- 請建立一個 FieldInput，標籤設為『電子郵件』並進行綁定 -->\n  \n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/errorMsg\s*=\s*computed/.test(rawCode)) {
          errors.push("請宣告 errorMsg 計算屬性");
        }
        if (!/emailRegex\.test\b/.test(rawCode) && !/\.test\(\s*email\.value\s*\)/.test(rawCode)) {
          errors.push("請在 computed 中使用 emailRegex.test(email.value) 進行 Email 校驗");
        }
        const input = parsed.find(b => b.tagName === 'FieldInput');
        if (!input) {
          errors.push("請加入一個 <FieldInput> 元件");
        } else {
          if (input.attrs.label !== '電子郵件') errors.push("FieldInput 的 label 屬性必須設為『電子郵件』");
          if (!input.attrs['error-text'] && !input.attrs.errorText) {
            errors.push("請將 FieldInput 的 error-text 屬性綁定為 errorMsg（例如：:error-text=\"errorMsg\"）");
          }
        }
        return errors;
      }
    },
    spec: {
      title: "正規表示式檢核",
      emitsLabel: "1. RegExp 印章定義與測試 (點擊展開說明)",
      emitsTitle: "正規表示式規則",
      emitsCode: `// 💡 提示：定義一個合格 Email 格式的「圖章」\nconst emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\n\n// 💡 用 .test() 蓋章檢查字串是否符合形狀\nconst isMatched = emailRegex.test('test@example.com');`,
      propsLabel: "2. 警報與輸入框動態連動 (點擊展開說明)",
      propsTitle: "模板綁定語法",
      propsCode: `<FieldInput\n  v-model="email"\n  label="電子郵件"\n  :error-text="errorMsg"\n/>`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「正規表達式印章」教學：</strong>",
          items: [
            "<strong>什麼是 RegExp？</strong>：正規表示式（Regular Expression）就像是文字的「形狀圖章」。比如，Email 的形狀就是『一堆字 + @ + 一堆字 + . + 一堆字』。",
            "<strong>蓋章測試 .test()</strong>：<code>emailRegex.test(email.value)</code> 會把使用者輸入的信箱拿來蓋章，符合形狀回傳 <code>true</code>，不符合就回傳 <code>false</code>。"
          ]
        },
        props: {
          desc: "<strong>💡 警報訊息自動更新：</strong>",
          items: [
            "<strong>即時反應</strong>：只要使用者每打一個字，<code>errorMsg</code> 就會被重新計算（利用 computed）。",
            "<strong>亮起紅框</strong>：把 <code>errorMsg</code> 綁定給 <code>FieldInput</code> 的 <code>error-text</code>。當格式不正確時，錯誤訊息一跑出來，輸入框就會自動亮起紅框警報！"
          ]
        }
      }
    }
  },

  "validation-id": {
    id: "validation-id",
    name: "身份證字號檢核邏輯",
    file: "FieldInput.vue",
    desc: "實作台灣身份證字號格式檢驗（首位為大寫英文字母，第二位為1或2，長度10碼），若不符則顯示 error-text。",
    difficulty: 4,
    preRequisites: ["validation-regex"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "台灣身份證格式非常嚴謹。我們一般使用正規表示式 `/^[A-Z][12]\\d{8}$/` 進行首輪格式長度過濾：",
      code: "const idRegex = /^[A-Z][12]\\d{8}$/;\nconst myId = ref('A123456789');\n\nconst isIdValid = computed(() => idRegex.test(myId.value));",
      question: "在上面的正規表示式中，`^[A-Z]` 與 `[12]` 分別代表什麼意思？",
      options: [
        { value: "char", desc: "開頭必須是一個大寫英文字母，接著必須是 1 或 2", isCorrect: true },
        { value: "number", desc: "開頭是數字，接著是任意英文字母" },
        { value: "none", desc: "無特殊意義，僅是長度限制" }
      ],
      feedbacks: {
        char: "🎉 答對了！首位代表註冊戶籍縣市的大寫英文字母，第二位代表性別碼（1 為男，2 為女），這是身份證的首要規則！",
        number: "❌ 答錯囉，^ 表示字串開頭，[A-Z] 代表大寫英文，[12] 代表 1 或 2。",
        none: "❌ 答錯囉，正則表達式具有精確的格式過濾意義。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasIdCheck", desc: "在 computed 中檢驗 idNumber 是否符合 idRegex，若不符且有輸入時，回傳『身分證格式錯誤』" }
      ],
      solution: "<script setup>\nimport { ref, computed } from 'vue';\nconst idNumber = ref('');\nconst idRegex = /^[A-Z][12]\\d{8}$/;\nconst idErrorMsg = computed(() => {\n  if (!idNumber.value) return '';\n  return idRegex.test(idNumber.value) ? '' : '身分證格式錯誤';\n});\n</script>\n<template>\n  <FieldInput label=\"身分證字號\" v-model=\"idNumber\" :error-text=\"idErrorMsg\" />\n</template>",
      editorPlaceholder: "<!-- 請在 computed 中檢驗 idNumber，並將錯誤字串綁定到 FieldInput 元件的 error-text 上 -->\n<script setup>\nimport { ref, computed } from 'vue';\nconst idNumber = ref('');\nconst idRegex = /^[A-Z][12]\\d{8}$/;\n\n// 請完成此計算屬性\nconst idErrorMsg = computed(() => {\n  \n});\n</script>\n\n<template>\n  <!-- 請建立一個 FieldInput，標籤設為『身分證字號』，並進行雙向綁定與錯誤綁定 -->\n  \n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/idErrorMsg\s*=\s*computed/.test(rawCode)) {
          errors.push("請宣告 idErrorMsg 計算屬性");
        }
        if (!/idRegex\.test\b/.test(rawCode) && !/\.test\(\s*idNumber\.value\s*\)/.test(rawCode)) {
          errors.push("請在 computed 中使用 idRegex.test(idNumber.value) 進行校驗");
        }
        if (rawCode.includes('身分證格式錯誤') === false) {
          errors.push("當檢驗失敗時，必須回傳錯誤字串『身分證格式錯誤』");
        }
        const input = parsed.find(b => b.tagName === 'FieldInput');
        if (!input) {
          errors.push("請加入一個 <FieldInput> 元件");
        } else {
          if (input.attrs.label !== '身分證字號') errors.push("FieldInput 的 label 屬性必須設為『身分證字號』");
          if (!input.attrs['error-text'] && !input.attrs.errorText) {
            errors.push("請將 FieldInput 的 error-text 屬性綁定為 idErrorMsg（例如：:error-text=\"idErrorMsg\"）");
          }
        }
        return errors;
      }
    },
    spec: {
      title: "身分證格式檢核",
      emitsLabel: "1. 身分證字號規格印章 (點擊展開說明)",
      emitsTitle: "台灣身分證字號規則",
      emitsCode: `// 💡 規則：首字大寫英文 + 第二字性別 1 或 2 + 後面 8 碼數字\nconst idRegex = /^[A-Z][12]\\d{8}$/;`,
      propsLabel: "2. 新手註冊體貼設計：空值處理 (點擊展開說明)",
      propsTitle: "尚未輸入時不顯示錯誤",
      propsCode: `const idErrorMsg = computed(() => {\n  if (!idNumber.value) return ''; // 💡 還沒輸入前不顯示任何紅框！\n  return idRegex.test(idNumber.value) ? '' : '身分證格式錯誤';\n});`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的身分證格式規則解析：</strong>",
          items: [
            "<strong>^[A-Z]</strong>：開頭第一碼必須是代表縣市的大寫英文字母。",
            "<strong>[12]</strong>：第二碼是性別碼，男生為 1，女生為 2，其他數字都不行！",
            "<strong>\\d{8}$</strong>：後面必須緊接著 8 位數字，並且在此結束（總共 10 碼）。"
          ]
        },
        props: {
          desc: "<strong>💡 體貼使用者的空值防呆原則：</strong>",
          items: [
            "<strong>不要嚇跑使用者</strong>：當使用者剛進入網頁、還沒開始打字時，如果整個畫面就亮滿紅框錯誤警報，使用者體驗會非常糟糕！",
            "<strong>空值排除</strong>：我們在 computed 內加上 <code>if (!idNumber.value) return '';</code>。這能保證只有當使用者『開始輸入且輸入錯誤』時，才會顯示錯誤警報，是極佳的網頁設計習慣！"
          ]
        }
      }
    }
  },

  "form-composite": {
    id: "form-composite",
    name: "綜合表單：註冊個人資料表單",
    file: "",
    desc: "綜合挑戰：組合姓名、身分證輸入框與同意核取方塊，並動態判定送出按鈕是否禁用。",
    difficulty: 5,
    preRequisites: ["validation-id"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "註冊系統個人資料頁面。我們通常需要姓名、身分證字號且使用者必須勾選「同意註冊條款」，下一步按鈕才能點擊：",
      code: "const name = ref('');\nconst idNumber = ref('');\nconst agreement = ref(false);\nconst idError = computed(() => ...);\n\n// 綜合表單校驗\nconst isFormInvalid = computed(() => {\n  return !name.value || !idNumber.value || idError.value !== '' || !agreement.value;\n});",
      question: "在 isFormInvalid 計算邏輯中，為什麼要檢查 `idError.value !== ''`？",
      options: [
        { value: "id", desc: "確保身分證字號不但有填寫，而且『格式必須正確』才能放行", isCorrect: true },
        { value: "style", desc: "只是為了樣式好看" },
        { value: "clear", desc: "為了自動清空輸入框" }
      ],
      feedbacks: {
        id: "🎉 答對了！如果身分證格式錯誤（idError 不為空字串），即使使用者填寫了且勾選了同意，表單仍應處於無效狀態，不允許點擊下一步提交！",
        style: "❌ 答錯囉，這是實體資料邏輯的校驗控制，不屬於純 CSS 樣式。",
        clear: "❌ 答錯囉，這裡並沒有進行資料清空的操作。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasName", desc: "包含姓名輸入框（FieldInput，label 設為『姓名』）" },
        { id: "hasId", desc: "包含身分證字號輸入框（FieldInput，label 設為『身分證字號』且綁定 idErrorMsg）" },
        { id: "hasAgreement", desc: "包含同意複選框（Checkbox，label 包含『同意』）" },
        { id: "hasSubmit", desc: "包含提交按鈕（Button，文字包含『提交』且綁定 :disabled=\"isFormInvalid\"）" }
      ],
      solution: "<script setup>\nimport { ref, computed } from 'vue';\nconst name = ref('');\nconst idNumber = ref('');\nconst agreement = ref(false);\nconst idErrorMsg = computed(() => {\n  if (!idNumber.value) return '';\n  return /^[A-Z][12]\\d{8}$/.test(idNumber.value) ? '' : '身分證格式錯誤';\n});\nconst isFormInvalid = computed(() => {\n  return !name.value || !idNumber.value || idErrorMsg.value !== '' || !agreement.value;\n});\n</script>\n<template>\n  <div>\n    <FieldInput label=\"姓名\" v-model=\"name\" />\n    <FieldInput label=\"身分證字號\" v-model=\"idNumber\" :error-text=\"idErrorMsg\" />\n    <Checkbox label=\"我同意註冊契約與隱私權條款\" v-model=\"agreement\" />\n    <Button :disabled=\"isFormInvalid\">提交註冊</Button>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 請完成個人資料表單整合：實作 isFormInvalid 並與 Button 的 disabled 狀態連動 -->\n<script setup>\nimport { ref, computed } from 'vue';\nconst name = ref('');\nconst idNumber = ref('');\nconst agreement = ref(false);\n\nconst idErrorMsg = computed(() => {\n  if (!idNumber.value) return '';\n  return /^[A-Z][12]\\d{8}$/.test(idNumber.value) ? '' : '身分證格式錯誤';\n});\n\n// 請完成此計算屬性：當 name 為空、或 idNumber 為空、或身分證格式錯誤、或 agreement 為 false 時，回傳 true 禁用按鈕\nconst isFormInvalid = computed(() => {\n  \n});\n</script>\n\n<template>\n  <div>\n    <!-- 請在此擺放姓名輸入框、身分證輸入框、同意核取框、提交按鈕，並綁定對應屬性 -->\n    \n  </div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        const inputs = parsed.filter(b => b.tagName === 'FieldInput');
        const check = parsed.find(b => b.tagName === 'Checkbox');
        const btn = parsed.find(b => b.tagName === 'Button');

        if (!inputs.some(i => i.attrs.label === '姓名')) {
          errors.push("找不到 label 屬性為『姓名』的 FieldInput 輸入框");
        }
        if (!inputs.some(i => i.attrs.label === '身分證字號')) {
          errors.push("找不到 label 屬性為『身分證字號』的 FieldInput 輸入框");
        }
        if (!check || !check.attrs.label || !check.attrs.label.includes('同意')) {
          errors.push("找不到 label 包含『同意』字眼的 Checkbox 複選框");
        }
        if (!btn || !btn.content || !btn.content.includes('提交')) {
          errors.push("找不到顯示文字包含『提交』的 Button 元件");
        } else {
          if (!btn.attrs.disabled || btn.attrs.disabled !== 'isFormInvalid') {
            errors.push("提交按鈕的 disabled 屬性必須動態綁定為 isFormInvalid（例如：:disabled=\"isFormInvalid\"）");
          }
        }
        if (!/isFormInvalid\s*=\s*computed/.test(rawCode)) {
          errors.push("請宣告 isFormInvalid 計算屬性");
        }
        if (errors.length === 0) {
          // Check logical operator
          if (!/agreement\.value/.test(rawCode) || !/name\.value/.test(rawCode) || !/idErrorMsg\.value/.test(rawCode)) {
            errors.push("isFormInvalid 內需完整檢查 name.value、idNumber.value、idErrorMsg.value 與 agreement.value 狀態");
          }
        }
        return errors;
      }
    },
    spec: {
      title: "個人資料表單",
      emitsLabel: "1. 註冊審查官綜合檢驗 (點擊展開說明)",
      emitsTitle: "綜合表單校驗邏輯",
      emitsCode: `const isFormInvalid = computed(() => {\n  // 💡 當姓名為空、身分證為空、身分證格式錯、或沒勾選同意時，均回傳 true\n  return !name.value || !idNumber.value || idErrorMsg.value !== '' || !agreement.value;\n});`,
      propsLabel: "2. 安全提交按鈕門鎖 (點擊展開說明)",
      propsTitle: "按鈕禁用狀態綁定",
      propsCode: `<!-- 💡 將按鈕禁用狀態與審查結果 binding -->\n<Button :disabled="isFormInvalid">提交註冊</Button>`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「註冊終極審查官」教學：</strong>",
          items: [
            "<strong>多關卡把關</strong>：當我們要做一個完整的表單時，必須同時檢查姓名（有沒有填）、身分證字號（有沒有填、格式對不對），以及同意契約（有沒有打勾）。",
            "<strong>一票否決權</strong>：<code>isFormInvalid</code> 是個 computed 屬性，只要上述條件有「任何一項」不合格，它就會回傳 <code>true</code>，代表這張表單目前『依然無效』。"
          ]
        },
        props: {
          desc: "<strong>💡 學院端防呆雙重保險：</strong>",
          items: [
            "<strong>物理防呆</strong>：我們把按鈕的 <code>:disabled=\"isFormInvalid\"</code> 綁定起來。只要審查官判定表單無效，使用者連點擊按鈕的機會都沒有（按鈕會呈現灰色禁用狀態），這能把垃圾資料徹底防禦在前端！"
          ]
        }
      }
    }
  },

  // Stage 5: Router & Mock API (3 levels)
  "router-navigation": {
    id: "router-navigation",
    name: "Vue Router 導頁跳轉",
    file: "",
    desc: "使用 useRouter 獲取路由實體，呼叫 router.push 方法跳轉到目標路由路徑。",
    difficulty: 4,
    preRequisites: ["form-composite"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 Vue 3 Composition API 中，若要在 script setup 內執行程式碼跳轉（如點擊後轉導至首頁），我們使用 useRouter：",
      code: "import { useRouter } from 'vue-router';\n\nconst router = useRouter();\n\nfunction goHome() {\n  router.push('/open/aoa/Homepage'); // 轉導到首頁路由\n}",
      question: "若想要在點擊按鈕後，回退到「上一個訪問的頁面」（即瀏覽器上一頁），應該呼叫 router 物件的哪一個方法？",
      options: [
        { value: "router.back()", desc: "router.back() 或 router.go(-1)", isCorrect: true },
        { value: "router.push('/')", desc: "router.push('/')" },
        { value: "router.remove()", desc: "router.remove()" }
      ],
      feedbacks: {
        "router.back()": "🎉 答對了！呼叫 `router.back()` 或 `router.go(-1)` 會利用歷史紀錄回退到上一頁，在實務『返回上一步』的按鈕中非常實用！",
        "router.push('/')": "❌ 不對，這會強制跳轉到根路徑，而不是回退到上一頁歷史紀錄。",
        "router.remove()": "❌ 答錯囉，Vue Router 沒有此方法。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasUseRouter", desc: "呼叫 useRouter() 取得 router 實體" },
        { id: "hasRouterPush", desc: "在 submitForm 中執行 router.push 跳轉至 '/open/aoa/Homepage'" }
      ],
      solution: "<script setup>\nimport { useRouter } from 'vue-router';\nconst router = useRouter();\nfunction submitForm() {\n  router.push('/open/aoa/Homepage');\n}\n</script>\n<template>\n  <Button @click=\"submitForm\">提交註冊資料</Button>\n</template>",
      editorPlaceholder: "<!-- 請取得 router 實體，並在 submitForm 函式中完成跳轉到首頁 '/open/aoa/Homepage' 的功能 -->\n<script setup>\nimport { useRouter } from 'vue-router';\n\n// 請在此獲取 router 並完成 submitForm 邏輯\n\nfunction submitForm() {\n  \n}\n</script>\n\n<template>\n  <Button @click=\"submitForm\">提交註冊資料</Button>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/useRouter\s*\(\s*\)/.test(rawCode)) {
          errors.push("請使用 const router = useRouter() 獲取路由實體");
        }
        if (!/router\.push\s*\(/.test(rawCode)) {
          errors.push("請呼叫 router.push() 方法進行轉導");
        }
        if (!/router\.push\(\s*['"`]\/open\/aoa\/Homepage['"`]\s*\)/.test(rawCode)) {
          errors.push("請跳轉至正確的首頁路徑 '/open/aoa/Homepage'");
        }
        const btn = parsed.find(b => b.tagName === 'Button');
        if (!btn || (!btn.attrs['@click'] && !btn.attrs['v-on:click'] && !btn.attrs.onClick)) {
          errors.push("請確保 <Button> 綁定了點擊事件觸發 submitForm（例如：@click=\"submitForm\"）");
        }
        return errors;
      },
      onPreviewClick: (item, idx, ctx) => {
        if (item.tagName === 'Button') {
          ctx.appendLog("模擬跳轉中... 1.5 秒後將跳轉至首頁...");
          setTimeout(() => {
            ctx.appendLog("成功跳轉至首頁路由：/open/aoa/Homepage (模擬成功)");
            ctx.passed.value = true;
          }, 1500);
        }
      }
    },
    spec: {
      title: "Vue Router 導航",
      emitsLabel: "1. 路由實體與指南針 (點擊展開說明)",
      emitsTitle: "useRouter 與 useRoute 宣告",
      emitsCode: `import { useRouter, useRoute } from 'vue-router';\n\nconst router = useRouter(); // 💡 傳送門指南針（用來跳轉網址）\nconst route = useRoute();   // 💡 放大鏡（用來讀取網址裡的參數）`,
      propsLabel: "2. 頁面傳送術 (點擊展開說明)",
      propsTitle: "router 導航方法",
      propsCode: `// 💡 跳轉到指定路徑\nrouter.push('/open/aoa/Homepage'); \n// 💡 走回頭路：回到上一頁歷史紀錄\nrouter.back();`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「路由傳送門」說明：</strong>",
          items: [
            "<strong>useRouter() 指南針</strong>：回傳路由管理器。你可以呼叫 <code>router.push('/path')</code> 像發動傳送魔法一樣把使用者送到另一個網頁，或者呼叫 <code>router.back()</code> 回到前一頁。",
            "<strong>useRoute() 放大鏡</strong>：回傳當前的路由狀態，就像放大鏡，讓你能查出當前網址上的參數（如 <code>route.query.id</code>）。"
          ]
        },
        props: {
          desc: "<strong>💡 為什麼要用編程式導航（JS 跳轉）？</strong>",
          items: [
            "<strong>靈活度更高</strong>：比起使用 <code>&lt;router-link&gt;</code> 標籤直接寫死跳轉，用 JavaScript 的 <code>router.push</code> 可以在『API 資料確認存妥』或『表單送出成功』後，才執行跳轉指令，這在實際註冊的業務情境中非常重要！"
          ]
        }
      }
    }
  },

  "api-fetch": {
    id: "api-fetch",
    name: "API 非同步資料請求",
    file: "",
    desc: "在 onMounted 生命週期鉤子中，呼叫非同步模擬 API，取得資料並在加載時顯示 Spinner 元件。",
    difficulty: 4,
    preRequisites: ["router-navigation"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在 Vue 3 中，通常在 onMounted 生命週期中發送非同步請求，並利用 isLoading 變數來控制 Spinner 的顯示與隱藏：",
      code: "import { onMounted, ref } from 'vue';\n\nconst isLoading = ref(false);\nconst data = ref([]);\n\nonMounted(async () => {\n  isLoading.value = true;\n  data.value = await fetchApi();\n  isLoading.value = false;\n});",
      question: "在請求發送前後設定 `isLoading.value = true` 與 `false` 的主要原因是什麼？",
      options: [
        { value: "control", desc: "用以在資料載入時，動態渲染 Spinner 載入動畫，載入完成後隱藏，提供良好回饋", isCorrect: true },
        { value: "speed", desc: "可以加快 API 請求的連線速度" },
        { value: "safety", desc: "這是 Vue 安全防禦機制的必備屬性" }
      ],
      feedbacks: {
        "control": "🎉 答對了！藉由 isLoading 控制 Spinner，能在網路延遲時明確告訴使用者『正在處理中』，防止重複提交與空白畫面的焦慮！",
        "speed": "❌ 不對，設定變數並不會影響網路連線或伺服器的響應速度。",
        "safety": "❌ 不對，這純粹是前端 UI/UX 狀態控制的一部分，非安全防禦規定。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasOnMounted", desc: "在 onMounted 鉤子中呼叫模擬的 fetchCurrencyList API" },
        { id: "hasLoadingToggle", desc: "API 請求前後正確切換 isLoading 的 true / false 值" },
        { id: "hasSpinnerAndList", desc: "Template 中包含 Spinner（isLoading為true時顯示）與列表渲染" }
      ],
      solution: "<script setup>\nimport { ref, onMounted } from 'vue';\nconst currencies = ref([]);\nconst isLoading = ref(false);\nfunction fetchCurrencyList() {\n  return new Promise(resolve => {\n    setTimeout(() => resolve(['新台幣 (TWD)', '美元 (USD)', '日圓 (JPY)']), 1000);\n  });\n}\nonMounted(async () => {\n  isLoading.value = true;\n  currencies.value = await fetchCurrencyList();\n  isLoading.value = false;\n});\n</script>\n<template>\n  <div>\n    <Spinner v-if=\"isLoading\" />\n    <ul v-else>\n      <li v-for=\"c in currencies\" :key=\"c\">{{ c }}</li>\n    </ul>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 請在 onMounted 中呼叫 API 載入幣別，並設定 isLoading。在 Template 中控制 Spinner 顯示 -->\n<script setup>\nimport { ref, onMounted } from 'vue';\nconst currencies = ref([]);\nconst isLoading = ref(false);\n\nfunction fetchCurrencyList() {\n  return new Promise(resolve => {\n    setTimeout(() => resolve(['新台幣 (TWD)', '美元 (USD)', '日圓 (JPY)']), 1000);\n  });\n}\n\n// 請在 onMounted 鉤子中完成非同步請求與變數賦值邏輯\n\n</script>\n\n<template>\n  <div>\n    <!-- 請建立一個 Spinner 且當 isLoading 為 true 時顯示 -->\n    \n    <!-- 當載入完成時，用 v-for 渲染 li 顯示幣別名稱 -->\n    <ul>\n      \n    </ul>\n  </div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/onMounted\s*\(/.test(rawCode)) {
          errors.push("請使用 onMounted 生命週期鉤子");
        }
        if (!/fetchCurrencyList\s*\(/.test(rawCode)) {
          errors.push("請在 onMounted 中呼叫 fetchCurrencyList()");
        }
        if (!/isLoading\.value\s*=\s*true/.test(rawCode)) {
          errors.push("在 API 請求發送前，應將 isLoading.value 設為 true");
        }
        if (!/isLoading\.value\s*=\s*false/.test(rawCode)) {
          errors.push("在 API 請求完成後，應將 isLoading.value 設為 false");
        }
        if (!/currencies\.value\s*=/.test(rawCode)) {
          errors.push("請將 API 回傳的陣列賦值給 currencies.value");
        }
        const spinner = parsed.find(b => b.tagName === 'Spinner');
        if (!spinner) {
          errors.push("Template 中必須包含 <Spinner> 載入指示器元件");
        }
        return errors;
      },
      onPreviewClick: (item, idx, ctx) => {
        ctx.isLoading.value = true;
        ctx.appendLog("API 請求發送中 (模擬)...");
        setTimeout(() => {
          ctx.currencies.value = ['新台幣 (TWD)', '美元 (USD)', '日圓 (JPY)'];
          ctx.isLoading.value = false;
          ctx.appendLog("API 載入成功，已渲染 3 筆幣別選單項目！(模擬成功)");
          ctx.passed.value = true;
        }, 1500);
      }
    },
    spec: {
      title: "API 非同步載入",
      emitsLabel: "1. 進入網頁與外送出餐 (點擊展開說明)",
      emitsTitle: "onMounted 生命週期",
      emitsCode: `import { onMounted } from 'vue';\n\nonMounted(async () => {\n  // 1. 設為載入中（開始轉圈圈）\n  isLoading.value = true;\n  // 2. await 等待外送員把 API 資料送達\n  list.value = await getListApi();\n  // 3. 設為載入完成（關閉圈圈）\n  isLoading.value = false;\n});`,
      propsLabel: "2. 等待期間的轉圈圈動畫 (點擊展開說明)",
      propsTitle: "Template 載入反饋",
      propsCode: `<template>\n  <!-- 💡 提示：載入中顯示 Spinner，載入完顯示列表 -->\n  <Spinner v-if="isLoading" />\n  <ul v-else v-for="item in list" :key="item.id">\n    <li>{{ item.name }}</li>\n  </ul>\n</template>`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「API 外送服務」：</strong>",
          items: [
            "<strong>onMounted (抵達網頁)</strong>：這是生命週期鉤子，當網頁剛被建好時，這個鉤子會自動執行裡面的代碼，非常適合用來發送網路請求取得第一手資料。",
            "<strong>async / await (等待外送)</strong>：從後台伺服器拿資料需要時間（非同步）。我們加上 <code>await</code> 就像告訴程式：『在這裡等外送員把餐點（資料）送來再往下執行』，讓非同步代碼寫起來非常直觀！"
          ]
        },
        props: {
          desc: "<strong>💡 給使用者良好的等待反饋：</strong>",
          items: [
            "<strong>轉圈圈動畫 (Spinner)</strong>：網路連線有快有慢。在資料還沒送達前（<code>isLoading</code> 為 true），顯示 <code>Spinner</code> 元件，能讓使用者知道『網頁正在處理中』，防止因畫面一片空白而重複點擊或焦慮關掉網頁！"
          ]
        }
      }
    }
  },

  "api-error-handle": {
    id: "api-error-handle",
    name: "API 錯誤異常與斷網處理",
    file: "",
    desc: "使用 try-catch 結構捕捉非同步 API 異常，若失敗則彈出 Dialog 顯示錯誤訊息。",
    difficulty: 5,
    preRequisites: ["api-fetch"],
    phase1: {
      title: "第一階段：閱讀規格並答題",
      desc: "在處理 API 串接時，隨時可能遇到伺服器 500 錯誤或網路中斷。我們使用 try-catch 區塊來妥善捕捉異常：",
      code: "async function loadData() {\n  try {\n    const res = await fetchUserData();\n  } catch (error) {\n    // 捕捉錯誤並彈出警告\n    apiError.value = error.message;\n    showErrorDialog.value = true;\n  }\n}",
      question: "當 API 連線失敗拋出 Error 進入 `catch (error)` 區塊時，我們應該如何將錯誤顯示給使用者？",
      options: [
        { value: "dialog", desc: "將錯誤文字賦予響應式狀態，並將 Dialog 元件設為 visible 展示給用戶", isCorrect: true },
        { value: "ignore", desc: "完全忽略它，反正用戶看空白頁面就會知道斷網了" },
        { value: "reload", desc: "在 catch 中無限制自動重新整理網頁" }
      ],
      feedbacks: {
        "dialog": "🎉 答對了！捕獲錯誤後彈出錯誤對話框（Dialog），並詳細告知『網路連線異常，代碼: 500』，是保障註冊系統可用性的黃金通則！",
        "ignore": "❌ 答錯囉，這會讓使用者無所適從，體驗極差。",
        "reload": "❌ 答錯囉，這會造成網頁無窮迴圈重新整理，伺服器負載崩潰。"
      }
    },
    phase2: {
      title: "第二階段：實戰挑戰",
      rules: [
        { id: "hasTryCatch", desc: "在 loadData 函數中使用 try-catch 結構包裹 fetchUserData() 呼叫" },
        { id: "hasCatchAction", desc: "當 catch 捕獲錯誤時，將 showErrorDialog 設為 true 並將 error.message 寫入 apiErrorText" },
        { id: "hasDialogShow", desc: "Template 中包含 Dialog 元件，且其 visible 屬性綁定為 showErrorDialog" }
      ],
      solution: "<script setup>\nimport { ref } from 'vue';\nconst showErrorDialog = ref(false);\nconst apiErrorText = ref('');\nfunction fetchUserData() {\n  return new Promise((_, reject) => reject(new Error('連線超時，代碼: 500')));\n}\nasync function loadData() {\n  try {\n    await fetchUserData();\n  } catch (e) {\n    apiErrorText.value = e.message;\n    showErrorDialog.value = true;\n  }\n}\n</script>\n<template>\n  <div>\n    <Button @click=\"loadData\">重新載入資料</Button>\n    <Dialog title=\"系統錯誤\" :visible=\"showErrorDialog\">\n      <div>{{ apiErrorText }}</div>\n    </Dialog>\n  </div>\n</template>",
      editorPlaceholder: "<!-- 請在 loadData 中實作 try-catch，捕獲錯誤時將訊息放入 apiErrorText 並將 Dialog 設為 visible -->\n<script setup>\nimport { ref } from 'vue';\nconst showErrorDialog = ref(false);\nconst apiErrorText = ref('');\n\nfunction fetchUserData() {\n  return new Promise((_, reject) => reject(new Error('連線超時，代碼: 500')));\n}\n\nasync function loadData() {\n  // 請在此實作 try-catch 邏輯\n  \n}\n</script>\n\n<template>\n  <div>\n    <Button @click=\"loadData\">重新載入資料</Button>\n    \n    <!-- 請在此建立一個 Dialog，標頭為『系統錯誤』，將 visible 屬性綁定為 showErrorDialog -->\n    \n  </div>\n</template>",
      validator: (parsed, rawCode) => {
        const errors = [];
        if (!/try\s*\{/.test(rawCode) || !/catch\s*\(/.test(rawCode)) {
          errors.push("請使用 try-catch 結構進行錯誤捕獲");
        }
        if (!/showErrorDialog\.value\s*=\s*true/.test(rawCode)) {
          errors.push("在 catch 區塊中，應將 showErrorDialog.value 設為 true 以彈出對話框");
        }
        if (!/apiErrorText\.value\s*=/.test(rawCode)) {
          errors.push("在 catch 區塊中，應將捕獲的錯誤訊息（例如 e.message）賦值給 apiErrorText.value");
        }
        const dialog = parsed.find(b => b.tagName === 'Dialog');
        if (!dialog) {
          errors.push("Template 中必須包含 <Dialog> 彈出視窗元件");
        } else {
          if (dialog.attrs.title !== '系統錯誤') errors.push("Dialog 的 title 屬性必須設為『系統錯誤』");
          if (!dialog.attrs.visible && !dialog.attrs[':visible']) {
            errors.push("請將 Dialog 的 visible 屬性綁定為 showErrorDialog（例如：:visible=\"showErrorDialog\"）");
          }
        }
        return errors;
      },
      onPreviewClick: (item, idx, ctx) => {
        if (item.tagName === 'Button') {
          ctx.appendLog("重新載入資料中，API 發送中 (模擬)...");
          setTimeout(() => {
            ctx.apiErrorText.value = "模擬伺服器連線超時，代碼: 500";
            ctx.showErrorDialog.value = true;
            ctx.appendLog("API 發生異常！已捕獲錯誤並顯示系統 Dialog！(模擬成功)");
            ctx.passed.value = true;
          }, 1000);
        }
      }
    },
    spec: {
      title: "API 異常處理",
      emitsLabel: "1. try-catch 意外防撞氣囊 (點擊展開說明)",
      emitsTitle: "try-catch 意外防撞氣囊",
      emitsCode: `async function apiCall() {\n  try {\n    // 💡 嘗試執行正常 API 連線\n    const data = await getApi();\n  } catch (error) {\n    // 💡 萬一斷網或當機，會立刻彈到這裡，避免網頁壞掉\n    showError(error.message); \n  }\n}`,
      propsLabel: "2. 錯誤訊息彈跳視窗 (點擊展開說明)",
      propsTitle: "系統錯誤 Dialog 規格",
      propsCode: `<Dialog\n  title="系統錯誤"\n  :visible="showErrorDialog"\n  @close="showErrorDialog = false"\n>\n  <div>{{ errorText }}</div>\n</Dialog>`,
      sections: {
        emits: {
          desc: "<strong>💡 網頁菜鳥的「程式意外保險」：</strong>",
          items: [
            "<strong>什麼是 try-catch？</strong>：它就像是寫程式時的「防撞安全氣囊」或「意外保險」。",
            "<strong>氣囊作動原理</strong>：我們把 API 連線寫在 <code>try</code> 區塊裡。萬一使用者此時斷網，或是後台伺服器突然當機，JavaScript 會拋出異常，此時氣囊會立刻爆開、直接跳進 <code>catch</code> 區塊執行錯誤安撫，絕對不會讓整張網頁當機死鎖！"
          ]
        },
        props: {
          desc: "<strong>💡 錯誤對話框 (Dialog) 的體貼提醒：</strong>",
          items: [
            "<strong>錯誤告知</strong>：當進入 <code>catch</code> 區塊時，我們把 showErrorDialog 設為 <code>true</code>，跳出客製化錯誤彈窗，告訴用戶『網路好像有問題喔，代碼 500』，並提供關閉/重試按鈕，這才是專業金融系統必備的異常處理規範！"
          ]
        }
      }
    }
  }
};

// 扁平化的 challenges 陣列，供首頁學習地圖使用
export const challengesList = [
  // Stage 1 (8 challenges)
  {
    id: "vue-sfc-structure",
    name: "Vue 網頁構造大拆解",
    desc: "認識 Vue 單一檔案元件的骨架，理解大腦（邏輯 script）與身體（外觀 template）的分工與雙向連動。",
    icon: "🏗️",
    level: 1,
    preRequisites: []
  },
  {
    id: "js-variables-string",
    name: "JS 常數與字串宣告",
    desc: "學習使用 const 關鍵字宣告唯讀常數，掌握字串資料類型與引號包裹規則。",
    icon: "🔤",
    level: 1,
    preRequisites: ["vue-sfc-structure"]
  },
  {
    id: "js-variables-number",
    name: "JS 變數與數字宣告",
    desc: "學習使用 let 關鍵字宣告可變變數，掌握數值資料類型與不加引號規則。",
    icon: "🔢",
    level: 1,
    preRequisites: ["js-variables-string"]
  },
  {
    id: "js-variables-reassign",
    name: "JS 變數重新賦值",
    desc: "學習修改已宣告的變數，並理解為何在重新賦值時「不能重複寫宣告關鍵字」的防呆規則。",
    icon: "✏️",
    level: 1,
    preRequisites: ["js-variables-number"]
  },
  {
    id: "ref-reactive",
    name: "Ref & Reactive 響應式基礎",
    desc: "學習 Vue 3 響應式變數宣告，了解 ref 與 reactive 在 JS 與模板中的解包運作機制。",
    icon: "⚡",
    level: 1,
    preRequisites: ["js-variables-reassign"]
  },
  {
    id: "computed-basic",
    name: "Computed 屬性基礎",
    desc: "基於現有狀態計算衍生值，熟練帶有快取優勢的 computed 宣告方法。",
    icon: "🧮",
    level: 1,
    preRequisites: ["ref-reactive"]
  },
  {
    id: "computed-filter",
    name: "Computed 搜尋與過濾",
    desc: "實作使用者輸入關鍵字時，動態過濾名單清單的實務核心心法。",
    icon: "🔍",
    level: 1,
    preRequisites: ["computed-basic"]
  },
  {
    id: "computed-validation",
    name: "Computed 表單啟用狀態",
    desc: "使用 computed 即時校驗欄位狀態，用以動態控制表單下一步按鈕的啟用與禁用。",
    icon: "🔒",
    level: 1,
    preRequisites: ["computed-filter"]
  },

  // Stage 2 (4 challenges)
  {
    id: "directive-v-show",
    name: "v-show 顯示切換",
    desc: "熟練 display: none 的樣式級顯示切換，用於彈窗或錯誤提示的開關。",
    icon: "👁️",
    level: 2,
    preRequisites: ["computed-validation"]
  },
  {
    id: "directive-v-if",
    name: "v-if 條件渲染",
    desc: "學習節點銷毀級的條件渲染，並熟練與 v-else 搭配實作分支版面切換。",
    icon: "⛓️",
    level: 2,
    preRequisites: ["directive-v-show"]
  },
  {
    id: "directive-v-for",
    name: "v-for 列表渲染",
    desc: "走訪陣列動態生成標籤列表，掌握 :key 唯一識別碼的綁定限制與效能優勢。",
    icon: "🔁",
    level: 2,
    preRequisites: ["directive-v-if"]
  },
  {
    id: "directive-composite",
    name: "綜合指令挑戰：待辦清單",
    desc: "融合 v-model、v-for 與點擊事件，獨立實作具備新增、顯示清單功能的輕量元件。",
    icon: "📋",
    level: 2,
    preRequisites: ["directive-v-for"]
  },

  // Stage 3 (5 challenges)
  {
    id: "component-button",
    name: "Button 元件的使用",
    desc: "學習專案共用按鈕的 outlined 外框與 disabled 禁用狀態傳值，並了解內建防重複點擊防抖。",
    icon: "🖱️",
    level: 3,
    preRequisites: ["directive-composite"]
  },
  {
    id: "component-progress",
    name: "ProgressBar 進度條",
    desc: "學習進度百分比 percent 控制與 label 傳值，呈現非同步載入進度百分比樣式。",
    icon: "⏳",
    level: 3,
    preRequisites: ["component-button"]
  },
  {
    id: "component-checkbox",
    name: "Checkbox 複選框",
    desc: "掌握複選核取方塊的 v-model 雙向綁定與 disabled 狀態，常用於契約同意勾選。",
    icon: "☑️",
    level: 3,
    preRequisites: ["component-progress"]
  },
  {
    id: "component-radio",
    name: "RadioButton 單選按鈕",
    desc: "熟練單選鈕 value 與 modelValue 傳遞，多個按鈕綁定同個狀態實作互斥單選。",
    icon: "🔘",
    level: 3,
    preRequisites: ["component-checkbox"]
  },
  {
    id: "component-input",
    name: "FieldInput 輸入框元件",
    desc: "單行輸入框 label 與 placeholder 控制，支援 show-clear 清除按鈕與 error-text 亮紅框警告。",
    icon: "✏️",
    level: 3,
    preRequisites: ["component-radio"]
  },

  // Stage 4 (3 challenges)
  {
    id: "validation-regex",
    name: "正規表示式欄位檢核",
    desc: "利用 RegExp 檢核 Email 格式，當不符時在 FieldInput 上亮起 error-text 紅框警告。",
    icon: "📧",
    level: 4,
    preRequisites: ["component-input"]
  },
  {
    id: "validation-id",
    name: "身份證字號檢核邏輯",
    desc: "模擬註冊檢核，對身分證 10 碼格式（英文字母 + 1/2 性別碼）進行計算與錯誤提示攔截。",
    icon: "🪪",
    level: 4,
    preRequisites: ["validation-regex"]
  },
  {
    id: "form-composite",
    name: "綜合表單：註冊個人資料表單",
    desc: "拼湊姓名、身分證字號與同意契約，於資料有誤或未同意時自動停用提交按鈕。",
    icon: "💼",
    level: 4,
    preRequisites: ["validation-id"]
  },

  // Stage 5 (3 challenges)
  {
    id: "router-navigation",
    name: "Vue Router 導頁跳轉",
    desc: "使用 useRouter 進行編程式頁面導航，完成表單提交後安全跳轉至註冊首頁路徑。",
    icon: "🗺️",
    level: 5,
    preRequisites: ["form-composite"]
  },
  {
    id: "api-fetch",
    name: "API 非同步資料請求",
    desc: "於 onMounted 鉤子呼叫 API，資料載入時呈現 Spinner 載入動畫，完成後用 v-for 列表呈現。",
    icon: "🔄",
    level: 5,
    preRequisites: ["router-navigation"]
  },
  {
    id: "api-error-handle",
    name: "API 錯誤異常與斷網處理",
    desc: "實作 try-catch 結構捕捉非同步 API 錯誤，在斷網或 API 噴 500 錯誤時自動彈出 Dialog 系統錯誤對話視窗。",
    icon: "⚠️",
    level: 5,
    preRequisites: ["api-fetch"]
  }
];

// 5 大學習階段的定義
export const levelsList = [
  { num: 1, title: "Stage 1: Vue 3 核心響應式語法", subtitle: "學習 ref、reactive 與 computed 計算屬性的基礎與實戰（難度：⭐）" },
  { num: 2, title: "Stage 2: 常用 Vue 指令控制", subtitle: "熟練 v-show、v-if、v-for 及列表增刪過濾（難度：⭐⭐）" },
  { num: 3, title: "Stage 3: 專案共用元件與傳值", subtitle: "深入了解 Props/Emits，學會使用專案中的 Button、ProgressBar、Checkbox 等元件（難度：⭐⭐⭐）" },
  { num: 4, title: "Stage 4: 表單驗證與條件防呆", subtitle: "實作 Email、身份證字號等複雜正規表示式檢核與按鈕動態連動（難度：⭐⭐⭐⭐）" },
  { num: 5, title: "Stage 5: 路由跳轉與 API 非同步連線", subtitle: "掌握用 useRouter 進行導頁、API 異步載入與 try-catch 異常處理（難度：⭐⭐⭐⭐⭐）" }
];
