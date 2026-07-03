export default [
  {
    path: "/open/aoa/digitalUpgradeBooking/step1",
    name: "AccountReservation_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/AccountReservation_digital.vue"),
    meta: { hasSidebar: true, ignoreTimeout: true }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step2",
    name: "AccountPhoneOTP_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/AccountPhoneOTP_digital.vue"),
    meta: { hasSidebar: true }, // 在 Home 路由中添加 hasSidebar 属性
  },
  // {
  //   path: "/open/aoa/digitalUpgradeBooking/step3",
  //   name: "IDUpload_1_digital",
  //   component: () =>
  //     import("@/views/open/aoa/digitalAccount/IDUpload_1_digital.vue"),
  //   meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 }, // 在 Home 路由中添加 hasSidebar 属性
  // },
  // {
  //   path: "/open/aoa/digitalUpgradeBooking/step4",
  //   name: "IDUpload_2_digital",
  //   component: () =>
  //     import("@/views/open/aoa/digitalAccount/IDUpload_2_digital.vue"),
  //   meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 }, // 在 Home 路由中添加 hasSidebar 属性
  // },
  // {
  //   path: "/open/aoa/digitalUpgradeBooking/step5",
  //   name: "IDUpload_3_digital",
  //   component: () =>
  //     import("@/views/open/aoa/digitalAccount/IDUpload_3_digital.vue"),
  //   meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 }, // 在 Home 路由中添加 hasSidebar 属性
  // },

  {
    path: "/open/aoa/digitalUpgradeBooking/step3",
    name: "DataInput_0_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/DataInput_0_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 }, // 在 Home 路由中添加 hasSidebar 属性
  },

  {
    path: "/open/aoa/digitalUpgradeBooking/step4",
    name: "DataInput_1_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/DataInput_1_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step5",
    name: "DataInput_2_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/DataInput_2_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 1 }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step6",
    name: "DataInput_3_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/DataInput_3_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 2 }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step7",
    name: "DataInput_4_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/DataInput_4_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 3 }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step8",
    name: "DataInput_5_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/DataInput_5_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 3 }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step9",
    name: "BookBank_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/BookBank_digital.vue"),
    meta: { hasSidebar: true, isStepperVisible: true, currentStep: 4 }, // 在 Home 路由中添加 hasSidebar 属性
  },
  {
    path: "/open/aoa/digitalUpgradeBooking/step10",
    name: "BookBankResult_digital",
    component: () =>
      import("@/views/open/aoa/digitalAccount/BookBankResult_digital.vue"),
    meta: { hasSidebar: false }, // 在 Home 路由中添加 hasSidebar 属性
  },
];
