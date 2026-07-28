import { createRouter, createWebHashHistory } from 'vue-router'
import MainLayout from '@/layout/MainLayout.vue'

const routes = [
  {
    path: '/',
    component: MainLayout,
    redirect: '/customers',
    children: [
      {
        path: 'customers',
        name: 'CustomerList',
        component: () => import('@/views/CustomerListPage.vue'),
        meta: { title: '客户管理', menuKey: 'customers' },
      },
      {
        path: 'customers/:id',
        name: 'CustomerDetail',
        component: () => import('@/views/CustomerDetailPage.vue'),
        meta: { title: '客户详情', menuKey: 'customers' },
      },
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/DashboardPage.vue'),
        meta: { title: '工作台', menuKey: 'dashboard' },
      },
    ],
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
