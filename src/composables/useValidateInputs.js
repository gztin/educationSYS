import { reactive } from "vue";

export function useValidateInputs(form, rules) {
  if (typeof form !== "object" || !form) {
    return;
  }

  if (typeof rules !== "object" || !Object.keys(rules).length || !rules) {
    return;
  }

  const rawErrors = reactive({});
  /** 補齊錯誤物件規格 */
  Object.keys(rules).forEach((field) => {
    if (!(field in form)) {
      form[field] = "";
    }
    rawErrors[field] = {
      type: "default",
      message: "",
      blurred: false,
    };
  });

  const errors = new Proxy(rawErrors, {
    get(target, prop) {
      // 取得內建屬性或 Symbol
      if (typeof prop === "symbol" || prop in target) {
        return target[prop];
      }
      // 動態建立 default object error
      target[prop] = { type: "default", message: "", blurred: false };
      return target[prop];
    },
  });

  /** 驗證單一欄位 */
  function validateField(field, when = "blur") {
    const state = errors[field];
    if (!state) return;

    state.type = "default";
    state.message = "";

    for (const rule of rules[field]) {
      if (rule.trigger.includes(when) && !rule.validator(form[field])) {
        state.type = "error";
        state.message = rule.message;
        break;
      }
    }
  }

  /** blur 時呼叫 */
  function blurField(field) {
    const state = errors[field];
    if (!state) return;

    state.blurred = true;
    validateField(field, "blur");
  }

  /** 下一步時呼叫 */
  function validateForm() {
    for (const field of Object.keys(rules)) {
      validateField(field, "nextStep");
    }
    return Object.values(errors).every((item) => item.type !== "error");
  }

  return {
    errors,
    blurField,
    validateForm,
  };
}
