# 버킷리스트 / 목표 / 소셜 저널링 웹 UX·비주얼 트렌드 (2025-2026)

## What UI patterns are standard for to-do/goal/wishlist products in 2025-2026?

### Takeaway
Card-based layouts (with mixed-size "bento" grids as the 2026 layout idiom), large expressive typography, high-contrast color, system-following dark mode, and purposeful empty states are the dominant patterns. Sources on trends are mostly agency/vendor blogs, so treat them as directional.

### Cited Findings
- Bento grids (mixed-size cards in a clean grid) are now common for feature sections, dashboards and "what we do" strips; one source cautions they only work when card sizes carry meaning, since equal-weight blocks lose hierarchy — [Bubble: Web Design Trends 2026](https://bubble.io/blog/web-design-trends/); [daisyUI: 18 UI design trends 2026](https://trends.daisyui.com/ui-design-trends-2026/)
- Typography is treated as a lead visual element: oversized type, contrast, fluid/viewport-scaled and variable fonts — [Line25: Web Design Trends 2026](https://line25.com/articles/web-design-trends-2026/); [DesignRush: 17 Web Design Trends for 2026](https://www.designrush.com/trends/web-design-trends)
- Color: one source says high contrast is now a baseline and muted tones are being replaced by higher-impact chromatic strategies; WCAG 3.0 drafts mention the APCA contrast algorithm (draft, not final) — [ABP: UI & UX Trends 2026](https://abp.io/community/articles/ui-ux-trends-that-will-shape-2026-bx4c2kow)
- Counter-trend: backlash against "clean and competent" sameness (AI-generated look) toward sharp geometry, 1px borders, stark type ("tactile brutalism"); Liquid Glass translucent layers also appear in some lists — [FireArt: Web Design Trends 2026](https://fireart.studio/blog/the-best-web-design-trends/); [Wavespace: 8 UI Design Trends 2026](https://www.wavespace.agency/blog/ui-design-trends)
- Dark mode: follow system setting via `prefers-color-scheme` in CSS (avoids flash of wrong theme), optionally offer a manual toggle, listen for live change events if using JS; avoid overly saturated colors on dark; light-on-dark text can halo, so verify 4.5:1 (normal) / 3:1 (large); don't rely on color alone; long-form reading may be harder in dark — [web.dev: prefers-color-scheme](https://web.dev/articles/prefers-color-scheme); [Smashing: Inclusive Dark Mode](https://smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/); [Chrome dev dark-mode guide](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode)
- Empty states: NN/g says well-designed empty states build confidence, improve learnability and help users start key tasks; inaccurate system-status messages in empty states damage trust. Common guidance: clear headline + short description + one clear next-step CTA; avoid large illustrations in small UI areas — [NN/g: Empty state interface design](https://nngroup.com/articles/empty-state-interface-design); [NN/g video: Empty States 3 Guidelines](https://www.nngroup.com/videos/empty-states-in-application-design-guidelines/); [SAP Fiori: Empty States](https://www.sap.com/design-system/fiori-design-web/v1-136/foundations/best-practices/global-patterns/designing-for-empty-states); [UXPin](https://www.uxpin.com/studio/blog/ux-best-practices-designing-the-overlooked-empty-states/)
- Korean bucket-list apps (App Store listings): 버킷스 offers category grouping, shared lists with family/friends, and a statistics screen with achievement-rate graphs; "Bucket" shows completed goals per year, home-screen widget for pinned goals, and added progress indicators on active goals in v1.1.4; Ad Astra uses a planet/spaceship metaphor with per-goal milestones; Life Listr lets users add steps per goal — [버킷스 App Store](https://apps.apple.com/kr/app/%EB%B2%84%ED%82%B7%EC%8A%A4-%EA%BF%88%EC%9D%84-%EC%9D%B4%EB%A3%A8%EB%8A%94-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6741350409); [Bucket App Store](https://apps.apple.com/kr/app/bucket-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1534447271); [Life Listr App Store](https://apps.apple.com/kr/app/%EB%B2%84%ED%82%B7-%EB%AA%A9%EB%A1%9D-%EB%AA%A9%ED%91%9C-%ED%94%8C%EB%9E%98%EB%84%88-%EB%B0%8F-%ED%8A%B8%EB%9E%98%EC%BB%A4/id954332740)
- A user review of one app reported the edit-goal close button failing, a reminder to test edit/save flows — same Bucket/Life Listr App Store pages above (review text surfaced via search summary only)

### Inferences
- For a vanilla site: CSS grid cards with one featured/large card (e.g., "next goal" or progress summary) and smaller goal cards fits the bento idiom without heavy JS.
- Dark mode is cheap: CSS custom properties + `@media (prefers-color-scheme: dark)` plus optional `data-theme` toggle stored in localStorage.
- Empty state for the list page and feed: headline, one sentence, one primary button ("첫 버킷리스트 추가하기"); feed empty state can point to a sample/community action.
- Community feed cards should reuse the list card component with author, like/comment, and completion badge for consistency.

### Gaps
- No primary-source (Apple HIG / Material 3) pages were retrieved for card or list component specs.
- No dedicated Korean design-blog articles (e.g., Brunch, Yozm, Toss/Kakao design blogs) were found; Korean evidence is limited to App Store descriptions.
- Social-journaling/community-feed-specific pattern research (Instagram/Threads-style feed UX) was not covered.

## How do top products visualize progress and celebrate completion (gamification, confetti, streaks)?

### Takeaway
Duolingo is the canonical model: streak counter with growing flame icon, milestone celebrations (7, 30 days) and animations linked by Duolingo to better streak retention. Experts caution that celebration should be reserved for meaningful moments and streak pressure can feel coercive.

### Cited Findings
- Duolingo streak: consecutive days with at least one lesson; flame icon grows/changes color; celebration screen at 7 days and icon upgrade at 30 — [Desirability Lab: Duolingo streak system](https://desirabilitylab.com/backfill/backfill-2025-353-duolingo-streak-system)
- Duolingo reports milestone animations are associated with more users keeping streaks (company claim, effect size not verified) — [Duolingo blog: streak milestone design & animation](https://blog.duolingo.com/streak-milestone-design-animation); [Duolingo blog: how streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- Loss aversion grows as streak count rises — [ATD: 1,000 days of Duolingo](https://www.td.org/content/atd-blog/what-1-000-days-of-duolingo-taught-me-about-microlearning-and-gamification)
- Critique: reserve confetti/celebration for moments that matter (not routine events like paying a bill); reward effort, not only success — [The Cognitive Load: 40 day Duolingo streak](https://thecognitiveload.substack.com/p/a-40-day-duolingo-streak)
- Critique: streak pressure can be coercive and celebratory visuals turn hostile when a streak breaks — [Devise: pleasure and pain of streaks](https://devise.substack.com/p/the-pleasure-and-pain-of-streaks)
- Critique: Duolingo gamification optimized for retention rather than deeper learning — [DEV: why Duolingo gamification works and when it doesn't](https://dev.to/pocket_linguist/why-duolingos-gamification-works-and-when-it-doesnt-1d4)
- Progress bars leverage the goal-gradient effect (effort rises near goal); tactics: visible progress bars, percentages, milestone checklists, per-step rewards, and a head-start (start bar above zero, e.g., LinkedIn profile completeness) — [Laws of UX: Goal-Gradient Effect](https://lawsofux.com/goal-gradient-effect/index.md); [LogRocket: goal gradient effect](https://blog.logrocket.com/ux-design/goal-gradient-effect); [UX Design.cc: perceived progress](https://uxdesign.cc/the-power-of-perceived-progress-motivating-users-through-design-e91b1957266b)
- Opinion essay: progress bars are behavioral tools that create pressure to finish — [Medium: Goal-Gradient Effect and Psychology of Progress Bars](https://medium.com/design-bootcamp/goal-gradient-effect-and-the-psychology-of-progress-bars-df6fd889fd8e)
- Motion accessibility: WCAG 2.3.3 (AAA) says interaction-triggered animation should be disableable unless essential; `prefers-reduced-motion` is a W3C sufficient technique (C39); provide pause/stop for moving content — [W3C Understanding 2.3.3](https://w3.org/WAI/WCAG21/Understanding/animation-from-interactions); [W3C Technique C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html); [web.dev: Animation and motion](https://web.dev/learn/accessibility/motion?hl=en); [Yale: animated content](https://usability.yale.edu/digital-accessibility/accessibility-resources/accessibility-articles/animated-content-and-timing)

### Inferences
- A bucket list is milestone-based (rare, meaningful completions) rather than daily, so confetti on completing a goal is well-calibrated; a daily streak is likely a poor fit and risks the "coercive" critique. Prefer cumulative counters ("올해 N개 달성") and a completion-% ring/bar.
- Practical vanilla implementation: CSS `stroke-dashoffset` SVG ring or `<progress>`/width-transition bar; small canvas/DOM confetti burst (~1-2 s) on check; wrap in `@media (prefers-reduced-motion: no-preference)` and fall back to a static checkmark + color change.
- Show "completed" as a distinct state (strikethrough alone is insufficient; add check icon, badge, date) so it does not rely on color only.
- Allow undo after completion (misclick safety).

### Gaps
- No controlled-study evidence on confetti effectiveness was found; Duolingo effect sizes are company-reported.
- No source specifically on visualizing progress for sub-tasks/milestones within a single bucket-list item, beyond App Store feature descriptions.
- Guidance on accurate vs. false progress was not found.

## What accessibility and mobile usability best practices apply (touch targets, contrast, WCAG 2.2)?

### Takeaway
WCAG 2.2 (W3C Recommendation, 5 Oct 2023) requires pointer targets of at least 24x24 CSS px (SC 2.5.8, AA) with a spacing exception; platform guidance and AAA suggest larger (Apple 44pt, Material/Android 48dp, WCAG 2.5.5 AAA 44px). Text contrast should be 4.5:1 (3:1 large).

### Cited Findings
- SC 2.5.8 Target Size (Minimum), Level AA: targets at least 24x24 CSS px; undersized targets pass if a 24px circle centered on them does not intersect another target; exceptions include equivalent controls and inline targets in sentences — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum); [W3C What's New in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/); [Smashing: Minimum WCAG-conformant element size](https://smashingmagazine.com/2024/07/getting-bottom-minimum-wcag-conformant-interactive-element-size/)
- WCAG 2.2 has nine new criteria; AAA SC 2.5.5 requires 44px — [W3C What's New in WCAG 2.2](https://w3.org/WAI/standards-guidelines/wcag/new-in-22/); [Deque WCAG 2.2](https://dequeuniversity.com/resources/wcag-2.2)
- Apple recommends 44x44 pt; Google's accessibility help advises at least 48x48dp with 8dp spacing; visible element can be smaller if the clickable area meets the size (found via secondary sites, primary HIG/Material pages not retrieved) — [Google Accessibility: Touch target size](https://support.google.com/accessibility/android/answer/7101858); [IxDF: tappability](https://ixdf.org/literature/article/how-to-use-tappability-affordances); [Shopify: tap target size](https://shopify.dev/docs/storefronts/themes/best-practices/performance/increase-tap-target-size)
- Contrast thresholds 4.5:1 normal text, 3:1 large text; dark mode needs re-verification — [web.dev: prefers-color-scheme](https://web.dev/articles/prefers-color-scheme); [Smashing: Inclusive Dark Mode](https://smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/)
- Do not convey information by color alone; use icons/labels/shapes — [Chrome dev dark-mode guide](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode)
- Reduced motion: see previous section sources (W3C C39, web.dev).

### Inferences
- Use 44-48px min-height for checkboxes/buttons/icon buttons (enlarge hit area with padding or `::after` rather than the visual icon), 8px+ gaps; this exceeds the AA 24px floor.
- Mobile-first: single-column card stack, bottom-reachable primary action (floating "+ 추가" button), `font-size >= 16px` on inputs to avoid iOS zoom (common practice; not sourced here), semantic `<button>`, `<label>` linked checkboxes, visible `:focus-visible` rings.
- WCAG 2.2 other new AA criteria relevant to a login page (e.g., Accessible Authentication 3.3.8, Focus Not Obscured 2.4.11) exist in the 2.2 set, but I did not retrieve their text, so they are not detailed here; allow password-manager paste/autofill and avoid cognitive-test CAPTCHAs, and make sure sticky headers/FABs do not obscure focused elements.

### Gaps
- Primary Apple HIG and Material 3 pages not retrieved; figures come from secondary summaries.
- Details of WCAG 2.2 criteria 2.4.11, 3.3.7, 3.3.8 not verified in this research pass.
- No Korean-language accessibility guideline (e.g., KWCAG 2.2 / 한국형 웹 콘텐츠 접근성 지침) sources retrieved.
- Typography specifics (font stack for Korean such as Pretendard, line-height for Hangul) not researched.
