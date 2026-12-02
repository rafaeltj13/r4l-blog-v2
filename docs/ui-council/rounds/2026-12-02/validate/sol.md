# Sol · Round 1 validation

Status covers the work listed in **Applied**. Scores describe the full after state. Evidence comes from the diff, the after captures, and read-only Chromium checks on port 3001. Chat retry and CV generation were assessed from code. Chromium was used to verify native dialog close timing without a generation request.

## Applied items

| Item | Status | Evidence | Note |
|---|---|---|---|
| C1 | partial | `app/components/ui/AppTabs.vue:44`, `app/pages/experience.vue:63`, `experience-mobile-light.png`. In Chromium, ArrowRight selected Projects, moved focus, and updated the URL. Home returned to Resume. | The inactive tab has no panel association, and the Projects panel has no tab stop. See sol-v1. |
| C2 (partial) | done | `app/components/CvDownloadDialog.vue:91`, `:154–183`. At runtime in dark mode, the FAB computed to the theme's primary and primary-content pair. | The tailoring block uses surface tokens. The white paper résumé remains an owner item. |
| C4 (partial) | done | `app/components/CvDownloadDialog.vue:90`, `i18n/locales/en.json:117`, `i18n/locales/pt-BR.json:117`. Chromium exposed the launcher as “Download CV.” | The visible CTA remains an owner item. |
| C5, deepseek-4 | done | `app/layouts/default.vue:9`, `app/pages/index.vue:156`, `app/components/Resume.vue:27`. The Experience accessibility tree showed one H1 with the résumé name at H2. | The home content column sits inside the layout's main landmark. The name retains its display styling in `experience-desktop-light.png`. |
| C6 | partial | `app/components/ui/ThemeToggle.vue:75`, `app/components/ui/LanguageSwitcher.vue:39`, `app/composables/useDropdownMenu.ts:22–71`. Arrow keys opened both menus and Escape returned focus. End moved to Sunset. | Reverse Tab can focus the scrollable theme menu itself and leave it expanded. See sol-v2. |
| C7 | done | `app/pages/chat.vue:193`, `app/components/posts/PostItem.vue:41`, `app/pages/posts/[id].vue:220`, `post1-mobile-light.png`. Compositing the live chat metadata color over the page background gave 4.66:1 in light and 6.21:1 in dark. | The timestamp inherits the same foreground. The same check returned 3.25:1 in Coffee and 3.77:1 in Luxury. |
| C8 | partial | `app/app.vue:12`, `app/utils/theme.ts:1–12`, `app/components/ui/ThemeToggle.vue:41–59`, `nuxt.config.ts:23`. The inline script precedes styles. After hydration both meta tags updated to the selected dark surface. | At first paint, the saved theme's document colors can already be active while the theme-color tags still contain system-scheme defaults. See sol-v3. |
| C9 (partial) | done | `app/components/ui/AppSocialIcons.vue:29`, `app/components/projects/ProjectGallery.vue:90`, `app/pages/chat.vue:294`, `home-mobile-dark.png`, `chat-mobile-light.png`. Measured boxes and pseudo-element offsets give nominal targets of 36×44, 32×44, and 44px tall. | Chromium hit-testing confirmed the expanded gallery target outside its 32px button box. The narrower target widths are an owner item. |
| C10 (partial), sol-7, sol-18 | partial | `app/pages/chat.vue:86–148`, `:167–169`, `:269–297`, `app/components/CvDownloadDialog.vue:161`. Chromium exposed the input labels and polite log, and textarea focus produced a solid outline on the composer. | Submit stays disabled while loading. Retry resends the saved prompt, with the response appended at the end of the transcript. See sol-v5. |
| C11 (partial) | done | `app/layouts/default.vue:3–9`, `app/components/ui/TheHeader.vue:74`, `:99`, `app/pages/index.vue:103`, `app/pages/posts/[id].vue:248`. In Chromium, activating Skip to content focused `#main-content`. | The named navigation landmarks are in place. The skip target needs a small sticky-header offset. See sol-v7. |
| C12 | partial | `app/components/posts/PostImage.vue:27–67`, `posts-desktop-light.png`, `posts-mobile-light.png`. Live hero `srcset` had 640/800/1280/1600w and hydrated thumbnails had 200/400w. | The mobile capture shows the blurred fallback. The live mobile image decoded at the 640w URL, alongside an unnecessary 1600w preload. See sol-v4. |
| C15 | done | `app/plugins/motion.ts:13–33`, `app/utils/theme.ts:3`, `app/assets/css/main.css:196`, `app/pages/index.vue:25`. SSR markup for `/posts` had three motion markers and no inline hiding styles. All three reached opacity 1 after hydration. | The code gates JS motion at startup, checks motion preference on section scroll, and schedules the three-second reveal. A late mount can replay the entrance after that reveal. See sol-v8. |
| C16, sol-8 | done | `app/components/ui/TheHeader.vue:95–119`, `app/components/CvDownloadDialog.vue:101`, `app/composables/useDialog.ts:35–54`. Mobile Escape returned focus to “Open navigation menu.” The CV dialog's close button returned focus to “Download CV.” | Both dialogs derive their accessible names from internal headings. |
| C19 | done | `app/pages/index.vue:156–180`, `home-desktop-light.png`. The diff removes the unused typography utilities from the About section. | The reading measure is still wide in the desktop capture. |
| sol-2 | done | `app/components/Resume.vue:36–72`, `experience-mobile-dark.png` before and after. The 2× after image is 780px wide versus 798px before. At about 391 CSS px, all contact items fit within their row and the document had no horizontal overflow. | The email now wraps onto a second row inside the paper. |
| sol-13 | partial | `app/composables/useTailoredCv.ts:17–46`, `:59–72`, `app/components/CvDownloadDialog.vue:63–73`, `:105`. | Editing aborts the previous client request and invalidates its result. Closing relies on a deferred native event, and component teardown has no cancellation hook. See sol-v6. |
| sol-24 | done | `app/pages/chat.vue:184–190`, `:238–245`, `chat-mobile-light.png`. Chromium reported a 40px 1× and 80px 2× WebP `srcset` and chose the 80px URL at 1.2 DPR. | Both avatar states share the optimized source. |
| sonnet-13 | done | `app/components/ui/TheHeader.vue:54`, `app/pages/index.vue:79`, `i18n/locales/pt-BR.json:8`, `:36`, `home_ptBR-mobile-light.png`. | The home link names the brand and destination, its logo has empty alt, and the portrait has a localized description. |
| deepseek-22 | done | `git diff -- tailwind.config.ts`, `nuxt.config.ts:4–9`, `app/pages/chat.vue:166`. | The obsolete config is deleted, devtools are enabled in the development override, and the inert scrollbar classes are removed. |
| (chair) | done | `app/components/CvDownloadDialog.vue:196–199`. The opened dialog rendered an `iconify i-uil:robot` span next to the generation action. | The icon was verified without activating the action. |

## New problems

| ID | Severity | Finding | Evidence | Fix |
|---|---|---|---|---|
| sol-v1 | P1 | Experience exposes the selected panel relationship only. Its Projects panel consists of static content and has no place for Tab focus to enter. | Live `/experience?tab=projects` had one `aria-controls` across two tabs and zero sequential focus targets in the active panel. `app/components/ui/AppTabs.vue:54–56`, `app/pages/experience.vue:63–81`. | Keep associated panel IDs in the DOM and make the text-only panel sequentially focusable. |
| sol-v2 | P2 | Shift+Tab from a theme option can land on the scrollable menu container while the menu stays open. The arrow handler has no navigation path from that container. | Chromium focused the `UL[role=menu]` after Shift+Tab, with `aria-expanded=true` on the trigger. `app/components/ui/ThemeToggle.vue:87–98`, `app/composables/useDropdownMenu.ts:55–71`. | Suppress the container's implicit tab stop and handle Tab departure in both directions. |
| sol-v3 | P2 | Browser chrome can start with a system-scheme color even when the page already uses a different saved theme. | SSR `/posts` emitted two system-scheme meta values. The inline script sets `data-theme`. The only theme-color update runs from `ThemeToggle` after mount. `nuxt.config.ts:23–25`, `app/utils/theme.ts:3–12`, `app/components/ui/ThemeToggle.vue:41–59`. | Set the initial chrome color from the same saved-theme choice as the page and keep updating it on theme changes. |
| sol-v4 | P1 | The blog requests two hero sizes on mobile. | At roughly 391 CSS px and 1.2 DPR, Chromium recorded a 315,381-byte 1600w preload and a 73,762-byte 640w image fetch. SSR emits `imagesizes` without `imagesrcset` for the preload. `app/components/posts/PostImage.vue:60–67`, `node_modules/@nuxt/image/dist/runtime/components/NuxtImg.vue:89–102`. | Use a responsive preload with the same source set as the image, or give the eager image high fetch priority directly. |
| sol-v5 | P1 | Retrying an earlier failed prompt can put its reply after a later exchange. The initiating Retry button is also removed while focused. | `retry` removes the failure in place and `requestReply` appends the result at the end. `app/pages/chat.vue:106–145`, `:202–212`. | Keep a stable transcript entry for the failed prompt, update that entry on retry, and manage focus through retry and completion. |
| sol-v6 | P1 | CV tailoring can still reach export after dismissal if the response arrives before the queued close event or the dialog unmounts with a request pending. | Chromium reported `dialog.open=false` before the `close` listener ran. The code awaits the result and exports any selection, and the composable has no unmount cleanup. Code-based race analysis, `app/components/CvDownloadDialog.vue:63–73`, `:105`, `app/composables/useTailoredCv.ts:40–81`. | Abort on teardown and check the active dialog session, native open state, and submitted description immediately before export. |
| sol-v7 | P2 | The skip link scrolls the beginning of Experience under the sticky header. | At the mobile viewport, activating the link put the heading box at y=48 while the banner ended at y=57. `app/layouts/default.vue:3–9`, `app/components/ui/TheHeader.vue:31–41`. | Offset the main skip target by the sticky header height. |
| sol-v8 | P2 | If hydration begins after the three-second reveal, the entrance directives can hide already visible sections again. | Code-based timing analysis. The timer removes the CSS gate, and the later directive lifecycle still applies its initial opacity. `app/utils/theme.ts:3`, `app/plugins/motion.ts:24–33`, `node_modules/@vueuse/motion/dist/index.mjs:659–671`. | Skip initial entrance states for SSR content that the timeout has already revealed. |

## Scores

```json
{
  "member": "sol",
  "model": "gpt-6.2-sol",
  "scores": {
    "hierarchy": 6, "typography": 6, "color": 5, "consistency": 6,
    "responsive": 6, "a11y": 6, "navigation": 7, "interaction": 6,
    "performance": 6, "identity": 7
  }
}
```

| Metric | Weight | Round 1 (Sol) | Now | Evidence |
|---|---:|---:|---:|---|
| Visual hierarchy & layout | 12 | 6 | 6 | The split home and the blog lead have clear focal points. The broad chat greeting and distant composer in `chat-desktop-dark.png` leave a large gap, and Project cards still double their spacing (`app/pages/projects.vue:24`, `app/components/projects/ProjectItem.vue:41`). |
| Typography & readability | 12 | 6 | 6 | The post in `post1-mobile-light.png` reads comfortably. The compact paper résumé still uses 10–11px text on screen (`app/components/Resume.vue:38`, `:84)), and some long entry headings are slow to scan in `home-mobile-light.png`. |
| Color, contrast & theming | 12 | 4 | 5 | Default-theme metadata and the CV dialog gained contrast. The dark chat bubble still measured 4.13:1 and the dark home role and project chips retain their low-contrast accent treatments (`app/pages/index.vue:93`, `app/components/ui/AppChip.vue:9`). Optional themes still have weak muted contrast. |
| Consistency & design system | 10 | 6 | 6 | The menus share keyboard logic and the dialog shares focus handling. Page title and spacing treatments differ between `app/pages/experience.vue:51–54` and `app/pages/posts/index.vue:51–54`, while project names still point to differently scoped collections. |
| Responsiveness & mobile | 12 | 5 | 6 | The mobile résumé now fits, and several hit areas are taller. The fixed CV launcher still overlays the paper in `experience-mobile-dark.png` and the header consolidates several narrow controls into a single row in `home-mobile-light.png`. |
| Accessibility | 14 | 4 | 6 | Landmarks, dialog naming and focus, tabs, and input labels improved. The Projects tabpanel is skipped in sequential focus, the theme menu has a stray tab stop, and the noLag gallery still requires desktop hover or focus within a card that has no linked content (`app/components/projects/PersonalProjectItem.vue:58`). |
| Navigation & information architecture | 8 | 6 | 7 | Skip navigation works, the locale picker is named and reports its current choice, and the article has visible return navigation. The mobile homepage still omits its section index (`app/pages/index.vue:103`) and CV access relies on an icon in Experience. |
| Interaction states & feedback | 8 | 5 | 6 | The chat composer visibly focuses and disables submission while busy, and both dialogs dismiss with focus return. Earlier retries can lose their transcript context, and pending CV work has a dismissal race (sol-v5 and sol-v6). |
| Perceived performance & media | 6 | 5 | 6 | SSR content has a visibility fallback and the chat avatar now uses small WebP variants. The duplicate hero request in sol-v4 adds about 308 KiB before the fold at mobile width. |
| Brand, personality & content presentation | 6 | 7 | 7 | The portrait, first-person home and digital-me chat remain distinct, including in the Portuguese capture. `projects-desktop-light.png` still shows generic folder icons where `home-desktop-light.png` and the home galleries give the work individual visuals. |

**Weighted total · 60.2 / 100** (52.8 in the original Sol ballot, +7.4).
