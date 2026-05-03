# Project Context — Fernando Castrillón Portfolio

## About this document

This is a snapshot of the project as of the date you're reading it, written so a fresh AI assistant (or human collaborator) can pick up work without having to re-read every file. It captures (a) the current state — file structure, design tokens, primitives — and (b) the design decisions that produced that state, so you understand the *why*, not just the *what*. If anything in this document conflicts with the live code, the live code wins; if it conflicts with `CLAUDE.md`, treat it as a more recent update.

---

## 1. Project purpose & audience

Personal portfolio website for **Fernando Castrillón García**.

- **Goal**: position him as a Backend Engineer with deep data science background.
- **Target audience**: international tech recruiters, US/English-speaking markets.
- **Languages supported**: English (default) and Spanish, via `next-intl`.

The wording in each section is intentional and recruiter-tuned. Do not rewrite, summarize, or shorten copy unless explicitly asked.

---

## 2. Tech stack & dependencies

- **Framework**: Next.js 14.2.33 (App Router)
- **Styling**: Tailwind CSS — no external UI libraries (no shadcn, MUI, Radix, etc.)
- **i18n**: `next-intl` ^3.21.1 (EN/ES)
- **Animations**: `framer-motion` ^11.11.9 (only — no other animation libs)
- **Icons**: `lucide-react` ^0.453.0
- **React**: ^18.3.1
- **Deployment target**: Vercel

### npm scripts

```json
{
  "dev":   "next dev",
  "build": "next build",
  "start": "next start",
  "lint":  "next lint"
}
```

---

## 3. File structure

```
.
├── app/
│   ├── globals.css
│   └── [locale]/
│       ├── layout.tsx          # loads fonts, NextIntlClientProvider, root <html>
│       └── page.tsx            # composes Navbar + 7 sections only
│
├── components/
│   ├── Navbar.tsx              # fixed glass header
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Stack.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   ├── Teaching.tsx
│   │   ├── Contact.tsx
│   │   ├── DotGrid.tsx         # animated dot grid behind Hero
│   │   └── ProjectDiagram.tsx  # custom diagram for featured project
│   └── ui/                     # reusable primitives
│       ├── Section.tsx         # wraps every page section (tone + glow)
│       ├── SectionHeading.tsx
│       ├── SectionLabel.tsx
│       ├── ProjectCard.tsx
│       ├── TimelineItem.tsx
│       ├── TechBadge.tsx
│       └── StatusPill.tsx
│
├── i18n/                       # next-intl routing/config
├── messages/
│   ├── en.json
│   └── es.json
├── public/
│   └── PLACEHOLDERS.md         # photo.jpg / cv.pdf not yet added
├── middleware.ts
├── next.config.mjs
├── tailwind.config.ts
├── postcss.config.js
├── tsconfig.json
├── package.json
├── CLAUDE.md
└── PROJECT_CONTEXT.md          # this file
```

**Conventions**:
- One component per file under `components/`.
- Reusable primitives live in `components/ui/`.
- Page sections live in `components/sections/`.
- `app/[locale]/page.tsx` contains **no logic** — it only composes section components in order.

---

## 4. Design system — current state

### 4.1 Color tokens (Tailwind `theme.extend.colors`)

All values verbatim from `tailwind.config.ts`.

| Token | Hex | Role |
|---|---|---|
| `bg` | `#0d0d0d` | neutral page background |
| `bg-cool` | `#0c0f12` | cool-tinted background tone (hue ~210) |
| `bg-warm` | `#110e0c` | warm-tinted background tone (hue ~30) |
| `surface` | `#161616` | card/container background |
| `badge-bg` | `#1a1a1a` | TechBadge background |
| `border` | `#2a2a2a` | card borders, dividers, timeline line |
| `offwhite` | `#E8E8E8` | primary text (headings, body) |
| `muted` | `#888888` | secondary text (metadata, subtitles) |
| `accent` | `#CC2936` | **brand-primary red** — CTAs, brand moments, selection, link underlines |
| `accent-cool` | `#4DB8E8` | topical cyan — code/data/research surfaces |
| `accent-warm` | `#E8A23A` | topical amber — teaching/human surfaces |
| `success` | `#3FB97A` | reserved for live/positive status pills |

**Rules**:
- `accent` (red) is the brand. Supporting accents (`accent-cool`, `accent-warm`) are **topical only** and used **one per surface**.
- Never use raw Tailwind palette colors (`bg-blue-500`, `text-green-400`, etc.). All color must come from a token.
- Never hand-roll `<section>` backgrounds. Backgrounds are owned by the `Section` wrapper (see §5).

### 4.2 Font tokens (Tailwind `theme.extend.fontFamily`)

| Slot | Stack | Notes |
|---|---|---|
| `font-sans` | `var(--font-inter), Inter, system-ui, sans-serif` | body text |
| `font-serif` | `var(--font-jetbrains), JetBrains Mono, monospace` | currently aliased to JetBrains Mono per user preference (see §10) |
| `font-mono` | `var(--font-jetbrains), JetBrains Mono, monospace` | code/badges/labels |

CSS variables are bound in `app/[locale]/layout.tsx` from `next/font/google`:
- `Inter` → `--font-inter`
- `Playfair_Display` → `--font-playfair` (loaded but currently unused — see §11)
- `JetBrains_Mono` → `--font-jetbrains`

---

## 5. The `Section` wrapper

Every landing-page section is wrapped in `<Section>` (`components/ui/Section.tsx`). It owns the section background, the optional radial glow, the anchor `id`, and the scroll offset. Inner JSX of each section (motion wrappers, `mx-auto max-w-*` containers, content) is unaffected.

### 5.1 API

```tsx
type Tone = "neutral" | "cool" | "warm";   // ambient side-glow tint
type Glow = "red" | "cool" | "warm" | "none"; // optional central halo

<Section id="..." tone="..." glow="..." className="...">
  {/* original section content */}
</Section>
```

### 5.2 Implementation (verbatim — reuse this when adding a new section)

```tsx
import type { CSSProperties, ReactNode } from "react";

type Tone = "neutral" | "cool" | "warm";
type Glow = "red" | "cool" | "warm" | "none";

const toneRgb: Record<Tone, string | null> = {
  neutral: null,
  cool: "77, 184, 232",
  warm: "232, 162, 58",
};

const glowRgb: Record<Glow, string | null> = {
  none: null,
  red: "204, 41, 54",
  cool: "77, 184, 232",
  warm: "232, 162, 58",
};

export default function Section({
  id, tone = "neutral", glow = "none", className = "", children,
}: {
  id: string; tone?: Tone; glow?: Glow;
  className?: string; children: ReactNode;
}) {
  const layers: string[] = [];
  const tRgb = toneRgb[tone];
  if (tRgb) {
    layers.push(
      `radial-gradient(60% 45% at 0% 50%, rgba(${tRgb}, 0.10), transparent 75%)`,
      `radial-gradient(60% 45% at 100% 50%, rgba(${tRgb}, 0.10), transparent 75%)`
    );
  }
  const gRgb = glowRgb[glow];
  if (gRgb) {
    layers.push(
      `radial-gradient(50% 50% at 50% 50%, rgba(${gRgb}, 0.04), transparent 75%)`
    );
  }

  const overlayStyle: CSSProperties | undefined =
    layers.length > 0 ? { backgroundImage: layers.join(", ") } : undefined;

  return (
    <section
      id={id}
      className={`anchor-offset relative isolate bg-bg ${className}`}
    >
      {overlayStyle && (
        <div
          aria-hidden
          style={overlayStyle}
          className="pointer-events-none absolute inset-0 -z-10"
        />
      )}
      {children}
    </section>
  );
}
```

**Why this shape**: the section's base is always `bg-bg` (`#0d0d0d`). Tone is rendered as two side-anchored radial glows (left + right edges, vertically centered) plus an optional central halo. This means adjacent sections always meet at pure `#0d0d0d`, so the boundary is invisible — no horizontal seam.

### 5.3 Section → tone/glow mapping (Hero → Contact)

Pattern: **N–W–C–N–C–W–N** (no two adjacent sections share a tone).

| # | Section | tone | glow | Rationale |
|---|---|---|---|---|
| 1 | Hero | `neutral` | `red` | brand entry |
| 2 | About | `warm` | `warm` | human/bio |
| 3 | Stack | `cool` | `cool` | code/tech |
| 4 | Projects | `neutral` | `red` | flagship showcase |
| 5 | Experience | `cool` | `cool` | timeline/data |
| 6 | Teaching | `warm` | `warm` | academic |
| 7 | Contact | `neutral` | `red` | closing CTA |

---

## 6. Navbar — glass treatment

`components/Navbar.tsx`. Always glassy; intensifies on scroll past 12 px.

```tsx
className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-xl backdrop-saturate-150 border-b ${
  scrolled
    ? "bg-white/[0.04] border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
    : "bg-white/[0.02] border-white/5"
}`}
```

- `backdrop-blur-xl` + `backdrop-saturate-150` always on.
- Faint white tint (`white/[0.02]` → `white/[0.04]` on scroll) lifts it visually above the dark page.
- Hairline border in `white/5` → `white/10` on scroll for definition.
- Mobile menu (hamburger) uses `bg-bg/95 backdrop-blur` — denser for legibility.

---

## 7. i18n rules

- Every user-facing string **must** use `useTranslations` from `next-intl`. No hardcoded text in components.
- Locale files: `messages/en.json` and `messages/es.json`.
- When adding new text, update **both** locale files.
- Top-level keys in `en.json`: `about`, `contact`, `experience`, `hero`, `nav`, `projects`, `stack`, `teaching`.
- Routing is locale-prefixed via `next-intl` middleware (`/en/...`, `/es/...`).

---

## 8. Reusable UI primitives (`components/ui/`)

| Component | Purpose | Tokens used |
|---|---|---|
| `Section.tsx` | Page-section wrapper (tone + glow + anchor) | `bg`, side-glow rgbas |
| `SectionHeading.tsx` | Large `<h2>` for section titles | `offwhite`, `font-serif` |
| `SectionLabel.tsx` | Mono uppercase eyebrow above heading | `accent`, `font-mono` |
| `TechBadge.tsx` | Pill rendering a tech name | `badge-bg`, `accent` (15% border), `accent` text |
| `ProjectCard.tsx` | Project block (title, status pill, bullets, techs, links, optional diagram) | `surface`, `border`, `offwhite`, `muted`, `accent` (hover border) |
| `TimelineItem.tsx` | Experience timeline row (date, company, role, desc) | `accent` (dot), `border` (line), `offwhite`, `muted`, `accent` (role) |
| `StatusPill.tsx` | Small uppercase mono pill — variants `live` / `research` / `production` | `success` / `accent-cool` / `accent-warm` (10% bg, 30% border, full text) |

### `StatusPill` variant → token mapping

```ts
const styles: Record<Variant, string> = {
  live:       "bg-success/10 text-success border-success/30",
  research:   "bg-accent-cool/10 text-accent-cool border-accent-cool/30",
  production: "bg-accent-warm/10 text-accent-warm border-accent-warm/30",
};
```

---

## 9. Adding new things — quick recipes

**New section**:
1. Create `components/sections/MyNew.tsx`.
2. Wrap outer element in `<Section id="mynew" tone="..." glow="..." className="px-6 py-24 md:py-32">` — choose tone/glow so it doesn't break the N–W–C alternation.
3. Use `SectionLabel` + `SectionHeading` for the header.
4. All copy through `useTranslations("mynew")`; add `mynew` key block to both `en.json` and `es.json`.
5. Add `<MyNew />` to `app/[locale]/page.tsx` in the right order.

**New project card**: follow the exact structure of existing `ProjectCard` callers in `components/sections/Projects.tsx` — title, subtitle, status (variant + label), 3 bullets, tech badges, optional links, optional diagram. Do not invent a new layout.

**New translation string**: add the key in **both** `messages/en.json` and `messages/es.json`. Reference via `useTranslations(<scope>)` then `t("key")`.

---

## 10. Recent design decisions (this session)

- **Tonal ladder + supporting accents**. Expanded the palette from a single dark + red to: 3 background tones (`bg`, `bg-cool`, `bg-warm`), 3 accent colors (`accent`, `accent-cool`, `accent-warm`), and a `success` green. Brand-primary red is preserved for CTAs/selection; supporting accents are topical and used one-per-surface.
- **Centralized section wrapper**. Created `components/ui/Section.tsx` so every landing-page section consumes the same primitive for background + glow + anchor. Section files no longer hand-roll `<section>` backgrounds.
- **Section transitions iteration**. We tried several approaches in order: solid tonal backgrounds (visible horizontal seams between sections) → vertical gradient fade to neutral at top/bottom (still felt like a band) → **final design: side-anchored radial glows + optional central halo** with a pure `#0d0d0d` base. Adjacent sections now always meet at pure black so the boundary is invisible. Glow alphas (`0.10` for tone sides, `0.04` for central halo) were softened in a final pass for subtlety.
- **StatusPill tokenized**. Replaced ad-hoc `green-500/blue-500/orange-500` Tailwind classes with the new `success`/`accent-cool`/`accent-warm` tokens. Also replaced the inline hardcoded blue badge in `Teaching.tsx` with `<StatusPill variant="research">`. There are now **zero hardcoded color classes** in `components/` and `app/`.
- **Glass-style Navbar**. The header is always glassy via `backdrop-blur-xl` + `backdrop-saturate-150` over a faint white tint. On scroll past 12 px, the tint intensifies and a soft drop shadow appears for depth.
- **Font experiment (open)**. The user asked to point the `serif` slot at JetBrains Mono temporarily, so `font-serif` and `font-mono` currently both resolve to JetBrains Mono. `Playfair_Display` is still imported but unused (see §11).

---

## 11. Known divergences & placeholders

These are *intentional open items*, not bugs to silently fix:

- **Playfair loaded but unused**. `app/[locale]/layout.tsx` still imports `Playfair_Display` from `next/font/google` and binds `--font-playfair`, but Tailwind no longer references it (`font-serif` is mapped to JetBrains). Until the font swap is finalized, this is a redundant font request.
- **CLAUDE.md is out of sync** with the font swap. It still says "Headings: Playfair Display (serif)". Don't auto-correct this — confirm with the user whether to revert Tailwind to Playfair or update CLAUDE.md.
- **Profile photo placeholder**. `public/photo.jpg` does not exist. Hero currently shows a styled `<span>` fallback inside the circular ring. The replacement code is commented in `Hero.tsx`: `{/* Replace with: <Image src="/photo.jpg" alt="..." fill className="object-cover" /> */}`.
- **CV placeholder**. `public/cv.pdf` does not exist. Download CTA points to it.
- **LinkedIn URL TODO**. `Contact.tsx` has the LinkedIn `href` as `https://www.linkedin.com/` with a `// TODO` comment — needs the real profile URL.

---

## 12. Operational notes

- **Tailwind config changes don't always hot-reload.** After editing `tailwind.config.ts`, restart `npm run dev` and hard-reload the browser (`Ctrl+Shift+R`).
- **Type check**: `npx tsc --noEmit` (no separate script in `package.json`).
- **Git status snapshot at time of writing**: many modified section files + new `components/ui/Section.tsx` are staged-but-uncommitted from the design-system refresh; only `e1c6bc3 initial commit` exists in history.
