import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import HomeView from '../views/HomeView.vue';
import { useModalState } from '@/composables/useModalState';

export const SECTION_ROUTES: Array<{
  path: string;
  name: string;
  sectionId: string;
  title: string;
}> = [
  {
    path: '/',
    name: 'home',
    sectionId: 'home',
    title: 'DyteTech — ទ្រី សេរីវិជ្ជា',
  },
  { path: '/about', name: 'about', sectionId: 'about', title: 'សំណួរ និងចម្លើយ — ទ្រី សេរីវិជ្ជា' },
  {
    path: '/services',
    name: 'services',
    sectionId: 'services',
    title: 'សេវាកម្ម — ទ្រី សេរីវិជ្ជា',
  },
  {
    path: '/projects',
    name: 'projects',
    sectionId: 'projects',
    title: 'ស្នាដៃ — ទ្រី សេរីវិជ្ជា',
  },
  {
    path: '/experience',
    name: 'experience',
    sectionId: 'experience',
    title: 'បទពិសោធន៍ — ទ្រី សេរីវិជ្ជា',
  },
  {
    path: '/process',
    name: 'process',
    sectionId: 'process',
    title: 'របៀបធ្វើការ — ទ្រី សេរីវិជ្ជា',
  },
  {
    path: '/contact',
    name: 'contact',
    sectionId: 'contact',
    title: 'ទំនាក់ទំនង — ទ្រី សេរីវិជ្ជា',
  },
];

const routes: Array<RouteRecordRaw> = [
  ...SECTION_ROUTES.map((item) => ({
    path: item.path,
    name: item.name,
    component: HomeView,
    meta: {
      sectionId: item.sectionId,
      title: item.title,
    },
  })),
  {
    path: '/resume',
    name: 'resume',
    component: HomeView,
    meta: {
      sectionId: 'home',
      title: 'ប្រវត្តិរូបសង្ខេប — ទ្រី សេរីវិជ្ជា',
      hideNavbar: true,
      isModalRoute: true,
    },
  },
  {
    // Inventory demo with a simulated assistant. Loaded only when opened.
    path: '/stockpilot',
    component: () => import('../stockpilot/StockPilotLayout.vue'),
    meta: { standalone: true, title: 'StockPilot — ទ្រី សេរីវិជ្ជា' },
    children: [
      { path: '', name: 'sp-dashboard', component: () => import('../stockpilot/views/DashboardView.vue') },
      { path: 'inventory', name: 'sp-inventory', component: () => import('../stockpilot/views/InventoryView.vue') },
      { path: 'suppliers', name: 'sp-suppliers', component: () => import('../stockpilot/views/SuppliersView.vue') },
      { path: 'reorder', name: 'sp-reorder', component: () => import('../stockpilot/views/ReorderView.vue') },
    ],
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/',
  },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: () => {
    // Disable native browser scroll restoration & smooth scrolling.
    // Lenis and useScrollObserver provide single-authority smooth scroll coordination.
    return false;
  },
});

router.beforeEach((to) => {
  // Normalize trailing slash (except root '/')
  if (to.path !== '/' && to.path.endsWith('/')) {
    const cleanPath = to.path.replace(/\/+$/, '');
    return { path: cleanPath, hash: to.hash, query: to.query, replace: true };
  }

  // Normalize uppercase paths
  const lowerPath = to.path.toLowerCase();
  if (to.path !== lowerPath) {
    return { path: lowerPath, hash: to.hash, query: to.query, replace: true };
  }

  return true;
});

router.afterEach((to, from) => {
  if (typeof document !== 'undefined' && to.meta && typeof to.meta.title === 'string') {
    document.title = to.meta.title;
  }
  // When navigating to a new path, safely clear all active modal locks to prevent stuck scroll
  if (to.path !== from?.path) {
    const { forceReleaseAllLocks } = useModalState();
    forceReleaseAllLocks();
  }
});

export default router;
