import { createRouter, createWebHistory } from 'vue-router'
import Login from '../components/pages/LoginPage.vue'
import Register from '../components/pages/RegisterPage.vue'
import MainLayout from '@/components/templates/MainLayout.vue'
import { useAuthStore } from '@/stores/auth.js'
import WelcomePage from '@/components/pages/WelcomePage.vue'

import AtmLoginPage from '../components/pages/AtmLoginPage.vue'
import AtmDashboardPage from '../components/pages/AtmDashboardPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login',
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/register',
      name: 'register',
      component: Register,
    },
    {
      path: '/atm-login',
      name: 'atm-login',
      component: AtmLoginPage,
    },

    // Protected layout
    {
      path: '/atm',
      name: 'atm',
      component: AtmDashboardPage,
      meta: { requiresAuth: true },
    },
    {
      path: '/welcome',
      component: WelcomePage,
      meta: { requiresAuth: true },
    },
    {
      path: '/home',
      component: MainLayout,
      meta: { requiresAuth: true },
      children: [
        // { path: '', component: DashboardPage }, // Default child route
        // { path: 'accounts', component: AccountsPage },
      ],
    },
    {
      path: '/overview',
      name: 'overview',
      meta: { requiresAuth: true },
      component: () => import('@/components/pages/OverviewPage.vue'),
    },
    {
      path: '/about',
      name: 'about',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      component: () => import('../views/AboutView.vue'),
    },
  ],
})

// Route guard
router.beforeEach((to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.token) {
    return '/login'
  } else {
    return true
  }
})

export default router
