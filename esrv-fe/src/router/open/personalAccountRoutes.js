export default [
  {
    path: "/open/aoa/preOpenAccountPersonal/step0",
    name: "VerificationView_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step0/VerificationView.vue"),
    meta: { hasSidebar: true, isStepperVisible: false, currentStep: 1 },
    children: [
      {
        path: "accountReservation",
        name: "AccountReservation_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step0/AccountReservation.vue"
          ),
      },
      {
        path: "phone",
        name: "PhoneVerification_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step0/AccountPhoneOTP.vue"),
      },
      {
        path: "email",
        name: "EmailVerification_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step0/AccountEmailOTP.vue"),
      },
      {
        path: "accountType",
        name: "AccountType_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step0/AccountType.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenAccountPersonal/step1",
    name: "EKYCVerification_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step1/EKYCVerification.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      requiresAuth: true,
    },
    children: [
      {
        path: "desktop",
        name: "EKYCDesktopView_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step1/EKYCDesktop.vue"),
      },
      {
        path: "mobile",
        name: "EKYCMobileView_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step1/EKYCMobile.vue"),
      },
      {
        path: "faceMeComeBack",
        name: "FaceMeComeBackView_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step1/FaceMeComeBack.vue"),
        meta: {
          requiresAuth: false,
        },
      },
    ],
  },
  {
    path: "/open/aoa/preOpenAccountPersonal/step2",
    name: "InfoFormView_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step2/InfoFormView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
    },
    children: [
  
      {
        path: "basicInfo",
        name: "BasicInfoForm_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step2/DataInput_1.vue"),
      },
      {
        path: "contactInfo",
        name: "ContactInfoForm_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step2/DataInput_2.vue"),
      },
      {
        path: "agentInfo",
        name: "AgentInfoForm_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step2/DataInput_3.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenAccountPersonal/step3",
    name: "PurposeFormView_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step3/PurposeFormView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 3,
    },
    children: [
      {
        path: "accountPurpose",
        name: "AccountPurposeForm_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step3/DataInput_4.vue"),
      },
      {
        path: "accountConfirm",
        name: "AccountConfirm_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step3/DataInput_5.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenAccountPersonal/step4",
    name: "ServiceView_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step4/ServiceView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 4,
    },
    children: [
      {
        path: "serviceInfo",
        name: "ServiceInfoForm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step4/ServiceActivation_1.vue"
          ),
      },
      {
        path: "networkBank",
        name: "NetworkBankForm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step4/ServiceActivation_2.vue"
          ),
      },
      {
        path: "designatedAccount",
        name: "DesignatedAccountForm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step4/ServiceActivation_3.vue"
          ),
      },
      {
        path: "serviceConfirm",
        name: "ServiceConfirm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step4/ServiceActivation_4.vue"
          ),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenAccountPersonal/step5",
    name: "CreditCardView_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step5/CreditCardView.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 5,
    },
    children: [
      {
        path: "creditCardInfo",
        name: "CreditCardInfoForm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step5/ApplyCreditCard_1.vue"
          ),
      },
      {
        path: "autoInstallmentSetting",
        name: "AutoInstallmentSetting_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step5/AutoInstallmentSetting.vue"
          ),
      },
      {
        path: "applyCreditCard",
        name: "ApplyCreditCardForm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step5/ApplyCreditCard_2.vue"
          ),
      },
      {
        path: "creditCardConfirm",
        name: "CreditCardConfirm_personal",
        component: () =>
          import(
            "@/views/open/aoa/personalAccount/step5/ApplyCreditCard_3.vue"
          ),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenAccountPersonal/step6",
    name: "BookView_personal",
    component: () =>
      import("@/views/open/aoa/personalAccount/step6/BookView.vue"),
    children: [
      {
        path: "bookBank",
        name: "BookBankForm_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step6/BookBank.vue"), 
          meta: {
            hasSidebar: true,
            isStepperVisible: true,
            currentStep: 6,
          }
      },
      {
        path: "bookResult",
        name: "BookBankResult_personal",
        component: () =>
          import("@/views/open/aoa/personalAccount/step6/BookBankResult.vue"), 
          meta: {
            hasSidebar: false,
            isStepperVisible: false,
            currentStep: 6,
          }
      },
    ],
  },
];
