import { isArray, isString } from "./helperUtils";

export function useStorage() {
  const setStorage = (key, value) => {
    window.localStorage.setItem(key, value.toString());
  };

  const getStorage = (key) => window.localStorage.getItem(key) || "";

  const deleteStorage = (key) => window.localStorage.removeItem(key);

  const setSession = (key, value) => {
    if (value) {
      window.sessionStorage.setItem(key, value.toString());
    }
  };

  const getSession = (key) => window.sessionStorage.getItem(key) || "";

  const deleteSession = (key) => {
    if (isString(key)) {
      window.sessionStorage.removeItem(key);
    }

    if (isArray(key))
      key.forEach((keyName) => {
        window.sessionStorage.removeItem(keyName);
      });
  };

  const clearSession = () => window.sessionStorage.clear();

  return {
    setStorage,
    getStorage,
    deleteStorage,
    setSession,
    getSession,
    deleteSession,
    clearSession,
  };
}
