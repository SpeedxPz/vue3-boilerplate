import { config } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach } from 'vitest'

// Reset Pinia before each test
beforeEach(() => {
  setActivePinia(createPinia())
})

// Global component stubs can be added here
config.global.stubs = {}
