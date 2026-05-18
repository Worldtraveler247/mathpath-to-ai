<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project-specific notes (MathPath to AI)

These conventions were chosen deliberately. Don't undo them without a real reason.

- **Tailwind v3.4, NOT v4.** `tailwind.config.ts` is the v3 style (JS config, `@tailwind` directives in `globals.css`). Don't migrate to v4 piecemeal.
- **MDX via `next-mdx-remote/rsc`, NOT `@next/mdx`.** Lesson body lives in `content/lessons/{stageId}/{lessonId}.mdx`, read at render time in a Server Component via `lib/mdx.ts`. Plugins (`remark-math`, `rehype-katex`) are passed as function references — Turbopack's plugin-serialization rule does not apply because we're not using `@next/mdx`'s build-time MDX compilation.
- **Curriculum split:** `lib/curriculum.ts` is the single source of truth for stages + lesson metadata + practice problems. MDX files hold only the long-form explanation and worked examples. Problems are typed TS literals (not MDX) so the grader can read them as data.
- **Practice problem strings can contain `$...$`.** Render via `<ProblemText text={...} />` from `components/shared/Math.tsx`.
- **MDX can use `$inline$` and `$$display$$` math** (via `remark-math` + `rehype-katex`) and the custom `<WorkedExample>...</WorkedExample>` component (mapped in `MDXContent.tsx`).
- **Progress state** is in Zustand with localStorage persist (key `mathpath-progress-v1`, versioned). SSR-safe via `<HydrationGate>` — wrap any UI that reads persisted state.
- **Adding a new lesson:**
  1. Add a `Lesson` entry (real or via `stubLesson(...)`) to the right `Stage` in `lib/curriculum.ts`.
  2. Create `content/lessons/{stageId}/{lessonId}.mdx` with frontmatter `status: complete | stub`.
  3. Practice problems go in the `Lesson.practiceProblems` array — typed discriminated union.
  4. Rebuild — `generateStaticParams` picks the new lesson up automatically.
- **Adding a mastery exam:**
  1. Author the `Exam` in `content/exams/{stageId}.ts`.
  2. Set `masteryCheck` on the corresponding `Stage` in `lib/curriculum.ts`.
- **Tests** are vitest, file pattern `**/*.test.ts`. Run `npm run test`. Don't add component tests yet — only `lib/progress.ts` and `lib/exam-grading.ts` have tests because they're pure functions.
- **Accent color** is `hsl(var(--brand))` / `hsl(var(--primary))` in `globals.css`. Reference via `bg-primary` / `text-primary` only. **Never** use raw `bg-purple-600` — the color is intended to be swappable in one CSS line.

## What works today

- 6 stages, 53 lessons. **3 lessons fully authored** (Stage 1: linear-equations, systems-of-equations, functions-and-graphs). All others render the "Coming soon" stub.
- **1 functional mastery exam** (12 questions on Stage 1). Passing unlocks Stage 2 in the sidebar.
- Streak counter, completion checkmarks, overall %, all persisted to localStorage.
- `/settings` for theme info, progress export/import as JSON, full reset with confirm dialog.
- Stub stage exams (2–6) show a "coming in a future build phase" panel.

## What's deferred

- Stage 0 diagnostic placement quiz
- Cmd+K fuzzy search
- Content for the remaining 50 lessons (separate multi-month content effort)
- Mastery exams for stages 2–6
- True YouTube play-event tracking via IFrame API (current is an intersection-observer heuristic)
- Symbolic answer grading (numeric + multiple-choice only)
