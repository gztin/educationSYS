export default [
  {
    path: "/campaign/discountmember",
    name: "Discountmember",
    component: () => import("@/components/login/LoginTypePage.vue"),
    meta: { hasSidebar: true, ignoreTimeout: true },
    props: true,
  },
  {
    path: "/campaign/discountmember/ebank",
    name: "Discountmember_EbankLogin",
    component: () =>
      import("@/views/campaign/discountmember/DiscountmemberEbankLogin.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
    // children: [
    //   {
    //     path: "desktop",
    //     name: "EKYCDesktopView",
    //     component: () =>
    //       import("@/views/open/aoa/digitalApply/step2/EKYCDesktop.vue"),
    //   },
    // ],
  },
  {
    path: "/campaign/discountmember/account",
    name: "Discountmember_AccountLogin",
    component: () =>
      import("@/views/campaign/discountmember/DiscountmemberAccountLogin.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    path: "/campaign/discountmember/creditCard",
    name: "Discountmember_CreditCardLogin",
    component: () =>
      import(
        "@/views/campaign/discountmember/DiscountmemberCreditCardLogin.vue"
      ),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    path: "/campaign/discountmember/debitCard",
    name: "Discountmember_DebitCardLogin",
    component: () =>
      import(
        "@/views/campaign/discountmember/DiscountmemberDebitCardLogin.vue"
      ),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      ignoreTimeout: true,
    },
  },
  {
    path: "/campaign/discountmember/otp",
    name: "Discountmember_Otp",
    component: () =>
      import("@/views/campaign/discountmember/DiscountmemberOtp.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
    },
  },
  {
    path: "/campaign/discountmember/agreementTerms",
    name: "AgreementTerms",
    component: () =>
      import("@/views/campaign/discountmember/AgreementTerms.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
    },
  },

  {
    path: "/campaign/discountmember/result",
    name: "Discountmember_Result",
    component: () =>
      import("@/views/campaign/discountmember/DiscountmemberResult.vue"),
    meta: {
      hasSidebar: false,
      isStepperVisible: false,
      currentStep: 3,
      // requiresAuth: true,
    },
  },
];
