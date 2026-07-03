export default [
  {
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)",
    name: "CreditLoanApply",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/CreditLoanApply.vue"),
    meta: { hasSidebar: true }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 元氣循環貸線上申請
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step1",
    name: "CreditLoanApply_Reservation",
    component: () =>
      import(
        "@/views/apply/crl/loan/creditLoanApply/CreditLoanApplyReservation.vue"
      ),
    meta: {
      hasSidebar: true,
      ignoreTimeout: true,
    }, // 在 Home 路由中添加 hasSidebar 属性
    beforeEnter: (to) => {
      const titleMap = {
        creditLoanApply: "元氣循環貸線上申請",
        creditInstallmentApply: "元氣馬上貸線上申請",
      };
      to.meta.mainTitle = titleMap[to.params.product];
    },
  },
  {
    // 手機驗證
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step2",
    name: "CreditLoanApply_PhoneOTP",
    component: () =>
      import(
        "@/views/apply/crl/loan/creditLoanApply/CreditLoanApplyPhoneOTP.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "手機驗證" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 手機驗證(使用他行帳戶進行手機驗證)
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/otpStep1",
    name: "CreditLoanApply_OtherPhoneOTP1",
    component: () =>
      import(
        "@/views/apply/crl/loan/creditLoanApply/CreditLoanApplyOtherPhoneOTP1.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "手機驗證(他行)" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 手機驗證(使用他行帳戶進行手機驗證)
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/otpStep2",
    name: "CreditLoanApply_OtherPhoneOTP2",
    component: () =>
      import(
        "@/views/apply/crl/loan/creditLoanApply/CreditLoanApplyOtherPhoneOTP2.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "手機驗證" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // Email驗證
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step3",
    name: "CreditLoanApply_EmailOTP",
    component: () =>
      import(
        "@/views/apply/crl/loan/creditLoanApply/CreditLoanApplyEmailOTP.vue"
      ),
    meta: { hasSidebar: true, mainTitle: "Email驗證" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 服務條款
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step4",
    name: "CreditLoanApply_AgreeToTheTerms",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/AgreeToTheTerms.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "服務條款",
      isStepperVisible: true,
      currentStep: 1,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請項目
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step5",
    name: "CreditLoanApply_DataInput1",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/DataInput1.vue"),

    meta: {
      hasSidebar: true,
      mainTitle: "申請項目",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },

  {
    // 財力證明
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/C3step1",
    name: "CreditLoanApply_C3DataInput1",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/C3DataInput1.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "財力證明",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請/使用金融憑證
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/C3step2",
    name: "CreditLoanApply_C3DataInput2",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/C3DataInput2.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "使用金融憑證1",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請/使用金融憑證
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/C3step3",
    name: "CreditLoanApply_C3DataInput3",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/C3DataInput3.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "使用金融憑證2",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請/使用金融憑證
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/C3step4",
    name: "CreditLoanApply_C3DataInput4",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/C3DataInput4.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "使用金融憑證3",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請/使用金融憑證
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/C3step5",
    name: "CreditLoanApply_C3DataInput5",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/C3DataInput5.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "使用金融憑證4",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 掃描你的證件
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/qrcode",
    name: "CreditLoanApply_Qrcode",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/Qrcode.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "掃描你的證件",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 掃描你的證件
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/ekyc",
    name: "CreditLoanApply_Ekyc",
    component: () => import("@/views/apply/crl/loan/creditLoanApply/Ekyc.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "eKYC核身驗證",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // FaceMe返回頁面
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step6",
    name: "CreditLoanApply_FaceMeComeBack",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/FaceMeComeBack.vue"),
    meta: { hasSidebar: false, mainTitle: "FaceMe返回頁面" }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 證件瀏覽頁
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/browseIdCard",
    name: "CreditLoanApply_BrowseIdCardPage",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/BrowseIdCardPage.vue"),
    meta: { hasSidebar: true }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 個人資料
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step7",
    name: "CreditLoanApply_DataInput2",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/DataInput2.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "個人資料",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 職業及收入資料
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step8",
    name: "CreditLoanApply_DataInput3",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/DataInput3.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "職業及收入資料",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請項目
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step8-1",
    name: "CreditLoanApply_DataInput6",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/DataInput6.vue"),

    meta: {
      hasSidebar: true,
      mainTitle: "申請項目",
      isStepperVisible: true,
      currentStep: 2,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 請確認您的資料
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step9",
    name: "CreditLoanApply_DataInput4",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/DataInput4.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "請確認您的資料",
      isStepperVisible: true,
      currentStep: 3,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 關懷提問事項
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step10",
    name: "CreditLoanApply_DataInput5",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/DataInput5.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "關懷提問事項",
      isStepperVisible: true,
      currentStep: 3,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 您即將完成申請
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step11",
    name: "CreditLoanApply_Preview",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/Preview.vue"),
    meta: {
      hasSidebar: true,
      mainTitle: "您即將完成申請",
      isStepperVisible: true,
      currentStep: 4,
    }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    // 申請結果
    path: "/apply/crl/:product(creditLoanApply|creditInstallmentApply)/step12",
    name: "CreditLoanApply_Result",
    component: () =>
      import("@/views/apply/crl/loan/creditLoanApply/Result.vue"),
    meta: { hasSidebar: false, mainTitle: "申請結果" }, // 在 Home 路由中添加 hasSidebar 属性
  },
];
