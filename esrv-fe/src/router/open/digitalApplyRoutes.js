export default [
  {
    path: "/open/aoa/digitalApply/step0",
    name: "ProductSelection",
    component: () =>
      import("@/views/open/aoa/digitalApply/step0/ProductSelection.vue"),
    meta: { hasSidebar: true, ignoreTimeout: true },
  },
  {
    path: "/open/aoa/digitalApply/step1",
    name: "VerificationView",
    component: () =>
      import("@/views/open/aoa/digitalApply/step1/VerificationView.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 },
    // redirect: { name: "OtpGroup" }, // 讓 /step1 預設去 otp 群組
    // 第一層 children：分群
    children: [
      // —— OTP 群組 —— //
      {
        path: "otp",
        name: "OtpGroup",
        component: () =>
          import("@/views/open/aoa/digitalApply/step1/OTP/OtpGroupView.vue"),
        // redirect: { name: "PhoneVerification" }, // 預設顯示 phone
        children: [
          {
            path: "phone",
            name: "PhoneVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/OTP/PhoneVerification.vue"
              ),
            meta: { group: "otp" },
          },
          {
            path: "email",
            name: "EmailVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/OTP/EmailVerification.vue"
              ),
            meta: { group: "otp" },

            beforeEnter: () => {
              const {
                useUserVerificationStore,
              } = require("@/stores/open/aoa/digitalApply/userVerificationStore");
              const store = useUserVerificationStore();

              if (!store.custInfo.phoneOtpId) {
                // 沒有 phoneOtpId → 打回 phone
                return { name: "PhoneVerification" };
              }

              return true;
            },
          },
        ],
      },

      // —— Financial 群組 —— //
      {
        path: "financial",
        name: "FinancialGroup",
        component: () =>
          import(
            "@/views/open/aoa/digitalApply/step1/Financial/FinancialGroupView.vue"
          ),
        // redirect: { name: "FinancialMethodSelect" },
        meta: { group: "financial" },
        children: [
          {
            path: "select",
            name: "FinancialMethodSelect",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/Financial/FinancialMethodSelect.vue"
              ),
            meta: { title: "選擇金融驗證方式" },
          },

          {
            path: "bank-account",
            name: "BankAccountVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/Financial/BankAccountVerification.vue"
              ),
            meta: { title: "銀行帳戶" },
          },
          {
            path: "credit-card",
            name: "CreditCardVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/Financial/CreditCardVerification.vue"
              ),
            meta: { title: "信用卡" },
          },
          {
            path: "nid",
            name: "NIDVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/Financial/NIDVerification.vue"
              ),
            meta: { title: "自然人憑證+銀行帳戶" },
          },
          {
            path: "debit",
            name: "DebitVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/Financial/DebitVerification.vue"
              ),
            meta: { title: "本行金融卡" },
          },
          {
            path: "fast-id",
            name: "FastIDVerification",
            component: () =>
              import(
                "@/views/open/aoa/digitalApply/step1/Financial/FastID/FastIDVerificationView.vue"
              ),
            meta: { title: "他行 Fast-ID" },
          },
        ],
      },
    ],
  },
  {
    path: "/open/aoa/digitalApply/step2",
    name: "EKYCVerification",
    component: () =>
      import("@/views/open/aoa/digitalApply/step2/EKYCVerification.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
      requiresAuth: true,
    },
    children: [
      {
        path: "desktop",
        name: "EKYCDesktopView",
        component: () =>
          import("@/views/open/aoa/digitalApply/step2/EKYCDesktop.vue"),
      },
      {
        path: "mobile",
        name: "EKYCMobileView",
        component: () =>
          import("@/views/open/aoa/digitalApply/step2/EKYCMobile.vue"),
      },
      {
        path: "faceMeComeBack",
        name: "FaceMeComeBackView",
        component: () =>
          import("@/views/open/aoa/digitalApply/step2/FaceMeComeBack.vue"),
        meta: {
          requiresAuth: false,
        },
      },
    ],
  },
  {
    path: "/open/aoa/digitalApply/step3",
    name: "InfoFormView",
    component: () =>
      import("@/views/open/aoa/digitalApply/step3/InfoFormView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 3,
      requiresAuth: true,
    },
    children: [
      {
        path: "basicInfo",
        name: "BasicInfoForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/BasicInfoForm.vue"),
      },
      {
        path: "contactInfo",
        name: "ContactInfoForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/ContactInfoForm.vue"),
      },
      {
        path: "occupationInfo",
        name: "OccupationInfoForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/OccupationInfoForm.vue"),
      },
      {
        path: "accountPurpose",
        name: "AccountPurposeForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/AccountPurposeForm.vue"),
      },
      {
        path: "serviceFunction",
        name: "ServiceFunctionForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/ServiceFunctionForm.vue"),
      },
      {
        path: "accountConfirm",
        name: "AccountConfirm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/AccountConfirm.vue"),
      },
      {
        path: "legalRepresentative",
        name: "LegalRepresentativeForm",
        component: () =>
          import(
            "@/views/open/aoa/digitalApply/step3/LegalRepresentativeForm.vue"
          ),
      },
      {
        path: "termsAgreement",
        name: "TermsAgreementForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step3/TermsAgreementForm.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/digitalApply/step4",
    name: "KycView",
    component: () => import("@/views/open/aoa/digitalApply/step4/KycView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 3,
      requiresAuth: true,
    },
    children: [
      {
        path: "kyc",
        name: "KycForm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step4/KycForm.vue"),
      },
      {
        path: "kycConfirm",
        name: "KycConfirm",
        component: () =>
          import("@/views/open/aoa/digitalApply/step4/KycConfirm.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/digitalApply/accountResult",
    name: "AccountResult",
    component: () =>
      import("@/views/open/aoa/digitalApply/step5/AccountResult.vue"),
    meta: {
      hasSidebar: false,
      isStepperVisible: false,
      currentStep: 3,
      requiresAuth: true,
    },
  },
];
