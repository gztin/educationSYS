export default [
  {
    // 線上對保首頁
    path: "/apply/crl/onlineComfirm",
    name: "OnlineComfirm",
    component: () =>
      import("@/views/apply/crl/loan/onlineComfirm/OnlineComfirm.vue"),
    meta: { hasSidebar: false }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 線上確認貸款條件
    path: "/apply/crl/onlineComfirm/step1",
    name: "OnlineComfirmReservation",
    component: () =>
      import(
        "@/views/apply/crl/loan/onlineComfirm/OnlineComfirmReservation.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "線上確認貸款條件" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 手機驗證
    path: "/apply/crl/onlineComfirm/step2",
    name: "OnlineComfirmPhoneOTP",
    component: () =>
      import("@/views/apply/crl/loan/onlineComfirm/OnlineComfirmPhoneOTP.vue"),
    meta: { hasSidebar: true, mainTitle: "手機驗證(對保)" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 手機驗證(使用他行帳戶進行手機驗證)
    path: "/apply/crl/onlineComfirm/otpStep1",
    name: "OnlineComfirmOtherPhoneOTP1",
    component: () =>
      import(
        "@/views/apply/crl/loan/onlineComfirm/OnlineComfirmOtherPhoneOTP1.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "手機驗證(對保他行)" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 手機驗證(使用他行帳戶進行手機驗證)
    path: "/apply/crl/onlineComfirm/otpStep2",
    name: "OnlineComfirmOtherPhoneOTP2",
    component: () =>
      import(
        "@/views/apply/crl/loan/onlineComfirm/OnlineComfirmOtherPhoneOTP2.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "手機驗證(對保他行)" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 請確認你的資料
    path: "/apply/crl/onlineComfirm/step3",
    name: "OnlineComfirmLoanTerms",
    component: () =>
      import("@/views/apply/crl/loan/onlineComfirm/OnlineComfirmLoanTerms.vue"),
    meta: { hasSidebar: true, mainTitle: "請確認您的貸款條件(對保)" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 對保結果
    path: "/apply/crl/onlineComfirm/step4",
    name: "OnlineComfirmResult",
    component: () =>
      import("@/views/apply/crl/loan/onlineComfirm/OnlineComfirmResult.vue"),
    meta: { hasSidebar: false, mainTitle: "申請結果(對保)" }, // 在 Home 路由中添加 hasSidebar 属性
  },
];
