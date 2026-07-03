// 根據環境決定要包含的路由
const routes = [
  {
    path: "/open/aoa/Homepage",
    name: "Homepage",
    component: () => import("@/views/open/aoa/homepage/Homepage.vue"),
    meta: { ignoreTimeout: true },
  },
  {
    // 元氣循環貸專案
    path: "/apply/crl/LoanHomepage",
    name: "LoanHomepage",
    component: () => import("@/views/apply/crl/loan/homepage/LoanHomepage.vue"),
    meta: { ignoreTimeout: true },
  },
];

// 如果不是 production 環境，則加入 DemoPage 路由
if (process.env.NODE_ENV !== "production") {
  routes.push({
    path: "/DemoPage",
    name: "DemoPage",
    meta: {
      hasSidebar: true,
      hideLeftSection: true,
      cardWidth: "calc(100% - 64px)",
      contentMaxWidth: "100%",
      rightSectionPadding: "32px 40px",
      fullBleed: true,
    },
    children: [
      {
        path: "",
        name: "demoHomePage",
        component: () => import("@/views/demo/HomePage.vue"),
      },
      {
        path: "input-group",
        name: "demoInputGroup",
        component: () => import("@/views/demo/InputGroup.vue"),
      },
      {
        path: "stepper",
        name: "demoStepper",
        component: () => import("@/views/demo/DemoStepper.vue"),
      },
      {
        path: "toggle",
        name: "demoToggle",
        component: () => import("@/views/demo/DemoToggle.vue"),
      },
      {
        path: "verification-input",
        name: "demoVerificationInput",
        component: () => import("@/views/demo/DemoVerificationInput.vue"),
      },
      {
        path: "progress-bar",
        name: "demoProgressBar",
        component: () => import("@/views/demo/DemoProgressBar.vue"),
      },
      {
        path: "button",
        name: "demoButton",
        component: () => import("@/views/demo/DemoButton.vue"),
      },
      {
        path: "button-exercise",
        name: "demoButtonExercise",
        component: () => import("@/views/demo/InteractiveExerciseEngine.vue"),
        meta: {
          cardWidth: "calc(100% - 64px)",
          contentMaxWidth: "100%",
          rightSectionPadding: "40px",
          hideLeftSection: true,
        },
      },
      {
        path: "exercise/:id",
        name: "demoExercise",
        component: () => import("@/views/demo/InteractiveExerciseEngine.vue"),
        meta: {
          cardWidth: "calc(100% - 64px)",
          contentMaxWidth: "100%",
          rightSectionPadding: "40px",
          hideLeftSection: true,
        },
      },
      {
        path: "button-demo",
        name: "demoButtonDemo",
        component: () => import("@/views/demo/ButtonDemo.vue"),
      },
      {
        path: "field-input",
        name: "demoFieldInput",
        component: () => import("@/views/demo/DemoFieldInput.vue"),
      },
      {
        path: "dropdown",
        name: "demoDropdown",
        component: () => import("@/views/demo/DemoDropdown.vue"),
      },
      {
        path: "tooltip",
        name: "demoTooltip",
        component: () => import("@/views/demo/DemoTooltip.vue"),
      },
      {
        path: "radio-button",
        name: "demoRadioButton",
        component: () => import("@/views/demo/DemoRadioButton.vue"),
      },
      {
        path: "checkbox",
        name: "demoCheckbox",
        component: () => import("@/views/demo/DemoCheckbox.vue"),
      },
      {
        path: "accordion",
        name: "demoAccordion",
        component: () => import("@/views/demo/DemoAccordion.vue"),
      },
      {
        path: "selected-card",
        name: "demoSelectedCard",
        component: () => import("@/views/demo/DemoSelectedCard.vue"),
      },
      {
        path: "dialog",
        name: "demoDialog",
        component: () => import("@/views/demo/DemoDialog.vue"),
      },
      {
        path: "consent-dialog",
        name: "demoConsentDialog",
        component: () => import("@/views/demo/DemoConsentDialog.vue"),
      },
      {
        path: "file-upload",
        name: "demoFileUpload",
        component: () => import("@/views/demo/DemoFileUpload.vue"),
      },
      {
        path: "input-textarea",
        name: "demoInputTextArea",
        component: () => import("@/views/demo/DemoInputTextArea.vue"),
      },
      {
        path: "date-text-input",
        name: "demoDateTextInput",
        component: () => import("@/views/demo/DemoDateTextInput.vue"),
      },
      {
        path: "datetime-picker-input",
        name: "demoDatetimePickerInput",
        component: () => import("@/views/demo/DemoDatetimePickerInput.vue"),
      },
      {
        path: "tab-view",
        name: "demoTabView",
        component: () => import("@/views/demo/DemoTabView.vue"),
      },
      {
        path: "result-page",
        name: "demoResultPage",
        component: () => import("@/views/demo/DemoResultPage.vue"),
      },
      {
        path: "spinner",
        name: "demoSpinner",
        component: () => import("@/views/demo/DemoSpinner.vue"),
      },
      {
        path: "error-message",
        name: "demoErrorMessage",
        component: () => import("@/views/demo/DemoErrorMessage.vue"),
      },
      {
        path: "survey-form",
        name: "demoSurveyForm",
        component: () => import("@/views/demo/DemoSurveyForm.vue"),
      },
      {
        path: "redirect-loading",
        name: "demoRedirectLoading",
        component: () => import("@/views/demo/DemoRedirectLoading.vue"),
      },
      {
        path: "browse-id-card",
        name: "demoBrowseIdCard",
        component: () => import("@/views/demo/DemoBrowseIdCard.vue"),
      },
      {
        path: "validation-rules",
        name: "demoValidationRules",
        component: () => import("@/views/demo/DemoValidationRules.vue"),
      },
      {
        path: "duplicate-dialog",
        name: "demoDuplicateDialog",
        component: () => import("@/views/demo/DemoDuplicateDialog.vue"),
      },
      {
        path: "reminder",
        name: "demoReminder",
        component: () => import("@/views/demo/DemoReminder.vue"),
      },
    ],
  });
}

export default routes;
