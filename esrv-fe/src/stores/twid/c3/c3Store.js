import { defineStore } from "pinia";
import { ref, watch } from "vue";

export const useC3Store = defineStore("twid_c3", () => {
  // DO應用組合 (CERT || JWS)
  const doAction = ref(sessionStorage.getItem("doAction") || null);
  // C3UUID
  const c3Uuid = ref(sessionStorage.getItem("C3UUID") || null);

  // QueryClientCert Redirect URL
  const queryRedirectUrl = ref("/#/apply/c3/queryRedirect");
  // DO Redirect URL
  const doRedirectUrl = ref("/c3/doRedirect");

  /* TWID API 固定參數 */
  const businessNo = ref("8651731504");
  const apiVersion = ref("1.0");
  const hashKeyNo = ref("4");
  const caType = ref("8");
  const hashKey = ref("YuantaForJCICJWS");

  const setDoAction = (type) => {
    doAction.value = type;
    sessionStorage.setItem("doAction", type);
  };
  const resetDoAction = () => {
    doAction.value = null;
    sessionStorage.removeItem("doAction");
  };

  const setC3Uuid = (newC3Uuid) => {
    c3Uuid.value = newC3Uuid;
    sessionStorage.setItem("C3UUID", newC3Uuid);
  };
  const resetC3Uuid = () => {
    c3Uuid.value = null;
    sessionStorage.removeItem("C3UUID");
  };

  // 監聽變更時自動存入 sessionStorage
  watch(doAction, (newAction) => {
    sessionStorage.setItem("doAction", newAction);
  });
  watch(c3Uuid, (newC3Uuid) => {
    sessionStorage.setItem("C3UUID", newC3Uuid);
  });

  const resetAllC3Data = () => {
    setC3Uuid();
    resetDoAction();
  };

  return {
    businessNo,
    apiVersion,
    hashKeyNo,
    caType,
    hashKey,
    queryRedirectUrl,
    doRedirectUrl,
    doAction,
    setDoAction,
    resetDoAction,
    c3Uuid,
    setC3Uuid,
    resetC3Uuid,
    resetAllC3Data,
  };
});
