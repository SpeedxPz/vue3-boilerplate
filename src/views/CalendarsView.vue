<script setup lang="ts">
import { onMounted } from 'vue'
import { useAppStore } from '@/stores'
import AppButton from '@/components/common/AppButton.vue'

const appStore = useAppStore()

onMounted(() => {
  appStore.setPageTitle('Calendars')
})
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h2 class="text-xl font-semibold text-gray-900">Calendars</h2>
        <p class="mt-1 text-sm text-gray-500">Manage your iCal calendars and subscriptions.</p>
      </div>
      <AppButton variant="primary">New Calendar</AppButton>
    </div>

    <!-- Empty state -->
    <div class="card flex flex-col items-center justify-center py-16 text-center">
      <svg class="h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      <h3 class="mt-4 text-sm font-medium text-gray-900">No calendars yet</h3>
      <p class="mt-1 text-sm text-gray-500">Create your first calendar to get started.</p>
      <AppButton class="mt-4" variant="primary">Create Calendar</AppButton>
    </div>
  </div>
</template>
