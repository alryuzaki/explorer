import { createApp } from "vue";
import { createPinia } from "pinia";
import { router } from "./router";
import Explorer from "./pages/Explorer.vue";

createApp(Explorer).use(createPinia()).use(router).mount("#app");
