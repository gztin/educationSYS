import api from "@/apis/request.js";

const apptService = {
  // otp 頁-查頁面所需資料
  otpGetMobile(data) {
    return api.post("/appt/otpGetMobile", data);
  },

  // otp 頁-儲存頁面資料
  mobileRecordTime(data) {
    return api.post("/appt/mobileRecordTime", data);
  },

  // email 頁-查頁面所需資料
  otpGetEmail(data) {
    return api.post("/appt/otpGetEmail", data);
  },

  // email 頁-儲存頁面資料
  emailRecordTime(data) {
    return api.post("/appt/emailRecordTime", data);
  },

  // eKyc 頁-查頁面所需資料
  eKycVerify(data) {
    return api.post("/appt/eKycVerify", data);
  },

  // eKyc 頁-儲存頁面資料
  eKycVerifyNext(data) {
    return api.post("/appt/eKycVerifyNext", data);
  },

  // 薪轉預約入口頁
  sEntrance(data) {
    return api.post("/appt/sEntrance", data);
  },

  // 薪轉預約入口頁-儲存
  sEntranceNext(data) {
    return api.post("/appt/sEntranceNext", data);
  },

  // 薪轉申辦項目頁
  sApplyProject(data) {
    return api.post("/appt/sApplyProject", data);
  },

  // 薪轉申辦項目頁-儲存
  sApplyProjectNext(data) {
    return api.post("/appt/sApplyProjectNext", data);
  },

  // 薪轉申辦項目頁-重新填寫
  sApplyProjectReset(data) {
    return api.post("/appt/sApplyProjectReset", data);
  },

  // 薪轉-資料填寫頁-step2：個人資料
  sInfoPersonal(data) {
    return api.post("/appt/sInfoPersonal", data);
  },

  // 薪轉-資料填寫頁-step2：個人資料-儲存
  sInfoPersonalNext(data) {
    return api.post("/appt/sInfoPersonalNext", data);
  },

  // 薪轉-資料填寫頁-step3：通訊資料
  sInfoContact(data) {
    return api.post("/appt/sInfoContact", data);
  },

  // 薪轉-資料填寫頁-step3：通訊資料-儲存
  sInfoContactNext(data) {
    return api.post("/appt/sInfoContactNext", data);
  },

  // 薪轉-資料填寫頁-step5：開戶目的
  sInfoPurpose(data) {
    return api.post("/appt/sInfoPurpose", data);
  },

  // 薪轉-資料填寫頁-step5：開戶目的-儲存
  sInfoPurposeNext(data) {
    return api.post("/appt/sInfoPurposeNext", data);
  },

  // 薪轉-資料確認頁-step99：資料填寫確認
  sInfoConfirm(data) {
    return api.post("/appt/sInfoConfirm", data);
  },

  // 薪轉-服務開通頁-step6：服務功能
  sActService(data) {
    return api.post("/appt/sActService", data);
  },

  // 薪轉-服務開通頁-step6：服務功能-儲存
  sActServiceNext(data) {
    return api.post("/appt/sActServiceNext", data);
  },

  // 薪轉-服務開通頁-step7：網路銀行
  sActOnlineBank(data) {
    return api.post("/appt/sActOnlineBank", data);
  },

  // 薪轉-服務開通頁-step7：網路銀行-儲存
  sActOnlineBankNext(data) {
    return api.post("/appt/sActOnlineBankNext", data);
  },

  // 薪轉-服務開通頁-step8：約定轉入帳號
  sActTransferAcct(data) {
    return api.post("/appt/sActTransferAcct", data);
  },

  // 薪轉-服務開通頁-step8：約定轉入帳號-儲存
  sActTransferAcctNext(data) {
    return api.post("/appt/sActTransferAcctNext", data);
  },

  // 薪轉-申辦信用卡頁-step9：選擇卡片
  sCardChoose(data) {
    return api.post("/appt/sCardChoose", data);
  },

  // 薪轉-申辦信用卡頁-step9：選擇卡片-儲存
  sCardChooseNext(data) {
    return api.post("/appt/sCardChooseNext", data);
  },

  // 薪轉-資料確認頁-step98：服務資料確認
  sActConfirm(data) {
    return api.post("/appt/sActConfirm", data);
  },

  // 薪轉-申辦信用卡頁-step10：自動分期設定
  sCardAutoInst(data) {
    return api.post("/appt/sCardAutoInst", data);
  },

  // 薪轉-申辦信用卡頁-step10：自動分期設定-儲存
  sCardAutoInstNext(data) {
    return api.post("/appt/sCardAutoInstNext", data);
  },

  // 薪轉-申辦信用卡頁-step11：申辦資訊
  sCardApplyInfo(data) {
    return api.post("/appt/sCardApplyInfo", data);
  },

  // 薪轉-申辦信用卡頁-step11：申辦資訊-儲存
  sCardApplyInfoNext(data) {
    return api.post("/appt/snCardApplyInfoNext", data);
  },

  // 薪轉-資料確認頁-step97：信用卡資料
  sCardConfirm(data) {
    return api.post("/appt/sCardConfirm", data);
  },

  // 薪轉-資料確認頁-step97：信用卡資料確認
  sCardConfirmNext(data) {
    return api.post("/appt/sCardConfirmNext", data);
  },

  // 薪轉-預約結果頁-step50
  sResult(data) {
    return api.post("/appt/sResult", data);
  },

  // 一般預約入口頁-儲存
  nEntranceNext(data) {
    return api.post("/appt/nEntranceNext", data);
  },

  // 一般申辦項目頁
  nApplyProject(data) {
    return api.post("/appt/nApplyProject", data);
  },

  // 一般申辦項目頁-儲存
  nApplyProjectNext(data) {
    return api.post("/appt/nApplyProjectNext", data);
  },

  // 一般申辦項目頁-重新填寫
  nApplyProjectReset(data) {
    return api.post("/appt/nApplyProjectReset", data);
  },

  // 一般-資料填寫頁-step2：個人資料
  nInfoPersonal(data) {
    return api.post("/appt/nInfoPersonal", data);
  },

  // 一般-資料填寫頁-step2：個人資料-儲存
  nInfoPersonalNext(data) {
    return api.post("/appt/nInfoPersonalNext", data);
  },

  // 一般-資料填寫頁-step3：通訊資料
  nInfoContact(data) {
    return api.post("/appt/nInfoContact", data);
  },

  // 一般-資料填寫頁-step3：通訊資料-儲存
  nInfoContactNext(data) {
    return api.post("/appt/nInfoContactNext", data);
  },

  // 一般-資料填寫頁-step5：開戶目的
  nInfoPurpose(data) {
    return api.post("/appt/nInfoPurpose", data);
  },

  // 一般-資料填寫頁-step5：開戶目的-儲存
  nInfoPurposeNext(data) {
    return api.post("/appt/nInfoPurposeNext", data);
  },

  // 一般-資料確認頁-step99：資料填寫確認
  nInfoConfirm(data) {
    return api.post("/appt/nInfoConfirm", data);
  },

  // 一般-服務開通頁-step6：服務功能
  nActService(data) {
    return api.post("/appt/nActService", data);
  },

  // 一般-服務開通頁-step6：服務功能-儲存
  nActServiceNext(data) {
    return api.post("/appt/nActServiceNext", data);
  },

  // 一般-服務開通頁-step7：網路銀行
  nActOnlineBank(data) {
    return api.post("/appt/nActOnlineBank", data);
  },

  // 一般-服務開通頁-step7：網路銀行-儲存
  nActOnlineBankNext(data) {
    return api.post("/appt/nActOnlineBankNext", data);
  },

  // 一般-服務開通頁-step8：約定轉入帳號
  nActTransferAcct(data) {
    return api.post("/appt/nActTransferAcct", data);
  },

  // 一般-服務開通頁-step8：約定轉入帳號-儲存
  nActTransferAcctNext(data) {
    return api.post("/appt/nActTransferAcctNext", data);
  },

  // 一般-資料確認頁-step98：服務資料確認
  nActConfirm(data) {
    return api.post("/appt/nActConfirm", data);
  },

  // 一般-申辦信用卡頁-step9：選擇卡片
  nCardChoose(data) {
    return api.post("/appt/nCardChoose", data);
  },

  // 一般-申辦信用卡頁-step9：選擇卡片-儲存
  nCardChooseNext(data) {
    return api.post("/appt/nCardChooseNext", data);
  },

  // 一般-申辦信用卡頁-step10：自動分期設定
  nCardAutoInst(data) {
    return api.post("/appt/nCardAutoInst", data);
  },

  // 一般-申辦信用卡頁-step10：自動分期設定-儲存
  nCardAutoInstNext(data) {
    return api.post("/appt/nCardAutoInstNext", data);
  },

  // 一般-申辦信用卡頁-step11：申辦資訊
  nCardApplyInfo(data) {
    return api.post("/appt/nCardApplyInfo", data);
  },

  // 一般-申辦信用卡頁-step11：申辦資訊-儲存
  nCardApplyInfoNext(data) {
    return api.post("/appt/nCardApplyInfoNext", data);
  },

  // 一般-資料確認頁-step97：信用卡資料
  nCardConfirm(data) {
    return api.post("/appt/nCardConfirm", data);
  },

  // 一般-資料確認頁-step97：信用卡資料確認
  nCardConfirmNext(data) {
    return api.post("/appt/nCardConfirmNext", data);
  },

  // 一般-預約分行頁
  nApptBranch(data) {
    return api.post("/appt/nApptBranch", data);
  },

  // 一般-預約分行頁-下一步
  nApptBranchNext(data) {
    return api.post("/appt/nApptBranchNext ", data);
  },

  // 一般-預約結果頁-step50
  nResult(data) {
    return api.post("/appt/nResult", data);
  },
};

export default apptService;
