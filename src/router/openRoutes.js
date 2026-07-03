// 導入路由模塊
import personalAccountRoutes from "@/router/open/personalAccountRoutes"; // 個人存款帳戶預約開戶
import salaryAccountRoutes from "@/router/open/salaryAccountRoutes"; // 薪轉預約開戶
import digitalAccountRoutes from "@/router/open/digitalAccountRoutes"; // 數位存款帳戶升級一般帳戶
import c3Routes from "@/router/c3/c3Routes";
import digitalApplyRoutes from "./open/digitalApplyRoutes"; // 數位存款帳戶

// 根據環境決定要包含的路由
const routes = [...digitalAccountRoutes, ...c3Routes, ...digitalApplyRoutes];

// 如果不是 production 環境，則加入 personalAccount 和 salaryAccount 路由
if (process.env.NODE_ENV !== "production") {
  routes.push(...personalAccountRoutes, ...salaryAccountRoutes);
}

export default routes;
