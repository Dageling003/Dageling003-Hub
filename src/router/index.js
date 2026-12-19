import { createRouter, createWebHistory } from "vue-router";

import FrontLayout from "../layouts/FrontLayout.vue";
import AdminLayout from "../layouts/AdminLayout.vue";
import BlankLayout from "../layouts/BlankLayout.vue";

const routes = [
  {
    path: "/",
    component: FrontLayout,
    children: [
      {
        path: "",
        name: "home",
        component: () => import("../views/front/home/index.vue"),
      },
    ],
  },
  {
    path: "/admin",
    component: AdminLayout,
    redirect: "/admin/dashboard",
    children: [
      {
        path: "dashboard",
        name: "admin-dashboard",
        component: () => import("../views/admin/dashboard/index.vue"),
      },
      {
        path: "sites",
        name: "admin-sites",
        component: () => import("../views/admin/sites/index.vue"),
      },
    ],
  },
  {
    path: "/",
    component: BlankLayout,
    children: [
      {
        path: "login",
        name: "login",
        component: () => import("../views/login/index.vue"),
      },
      {
        path: "404",
        name: "not-found",
        component: () => import("../views/not-found/index.vue"),
      },
    ],
  },
  {
    path: "/:pathMatch(.*)*",
    redirect: "/404",
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
