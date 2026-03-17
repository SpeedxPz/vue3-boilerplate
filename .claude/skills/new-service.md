---
name: new-service
description: Scaffold a new HTTP service file for a domain
---

Scaffold a new HTTP service file for the domain named: $ARGUMENTS

Read `CLAUDE.md` first to understand project conventions.

The domain name is lowercase singular (e.g. `calendar`, `event`, `subscription`).
The file is created at `src/services/<domain>.service.ts`.

---

## Rules

1. All calls go through the `http` client from `@/services/http` — never use `fetch` directly.
2. Export a plain const object named `<domain>Service` with methods: `list`, `getById`, `create`, `update`, `remove`.
3. Define `Create<Domain>Dto` and `Update<Domain>Dto` interfaces in the same file.
4. `Update<Domain>Dto` should use `Partial<Create<Domain>Dto>`.
5. Import domain types from `@/types`.
6. All methods must have explicit return type annotations.

---

## Template to generate

Create `src/services/<domain>.service.ts`:

```ts
import { http } from './http'
import type { <DomainType> } from '@/types'

// ─── DTOs ───────────────────────────────────────────────────────────────────

export interface Create<Domain>Dto {
  // fields matching the backend POST body
}

export type Update<Domain>Dto = Partial<Create<Domain>Dto>

// ─── Service ─────────────────────────────────────────────────────────────────

export const <domain>Service = {
  list(): Promise<<DomainType>[]> {
    return http.get('/<domain>s')
  },

  getById(id: string): Promise<<DomainType>> {
    return http.get(`/<domain>s/${id}`)
  },

  create(payload: Create<Domain>Dto): Promise<<DomainType>> {
    return http.post('/<domain>s', payload)
  },

  update(id: string, payload: Update<Domain>Dto): Promise<<DomainType>> {
    return http.put(`/<domain>s/${id}`, payload)
  },

  remove(id: string): Promise<void> {
    return http.delete(`/<domain>s/${id}`)
  },
}
```

After creating the file, confirm the path and show the full generated content.
