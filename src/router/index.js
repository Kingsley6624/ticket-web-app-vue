import { createRouter, createWebHistory } from 'vue-router';
import { token } from '../store/auth';

// Pages
import HomeLanding from '../pages/HomeLanding.vue';
import AuthLogin from '../pages/AuthLogin.vue';
import AuthSignup from '../pages/AuthSignup.vue';
import UserDashboard from '../pages/UserDashboard.vue';
import UserTickets from '../pages/UserTickets.vue';

const routes = [
  { path: '/', component: HomeLanding },
  { path: '/auth/login', component: AuthLogin },
  { path: '/auth/signup', component: AuthSignup },
  { 
    path: '/dashboard', 
    component: UserDashboard,
    beforeEnter: (to, from, next) => {
      if (token.value) {
        next(); // allow access
      } else {
        next('/auth/login'); // redirect to login
      }
    }
  },
  { 
    path: '/tickets', 
    component: UserTickets,
    beforeEnter: (to, from, next) => {
      if (token.value) {
        next();
      } else {
        next('/auth/login');
      }
    }
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
