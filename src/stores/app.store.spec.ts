import { describe, it, expect } from 'vitest'
import { useAppStore } from './app.store'
import { createPinia, setActivePinia } from 'pinia'

describe('useAppStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('has a default sidebar state', () => {
    const store = useAppStore()
    expect(store.sidebarOpen).toBe(true)
  })

  it('toggles the sidebar', () => {
    const store = useAppStore()
    store.toggleSidebar()
    expect(store.sidebarOpen).toBe(false)
    store.toggleSidebar()
    expect(store.sidebarOpen).toBe(true)
  })
})
