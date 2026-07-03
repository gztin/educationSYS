import { reactive } from "vue";
import { isString, isObject } from "@/utils/helperUtils";

/**
 * 取路由參數
 * @returns {object}
 */
export function useSearchParams() {
  const hash = window.location.hash || "";
  const index = hash.indexOf("?");
  const queryString = index > 0 ? hash.slice(index) : "";
  const searchParams = new URLSearchParams(queryString);
  const entries = searchParams.entries();
  const historyParams = history.state?.params ?? {};
  const _temp = {};
  const state = reactive({});

  // query (明碼參數)
  for (const entry of entries) {
    const key = entry[0],
      value = entry[1];
    _temp[key] = value;
  }

  Object.assign(state, _temp);

  // 處理 history api params (隱藏參數)
  if (isString(historyParams)) {
    const params = JSON.parse(historyParams);
    if (isObject(params)) {
      Object.assign(state, params);
    }
  }

  if (isObject(historyParams)) {
    Object.assign(state, historyParams);
  }

  return state;
}
