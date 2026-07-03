const { defineConfig } = require("@vue/cli-service");
// const { locale } = require("core-js");
const webpack = require("webpack"); // 引入 webpack
const childProcess = require("child_process");

/** 取得 git commit hash（short） */
function getGitHash() {
  try {
    return childProcess
      .execSync("git rev-parse --short HEAD")
      .toString()
      .trim();
  } catch (e) {
    return "unknown";
  }
}

/** 產生時間戳：20251202-153045 */
function getTimeStamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  const yyyy = d.getFullYear();
  const MM = pad(d.getMonth() + 1);
  const dd = pad(d.getDate());
  const hh = pad(d.getHours());
  const mm = pad(d.getMinutes());
  const ss = pad(d.getSeconds());
  return `${yyyy}/${MM}/${dd}-${hh}:${mm}:${ss}`;
}

// env: sit / uat / prod
const BUILD_ENV = process.env.VUE_APP_ENV || process.env.NODE_ENV || "unknown";
const BUILD_TIMESTAMP = getTimeStamp();
const BUILD_VERSION = `${BUILD_ENV}_${BUILD_TIMESTAMP}`;
const GIT_HASH = getGitHash();

// 注入到前端可以使用的環境變數
process.env.VUE_APP_BUILD_ENV = BUILD_ENV;
process.env.VUE_APP_BUILD_TIMESTAMP = BUILD_TIMESTAMP;
process.env.VUE_APP_BUILD_VERSION = BUILD_VERSION;
process.env.VUE_APP_GIT_HASH = GIT_HASH;

module.exports = defineConfig({
  publicPath: "/eService/",
  transpileDependencies: true,
  pluginOptions: {
    i18n: {
      locale: "zh_tw",
      fallbackLocale: "zh_tw",
      localeDir: "locales",
      enableLegacy: false,
      runtimeOnly: false,
      compositionOnly: false,
      fullInstall: true,
    },
  },

  configureWebpack: (config) => {
    // 根據環境設定 devtool
    config.devtool =
      process.env.NODE_ENV === "production" ? false : "source-map";

    // 加入 DefinePlugin 設定
    config.plugins = [
      ...(config.plugins || []),
      new webpack.DefinePlugin({
        __VUE_OPTIONS_API__: JSON.stringify(true),
        __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false),
      }),
    ];
  },

  chainWebpack: (config) => {
    // 保留原本的 PDF 加載設定
    config.module
      .rule("pdf")
      .test(/\.pdf$/)
      .use("file-loader")
      .loader("file-loader")
      .options({
        name: "[name].[hash:8].[ext]",
      });
    // 在生產環境（npm run build）時，移除 console.log 和 debugger
    if (process.env.NODE_ENV === "production") {
      config.optimization.minimizer("terser").tap((args) => {
        args[0].terserOptions.compress.drop_console = true;
        args[0].terserOptions.compress.drop_debugger = true;
        return args;
      });
    }
  },
});
