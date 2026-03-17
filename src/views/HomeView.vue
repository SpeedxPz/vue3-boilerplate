<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAppStore } from '@/stores'
import { formatDate } from '@/utils'
import AppButton from '@/components/common/AppButton.vue'

const appStore = useAppStore()

onMounted(() => {
  appStore.setPageTitle('Home')
})

const today = formatDate(new Date())

const stats = ref([
  { label: 'Total Calendars', value: '—' },
  { label: 'Upcoming Events', value: '—' },
  { label: 'Active Subscriptions', value: '—' },
])
</script>

<template>
  <div class="space-y-6">
    <!-- Welcome card -->
    <div class="card">
      <h2 class="text-xl font-semibold text-gray-900">Welcome to iCal</h2>
      <p class="mt-1 text-sm text-gray-500">Today is {{ today }}</p>
      <p class="mt-4 text-sm text-gray-700">
        Manage your calendars, events, and iCal subscriptions from one place.
      </p>
      <div class="mt-4 flex gap-3">
        <AppButton variant="primary">Get Started</AppButton>
        <AppButton variant="secondary">View Calendars</AppButton>
      </div>
    </div>

    <!-- Quick stats -->
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="stat in stats" :key="stat.label" class="card">
        <p class="text-sm font-medium text-gray-500">{{ stat.label }}</p>
        <p class="mt-1 text-3xl font-bold text-gray-900">{{ stat.value }}</p>
      </div>
    </div>
  </div>
</template>
