# CLAUDE.md — Fernando Castrillón Portfolio

## Project Purpose
Personal portfolio website for Fernando Castrillón García.
Goal: position him as a Backend Engineer with deep data science 
background. Target audience: international tech recruiters 
(US/English-speaking markets).

## Tech Stack
- Next.js 14 (App Router)
- Tailwind CSS (no external UI libraries)
- next-intl (EN/ES language toggle)
- Framer Motion (animations)
- Lucide React (icons)
- Deployed on Vercel

## Design Rules — Never Break These
- Dark mode only. Section backgrounds use the tonal ladder:
  `bg` `#0d0d0d` (neutral), `bg-cool` `#0c0f12`, `bg-warm` `#110e0c`.
  Never use a non-token background.
- Brand-primary accent is `#CC2936` (red) — CTAs, brand moments,
  selection, link underlines. Supporting accents `accent-cool`
  `#4DB8E8` (topical: code/data/research) and `accent-warm`
  `#E8A23A` (topical: teaching/human) are used one-per-surface.
  `success` `#3FB97A` is reserved for live/positive status pills.
- All landing-page section wrappers go through
  `components/ui/Section.tsx`. Do not hand-roll `<section>`
  backgrounds.
- Headings: Playfair Display (serif)
- Body: Inter
- Code/badges/labels: JetBrains Mono (monospace)
- No external UI component libraries (no shadcn, no MUI, 
  no Radix). Pure Tailwind only.
- All animations via Framer Motion only.

## i18n Rules — Always Enforce
- Every user-facing string must use next-intl translation keys.
- Never hardcode text in components.
- Locale files live in /messages/en.json and /messages/es.json.
- When adding new text, always update BOTH locale files.

## File Structure Conventions
- One component per file inside /components
- Reusable primitives (TechBadge, ProjectCard, TimelineItem) 
  live in /components/ui
- Page sections live in /components/sections
- No logic in page.tsx — it only composes section components

## Placeholders (Do Not Remove)
- /public/photo.jpg → profile photo (not yet added)
- /public/cv.pdf → CV file (not yet added)
- LinkedIn URL → marked as TODO in Contact component

## Content Is Intentional
Do not rewrite, summarize, or shorten any copy text unless 
explicitly asked. The wording in each section has been 
carefully crafted for recruiter targeting.

## When Adding a New Project Card
Follow the exact structure of existing ProjectCard components:
title, subtitle, status badge, 3 bullet points, tech badges, 
optional links. Do not invent a new layout.

## Responsive Behavior
- Mobile-first always
- Navbar collapses to hamburger on mobile
- Two-column layouts collapse to single column below md breakpoint