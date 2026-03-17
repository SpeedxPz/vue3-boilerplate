# Form Validation Rules

## Stack
Use **vee-validate** for form binding + **zod** for schema definition. Never write ad-hoc validation logic in components.

## Schema definition
Define Zod schemas in the service or types file, not inline in components:

```ts
// src/services/calendar.service.ts (or src/types/calendar.types.ts)
import { z } from 'zod'

export const createCalendarSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  timezone: z.string().min(1, 'Timezone is required'),
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/, 'Must be a hex color'),
  description: z.string().max(500).optional(),
})

export type CreateCalendarDto = z.infer<typeof createCalendarSchema>
```

## Component form pattern
```vue
<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { createCalendarSchema } from '@/services/calendar.service'

const { handleSubmit, defineField, errors } = useForm({
  validationSchema: toTypedSchema(createCalendarSchema),
})

const [name, nameAttrs] = defineField('name')
const [timezone, timezoneAttrs] = defineField('timezone')

const onSubmit = handleSubmit(async (values) => {
  await calendarStore.create(values)
})
</script>

<template>
  <form @submit.prevent="onSubmit">
    <input v-model="name" v-bind="nameAttrs" />
    <span v-if="errors.name" class="text-red-500 text-sm">{{ errors.name }}</span>

    <button type="submit">Save</button>
  </form>
</template>
```

## Rules
- Always use `toTypedSchema` from `@vee-validate/zod` to bridge zod ↔ vee-validate
- Derive the DTO type with `z.infer<typeof schema>` — never duplicate the type manually
- Display field errors below each input using `errors.<field>`
- Disable the submit button while `isSubmitting` is true (destructure from `useForm`)
