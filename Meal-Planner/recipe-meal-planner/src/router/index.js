import { createRouter, createWebHistory } from "vue-router";

import HomeView from "../views/HomeView.vue";
import FavoritesView from "../views/FavoritesView.vue";
import PlannerView from "../views/PlannerView.vue";

const router = createRouter({
  history: createWebHistory(),

  routes: [
    { path: "/", component: HomeView },
    { path: "/favorites", component: FavoritesView },
    { path: "/planner", component: PlannerView }
  ]
});

export default router;