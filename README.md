# MathPath to AI

A free, structured math curriculum from basic algebra to the math used in modern AI engineering — softmax, cross-entropy, KL divergence, backpropagation, attention. Six gated stages, every concept tied back to where it shows up in real LLM work.

The audience: serious adult learners. The tone: Linear/Vercel-docs, not Duolingo.

## Status

v1 backbone shipped. The system is fully wired end-to-end with **3 lessons fully authored** out of ~53 planned. Remaining content is a multi-month authoring effort; the app already renders friendly "Coming soon" panels for stub lessons.

| | |
|---|---|
| Stages | 6 |
| Lessons total | 53 |
| Lessons fully authored | 3 (Stage 1) |
| Mastery exams | 1 (Stage 1, 12 questions) |
| Static pages built | 65 |
| Unit tests | 19 |

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run typecheck
npm run test
npm run build
```

Requires Node 20+.

## Stack

- **Next.js 16** App Router, TypeScript strict
- **Tailwind v3.4** + **shadcn/ui** (zinc base, custom purple accent)
- **next-mdx-remote/rsc** + **remark-math** + **rehype-katex** for MDX with server-rendered math
- **Zustand** + localStorage persist for progress, streak, mastery state
- **Vitest** for pure-function unit tests (streak math, exam grading)

See `AGENTS.md` for the project-specific conventions a future contributor (or AI agent) should respect.

## Adding a lesson

1. Add a `Lesson` entry to the appropriate `Stage` in `lib/curriculum.ts`. Use the `stubLesson({...})` helper for metadata-only lessons, or write the full literal for an authored lesson.
2. Create the MDX file at `content/lessons/{stageId}/{lessonId}.mdx` with frontmatter:
   ```yaml
   ---
   status: complete   # or "stub"
   videoPending: true
   lastReviewed: 2026-05-18
   ---
   ```
3. Add practice problems to `Lesson.practiceProblems` as typed objects (multiple-choice or numeric).
4. Restart `npm run dev` — `generateStaticParams` picks the new route up automatically.

Both `$inline$` and `$$display$$` LaTeX work inside MDX. Custom `<WorkedExample>...</WorkedExample>` blocks are mapped in `MDXContent.tsx`.

## Adding a mastery exam

1. Author the `Exam` object in `content/exams/{stageId}.ts`.
2. Set `masteryCheck` on the corresponding `Stage` in `lib/curriculum.ts`.

Passing a stage exam (≥80%) unlocks the next stage in the sidebar via the Zustand store. See `hooks/useStageMastery.ts`.

## Project layout

```
app/                       # App Router routes
  layout.tsx               # Root: fonts, sidebar shell, theme provider
  page.tsx                 # Dashboard
  lesson/[lessonId]/       # SSG over all 53 lessons
  stage/[stageId]/         # SSG over all 6 stages
  stage/[stageId]/exam/    # SSG over stages with exams (currently 1)
  settings/                # Reset, export/import progress JSON
components/
  layout/                  # Sidebar, TopBar, ThemeToggle, MobileSheet
  lesson/                  # LessonHeader, MDXContent, PracticeProblem, ...
  stage/                   # StageHeader, StageLessonRow, MasteryExamCTA
  exam/                    # ExamRunner, ExamQuestion, ExamResults
  shared/                  # Math, StreakBadge
  settings/                # SettingsClient
  providers/               # ThemeProvider, HydrationGate
  ui/                      # shadcn primitives — do not hand-edit
content/
  lessons/{stageId}/       # Long-form MDX bodies
  exams/{stageId}.ts       # Typed exam definitions
lib/
  curriculum.ts            # Single source of truth for stages + lessons
  exam-grading.ts          # Pure function: grade an exam
  mdx.ts                   # readLessonMDX from filesystem
  progress.ts              # Pure function: applyStreak
  progress-io.ts           # Export/import JSON schema validation
  youtube.ts               # parseVideoId + whitelisted sources
hooks/                     # useProgress, useStreak, useStageMastery
stores/useProgressStore.ts # Zustand with persist middleware
types/                     # curriculum, exam, progress
```

## Deploying

Recommended path: Vercel.

1. Push to GitHub (already configured if you cloned this repo).
2. Visit https://vercel.com/new, import the repo, accept all framework defaults.
3. No env vars needed.

After first deploy: `git push origin main` triggers a new deploy. PR branches get preview URLs automatically.

## Why this exists

Most "math for ML" resources are either too shallow (motivational playlists, no rigor) or too academic (graduate textbooks divorced from AI context). MathPath threads the needle: rigorous progression, every concept tied back to real AI engineering work, only verified free video sources.
