export default [
  {
    path: "/open/aoa/preOpenSalaryAccount/step0",
    name: "VerificationView_salary",
    component: () =>
      import(
        "@/views/open/aoa/salaryAccount/step0/VerificationView_salary.vue"
      ),
    redirect: (to) => ({
      name: "AccountReservation_salary",
      query: to.query,
    }),
    meta: { hasSidebar: true, isStepperVisible: false, currentStep: 1 },
    children: [
      {
        path: "openingPortal",
        name: "AccountOpeningPortal_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step0/AccountOpeningPortal_salary.vue"
          ),
      },
      {
        path: "accountReservation",
        name: "AccountReservation_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step0/AccountReservation_salary.vue"
          ),
      },
      {
        path: "phone",
        name: "PhoneVerification_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step0/AccountPhoneOTP_salary.vue"
          ),
      },
      {
        path: "email",
        name: "EmailVerification_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step0/AccountEmailOTP_salary.vue"
          ),
      },
      {
        path: "accountType",
        name: "AccountType_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step0/AccountType_salary.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenSalaryAccount/step1",
    name: "EKYCVerification_salary",
    component: () =>
      import("@/views/open/aoa/salaryAccount/step1/EKYCVerification_salary.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 1,
      requiresAuth: true,
    },
    children: [
      {
        path: "desktop",
        name: "EKYCDesktopView_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step1/EKYCDesktop_salary.vue"),
      },
      {
        path: "mobile",
        name: "EKYCMobileView_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step1/EKYCMobile_salary.vue"),
      },
      {
        path: "faceMeComeBack",
        name: "FaceMeComeBackView_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step1/FaceMeComeBack_salary.vue"),
        meta: {
          requiresAuth: false,
        },
      },
    ],
  },
  {
    path: "/open/aoa/preOpenSalaryAccount/step2",
    name: "InfoFormView_salary",
    component: () =>
      import("@/views/open/aoa/salaryAccount/step2/InfoFormView_salary.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 2,
    },
    children: [

      {
        path: "basicInfo",
        name: "BasicInfoForm_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step2/DataInput_1_salary.vue"),
      },
      {
        path: "contactInfo",
        name: "ContactInfoForm_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step2/DataInput_2_salary.vue"),
      },
      {
        path: "agentInfo",
        name: "AgentInfoForm_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step2/DataInput_3_salary.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenSalaryAccount/step3",
    name: "PurposeFormView_salary",
    component: () =>
      import("@/views/open/aoa/salaryAccount/step3/PurposeFormView_salary.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 3,
    },
    children: [
      {
        path: "accountPurpose",
        name: "AccountPurposeForm_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step3/DataInput_4_salary.vue"),
      },
      {
        path: "accountConfirm",
        name: "AccountConfirm_salary",
        component: () =>
          import("@/views/open/aoa/salaryAccount/step3/DataInput_5_salary.vue"),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenSalaryAccount/step4",
    name: "ServiceView_salary",
    component: () =>
      import("@/views/open/aoa/salaryAccount/step4/ServiceView_salary.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 4,
    },
    children: [
      {
        path: "serviceInfo",
        name: "ServiceInfoForm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step4/ServiceActivation_1_salary.vue"
          ),
      },
      {
        path: "networkBank",
        name: "NetworkBankForm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step4/ServiceActivation_2_salary.vue"
          ),
      },
      {
        path: "designatedAccount",
        name: "DesignatedAccountForm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step4/ServiceActivation_3_salary.vue"
          ),
      },
      {
        path: "serviceConfirm",
        name: "ServiceConfirm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step4/ServiceActivation_4_salary.vue"
          ),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenSalaryAccount/step5",
    name: "CreditCardView_salary",
    component: () =>
      import("@/views/open/aoa/salaryAccount/step5/CreditCardView_salary.vue"),
    meta: {
      hasSidebar: true,
      isStepperVisible: true,
      currentStep: 5,
    },
    children: [
      {
        path: "creditCardInfo",
        name: "CreditCardInfoForm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step5/ApplyCreditCard_1_salary.vue"
          ),
      },
      {
        path: "autoInstallmentSetting",
        name: "AutoInstallmentSetting_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step5/AutoInstallmentSetting_salary.vue"
          ),
      },
      {
        path: "applyCreditCard",
        name: "ApplyCreditCardForm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step5/ApplyCreditCard_2_salary.vue"
          ),
      },
      {
        path: "creditCardConfirm",
        name: "CreditCardConfirm_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step5/ApplyCreditCard_3_salary.vue"
          ),
      },
    ],
  },
  {
    path: "/open/aoa/preOpenSalaryAccount/step6",
    name: "BookView_salary",
    component: () =>
      import("@/views/open/aoa/salaryAccount/step6/BookView_salary.vue"),
    meta: {
      hasSidebar: false,
      isStepperVisible: false,
      currentStep: 6,
    },
    children: [
      {
        path: "bookResult",
        name: "BookBankResult_salary",
        component: () =>
          import(
            "@/views/open/aoa/salaryAccount/step6/BookBankResult_salary.vue"
          ),
      },
    ],
  },
];
