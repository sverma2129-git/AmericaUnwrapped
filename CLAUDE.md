# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

# America Unwrapped

Digital history publication for high-school U.S. History and APUSH students (currently eight units: the Civil War, 1844–1865; Reconstruction, 1865–1877; the West, 1865–1898; the Gilded Age, 1865–1900; the Progressive Era, 1890–1920; the Vietnam War, 1945–1975; Watergate and the 1970s, 1972–1981; and Reagan and the end of the Cold War, 1981–1991; each with chapters and a study guide). Next.js 16 (App Router), React 19, Tailwind 4, TypeScript. Deployed as a static export to GitHub Pages: https://sverma2129-git.github.io/AmericaUnwrapped/ (page URLs have no trailing slash).

## Commands

- `npm run dev` — local dev server (http://localhost:3000)
- `npm run build` — static export to `./out`. Set `GITHUB_ACTIONS=true` to build exactly as CI does (adds the `/AmericaUnwrapped` basePath).
- `npm run lint` — ESLint
- `npm test` — Vitest, all `src/**/*.test.ts`
- `npx vitest run src/lib/__tests__/study.test.ts` — one test file; add `-t "name"` for one test
- `npm run validate` — source, citation and content integrity tests only (`src/data/__tests__/`)

## Architecture

- **Units.** Each unit defines a `UnitContent` (`src/types/unit.ts`) in `src/data/<unit>/unit.ts` and is listed in `UNITS` in `src/data/units.ts`, which also holds the cross-unit lookups (`unitParts`, `chapterPlace`, `unitNav`). The pages are shared: `src/components/unit/{UnitPage,ChapterPage,StudyGuidePage}.tsx`; each unit's route files under `src/app/<unit>/` are thin wrappers. Chapter ids, image ids and citation ids must be unique across the site: `src/data/site/` merges every unit's registries, and components read from there. Build addresses with `src/lib/unitPaths.ts` (`chapterHref` etc.), never by hand. `src/data/units.ts` is for server code; client components get unit data as props. A unit's images live in `public/images/<unit>/`, and each needs small (320px) and medium (800px) copies in `public/images/thumbs/{sm,md}/`.
- **Routes** (`src/app/`): `/`, `/about`, `/vietnam` (unit page and chapter index), `/vietnam/[slug]` (one static page per chapter via `generateStaticParams`), `/vietnam/study-guide`. `/vietnam-war` is a legacy meta-refresh redirect.
- **Two chapter layouts.** `src/app/vietnam/[slug]/page.tsx` renders `layered/LayeredChapter` when a chapter has `layout: 'layered'` and a `story` (scrollytelling beats, currently Chapters 1 and 4), otherwise `ChapterContent` (the standard layout: short version, narrative, sources, practice).
- **Data is the content.** Each chapter has three files, aggregated by top-level files that must stay thin:
  - `src/data/vietnam/chapters/NN-slug.ts` → `chapters.ts` (text, key events, module, layout)
  - `src/data/vietnam/registry/` → `sourceRegistry.ts` (sources and citations, with verification status)
  - `src/data/vietnam/study/` → `studyData.ts` (big question, takeaways, key terms, quiz)
  - Cross-chapter data: `studyGuide.ts` (presidencies, turning points, essay prompts), `timeline.ts`, `images.ts` (image registry).
- **Study tools are shared.** `src/components/study/guide/` (PracticeQuiz, FlashcardStudy, Glossary, …) power the study guide; `src/components/study/ChapterPractice.tsx` reuses them scoped to one chapter. Pure logic lives in `src/lib/` (`study.ts` collects quiz items and glossary entries, `citations.ts` decides what may be quoted, `readability.ts` scores reading level).
- **Images** appear only through `<Figure imageId>` / `<Thumb>` (`src/components/common/Figure.tsx`), backed by `IMAGE_REGISTRY`. Tests fail if a file in `public/images/vietnam` lacks an entry, or an entry lacks alt text, caption, creator or source.

## Rules

- **Never present a paraphrase as a primary-source quotation.** Only render quote marks via `isVerbatimQuotation()` in `src/lib/citations.ts` (requires `VERIFIED_QUOTATION` + `exactQuotation`). `landmarkMoment.quote` must match the registry exactly. Run `npm run validate` after touching any citation/source data.
- Source types and verification categories must use `CANONICAL_SOURCE_TYPES` / `CANONICAL_VERIFICATION_CATEGORIES` from `src/lib/citations.ts`.
- Never hardcode chapter counts or slugs — use `CHAPTER_COUNT`, `getChapter`, `getAdjacentChapters`, and the chapter `layout` field.
- **Writing follows `VOICE.md`** (plain, direct, sentence case, no ampersands in titles, one name per thing). `contentIntegrity.test.ts` enforces a banned-word list and a reading-level ceiling (grade 11 for summaries and takeaways, lower for layered stories). Quiz answer options are length-balanced by test; rewrite explanations, not options.
- Use theme color tokens (`brand`, `ink`, `ink-muted`, `rule`, `parchment`, …) from `src/app/globals.css`, not hex values. The whole site uses one free font, Newsreader, loaded via `next/font/google` in `src/app/layout.tsx`. `font-display`, `font-sans`, `font-serif`, `font-mono` and `font-type` all point to it, so don't add a second font. `h1`/`h2` with `font-display` are set to weight 600. The `reading` utility sets long-form body text.
- **Link previews and icons.** Every page sets its preview with `socialMeta()` from `src/lib/social.ts`, using a 1200×630 card in `public/og/` (`site.jpg`, `study-guide.jpg`, one per chapter id). A new chapter needs its own card. The site icon is `src/app/icon.svg`, with `favicon.ico` and `apple-icon.png` built from it.
- `output: 'export'` — no server-only features (API routes, ISR, server actions, `next/image` optimization, config redirects).
- `basePath` is `/AmericaUnwrapped` only when `GITHUB_ACTIONS` is set; use `next/link` for internal links.
- Pushing to `main` triggers `.github/workflows/deploy.yml` (lint → test → build → publish to `gh-pages`).
