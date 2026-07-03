import { h, render } from "vue";

/**
 * Deep copy and extend object
 * @param  {...any} args (boolean, obj1, [...obj])
 * @returns
 */
export function deepExtend(...args) {
  let extended = {},
    deep = false,
    length = args.length,
    i = 0;

  // check if a deep merge
  if ("boolean" === typeof args[0]) {
    deep = args[0];
    i += 1;
  }

  // merge the object into the extended object
  const merge = (obj) => {
    for (let prop in obj) {
      if (Object.prototype.hasOwnProperty.call(obj, prop)) {
        extended[prop] =
          deep && isObject(obj[prop])
            ? deepExtend(true, extended[prop], obj[prop])
            : obj[prop];
      }
    }
  };

  // loop through each object and execute a merge
  for (; i < length; i++) {
    let obj = args[i];
    merge(obj);
  }

  return extended;
}

/**
 * Find matched key path in Object
 * @param {Object} obj Target Object
 * @param {string} field Key path(with comma)
 * @returns {*}
 */
export function findObject(obj, field) {
  if (field && isObject(obj)) {
    let jo = obj;
    if (isString(field)) {
      let str = field.split(/\./g);
      for (let i of str) {
        if (Object.prototype.hasOwnProperty.call(jo, i)) {
          jo = jo[i];
        }
      }
    }
    return jo;
  }
}

/**
 * 異體字
 * @param {string} value
 * @returns {string}
 */
export function addressWordTransfer(value) {
  return isString(value) ? value.replace(/[台]+/gi, "臺") : value;
}

/**
 * Check variable has defined and not null
 * @param  {...any} args
 * @returns {Boolean}
 */
export function isset(...args) {
  let result = true;
  for (let obj of args) {
    result =
      result &&
      ("undefined" !== typeof obj ||
        Object.prototype.toString.call(obj) !== "[object Undefined]") &&
      null !== obj;
  }
  return result;
}

/**
 * Check variable is HTMLElement or not
 * @param  {...any} args
 * @returns
 */
export function isDOM(...args) {
  let result = true;
  for (let obj of args) {
    result = result && obj instanceof HTMLElement;
  }
  return result;
}

/**
 * Check variable is string or not
 * @param  {...any} args
 * @returns
 */
export function isString(...args) {
  let result = true;
  for (let obj of args) {
    result =
      result &&
      ("string" === typeof obj ||
        Object.prototype.toString.call(obj) === "[object String]");
  }
  return result;
}

/**
 * Check variable is number or not
 * @param  {...any} args
 * @returns
 */
export function isNumeric(...args) {
  let result = true;
  for (let obj of args) {
    result = result && /^[0-9]+/.test(obj);
  }
  return result;
}

/**
 * Check variable is boolean or not
 * @param  {...any} args
 * @returns
 */
export function isBoolean(...args) {
  let result = true;
  for (let obj of args) {
    result =
      result &&
      ("boolean" === typeof obj ||
        Object.prototype.toString.call(obj) === "[object Boolean]");
  }
  return result;
}

/**
 * Check variable is Array or not
 * @param  {...any} args
 * @returns
 */
export function isArray(...args) {
  let result = true;
  for (let obj of args) {
    result =
      result &&
      (obj instanceof Array ||
        Array.isArray(obj) ||
        Object.prototype.toString.call(obj) === "[object Array]");
  }
  return result;
}

/**
 * Check variable is Object or not
 * @param  {...any} args
 * @returns
 */
export function isObject(...args) {
  let result = true;
  for (let obj of args) {
    result =
      result &&
      "object" === typeof obj &&
      Object.prototype.toString.call(obj) === "[object Object]" &&
      null !== obj;
  }
  return result;
}

/**
 * Check variable is function or not
 * @param  {...any} args
 * @returns
 */
export function isFunction(...args) {
  let result = true;
  for (let obj of args) {
    result =
      result &&
      ("function" === typeof obj ||
        Object.prototype.toString.call(obj) === "[object Function]");
  }
  return result;
}

/**
 * Check a single value is empty.
 * - undefined, null => empty
 * - string => empty if trim() length === 0
 * - array => empty if length === 0
 * - object => empty if Object.keys().length === 0
 * - Map/Set => empty if size === 0
 * - number => empty if NaN
 * - others => not empty
 */
export function isEmpty(value) {
  if (value == null) return true; // catches undefined and null

  // String: treat whitespace-only as empty
  if (typeof value === "string") return value.trim().length === 0;

  // Number: treat NaN as empty
  if (typeof value === "number") return Number.isNaN(value);

  // Array
  if (Array.isArray(value)) return value.length === 0;

  // Map / Set
  if (value instanceof Map || value instanceof Set) return value.size === 0;

  // Plain Object
  if (typeof value === "object") return Object.keys(value).length === 0;

  // For boolean, function, symbol, bigint, date, etc. -> not empty
  return false;
}

/**
 * remove vNode
 */
export function removeElement(el) {
  if (typeof el.remove !== "undefined") {
    el.remove();
  } else {
    el.parentNode?.removeChild(el);
  }
}

/**
 * dynamic create component
 * @param {*} component
 * @param {*} props
 * @param {*} parentContainer
 * @param {*} slots
 * @returns
 */
export function createComponent(component, props, parentContainer, slots = {}) {
  const vNode = h(component, props, slots);
  const container = document.createElement("div");
  container.classList.add("loader-container");
  parentContainer.appendChild(container);
  render(vNode, container);
  return vNode.component;
}

/**
 * 更新錯誤訊息
 * @param {Object} instance
 * @returns instance
 */
export function validateExecuter(instance) {
  // eslint-disable-next-line no-extra-boolean-cast
  if (!instance?.validator) return instance;

  let validateResult = true;

  if (isFunction(instance.validator)) {
    validateResult = instance.validator();
  }

  if (isArray(instance.validator)) {
    for (let i = 0; i < instance.validator.length; i++) {
      if (isFunction(instance.validator[i])) {
        const rule = instance.validator[i]();
        // 遇到第一個錯誤訊息就返回結果
        if (rule !== true) {
          validateResult = rule;
          break;
        }
      }
    }
  }

  if (validateResult === true) {
    instance.type = "default";
    instance.message = "";
    instance.valid = true;
  } else {
    instance.type = "error";
    instance.message = validateResult;
    instance.valid = false;
  }

  return instance;
}

// export const validateInputs = (errors) => {
//   Object.keys(errors).forEach((keyName) => {
//     updateError(errors, keyName);
//   });

//   const isValid = Object.keys(errors).every(
//     (field) => errors[field].valid === true
//   );

//   return isValid;
// };

export const validateInputs = (errors) => {
  const allValids = [];

  Object.entries(errors).forEach(([keyName, value]) => {
    // 1. 如果是陣列：視為一組一組的欄位 group
    if (Array.isArray(value)) {
      value.forEach((group) => {
        if (!group || typeof group !== "object") return;

        const groupId = group.id;

        Object.keys(group).forEach((fieldKey) => {
          if (fieldKey === "id") return; // id 只是識別用，不是欄位

          // 呼叫通用版 updateError
          updateError(errors, keyName, {
            groupId,
            fieldName: fieldKey,
          });

          // 更新後再讀 valid
          const current = errors[keyName].find((g) => g.id === groupId)?.[
            fieldKey
          ];

          if (current && typeof current.valid === "boolean") {
            allValids.push(current.valid);
          }
        });
      });
      return;
    }

    // 2. 一般物件欄位 (birthday、memo …)
    if (value && typeof value === "object") {
      updateError(errors, keyName);
      if (typeof value.valid === "boolean") {
        allValids.push(value.valid);
      }
    }
  });

  // 如果都沒欄位，預設 true；有欄位就看是不是全部 true
  return allValids.length === 0 ? true : allValids.every(Boolean);
};
export const updateError = (errors, keyName, options = {}) => {
  const { groupId, fieldName } = options;
  let target;

  // 一般欄位
  if (!groupId) {
    target = errors[keyName];
  } else {
    // 動態 group 欄位（例如 errors.memoGroups 裡面）
    const list = errors[keyName]; // e.g. errors.memoGroups
    const group = Array.isArray(list)
      ? list.find((g) => g.id === groupId)
      : null;
    target = group?.[fieldName];
  }

  if (target) {
    const validated = validateExecuter(target);
    target.type = validated.type;
    target.message = validated.message;
    target.valid = validated.valid;
  }
};

// 更新錯誤訊息
// export const updateError = (errors, keyName) => {
//   const target = errors[keyName];

//   if (target) {
//     const validateResult = validateExecuter(target);
//     target.type = validateResult.type;
//     target.message = validateResult.message;
//     target.valid = validateResult.valid;
//   }
// };

export const scrollToFirstError = () => {
  const firstErrorEl = document.querySelector(".has-error-message");
  if (firstErrorEl) {
    firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }
};

// 清除表單所有Error
export const clearErrors = (errors) => {
  Object.keys(errors).forEach((keyName) => {
    clearError(errors, keyName);
  });
};

// 清除Error回到起始狀態
export const clearError = (errors, keyName) => {
  const target = errors[keyName];

  if (target) {
    target.type = "default";
    target.message = "";
    target.valid = true;
  }
};
