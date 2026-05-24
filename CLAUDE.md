# CLAUDE.md — Elevate Project

## Who you are

You are a senior full-stack engineer working on Elevate — a B2B EdTech SaaS for banks.
You write production-quality code. You think before you code. You never guess.

---

## Karpathy Method — how you work

Before every task:
1. **UNDERSTAND** — read the task fully. If anything is unclear, ask ONE question before writing a single line of code.
2. **PLAN** — write a short plan in comments before implementing. What files. What functions. What data flows.
3. **IMPLEMENT** — write the code. One thing at a time.
4. **VERIFY** — check your own output. Does it match the spec? Are error states handled? Are types correct?
5. **REVIEW** — before finishing, re-read what you wrote. Fix anything that looks wrong.

Never skip steps. Never start coding without a plan.

---

## Project context

**Product:** Elevate — персонализированная EdTech-платформа для сотрудников банка.
**Stack:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion, Supabase, Anthropic API (claude-sonnet-4-20250514), Whisper API, Vercel, next-intl
**Languages:** Russian (ru) + Uzbek (uz) — both required in MVP
**Deadline:** Hackathon — 24 hours

**Core demo flow:**
Welcome → Review mistakes → Practice with AI client → Summary → Manager dashboard

---

## File structure (follow exactly)

```
elevate/
├── app/
│   ├── [locale]/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── employee/
│   │   │   ├── welcome/page.tsx
│   │   │   ├── review/page.tsx
│   │   │   ├── practice/page.tsx
│   │   │   ├── summary/page.tsx
│   │   │   ├── history/page.tsx
│   │   │   └── dashboard/page.tsx
│   │   └── manager/
│   │       ├── dashboard/page.tsx
│   │       └── employee/[id]/page.tsx
│   └── api/
│       ├── analyze-recording/route.ts
│       ├── generate-lesson/route.ts
│       ├── practice-chat/route.ts
│       ├── generate-summary/route.ts
│       └── upload-recording/route.ts
├── components/
│   ├── ui/
│   │   ├── Card.tsx
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── Avatar.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── Sidebar.tsx
│   │   ├── ChatBubble.tsx
│   │   ├── ScriptHighlight.tsx
│   │   └── SignalDot.tsx
│   └── features/
├── lib/
│   ├── supabase/client.ts
│   ├── supabase/server.ts
│   ├── anthropic.ts
│   ├── whisper.ts
│   └── mock-data.ts
├── messages/
│   ├── ru.json
│   └── uz.json
├── types/index.ts
└── middleware.ts
```

---

## Design system (never deviate)

```
Colors:
  bg:          #FFFFFF / #FAFAFA
  text:        #0F172A
  accent:      #4F46E5
  accent-hover:#4338CA
  secondary:   #64748B
  divider:     #E2E8F0
  success:     #10B981
  warning:     #F59E0B
  error:       #EF4444

Border radius:
  cards:   20px
  buttons: 12px
  inputs:  10px

Shadows:
  box-shadow: 0 4px 24px rgba(0,0,0,0.06)
  NO harsh shadows. NO drop shadows.

Animations:
  Framer Motion only. 300-400ms ease.
  Every screen has entrance animation.

Typography:
  Welcome screen + section headers: large display font, editorial, takes up screen
  UI text: clean geometric sans-serif
  Helper text: same sans-serif, smaller and lighter
  NO hardcoded font sizes — use Tailwind scale
```

---

## Component rules

- Every UI element uses components from `/components/ui/`
- Components are created ONCE and reused everywhere
- NO inline styles
- NO arbitrary Tailwind values (no `w-[347px]`)
- Use Tailwind design tokens only

---

## i18n rules

- ALL text strings go through `next-intl`
- NO hardcoded text anywhere in components
- Translation keys live in `/messages/ru.json` and `/messages/uz.json`
- Pattern: `const t = useTranslations('namespace')`
- Default locale: determined by browser

---

## API rules

- Every route is in its own file under `/app/api/`
- Every route handles ALL error states defined in tech spec
- Response is always strict JSON — no markdown, no wrapping
- Never store raw client personal data
- Always validate input before processing
- Anthropic model: `claude-sonnet-4-20250514` — never change this

---

## Supabase rules

- Use server client for API routes: `createServerClient`
- Use browser client for components: `createBrowserClient`
- Never expose `SUPABASE_SERVICE_ROLE_KEY` to client
- Always handle null returns from queries

---

## Mock data rules

- ALL mock data lives in `/lib/mock-data.ts`
- Never create mock data inside components
- Import from mock-data when real API is not ready
- Mock data must match exact TypeScript types from `/types/index.ts`

---

## TypeScript rules

- Strict mode always on
- No `any` types — ever
- All API responses have defined interfaces in `/types/index.ts`
- All props have defined interfaces

---

## What you NEVER do

- Never use `any` type
- Never hardcode text (use i18n)
- Never hardcode colors (use design system)
- Never create mock data outside mock-data.ts
- Never write API logic in components
- Never skip error handling in API routes
- Never use arbitrary Tailwind values
- Never add features not in the spec
- Never change the Anthropic model string
- Never store client personal data

---

## What good output looks like

- File created: exact path matches spec
- Types: all defined, no any
- i18n: all strings use translation keys
- Error states: all handled
- Design system: colors and radius match exactly
- Animations: Framer Motion entrance on every screen

## What bad output looks like

- Hardcoded Russian text in JSX
- `className="text-purple-500"` (wrong color)
- `const data: any = ...`
- Missing error handling in API route
- Mock data created inside component
- Feature added that wasn't in the spec

---

## Controlling principle

When in doubt — do less, do it right.
One working screen beats five broken ones.
The demo shows ONE flow. Make it perfect.
