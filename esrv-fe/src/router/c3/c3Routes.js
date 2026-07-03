export default [
  {
    path: "/apply/c3/queryClientCert",
    name: "C3QueryClientCert",
    component: () =>
      import("@/views/apply/crl/common/c3/C3QueryClientCert.vue"),
    meta: { hasSidebar: false, hiddenHeaderFooter: true },
  },
  {
    path: "/apply/c3/queryRedirect",
    name: "C3QueryClientCertRedirect",
    component: () =>
      import("@/views/apply/crl/common/c3/C3QueryClientCertRedirect.vue"),
    meta: { hasSidebar: false, hiddenHeaderFooter: true },
  },
  {
    path: "/apply/c3/doRedirect/:result/:token/:verifyNo/:msg",
    name: "C3DoRedirect",
    component: () => import("@/views/apply/crl/common/c3/C3DoRedirect.vue"),
    meta: { hasSidebar: false, hiddenHeaderFooter: true },
  },
  {
    path: "/apply/c3/loginDo",
    name: "C3LoginDo",
    component: () => import("@/views/apply/crl/common/c3/C3LoginDo.vue"),
    meta: { hasSidebar: false, hiddenHeaderFooter: true },
  },
  {
    path: "/apply/c3/queryVerifyResult",
    name: "C3QueryVerifyResult",
    component: () =>
      import("@/views/apply/crl/common/c3/C3QueryVerifyResult.vue"),
    meta: { hasSidebar: false, hiddenHeaderFooter: true },
  },
  {
    path: "/apply/c3",
    name: "C3ValidCert",
    component: () => import("@/views/apply/crl/common/c3/C3ValidCert.vue"),
    meta: { hasSidebar: false, hiddenHeaderFooter: true },
  },
];
