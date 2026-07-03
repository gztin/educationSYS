import esvcApi from "@/apis/esrv.js";
import { useUserInfoStore as useCreditLoanApplyUserInfoStore } from "@/stores/apply/crl/creditLoanApply/userInfoStore";
import { useUserInfoStore as useOnlineComfirmUserInfoStore } from "@/stores/apply/crl/onlineComfirm/userInfoStore";

const actionLogUtils = {
  /** 頁面 action log 紀錄 */
  pageLog: (to) => {
    const SIDPREFIX = {
      // 對應後端設定
      esrv: "esrv",
      icb: "icb",
      faceMe: "faceM",
      genki: "genki",
    };
    let sidPrefix = "page"; // 未設定頁面預設 sid 前綴
    let custId = "";
    let actionPath = to?.fullPath;
    let data = "enter the page";
    // 依不同流程, 設定 sid 前綴與 custId 參數
    if ((to?.fullPath + "").startsWith("/apply/crl/creditLoanApply")) {
      sidPrefix = SIDPREFIX.genki;
      custId = useCreditLoanApplyUserInfoStore()?.personalData?.personalId;
    }
    if ((to?.fullPath + "").startsWith("/apply/crl/onlineComfirm")) {
      sidPrefix = SIDPREFIX.genki;
      custId = useOnlineComfirmUserInfoStore()?.personalData?.personalId;
    }
    // 紀錄 action log
    let apiRq = { sidPrefix, custId, actionPath, data };
    esvcApi.actionLog(apiRq);
  },
};

export default actionLogUtils;
