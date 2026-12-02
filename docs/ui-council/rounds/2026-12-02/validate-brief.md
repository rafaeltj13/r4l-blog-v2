# Round 1 validate (2026-12-02)

Round 1 scored the site at 58.7 / 100 (`SUMMARY.md`). The chair then implemented the identity-neutral
fixes listed in `SUMMARY.md` under "Applied" (uncommitted in the working tree; `git diff` shows them).
Items that would change the identity contract or an owner decision were not done. They are listed
under "Waiting for the owner" and must not count as missing work.

## Read first

- `../../README.md`: identity contract, owner decisions (B1–B3), members, the round steps.
- `../../RUBRIC.md`: the 10 metrics, weights, anchors and severity.
- `SUMMARY.md` in this folder: the round-1 findings (C1–C23), what was applied, and what waits for the owner.
- Your own round-1 review in this folder (`sol.md` or `sonnet.md`). Do not read the other member's round-1
  review or any other file in `validate/`.

## Task

1. **Check every applied item** in `SUMMARY.md`, "Applied", against the code (`git diff`, plus new files
   `app/composables/useDropdownMenu.ts`, `app/plugins/motion.ts`, `app/utils/theme.ts`) and the after
   screenshots. For each: done, partial or not done, with evidence. Be sceptical, because the chair's
   agent built this.
2. **Look for regressions**, especially: the head script that applies the theme and `motion-pending` before
   paint (`app/utils/theme.ts`, `app/app.vue`), the motion plugin that rewrites `v-motion` SSR props
   (`app/plugins/motion.ts`), the dropdown keyboard handling, `useDialog.ts` focus return, the chat retry
   path, the tailoring cancellation in `useTailoredCv.ts`, and the new `NuxtImg` sizes in `PostImage.vue`.
3. **Re-score** the 10 metrics with the rubric. Score what the after state shows. Owner decisions and the
   identity contract are judged on how well they are done, not on the choice.

## Evidence

- **Code:** `/home/rafael/Documents/code/r4l-blog-v2` (Nuxt 4, Vue 3, Tailwind 4, daisyUI 5).
- **Before screenshots:** `screenshots/` in this folder (round 1). They were taken with the Chromium
  headless shell, which can collapse word spaces in small text and skip painting async-decoded images. The
  two pt-BR captures there are 404s, a capture bug.
- **After screenshots:** `screenshots-after/`, same names and sizes, taken with full Chromium
  (`--headless=new`). `home_ptBR-*` now shows the real Portuguese page (locale cookie).
- **Live app (read-only):** `http://localhost:3001`. Do not start or stop servers. Do not send chat
  messages or trigger CV tailoring (they call paid AI endpoints).

Do not edit any file other than your ballot. Do not commit.

## Ballot format

Write `validate/<member>.md` in this folder:

1. A table with the columns Item, Status (done / partial / not done), Evidence, Note: one row per line of
   the "Applied" table in `SUMMARY.md`.
2. **New problems:** a table with the columns ID (`<member>-v<n>`), Severity (P0/P1/P2), Finding, Evidence,
   Fix, or one line saying you found none.
3. **Scores:** the `json` block from `RUBRIC.md` with your new scores, then a table with the columns Metric,
   Weight, Round 1 (your own), Now, Evidence. Then the weighted total (Σ score × weight / 10).

Reply with your weighted total, any item you mark partial or not done, any new problem, and the ballot path.
