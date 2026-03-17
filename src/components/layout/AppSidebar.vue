<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useAppStore } from '@/stores'

const appStore = useAppStore()
const route = useRoute()

interface NavItem {
  label: string
  to: string
  icon: string
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/', icon: 'home' },
  { label: 'Calendars', to: '/calendars', icon: 'calendar' },
]

function isActive(to: string): boolean {
  if (to === '/') return route.path === '/'
  return route.path.startsWith(to)
}

const sidebarClasses = computed(() =>
  appStore.sidebarOpen
    ? 'translate-x-0'
    : '-translate-x-full lg:translate-x-0 lg:w-16',
)
</script>

<template>
  <aside
    :class="[
      'fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-gray-200 bg-white',
      'transition-transform duration-200 ease-in-out',
      'lg:static lg:z-auto',
      sidebarClasses,
    ]"
  >
    <!-- Logo area -->
    <div class="flex h-16 shrink-0 items-center gap-2 border-b border-gray-200 px-4">
      <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-600">
        <svg class="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      </div>
      <span class="text-lg font-bold text-gray-900">iCal</span>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 space-y-1 overflow-y-auto px-2 py-4">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :class="[
          'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
          isActive(item.to)
            ? 'bg-primary-50 text-primary-700'
            : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900',
        ]"
      >
        <span class="text-xs uppercase tracking-wide opacity-60">{{ item.icon[0].toUpperCase() }}</span>
        <span>{{ item.label }}</span>
      </RouterLink>
    </nav>

    <!-- Footer -->
    <div class="shrink-0 border-t border-gray-200 p-4">
      <p class="text-xs text-gray-400">iCal Frontend v0.1.0</p>
    </div>
  </aside>
</template>
