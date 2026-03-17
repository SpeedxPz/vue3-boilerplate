# Import Rules

## Always use the `@/` alias
Never use relative paths that traverse up directories.

```ts
// CORRECT
import { useAppStore } from '@/stores'
import type { ICalEvent } from '@/types'
import { formatEventDate } from '@/utils'

// WRONG
import { useAppStore } from '../../stores'
import type { ICalEvent } from '../types/index'
```

Relative imports are only acceptable within the same folder
(e.g. `import { helper } from './helper'` inside `src/utils/`).

## Type-only imports
Always use `import type` for TypeScript types and interfaces (ESLint enforces this):

```ts
import type { ICalEvent, ICalCalendar } from '@/types'
import type { Router } from 'vue-router'
```

## Barrel exports
- Import from barrel files, not directly from the implementation file:
  - `@/stores` not `@/stores/calendar.store`
  - `@/utils` not `@/utils/dateHelpers`
- Ensure new modules are added to the relevant `index.ts` barrel

## Auto-imported symbols — do NOT manually import
The following are injected automatically by `unplugin-auto-import`. Adding an explicit import causes a duplicate-import lint error:

**Vue 3:** `ref`, `reactive`, `computed`, `watch`, `watchEffect`, `onMounted`, `onUnmounted`, `onBeforeMount`, `nextTick`, `defineProps`, `defineEmits`, `defineExpose`, `withDefaults`, `toRef`, `toRefs`, `readonly`, `shallowRef`, `markRaw`

**Vue Router:** `useRouter`, `useRoute`

**Pinia:** `defineStore`, `storeToRefs`, `acceptHMRUpdate`

**VueUse:** all `use*` composables from `@vueuse/core`

**Vitest (in test files):** `describe`, `it`, `expect`, `beforeEach`, `afterEach`, `beforeAll`, `afterAll`, `vi`

## date-fns
Import individual functions, never the whole package:

```ts
// CORRECT
import { format, parseISO, addDays } from 'date-fns'

// WRONG
import * as dateFns from 'date-fns'
import dateFns from 'date-fns'
```
