# Cinematic Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Give the GenuineIT site film and photography throughout, and a shorter, image-led home page.

**Architecture:** Generated media is optimised into `public/media/` at two widths. `src/content/media.ts` is the only
place that maps pages to images; `Photo` renders one; `PageHero`, cards and `CTASection` consume it.

**Tech Stack:** Next.js 15 static export, Tailwind v4, Playwright, ffmpeg/Pillow, Higgsfield.

**Spec:** docs/superpowers/specs/2026-12-25-cinematic-redesign-design.md

## Global Constraints
- No copy, URL, redirect, form or LCA change. No new runtime dependencies.
- Generated images are decorative: `alt=""`. Same-origin media only.
- WebP at 960w and 1920w; hero film at most 4 MB, muted, no audio track.
- At most 150 Higgsfield credits.

## Review Focus
- Phone visitor: the film must not be requested at all.
- Reduced motion: the still shows and no film plays.
- Film fails or autoplay is refused: the still stays visible.
- Visitor wants to stop the motion: a visible pause control (WCAG 2.2.2).
- A new service/solution/industry added without an image: falls back to its group's image, never a broken one.

### Task 1: Media library
**Files:** create `public/media/*.webp`, `public/media/hero.mp4`, `src/content/media.ts`, `src/components/ui/Photo.tsx`,
`tests/media.spec.ts`; modify `scripts/generate-redirects.mjs` (cache rules for webp and mp4).
**Produces:** `type MediaKey`; `mediaSrc(key: MediaKey, width: 960 | 1920): string`;
`pageMedia(section: Section, slug: string, group: string): MediaKey`;
`Photo({ media, sizes, priority?, className? })`.
- [ ] Test: every industry has a distinct image; every catalog hero image returns 200
- [ ] Generate, review by eye, optimise, implement, commit

### Task 2: Templates
**Files:** modify `PageHero`, `Cards`, `DetailTemplate`, `CatalogGroups`, `CTASection`, and pages that use `PageHero`.
**Consumes:** Task 1. **Produces:** `PageHero` prop `media?: MediaKey`; `IndustryCard` prop `media: MediaKey`.
- [ ] Test: `/industries/oil-gas/` hero shows its own image; axe passes on every route
- [ ] Implement, commit

### Task 3: Home page
**Files:** create `src/components/sections/HeroFilm.tsx`; modify `src/app/page.tsx`, `src/styles/globals.css`.
- [ ] Tests: film requested on desktop with motion allowed; not requested on phone; not requested with reduced
  motion; pause button toggles playback; still visible when the film request fails
- [ ] Implement, commit

### Task 4: Verify and document
- [ ] Full Playwright suite, typecheck, contrast over photos, page weight, visual check at phone/tablet/desktop
- [ ] Update `docs/design-system.md`, `docs/owner-approval-required.md`, `docs/screenshots`; commit; push
