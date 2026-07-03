module.exports = {
  root: true,
  env: {
    node: true,
    "vue/setup-compiler-macros": true,
  },
  globals: {
    defineProps: "readonly",
    defineEmits: "readonly",
    defineExpose: "readonly",
    defineModel: "readonly",
  },
  extends: ["plugin:vue/vue3-essential", "eslint:recommended"],
  parserOptions: {
    ecmaVersion: 2020,
  },
  rules: {
    // 你可以在這裡添加自定義規則
    "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
    "no-debugger": process.env.NODE_ENV === "production" ? "warn" : "off",
    "vue/multi-word-component-names": "off",
    // 'no-undef': 'off',
    // 'no-unused-vars': 'off',
    // 'no-mixed-spaces-and-tabs': 'off', // 關閉 `no-mixed-spaces-and-tabs` 規則
  },
};
// background-image: url('../assets/images/public/dot-active.svg'); /* 替換為你的圖片路徑 */
