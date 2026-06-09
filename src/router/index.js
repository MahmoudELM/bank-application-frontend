import { createRouter, createWebHistory } from 'vue-router'
import Login from '../components/pages/LoginPage.vue'
import Register from '../components/pages/RegisterPage.vue'
import MainLayout from '@/components/templates/MainLayout.vue'
import { useAuthStore } from '@/stores/auth.js'
import WelcomePage from '@/components/pages/WelcomePage.vue'
import Overview from '@/components/pages/OverviewPage.vue'
import TransferPage from '@/components/pages/TransferPage.vue'
import CheckingDetailPage from '@/components/pages/CheckingDetailPage.vue'
import SavingsDetailPage from '@/components/pages/SavingsDetailPage.vue'
import DepositPage from '@/components/pages/DepositPage.vue'
import WithdrawPage from '@/components/pages/WithdrawPage.vue'
import EmployeeTransferPage from '@/components/pages/EmployeeTransferPage.vue'
import Users from '@/components/pages/UsersPage.vue'
import AccountsPage from '@/components/pages/AccountsPage.vue'
import NotFound from '@/components/pages/NotFoundPage.vue'

import AtmLoginPage from '../components/pages/AtmLoginPage.vue'
import AtmDashboardPage from '../components/pages/AtmDashboardPage.vue'

import TransactionPage from '@/components/pages/TransactionPage.vue'
import LimitsFormPage from '@/components/pages/LimitsFormPage.vue'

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
      name: 'Atm-login',
      component: AtmLoginPage,
    },

    // Protected layout
    {
      path: '/atm',
      name: 'Atm',
      component: AtmDashboardPage,
      meta: { requiresAuth: true },
    },
    {
      path: '/welcome',
      name: 'Welcome',
      component: WelcomePage,
      meta: { requiresAuth: true },
    },
    {
      path: '/home',
      component: MainLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: '',
          redirect: 'overview', // default child route for customers
        },
        {
          path: 'overview',
          name: 'Overview',
          component: Overview,
          meta: { roles: ['ROLE_CUSTOMER'] },
        },
        {
          path: 'users',
          name: 'Users',
          component: Users,
          meta: { roles: ['ROLE_EMPLOYEE'] },
        },
        {
          path: 'accounts',
          name: 'Accounts',
          component: AccountsPage,
          meta: { roles: ['ROLE_EMPLOYEE'] },
        },
        {
          path: 'transactions',
          name: 'Transactions',
          component: TransactionPage,
          meta: { roles: ['ROLE_CUSTOMER', 'ROLE_EMPLOYEE'] },
        },
        // {
        {
          path: '/checking/:id',
          name: 'CheckingDetail',
          component: CheckingDetailPage,
          meta: { roles: ['ROLE_CUSTOMER'] },
        },
        {
          path: '/savings/:id',
          name: 'SavingsDetail',
          component: SavingsDetailPage,
          meta: { roles: ['ROLE_CUSTOMER'] },
        },
      ],
    },
    {
      path: '/users/:userId/approve',
      name: 'ApproveUserLimits',
      component: LimitsFormPage,
      meta: { requiresAuth: true, roles: ['ROLE_EMPLOYEE'] },
    },
    {
      path: '/accounts/:accountId/limits',
      name: 'ChangeAccountLimits',
      component: LimitsFormPage,
      meta: { requiresAuth: true, roles: ['ROLE_EMPLOYEE'] },
    },
    {
      path: '/transfer/:fromAccountId?',
      name: 'Transfer',
      component: TransferPage,
      meta: { requiresAuth: true },
    },
    {
      path: '/deposit/:id',
      name: 'Deposit',
      component: DepositPage,
      meta: { requiresAuth: true, roles: ['ROLE_CUSTOMER'] },
    },
    {
      path: '/withdraw/:id',
      name: 'Withdraw',
      component: WithdrawPage,
      meta: { requiresAuth: true, roles: ['ROLE_CUSTOMER'] },
    },
    {
      path: '/employee-transfer',
      name: 'EmployeeTransfer',
      component: EmployeeTransferPage,
      meta: { requiresAuth: true, roles: ['ROLE_EMPLOYEE'] },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: NotFound,
    },
  ],
})

// Route guard
router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (authStore.token && !authStore.user) {
    await authStore.getUser()
  }

  if (to.meta.requiresAuth && !authStore.token) {
    return '/login'
  }

  const role = authStore.user?.role

  if (to.meta.roles && !to.meta.roles.includes(role)) {
    return '/notFound'
  }

  return true
})

export default router
