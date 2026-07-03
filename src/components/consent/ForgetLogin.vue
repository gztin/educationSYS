<template>
  <div class="inner-card-body">
    <div class="content">
      <div>
        一、
        若您已在本行開戶並啟用網路銀行但已忘記使用者代號/密碼，請持本行晶片金融卡於Super
        ATM進行網銀使用者代號/密碼重置；也可至中信銀行ATM進行身分核驗後，透過本行行動銀行重新設定網銀使用者代號/密碼；或本人攜帶身分證、
        原留印鑑親洽各營業單位重新申請。
      </div>
      <div>
        二、若您為信用卡卡友，請重新<a
          href="https://ebank.education.example.com/nib/tx/onlineApplyCreditCard"
          >申請加入網路銀行</a
        >。
      </div>
      <div>
        三、若您僅為本行信託客戶且使用線上申請網路銀行服務，請重新<a
          href="https://ebank.education.example.com/nib/tx/onlineApplyTrustee"
          >申請加入網路銀行</a
        >。
      </div>
      <div>
        四、若您的網路銀行密碼於申請後逾一個月未啟用（即未使用密碼函密碼登入網銀並變更密碼者），則需本人攜帶身分證、原留印鑑親洽各營業單位重新申請網路銀行密碼。
      </div>
    </div>
  </div>
</template>

<script setup></script>

<style scoped>
.inner-card-body {
  margin: 0px 32px;
  padding: 16px; /* 左右32px的内边距 */
  flex: 1;
}
.inner-card-body .content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.inner-card-body .content > div {
  font-weight: normal;
  margin: 0px;
  line-height: 24px;
}
</style>
