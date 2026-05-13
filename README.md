# CLMS — Centralized Learning & Content Management System

A government-grade, **Next.js 14 + React + TypeScript + Tailwind** prototype of a
metadata-driven curriculum intelligence platform. Built on top of the
[UX4G design system](https://doc.ux4g.gov.in) tokens (Noto Sans typography,
`#613AF5` primary, government-spaced layouts, soft elevation, accessible
focus states) and themed end-to-end.

> **Prototype only.** Mock JSON data, no backend, no authentication — every
> service is a pure read-only function backed by deterministic seeded data so
> the dashboard, repository, review queue and analytics views remain
> consistent across reloads.

---

## Quick start

```bash
npm install
npm run dev
```

Open http://localhost:3000 — the root redirects to `/dashboard`.

```bash
npm run build       # production build
npm run start       # production server
npm run typecheck   # strict tsc
```

---

## What's included

| Route                     | Module                | Highlights                                                                                  |
| ------------------------- | --------------------- | ------------------------------------------------------------------------------------------- |
| `/dashboard`              | Overview              | Six KPI cards, status doughnut, 12-week trend, review queue, activity feed.                |
| `/content/create`         | Authoring             | 4-step stepper (Basics → Content → Metadata → Review), rich text editor, AI-assist panel.  |
| `/content/repository`     | Content Bank          | 120 seeded questions, advanced filters, tab counts, table/grid toggle, preview drawer.     |
| `/content/review`         | Review Workflow       | Triage queue, split preview, comment thread, full audit timeline, decision actions.        |
| `/curriculum`             | Curriculum Map        | Tree, table and relationship (subject ↔ chapter) pivot views.                              |
| `/themes`                 | Themes & Masters      | 10 masters (subjects, boards, grades, themes, chapters, topics, LOs, types, cognitive…).   |
| `/assessment-builder`     | Assessment Builder    | Approved bank + drag-to-section paper builder + live difficulty/marks summary + preview.   |
| `/analytics`              | Analytics             | Stacked status mix, LO coverage, turnaround, cognitive radar, quality polar, gap doughnut. |
| `/settings`               | System                | Profile, workspace, roles, integrations, notifications, appearance.                        |

---

## Architecture

```
src/
├── app/                       # App Router routes
│   ├── dashboard/
│   ├── content/{create,repository,review}/
│   ├── curriculum/  themes/   assessment-builder/  analytics/  settings/
│   └── layout.tsx · page.tsx (root redirect)
├── components/
│   ├── shell/                 # AppShell, AppSidebar, AppHeader, Breadcrumbs, PageHeader
│   ├── ui/                    # Card, Button, Modal, Drawer, Tabs, Stepper, Toast, DataTable,
│   │                          # FilterPanel, EmptyState, Skeleton, Tooltip, AnalyticsCard,
│   │                          # ChartContainer, SearchBar, StatusBadge, Icon
│   ├── forms/                 # RichTextEditor, MetadataPanel, OptionsEditor, QuestionPreview
│   ├── repository/            # QuestionCard
│   ├── workflow/              # ReviewTimeline
│   ├── curriculum/            # CurriculumTree
│   ├── dashboard/             # DashboardCharts, ActivityFeed, ReviewQueue
│   └── analytics/             # AnalyticsCharts
├── constants/                 # navigation menu
├── hooks/                     # useDebounce
├── lib/                       # cn, chart.js registration, date formatters
├── mock/                      # taxonomy, questions (PRNG-seeded), assessments
├── services/                  # contentService — pure read-only aggregations
├── store/                     # zustand stores (assessment builder + toast)
├── styles/                    # globals.css with UX4G tokens
└── types/                     # Question, ReviewEvent, Assessment, taxonomy types
```

### UX4G theming
- **Tokens** (`tailwind.config.ts` + `globals.css`): primary `#613AF5`, hover `#774BFF`,
  semantic `success #3C9718`, `danger #B7131A`, `warning #B77224`, `info #00AAFF`,
  ink/surface neutrals matching the UX4G reboot.
- **Typography**: Noto Sans via Google Fonts; fallback stack matches the UX4G CSS.
- **Components**: rounded-xl cards, soft elevation, government-grade focus rings.

### Mock data
- 120 questions generated with a deterministic mulberry32 PRNG (`mock/questions.ts`),
  20 LOs, 20 topics, 15 chapters, 12 themes, 5 subjects, 6 reviewers, 3 assessments.
- All workflow states (`draft → submitted → in_review → approved / rejected / archived`)
  appear in the dataset so every page has rich content out of the box.

---

## Stack

- **Next.js 14** App Router · Server + Client components
- **React 18**, **TypeScript 5**, strict mode
- **Tailwind CSS 3** with custom UX4G theme
- **Chart.js 4** + **react-chartjs-2** (Bar, Line, Doughnut, Polar, Radar)
- **Zustand** for the assessment builder + toast store
- **Noto Sans** webfont
- No backend, no database, no external services
