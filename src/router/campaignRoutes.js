import discountmemberRoutes from "@/router/campaign/discountmemberRoutes";

export default {
  path: "/campaign",
  name: "campaign",
  component: () => import("@/views/campaign/CampaignView.vue"),
  meta: {
    hasSidebar: true, // 其他 layout 用
    ignoreTimeout: true,
  },
  children: [...discountmemberRoutes],
};
