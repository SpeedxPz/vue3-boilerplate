/**
 * App-level Pinia store.
 *
 * Manages global UI state: notifications, sidebar visibility, theme.
 * Uses the setup-function syntax (preferred over options API style).
 */

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { generateId } from '@/utils'
import type { NotificationItem } from '@/types'

export const useAppStore = defineStore('app', () => {
  // ─── State ─────────────────────────────────────────────────────────────────

  const sidebarOpen = ref(true)
  const notifications = ref<NotificationItem[]>([])
  const pageTitle = ref('iCal Frontend')

  // ─── Getters ────────────────────────────────────────────────────────────────

  const hasNotifications = computed(() => notifications.value.length > 0)

  // ─── Actions ────────────────────────────────────────────────────────────────

  function toggleSidebar(): void {
    sidebarOpen.value = !sidebarOpen.value
  }

  function setSidebarOpen(open: boolean): void {
    sidebarOpen.value = open
  }

  function setPageTitle(title: string): void {
    pageTitle.value = title
    document.title = title ? `${title} — iCal` : 'iCal'
  }

  function addNotification(
    notification: Omit<NotificationItem, 'id'>,
  ): void {
    const item: NotificationItem = {
      id: generateId(),
      durationMs: 5000,
      ...notification,
    }
    notifications.value.push(item)

    if (item.durationMs && item.durationMs > 0) {
      setTimeout(() => removeNotification(item.id), item.durationMs)
    }
  }

  function removeNotification(id: string): void {
    const index = notifications.value.findIndex((n) => n.id === id)
    if (index !== -1) notifications.value.splice(index, 1)
  }

  function notify(
    type: NotificationItem['type'],
    title: string,
    message?: string,
  ): void {
    addNotification({ type, title, message })
  }

  return {
    // state
    sidebarOpen,
    notifications,
    pageTitle,
    // getters
    hasNotifications,
    // actions
    toggleSidebar,
    setSidebarOpen,
    setPageTitle,
    addNotification,
    removeNotification,
    notify,
  }
})
