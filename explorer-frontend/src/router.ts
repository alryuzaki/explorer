import { createRouter, createWebHistory } from "vue-router";
import Explorer from "./pages/Explorer.vue";

export const router = createRouter({
    history: createWebHistory(),
    routes: [{ path: "/", component: Explorer }]
});
