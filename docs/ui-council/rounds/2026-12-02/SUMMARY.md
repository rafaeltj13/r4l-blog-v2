# UI Council: round 1 (2026-12-02)

Members: [sonnet](sonnet.md) (Claude Sonnet 5.5), [sol](sol.md) (GPT-6.2 Sol),
[deepseek](deepseek.md) (DeepSeek V4.1 Flash). Each reviewed independently against
[RUBRIC.md](../../RUBRIC.md) using the code, 26 screenshots and the running dev server.

## Scoreboard

**Council score: 58.7 / 100** (sonnet 63.4, deepseek 59.8, sol 52.8)

| Metric | Weight | sonnet | sol | deepseek | Mean | Spread | Points lost |
|---|---:|---:|---:|---:|---:|---:|---:|
| Accessibility | 14 | 5 | 4 | 5 | **4.7** | 1 | **7.5** |
| Color, contrast & theming | 12 | 6 | 4 | 5 | **5.0** | 2 | **6.0** |
| Responsiveness & mobile | 12 | 6 | 5 | 6 | 5.7 | 1 | 5.2 |
| Typography & readability | 12 | 6 | 6 | 6 | 6.0 | 0 | 4.8 |
| Visual hierarchy & layout | 12 | 7 | 6 | 7 | 6.7 | 1 | 4.0 |
| Consistency & design system | 10 | 7 | 6 | 6 | 6.3 | 1 | 3.7 |
| Interaction states | 8 | 6 | 5 | 6 | 5.7 | 1 | 3.5 |
| Navigation & IA | 8 | 7 | 6 | 6 | 6.3 | 1 | 2.9 |
| Perceived performance | 6 | 7 | 5 | 6 | 6.0 | 2 | 2.4 |
| Brand & identity | 6 | 8 | 7 | 8 | **7.7** | 1 | 1.4 |

"Points lost" = weight × (10 − mean) / 10, i.e. where the 41 missing points are.
Accessibility and color alone account for 13.5 of them.

**What everyone agrees on:** the brand is the strongest part (Bungee wordmark,
personal copy, the "digital me" chat, real screenshots). The site looks like a
person, not a template. The weakest parts are accessibility basics and contrast,
largely because of components that bypass daisyUI tokens and 32 themes that
were never checked for contrast.

**Where they disagree:** Sol is consistently ~1 point harsher. The two
2-point spreads have clear causes. On color, Sol and DeepSeek measured pixel
contrast and found actual AA failures in dark mode, while Sonnet judged it by eye.
On performance, Sol and DeepSeek weighed the blank blog hero and the SSR
`opacity:0` from `v-motion`, which Sonnet did not raise.

## Consensus findings

**Raised by all three members**

| # | Sev | Finding | Members | Effort |
|---|---|---|---|---|
| C1 | P0 | `AppTabs` are `<a role="tab">` with no href/tabindex/`aria-selected`/tabpanel: Experience tabs are unreachable by keyboard. | sonnet-2, sol-1, deepseek-4 | S–M |
| C2 | P0 | Hard-coded colors break themes: CV FAB `text-white` on `bg-primary`; CV dialog tailoring block uses `text-slate-*` (measured 1.5:1 in dark); résumé fixed white/slate. | sonnet-9, sol-10, deepseek-1 | S |
| C3 | P0 | On-screen résumé is print-sized (9–12px); at 390px the contact row overflows the sheet and the FAB covers text. | sonnet-19, sol-2, sol-9, deepseek-8 | M |
| C4 | P0/P1 | CV download is an icon-only FAB with no accessible name, hidden on Experience → Resume. No CV/contact CTA on home or header. | sonnet-1, sonnet-17, sol-12, deepseek-24 | S |
| C5 | P1 | Nested `<main>` on home (layout + `index.vue:155`). | sonnet-3, sol-20, deepseek-2 | S |
| C6 | P1 | Theme and language triggers are unnamed `div role=button`; no `aria-expanded`, Esc, or selected state. | sonnet-4, sol-6, deepseek-3, deepseek-20 | S–M |
| C7 | P1 | Muted text built from opacity (`/40`–`/60`, stacked `opacity-50` in chat) fails AA in both themes. | sonnet-8, sol-4, deepseek-6 | S |
| C8 | P1 | Theme applied only in `onMounted` (light flash for saved themes); `theme-color` meta ignores the chosen theme. | sonnet-10, sol-10, deepseek-10, deepseek-23 | M |
| C9 | P1 | Touch targets: social icons 20px, gallery dots 32px, small chat submit; mobile header crams 6 controls next to the logo. | sonnet-6, sol-11, deepseek-5 | S |
| C10 | P1 | Chat: no textarea label, no `aria-live` log, submit re-enables mid-request, error has no retry, no starter prompts. | sonnet-12, sol-7, sol-15, sol-18, deepseek-19 | S–M |
| C11 | P1 | No skip link, unlabeled `<nav>`s, no footer. | sonnet-5, sol-20, deepseek-5, deepseek-24 | S |
| C12 | P1 | Blog/post hero: no placeholder, srcset has junk `1w`/`2w` candidates (chair verified), portrait images letterboxed; hero rendered blank in captures. | sonnet-16, sol-19, deepseek-9 | S |
| C13 | P1 | Bungee all-caps used for long multi-line titles (name, "ROLE – COMPANY / CLIENT"); post titles silently switch to Exo 2. | sonnet-7, sol-21, deepseek-16 | M |

**Raised by two members**

| # | Sev | Finding | Members | Effort |
|---|---|---|---|---|
| C14 | P0/P1 | `text-primary` as text and chips fail in dark (3.4:1 and 3.1:1); home role heading ~2.7:1. | sol-3, deepseek-7 | M |
| C15 | P1 | `v-motion` ships `opacity:0` in SSR (blank until hydration, no-JS blank); JS motion/smooth scroll ignore reduced-motion. | sol-20, deepseek-10 | M |
| C16 | P1 | Mobile nav sheet has no visible close button; dialogs unnamed; focus not returned on close. | sol-8, deepseek-12 | S |
| C17 | P1 | Home section nav is `lg:` only; very long mobile home with no jump nav; buttons don't set URL fragments. | sonnet-11, sol-17 | M |
| C18 | P1/P2 | `/projects` drops the screenshots and icons that home shows; every card uses a generic folder icon. | sol-16, deepseek-18 | M |
| C19 | P2 | `prose prose-lg` is inert (no `@tailwindcss/typography`); home about copy runs ~88ch. | sonnet-14, deepseek-15 | S |
| C20 | P2 | Doubled spacing (grid gap + component margin) in projects and home experience. | sol-14, deepseek-14 | S |
| C21 | P2 | No shared `PageHeader`/`SectionHeading`; page paddings, h1 sizes and Bungee usage (inline style vs `font-title`) differ per page. | sonnet-15, deepseek-17 | M |
| C22 | P2 | Oversized images: 2 MB avatar source, 627 KB JPEG for a 40px chat avatar. | sol-24, deepseek-21 | S |
| C23 | P2 | Naming: "Relevant projects" (home) and "Projects" tab (Experience) mean client work; nav "Projects" means personal work. | sonnet (rationale), sol-22 | S |

**Single-member findings worth keeping**

- **sol-13 (P1):** a CV tailoring response can arrive after the description changed or the dialog closed, and it still triggers a download. This is a correctness bug, not only a UI one.
- **sol-5 (P1):** noLag's gallery controls only appear on hover or focus-within, and noLag has no link inside it, so they're unreachable by keyboard.
- **deepseek-4:** the Experience page has two `<h1>`s (the page title and the résumé name).
- **deepseek-11:** pt-BR has no addressable URL (`no_prefix` strategy) and no `hreflang`. This is a product decision; see below.
- **deepseek-13, 22, 25:** mixed relative/absolute dates, dead config (`tailwind.config.ts`, devtools always on, scrollbar classes with no plugin), no confirmation after a CV download.
- **sonnet-13, 21:** untranslated `aria-label`s, generic "Avatar" alt text, saturated stock chat bubble.

## Backlog

**Wave 1: accessibility and contrast quick wins** (mostly S, mechanical)
C1, C2, C4 (label the FAB and add a visible "Download CV" by the résumé and on home),
C5, C6, C7, C9, C11, C16, C19, deepseek-4 (single h1).
This targets the two heaviest metrics.

**Wave 2: theming foundation** (M)
C8 (set `data-theme` before paint from a cookie or inline script, sync `theme-color`),
C14 (a contrast-safe link/accent color for dark themes), C15 (visible SSR state for
`v-motion`, motion gated on `prefers-reduced-motion`).

**Wave 3: content surfaces** (M)
C3 (responsive screen résumé, print sizes only in the PDF), C10 and sol-13 (chat and
CV tailoring states, labels, retry, race fix), C12 (hero image).

**Wave 4: design system and IA polish** (M–L)
C13 (typography rules), C21 (`PageHeader`/`SectionHeading`), C17 (mobile section nav),
C18 (projects imagery), C20, C22, C23, dates, dead config.

## Decisions for the owner

1. **Themes:** keep all 32 daisyUI themes, or curate to a few that pass contrast? Curating makes C2, C7, C8 and C14 much cheaper to verify.
2. **Bungee scope:** limit it to the wordmark, h1 and section titles, and set entry titles in Exo 2?
3. **pt-BR URLs:** switch to `prefix_except_default` (`/pt-BR/...` plus `hreflang`), or keep cookie-only?

## Chair notes

- **pt-BR captures:** these show a 404. That's a capture bug, not a site bug: the site uses `no_prefix`, so the next round must set the `i18n_redirected=pt-BR` cookie instead of visiting `/pt-BR`. Sol verified the Portuguese render through the cookie.
- **Devtools pill:** screenshots include the Nuxt devtools pill. The next round could capture a production build (`bun run build && bun run preview`) to remove it and get realistic performance.

## Applied (identity-neutral)

Implemented on 2026-12-02, not yet committed. After-fix captures are in
`screenshots-after/` (git-ignored).

| Item | Change |
|---|---|
| C1 | `AppTabs` are `<button role="tab">` with `aria-selected`, roving tabindex, arrow/Home/End keys and linked tabpanels. |
| C2 (partial) | CV FAB uses `text-primary-content`; the tailored-CV block uses `base-content` tokens instead of `slate-*`. The paper résumé palette is unchanged. |
| C4 (partial) | CV FAB has an accessible name (i18n). |
| C5, deepseek-4 | One `<main>` per page; one `h1` on `/experience` (résumé name is an `h2`, same look). |
| C6 | Theme and language triggers are real buttons with labels, `aria-expanded`, Escape and focus return, arrow keys, and checked state (`useDropdownMenu.ts`). |
| C7 | Muted text raised from `/40`–`/50` to `/60`: 4.64:1 light, 6.19:1 dark. Stacked opacity removed. |
| C8 | The saved theme is applied before first paint by an inline head script; `theme-color` follows the theme; the dark-theme list lives in `app/utils/theme.ts`. |
| C9 (partial) | Invisible hit areas: social icons 36×44, gallery dots 32×44, chat submit 44px tall. |
| C10 (partial), sol-7, sol-18 | Labelled chat and job-description inputs, `role="log"` + `aria-live`, submit disabled while a reply is pending, Retry on failure, visible composer focus. |
| C11 (partial) | Skip link to `#main-content`; every `<nav>` labelled. |
| C12 | Hero srcset is 640/800/1280/1600w (the junk 1w/2w came from a bare `100vw` in `sizes`), with intrinsic size and a blurred placeholder. Thumbnails fixed the same way. |
| C15 | SSR no longer ships `opacity:0`: content is visible without JS, entrances look the same with JS, and reduced motion disables them and the scripted smooth scroll. Content is revealed after 3 s even if the app never mounts. |
| C16, sol-8 | Named dialogs, a close button in the mobile sheet, and focus returns to the opener. |
| C19 | Inert `prose prose-lg` removed (no visual change). |
| sol-2 | Résumé contact row wraps below 640px (no overflow at 390px). |
| sol-13 | Tailoring requests are cancelled when the description changes or the dialog closes; stale results never download. |
| sol-24 | Chat avatar served at 40/80px WebP instead of a 627 KB JPEG. |
| sonnet-13 | Translated aria-labels, descriptive avatar alt, decorative logo alt inside a labelled link. |
| deepseek-22 | `tailwind.config.ts` removed (unused), devtools on in development only, scrollbar plugin classes removed. |
| (chair) | The CV dialog's tailoring button used `uil:magic`, which does not exist, so it rendered no icon; it is now `uil:robot`. |

Correction to the round: the "blank" blog hero in the round-1 captures was mostly a capture
artifact. Headless full-page screenshots skip painting async-decoded images, and a normal
viewport screenshot shows the hero fine. The junk srcset candidates were real.

## Waiting for the owner

- **C14:** dark-mode `text-primary` as text is 3.4:1, and the home role line about 2.7:1. Fixing it needs a lighter purple for text in dark themes.
- **C3:** the on-screen résumé uses 9–12px text, and the CV FAB covers it on mobile. Needs a screen type scale or a moved button.
- **C4:** a visible "Download CV" button (by the résumé, on home or in the header).
- **C9:** full 44×44 targets need wider icon spacing, or socials moved into the mobile menu.
- **B1–B3:** theme curation (contrast is verified for light and dark only), Bungee scope (C13), pt-BR URLs with hreflang.
- **Layout and copy changes:** footer (C11), chat starter prompts (C10), mobile section nav (C17), project imagery (C18), spacing and heading unification (C20, C21), section naming (C23).

## Validate

Brief: `validate-brief.md`. Ballots: `validate/`. The DeepSeek seat left the council (no credits), so the
validation uses Sol and Sonnet. Before scores below are the same two members' round-1 scores.

| Metric | Weight | Sol | Sonnet | Mean now | Mean round 1 |
|---|---:|---:|---:|---:|---:|
| Accessibility | 14 | 6 | 7 | **6.5** | 4.5 |
| Color, contrast & theming | 12 | 5 | 7 | **6.0** | 5.0 |
| Responsiveness & mobile | 12 | 6 | 6 | 6.0 | 5.5 |
| Typography & readability | 12 | 6 | 6 | 6.0 | 6.0 |
| Visual hierarchy & layout | 12 | 6 | 7 | 6.5 | 6.5 |
| Consistency & design system | 10 | 6 | 7 | 6.5 | 6.5 |
| Interaction states | 8 | 6 | 7 | 6.5 | 5.5 |
| Navigation & IA | 8 | 7 | 7 | 7.0 | 6.5 |
| Perceived performance | 6 | 6 | 8 | 7.0 | 6.0 |
| Brand & identity | 6 | 7 | 8 | 7.5 | 7.5 |
| **Weighted total** | 100 | **60.2** | **68.8** | **64.5** | **58.1** |

Accessibility moved the most (+2.0). Typography, hierarchy and consistency did not move. Their round-1
findings (Bungee scope, the résumé type scale, heading and spacing unification) wait for owner decisions.

**Items:** Sonnet marks every applied item done except the five declared partial (C2, C4, C9, C10, C11).
Sol marks six partial: C1, C6, C8, C10, C12 and sol-13.

**New problems found in validation, fixed after it:**

- The Experience Projects tab panel was skipped by keyboard focus (Sol).
- Mobile downloaded an extra ~308 KiB hero image (Sol).
- Retrying an older chat prompt could append its reply after a later exchange (Sol).
- CV tailoring could still reach export after the dialog was dismissed (Sol).
- An extra Shift+Tab stop in the theme menu, the sticky header covering the skip-link target, and late
  hydration briefly re-hiding content (Sol).
- `synthwave` was missing from the dark-theme list, so it never got the `dark` class (Sonnet). It was
  also missing from the original list.

Not counted: Sonnet's possible hydration-attribute warning (a browser console pass showed none), and the
theme menu staying open after a pick (intended, as before, so themes can be previewed).

## Owner decisions applied (2026-12-02)

- **B4, on-screen résumé (C3):** a screen type scale on the paper sheet: 14px body on phones, 15px from
  768px, 24–30px name. The old 9–12px sizes are kept for print. The PDF export is unchanged. Below 1024px
  the CV button sits in the page flow above the sheet instead of floating over it. Checked: no overlap with
  résumé text at any scroll position at 390, 768, 1024 and 1440px. Wrapped contact rows no longer show stray
  `|` separators.
- **B5, social icons (C9):** 44×44 targets everywhere. Below 640px they move from the header into the mobile
  menu sheet. The owner disliked the icon row in the sheet, so it is now a single footer line of
  text links (GitHub · LinkedIn · Instagram) in the nav font, each 44px tall. Known trade-off: at 768–823px the desktop nav sits up to 28px left of centre. It is centred
  from 824px up.
- **B2, heading fonts (C13):** Bungee Inline (`font-accent`; Bungee Shade was tried first and rejected by the owner) on the name and the five page titles; Chakra
  Petch (`font-title`, 500/600/700) for every other heading, the nav and job and project titles, with
  uppercase tracking where Bungee's all-caps look carried the identity (nav, home section headings, role);
  plain Bungee (`font-brand`) kept in the wordmark; Exo 2 body unchanged. Inline `font-family` styles were
  replaced by the tokens. The paper résumé keeps its own font. After captures: `screenshots-fonts/`.
