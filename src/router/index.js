import { reactive } from "vue";
import { createRouter, createWebHashHistory } from "vue-router";

import Layout from "@/layout/Layout.vue";

// util
import { useStorage } from "@/utils/useStorage";
import actionLogUtils from "@/utils/actionLogUtils";
import { generateRSAKey, removePemHeaderFooter } from "@/apis/utils.js";

// api
import userService from "@/apis/user.js";
import keyService from "@/apis/key.js";

// store
import { useStepperStore } from "@/stores/stepper";
import { useViewStateStore } from "@/stores/viewState";
import { useTimeoutPopupStore } from "@/stores/timeoutPopup";

// 導入路由模塊
import homepageRoutes from "@/router/homepageRoutes";
import openRoutes from "@/router/openRoutes";
import applyRoutes from "@/router/applyRoutes";
import campaignRoutes from "@/router/campaignRoutes";
import otherRoutes from "@/router/otherRoutes";
import errorRoutes from "@/router/errorRoutes";
import cardRoutes from "./cardRoutes";

// 導出上一頁路由
export const previousRoute = reactive({ name: null, path: null });

const { getSession, setSession } = useStorage();

// 合併所有路由

const routes = [
  {
    path: "/", // 父路由：掛 Layout
    component: Layout,
    children: [
      // 把所有子頁的路由放進 children
      ...homepageRoutes,
      ...openRoutes,
      ...applyRoutes,
      ...cardRoutes,
      campaignRoutes,
      ...otherRoutes,
      ...errorRoutes,

      // 根目錄導到 Homepage（用 redirect 比 beforeEnter 簡潔）
      { path: "", redirect: { name: "Homepage" } },
    ],
  },

  {
    path: "/:pathMatch(.*)*",
    redirect: (to) => {
      if (to.path.startsWith("/open")) {
        return { name: "Homepage", replace: true, params: {} };
      } else if (to.path.startsWith("/apply")) {
        return { name: "LoanHomepage", replace: true };
      } else {
        return { name: "Homepage", replace: true, params: {} };
      }
    },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 };
  },
});

// --- 內部導覽旗標：包裝 push/replace ---
let isInternalNavigation = false;
let navigationInfo = null;
const originalPush = router.push;
const originalReplace = router.replace;

router.push = function (...args) {
  isInternalNavigation = true;
  return originalPush.apply(this, args);
};

router.replace = function (...args) {
  isInternalNavigation = true;
  return originalReplace.apply(this, args);
};

router.options.history.listen((to, from, info) => {
  navigationInfo = info;
});

router.beforeEach(async (to, from, next) => {
  const viewStateStore = useViewStateStore();
  // 關閉貼心提醒
  viewStateStore.reset();

  // 導出上一頁路由
  previousRoute.name = from.name;
  previousRoute.path = from.path;

  // 取得 navigation type
  const perfNav = window.performance.getEntriesByType("navigation")[0];
  const docLoadType = perfNav?.type; // 'navigate' | 'reload' | 'back_forward'
  const isFirstEnter = from.name === undefined; // 是否重新整理的判斷依據
  // allowlist：這幾個路由不做外部攔阻（首頁/貸款首頁）
  const allowList = new Set(["Homepage", "LoanHomepage"]);

  const isBackOrForward =
    navigationInfo?.direction &&
    ["forward", "back"].includes(navigationInfo.direction);
  let returnToHomePage = null;

  if (
    process.env.NODE_ENV === "production" ||
    process.env.VUE_APP_FORCE_PROD === "Y"
  ) {
    // 1) 上一頁／下一頁：一律阻擋
    if (isBackOrForward) {
      // 停在當前頁
      return next(false);
    }
    // 2) 手動改網址到非允許頁（非首頁/貸款首頁）→ 阻擋
    if (
      !isFirstEnter &&
      !allowList.has(to.name) &&
      !isInternalNavigation // 非router.push/router.replaces
    ) {
      return next(false);
    }

    // 3) 首次進入 + reload：清理 + 一律導回對應首頁
    if (isFirstEnter && docLoadType === "reload") {
      const { deleteSession } = useStorage();
      deleteSession(["token", "id"]);
      const timeoutPopupStore = useTimeoutPopupStore();
      timeoutPopupStore.clearCountdown();
      timeoutPopupStore.resetCountdown();

      if (!allowList.has(to.name)) {
        if (getSession("apiKey")) {
          actionLogUtils.pageLog(to, from);
        }
        if (to.path.startsWith("/open")) {
          returnToHomePage = "Homepage";
        } else if (to.path.startsWith("/apply")) {
          returnToHomePage = "LoanHomepage";
        }
      }
    }
  }

  // #region 判斷 stepList
  const stepperStore = useStepperStore();

  // 判斷是否顯示 stepper
  const shouldShowStepper = !!to.meta?.isStepperVisible;
  stepperStore.setisStepperVisible(shouldShowStepper);

  // 判斷 currentStep
  const currentStep = to.meta?.currentStep;
  if (currentStep) stepperStore.setCurrentStep(currentStep);

  // 用路徑判斷要取得哪一種 stepList
  const config = stepperStore.getStepListByUrl(to.path);

  stepperStore.setStepList(config.stepList);
  stepperStore.setTotalSteps(config.stepList.length);

  //#endregion
  // 1) 內部導覽：直接放行（並重置旗標）
  if (isInternalNavigation) {
    isInternalNavigation = false;
  }
  //  安全檢查/刷新Token
  if (to.path.startsWith("/DemoPage")) {
    // DemoPage 不需要進行金鑰交換與 Token 刷新，跳過以避免因後端未啟動而跳出網路連線異常彈窗
  } else {
    await verifyPubKey();
    await refreshToken();
  }
  if (getSession("apiKey")) {
    actionLogUtils.pageLog(to, from);
  }

  // 最終放行(判斷是回首頁還是繼續前行)
  return returnToHomePage
    ? next({ name: returnToHomePage, replace: true })
    : next();
});

router.afterEach((to) => {
  // 1. 重置旗標
  isInternalNavigation = false;
  navigationInfo = null;
  // 2. 倒數計時邏輯
  const timeoutPopupStore = useTimeoutPopupStore();
  // 判斷是否為不需要倒數的頁面
  if (to?.meta?.ignoreTimeout) {
    timeoutPopupStore.clearCountdown();
    timeoutPopupStore.hideDialog();
  } else {
    timeoutPopupStore.resetCountdown();
  }
});

// 重取Token
const refreshToken = async () => {
  const id = getSession("id"); // 獲取 id
  const token = getSession("token"); // 獲取 token
  if (id && token) {
    try {
      const res = await userService.refreshToken({ custId: id });
      if (res.body) {
        setSession("token", res.body?.token);
      }
    } catch (error) {
      console.error(error);
    }
  }
};

// 驗證金鑰
const verifyPubKey = async () => {
  try {
    if (
      !getSession("rsaPrivateKey") ||
      !getSession("pubKey") ||
      !getSession("pubKeyExpiredTime") ||
      new Date() > new Date(getSession("pubKeyExpiredTime"))
    ) {
      // 產生隨機 RSA 公私鑰
      const rsaKey = generateRSAKey();
      setSession("rsaPrivateKey", rsaKey.privateKey);
      setSession("rsaPublicKey", rsaKey.publicKey);
      // 交換金鑰
      const response = await keyService.exchange({
        rsaPub: removePemHeaderFooter(getSession("rsaPublicKey")),
      });
      if (
        response.status === 200 &&
        response.body?.apiKey &&
        response.body?.rsaKey
      ) {
        setSession("apiKey", response.body?.apiKey);
        setSession("pubKey", response.body?.rsaKey);
        setSession("pubKeyExpiredTime", response.body?.expiredTime);
      }
    }
  } catch (error) {
    console.error(error);
  }
};

export default router;
