// 導入路由模塊
import creditLoanApplyRoutes from "@/router/apply/creditLoanApplyRoutes"; // 鑽錢包-專案信貸-線上申辦
import onlineComfirmRoutes from "@/router/apply/onlineComfirmRoutes"; // 鑽錢包-專案信貸-線上對保
import c3Routes from "@/router/c3/c3Routes";

export default [...creditLoanApplyRoutes, ...onlineComfirmRoutes, ...c3Routes];
