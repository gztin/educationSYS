export default [
  {
    // 身分驗證
    path: "/other/marketingNotifications",
    name: "MarketingNotifications",
    component: () => import("@/components/login/LoginTypePage.vue"),
    meta: { hasSidebar: true, ignoreTimeout: true },
    props: true,
  },
  {
    // 使用個人網路銀行登入
    path: "/other/marketingNotifications/ebank",
    name: "MarketingNotifications_EbankLogin",
    component: () =>
      import("@/views/other/marketingNotifications/EbankLogin.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    // 使用元大帳號登入
    path: "/other/marketingNotifications/account",
    name: "MarketingNotifications_AccountLogin",
    component: () =>
      import("@/views/other/marketingNotifications/AccountLogin.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    // 使用元大信用卡登入
    path: "/other/marketingNotifications/creditCard",
    name: "MarketingNotifications_CreditCardLogin",
    component: () =>
      import("@/views/other/marketingNotifications/CreditCardLogin.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    // 使用晶片金融卡登入
    path: "/other/marketingNotifications/debitCard",
    name: "MarketingNotifications_DebitCardLogin",
    component: () =>
      import("@/views/other/marketingNotifications/DebitCardLogin.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    // 手機驗證(登入：元大帳號登入/元大信用卡登入)
    path: "/other/marketingNotifications/loginOtp",
    name: "MarketingNotifications_LoginOtp",
    component: () =>
      import("@/views/other/marketingNotifications/LoginOtp.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
    },
  },
  {
    // 行銷推廣服務通知設定
    path: "/other/marketingNotifications/setting",
    name: "MarketingNotifications_Setting",
    component: () => import("@/views/other/marketingNotifications/Setting.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
    },
  },
  {
    // 手機驗證(設定)
    path: "/other/marketingNotifications/settingOtp",
    name: "MarketingNotifications_SettingOtp",
    component: () =>
      import("@/views/other/marketingNotifications/SettingOtp.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
    },
  },
  {
    // 申請結果
    path: "/other/marketingNotifications/result",
    name: "MarketingNotifications_Result",
    component: () => import("@/views/other/marketingNotifications/Result.vue"),
    meta: {
      hasSidebar: false,
      isStepperVisible: false,
      currentStep: 3,
    },
  },
];
