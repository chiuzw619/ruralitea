import { createRouter, createWebHistory } from 'vue-router';
import ProtoHome from '../views/ProtoHome.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: ProtoHome,
      meta: { bare: true }
    },
    // 其他網址（包含舊版的 /classic、/about）一律回首頁
    { path: '/:pathMatch(.*)*', redirect: '/' }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else if (to.hash) {
      return { el: to.hash, behavior: 'smooth' };
    } else {
      return { top: 0, behavior: 'smooth' };
    }
  }
});

export default router;
