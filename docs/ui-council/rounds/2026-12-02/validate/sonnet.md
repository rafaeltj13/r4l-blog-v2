# Round 1 validate: sonnet

Evidence: `git diff`, the three new files, `curl` on the live app (read-only), and the after screenshots
(home desktop dark, home mobile light, experience desktop dark and mobile light, post1 desktop dark, chat mobile dark).
Not exercised: real keyboard runs, contrast measurement of every route, hydration console warnings.

## Applied items

| Item | Status | Evidence | Note |
|---|---|---|---|
| C1 | done | `AppTabs.vue`: `<button role=tab>`, `aria-selected`, roving `tabindex`, arrows/Home/End, `aria-controls`. experience-desktop-dark.png shows tabs unchanged visually. | `aria-controls` only on the active tab, which is valid since only that panel exists. Did not confirm the panel `role=tabpanel` markup in experience.vue. |
| C2 (partial) | partial, as declared | FAB `text-primary-content` (`CvDownloadDialog.vue`); `slate-*` replaced by `base-content` tokens. | The FAB still has `bg-primary hover:bg-primary/90` instead of `btn-primary`. Paper résumé palette left alone, so it stays a white block in dark (experience-desktop-dark.png). |
| C4 (partial) | partial, as declared | FAB has `aria-label`, `aria-haspopup=dialog`, icon `aria-hidden`. | Visible CTA waits for the owner. |
| C5, deepseek-4 | done | `curl /experience`: 1 `<h1>`, 1 `<main>`. `layout default` owns `<main id=main-content>`. | Did not curl every route. |
| C6 | done, with one nit | `useDropdownMenu.ts` plus `ThemeToggle.vue`: button trigger, `aria-expanded`, `aria-controls`, `menuitemradio` with `aria-checked`, Escape returns focus, arrows/Home/End, outside-click and focusout close. | The menu stays open after picking a theme or language (no `close()` on select in ThemeToggle). It closes on Esc, outside click or tab-away, so it is not a trap. |
| C7 | done | `/60` for chat header, timestamps, typing, CV dialog text; stacked opacity removed (`chat.vue`). Screens look legible: chat-mobile-dark.png, post1-desktop-dark.png. | Post meta and date column still look faint in dark (post1 "February 18, 2025 · 4 min read"). I did not measure it. |
| C8 | done, with a gap | `theme.ts` head script, `app.vue` `tagPriority: critical`, `syncThemeColor()` in `applyTheme`. Script is present in SSR HTML. | `DARK_THEMES` omits `synthwave`, a dark daisyUI theme that is in the picker (pre-existing). `theme-color` on first load comes from `onMounted`/`applyTheme` only if that path calls `syncThemeColor`. The head script itself does not set the meta. A saved non-default theme could show the wrong browser chrome color until mount. |
| C9 (partial) | partial, as declared | `::after` hit areas on socials, gallery dots, chat submit. | Header at 390px is still crowded (chat-mobile-dark.png: hamburger, logo, 3 socials, language, theme). Hit areas of adjacent 20px icons overlap their neighbours' areas. |
| C10 (partial), sol-7, sol-18 | done for the stated scope | `role=log aria-live=polite`, labelled textarea, `disabled="isLoading \|\| !trim"`, `retry()` with `failedPrompt`, composer `focus-within` outline. | Retry removes the error bubble and re-requests: correct. Starter prompts not done (owner). The chat bubble is still saturated (my sonnet-21). |
| C11 (partial) | partial, as declared | Skip link to `#main-content` (`main` has `tabindex=-1`); `$t('common.skipToContent')`. | Footer waits for the owner. I did not check that every `<nav>` has a label. |
| C12 | done | `curl /posts/1`: srcset 640/800/1280/1600w, no `1w`/`2w`. Blur placeholder via `heroPlaceholder`. post1-desktop-dark.png: hero shows. | The portrait hero is still letterboxed on a dark slab. The placeholder is a CSS `background-image` that stays visible behind the sharp image (contain), which is fine. |
| C15 | done | SSR HTML has `data-motion` and no `opacity:0`. `motion-pending` is set by the head script and removed on `app:mounted`, with a 3 s fallback. The plugin deletes `created` and `mounted` for reduced motion. | Risks: `data-motion` on SSR only may trigger a dev-mode hydration attribute warning. Reduced-motion elements have no `data-motion` effect either way. Deleting directive hooks mutates the shared directive object, which is fine for one session. |
| C16, sol-8 | done | `titleId` plus `aria-labelledby` on the CV dialog; `useDialog.ts` stores the opener and restores focus on the `close` event. | `restoreFocus` is bound per `open()` with `once`. If the dialog is closed by `close()` and reopened it re-registers, so no leak. |
| C19 | done | Inert `prose prose-lg` removed. | The home about copy is still wide (~88ch in home-desktop-dark.png). |
| sol-2 | done | experience-mobile-light.png: contact row wraps, no overflow. | The résumé text is still tiny at 390px and the FAB still covers text (C3 waits for the owner). |
| sol-13 | done | `useTailoredCv.ts`: `AbortController`, `cancelPending` on description change/reset, post-await check, `finally` guarded by `pending === controller`. | Logic reads correct. Not run because it calls a paid API. |
| sol-24 | done | Chat avatar `width/height 40`, `format=webp`, `fit=cover`; avatar renders in chat-mobile-dark.png. | |
| sonnet-13 | done | `alt=""` on chat avatars, translated labels. | I did not check the logo alt or the post-nav label. |
| deepseek-22 | done | `tailwind.config.ts` deleted, `devtools` only in `$development`, scrollbar classes removed. | |
| (chair) uil:robot | done | Diff shows `uil:robot`. | |

## New problems

| ID | Severity | Finding | Evidence | Fix |
|---|---|---|---|---|
| sonnet-v1 | P2 | `DARK_THEMES` omits `synthwave`, so the `dark` class is never set for it. | `app/utils/theme.ts:1`, `ThemeToggle.vue` themes list. | Derive from `color-scheme` or add `synthwave` (and check the rest of the list against daisyUI 5). |
| sonnet-v2 | P2 | The head script sets `data-theme` and `dark` but not the `theme-color` meta. A saved theme gets the right browser color only after mount. | `theme.ts:3` vs `syncThemeColor` called only from `applyTheme`. Check whether `onMounted` calls it. | Call `syncThemeColor()` once in the init path, or after hydration. |
| sonnet-v3 | P2 | Theme and language menus stay open after a selection. | `ThemeToggle.vue` `applyTheme` does not call `close()`. | Call `close(true)` after select. |
| sonnet-v4 | P2 | `data-motion` is added on the server only. Vue may log a hydration attribute mismatch in dev. | `plugins/motion.ts` `getSSRProps` with no client counterpart. | Confirm the dev console is clean. If not, set the attribute client-side in `created` before `delete`. |
| sonnet-v5 | P2 | Paper résumé at 390px is still about 9-11px and the FAB overlaps it (known, owner-gated C3). The "after" screenshot confirms no change. | experience-mobile-light.png | Wait for the owner's decision. |

## Scores

```json
{
  "member": "sonnet",
  "model": "claude-sonnet-5-5",
  "scores": {
    "hierarchy": 7, "typography": 6, "color": 7, "consistency": 7,
    "responsive": 6, "a11y": 7, "navigation": 7, "interaction": 7,
    "performance": 8, "identity": 8
  }
}
```

| Metric | Weight | Round 1 | Now | Evidence |
|---|---:|---:|---:|---|
| hierarchy | 12 | 7 | 7 | Layouts unchanged. The mobile home is still one long scroll (home-mobile-light.png) and the desktop left column is still empty below the nav. |
| typography | 12 | 6 | 6 | Bungee all-caps titles unchanged (C13 waits for the owner). Home prose still wide. Faint metadata improved a little. |
| color | 12 | 6 | 7 | Muted text at `/60`, FAB and dialog tokens, `theme-color` sync. Still: `text-primary` in dark (C14), paper résumé fixed palette, `synthwave` gap. |
| consistency | 10 | 7 | 7 | New shared `useDropdownMenu`; tokens in the dialog. Heading and page-header unification not done (owner). |
| responsive | 12 | 6 | 6 | Résumé contact row fixed, hit areas enlarged invisibly. The mobile header is still crammed, the résumé is tiny, the home is long. |
| a11y | 14 | 5 | 7 | Tabs, dropdowns, skip link, one main, labelled chat/dialog/FAB, focus return. Missing: footer, visible CV CTA, tab panel check, full 44px targets. |
| navigation | 8 | 7 | 7 | Skip link only. No mobile jump nav or CV link yet. |
| interaction | 8 | 6 | 7 | Retry, disabled submit while pending, composer focus, cancelled tailoring. No starter prompts, menus stay open after select. |
| performance | 6 | 7 | 8 | Clean srcset, hero placeholder, 40px webp avatar, no SSR `opacity:0`. |
| identity | 6 | 8 | 8 | Unchanged. |

Weighted total: (84 + 72 + 84 + 70 + 72 + 98 + 56 + 56 + 48 + 48) / 10 = **68.8 / 100** (round 1, my own: 63.4).
