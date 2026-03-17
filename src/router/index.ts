/**
 * Vue Router 4 configuration.
 *
 * Route-level code splitting is used for all views (lazy import).
 * Guard sets the document title via router meta.
 */

import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: () => import('@/components/layout/AppLayout.vue'),
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/HomeView.vue'),
          meta: { title: 'Home' },
        },
        {
          path: 'calendars',
          name: 'calendars',
          component: () => import('@/views/CalendarsView.vue'),
          meta: { title: 'Calendars' },
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { title: '404 — Page Not Found' },
    },
  ],
})

// Navigation guard: update document title from route meta
router.afterEach((to) => {
  const title = to.meta.title
  document.title = title ? `${title} — iCal` : 'iCal'
})

export default router
