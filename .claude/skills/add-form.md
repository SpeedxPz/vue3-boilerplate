---
name: add-form
description: Add a vee-validate + zod validated form to an existing view or component
---

Add a validated form to: $ARGUMENTS

Read the target file first, then read `CLAUDE.md` to understand project conventions.

$ARGUMENTS can be:
- A view name: `CalendarCreateView`
- A file path: `src/views/CalendarCreateView.vue`

---

## Rules

1. Define a Zod schema for the form fields — place it **above** the component in the same file if it's small, or in the matching service file if it will be reused.
2. Use `toTypedSchema` from `@vee-validate/zod` to bridge zod → vee-validate.
3. Destructure `handleSubmit`, `defineField`, `errors`, `isSubmitting` from `useForm`.
4. Each field follows the `const [field, fieldAttrs] = defineField('fieldName')` pattern.
5. The submit button must be `disabled` while `isSubmitting` is `true`.
6. Show inline field errors below each input with `text-red-500 text-sm`.
7. On success, navigate away or emit a `saved` event — choose based on whether it's a modal or page.
8. On `HttpError` with status `422`, map `e.details` to form field errors using `setFieldError`.

---

## Pattern to insert

```vue
<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

// ─── Schema ──────────────────────────────────────────────────────────────────

const schema = z.object({
  // field: z.string().min(1, 'Required'),
})

type FormValues = z.infer<typeof schema>

// ─── Form ────────────────────────────────────────────────────────────────────

const { handleSubmit, defineField, errors, isSubmitting, setFieldError } = useForm({
  validationSchema: toTypedSchema(schema),
})

// const [fieldName, fieldNameAttrs] = defineField('fieldName')

const onSubmit = handleSubmit(async (values: FormValues) => {
  try {
    // await someStore.create(values)
    // router.push({ name: '...' })
  } catch (e) {
    if (e instanceof HttpError && e.status === 422 && e.details) {
      for (const [field, messages] of Object.entries(e.details)) {
        setFieldError(field as keyof FormValues, messages[0])
      }
      return
    }
    throw e
  }
})
</script>

<template>
  <form @submit.prevent="onSubmit" class="space-y-4">
    <!-- Example field -->
    <!--
    <div>
      <label class="block text-sm font-medium text-gray-700">Label</label>
      <input v-model="fieldName" v-bind="fieldNameAttrs"
             class="input mt-1 w-full" placeholder="..." />
      <p v-if="errors.fieldName" class="mt-1 text-sm text-red-500">{{ errors.fieldName }}</p>
    </div>
    -->

    <button type="submit" :disabled="isSubmitting" class="btn-primary">
      {{ isSubmitting ? 'Saving…' : 'Save' }}
    </button>
  </form>
</template>
```

After modifying the file, show the complete updated file content.
