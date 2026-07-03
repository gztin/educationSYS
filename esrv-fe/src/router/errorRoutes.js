export default [
  // {
  //     path: "/404",
  //     name: "NotFound",
  //     component: () => import("@/views/errors/404.vue"),
  // },
  {
    path: "/error",
    name: "error",
    component: () => import("@/views/errors/Error.vue"),
  },
];
