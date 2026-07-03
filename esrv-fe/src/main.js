import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import registerGlobalComponents from "./plugins/global-components";

import "@/assets/css/global.css"; // 全局樣式
import "v-calendar/style.css";

const app = createApp(App);
const pinia = createPinia();

registerGlobalComponents(app);

app.use(pinia);
app.use(router);

router.isReady().then(() => app.mount("#app"));

// app.mount("#app");
