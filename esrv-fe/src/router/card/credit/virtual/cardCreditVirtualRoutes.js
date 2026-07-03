export default [
  {
    path: "/card/credit/virtual/step0",
    name: "ServiceSelection_virtual",
    component: () => import("@/views/card/credit/virtual/step0/ServiceSelection.vue"),
    meta: { hasSidebar: true, ignoreTimeout: true },
  },
  {
    path: "/card/credit/virtual/step1",
    name: "VerificationView_virtual",
    component: () => import("@/views/card/credit/virtual/step1/VerificationView.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 },
    // redirect: { name: "OtpGroup" }, // 讓 /step1 預設去 otp 群組
    // 第一層 children：分群
    children: [
      // —— OTP 群組 —— //
      {
        path: "otp",
        name: "OtpGroup_virtual",
        component: () => import("@/views/card/credit/virtual/step1/OTP/OtpGroupView.vue"),
        // redirect: { name: "PhoneVerification" }, // 預設顯示 phone
        children: [
          {
            path: "phone",
            name: "PhoneVerification_virtual",
            component: () => import("@/views/card/credit/virtual/step1/OTP/PhoneVerification.vue"),
            meta: { group: "otp" },
          },
          {
            path: "email",
            name: "EmailVerification_virtual",
            component: () => import("@/views/card/credit/virtual/step1/OTP/EmailVerification.vue"),
            meta: { group: "otp" },
          },
          {
            path: "verificationCode",
            name: "VerificationCode_virtual",
            component: () => import("@/views/card/credit/virtual/step1/OTP/VerificationCode.vue"),
            meta: { group: "otp" },
          },
        ],
      },
    ],
  },
  {
    path: "/card/credit/virtual/step2",
    name: "InfoFormView_virtual",
    component: () => import("@/views/card/credit/virtual/step2/InfoFormView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
      requiresAuth: true,
    },
    children: [
      {
        path: "activateCard",
        name: "ActivateCard_virtual",
        component: () => import("@/views/card/credit/virtual/step2/components/ActivateCard.vue"),
      },
      {
        path: "verificationType",
        name: "VerificationType_virtual",
        component: () => import("@/views/card/credit/virtual/step2/components/VerificationType.vue"),
      },
    ],
  },
  {
    path: "/card/credit/virtual/step3/virtualResult",
    name: "VirtualResult_virtual",
    component: () => import("@/views/card/credit/virtual/step3/VirtualResult.vue"),
    meta: {
      hasSidebar: false,
      isStepperVisible: false,
      currentStep: 3,
      requiresAuth: true,
    },
  },
];
