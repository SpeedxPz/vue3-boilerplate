<script setup lang="ts">
import { useRouter } from 'vue-router'
import AppButton from '@/components/common/AppButton.vue'

const router = useRouter()
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
    <p class="text-6xl font-bold text-primary-600">404</p>
    <h1 class="mt-4 text-2xl font-semibold text-gray-900">Page not found</h1>
    <p class="mt-2 text-sm text-gray-500">
      The page you are looking for does not exist or has been moved.
    </p>
    <AppButton class="mt-6" variant="primary" @click="router.push('/')">
      Go back home
    </AppButton>
  </div>
</template>
