# UI Council

A repeatable UI review: several models score the site against one rubric
([RUBRIC.md](RUBRIC.md)) independently, then the results are merged into a
single ranked list of improvements that keep the site's identity.

## Identity contract

Fixes keep these. A proposal that changes one goes to the owner, never straight
to implementation.

- **Type:** `Bungee Inline` (`font-accent`) for your name and page titles only. `Bungee`
  (`font-brand`) in the `.blog` wordmark (reads r4l.blog with the logo). `Chakra Petch` (`font-title`) for section headings,
  job and project titles and nav. `Exo 2` for body and prose.
- **Brand:** the R4L logo with the `.blog` wordmark (r4l.blog; the v2 branding was dropped on 2026-12-02), the personal first-person
  tone, the "digital me" chat.
- **Theming:** daisyUI themes, with `light` and `dark` as the defaults and their
  primary purple as the accent.
- **Layout:** desktop home with the sticky profile column on the left and the
  content column on the right. Header with nav centred and socials, language and
  theme on the right.
- **Résumé:** the paper-style résumé on `/experience`, which mirrors the PDF.

## Owner decisions

| # | Decision | Status |
|---|----------|--------|
| B1 | Keep all 32 daisyUI themes, and keep daisyUI's purple for text in dark themes | Decided 2026-12-02: keep as is |
| B2 | Heading fonts | Decided 2026-12-02: Bungee Inline as the accent (Bungee Shade tried and rejected), Chakra Petch for the rest, Exo 2 body, Bungee wordmark |
| B3 | Locale by cookie (`no_prefix`), no `/pt-BR` URLs | Decided 2026-12-02: keep for now |
| B4 | On-screen résumé gets a readable screen type scale; the CV button must not cover it | Decided 2026-12-02: do it |
| B5 | Header social icons get 44px targets; on phones they move into the menu | Decided 2026-12-02: do it |
| B6 | No visible "Download CV" button, footer, chat starter prompts, mobile section menu or project screenshots | Decided 2026-12-02: not needed |

An open decision stays as it is until the owner rules on it. Reviewers judge how
well the current choice is done, not the choice.

## Members

| Seat | Model | Runs via |
|------|-------|----------|
| Chair | Claude Opus 5.5 | Claude Code |
| `sol` | GPT-6.2 Sol | Codex |
| `sonnet` | Claude Sonnet 5.5 | Claude Code |

## A round

1. **Capture.** Start the dev server (`bun run dev`, port 3001) and capture every
   route at desktop 1440px and mobile 390px, in light and dark. For pt-BR, set the
   `i18n_redirected=pt-BR` cookie: `/pt-BR` is a 404 under `no_prefix`. Screenshots
   go in `rounds/<date>/screenshots/` (git-ignored).
2. **Audit.** Each member reads the rubric, this contract, the code in `app/` and
   the screenshots, and writes `rounds/<date>/<member>.md`. Members do not see each
   other's reviews and do not edit app code.
3. **Tally.** The chair merges them into `rounds/<date>/SUMMARY.md`: per-metric mean
   and spread, findings raised by two or more members, disagreements, and a
   backlog split into identity-neutral fixes and owner decisions.
4. **Fix.** The chair implements the identity-neutral backlog. Anything that would
   change the identity contract or an owner decision waits for the owner.
5. **Validate.** Capture the same routes again and have each member re-score
   against the new screenshots. The round closes with before and after scores.
