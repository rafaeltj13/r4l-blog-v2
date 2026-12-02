# UI Council Rubric

Every council member scores the site against the same 10 metrics. Each metric
gets a score from 0 to 10. The weighted total is out of 100.

## Score anchors (apply to every metric)

| Score | Meaning |
|-------|---------|
| 0–3   | Broken: users hit real problems (unreadable, unusable, inaccessible). |
| 4–5   | Below standard: works, but with clear, repeated flaws. |
| 6–7   | Acceptable: solid baseline with some inconsistencies or gaps. |
| 8–9   | Strong: deliberate, consistent, few nitpicks. |
| 10    | Exemplary: reference-quality, nothing meaningful to fix. |

Score what is there, not what could be. Every score below 8 must cite at
least one concrete finding (file:line or screenshot name).

## Metrics

| # | Id | Metric | Weight | What to check |
|---|----|--------|--------|---------------|
| 1 | `hierarchy` | Visual hierarchy & layout | 12 | Clear focal points per page, grid and alignment, spacing rhythm, use of whitespace, section separation, scan-ability. |
| 2 | `typography` | Typography & readability | 12 | Font pairing, type scale, line length (45–80ch for prose), line height, weight contrast, display font legibility (all-caps headings), prose styling in posts. |
| 3 | `color` | Color, contrast & theming | 12 | WCAG AA contrast (4.5:1 text, 3:1 UI/large text) in light and dark, accent usage, how the 32 daisyUI themes hold up, theme-color meta, no hard-coded colors that break themes. |
| 4 | `consistency` | Consistency & design system | 10 | Reuse of `components/ui/*`, shared tokens vs. one-off classes, consistent chips/links/cards/buttons/dates across pages, naming of sections. |
| 5 | `responsive` | Responsiveness & mobile | 12 | Layout at 390px and 1440px, touch targets ≥ 44px, header/nav on mobile, no horizontal scroll, image sizing, readable density. |
| 6 | `a11y` | Accessibility | 14 | Semantic landmarks and heading order, keyboard reachability, visible focus, alt text, ARIA on custom controls (theme dropdown, tabs, dialogs), `lang` per locale, reduced-motion respect. |
| 7 | `navigation` | Navigation & information architecture | 8 | Can a visitor find posts/projects/experience/chat/CV quickly, current-page indication, in-page anchors on home, back paths from post pages, i18n switcher discoverability. |
| 8 | `interaction` | Interaction states & feedback | 8 | Hover/active/focus/disabled states, loading/empty/error states (chat, CV download/tailoring dialog), motion quality, feedback after actions. |
| 9 | `performance` | Perceived performance & media | 6 | Image formats/sizes (`@nuxt/image` use), layout shift, font loading, above-the-fold weight, lazy loading. |
| 10 | `identity` | Brand, personality & content presentation | 6 | Distinctive look vs. template feel, logo/brand cohesion, tone, how well content (CV, projects, posts) is showcased for a recruiter or peer. |

Total weight: 100. Weighted score = Σ(score × weight) / 10.

## Finding severity

- **P0**: Blocks or excludes users (contrast failure on body text, keyboard trap, broken mobile layout).
- **P1**: Clear quality problem a visitor would notice, or a standards violation.
- **P2**: Polish, consistency, or nice-to-have.

Effort: **S** (< 1h), **M** (half day), **L** (a day or more).

## Required review format

Each member writes `rounds/<date>/<member>.md` with exactly these sections:

1. `## Scores`: a fenced `json` block, shape below, nothing else in it.
2. `## Rationale`: one short paragraph per metric.
3. `## Findings`: a table `| id | severity | metric | effort | finding | evidence | fix |`.
   Ids are `<member>-<n>`. Evidence is `path:line` and/or a screenshot filename.
4. `## Top 5`: the five changes that would raise the score most, in order.

```json
{
  "member": "sonnet",
  "model": "claude-sonnet-5-5",
  "scores": {
    "hierarchy": 7, "typography": 6, "color": 7, "consistency": 6,
    "responsive": 7, "a11y": 5, "navigation": 7, "interaction": 6,
    "performance": 7, "identity": 8
  }
}
```
