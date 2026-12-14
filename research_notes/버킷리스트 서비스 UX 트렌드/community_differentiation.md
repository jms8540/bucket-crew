# Community and social engagement mechanics for a shared bucket-list service (버킷크루 / 버킷노트)

## 1. What community features drive retention in goal/habit apps?

### Takeaway
The best-documented social retention levers are lightweight reciprocal mechanics: shared streaks with a single friend (Duolingo), kudos (Strava), and small-group accountability (Habitica parties). Almost all the retention numbers come from company self-reports and are correlational. Competition-based gamification has mixed or negative evidence.

### Cited Findings
- Duolingo Friend Streak: up to 5 friends, each pair keeps its own streak, the friend must accept, and both must do a lesson daily to keep it alive. Users can nudge a friend who hasn't done their lesson. — [Duolingo blog](https://blog.duolingo.com/friend-streak/)
- Duolingo reports that learners with at least one shared streak are 22% more likely to complete their daily lesson. This is company-reported and correlational. — [Duolingo blog](https://blog.duolingo.com/friend-streak/)
- Duolingo reports that learners who add friends are 5.6x more likely to finish their course (correlational). Its FY2024 8-K says over half of DAUs follow at least one friend and calls social interactions a driver of engagement and retention. — [Duolingo 8-K](https://www.sec.gov/Archives/edgar/data/1562088/000156208824000203/q2fy24duolingo06-30x24shar.htm), [Duolingo blog](https://blog.duolingo.com/friends-social-features/)
- Duolingo Friends Quests and a matching system let learners without friends take part. — [Duolingo blog](https://blog.duolingo.com/friends-social-features/)
- Strava: a Radboud University study of club runners found that athletes with kudos turned off ran less than those with it on. Runners also changed their behavior to do more "kudos-worthy" activities. I only saw a news write-up of this study, not the paper. — [Running Magazine](https://runningmagazine.ca/?p=91520)
- Strava's own qualitative feed research found that people give kudos based on relationship (club member, gym buddy, family), to praise a special activity (long run, achievement, streak), or both. — [Strava Design on Medium](https://medium.com/strava-design/understanding-how-athletes-use-the-feed-aae986eaa818)
- A 2025 LSE MSc dissertation on Strava found that engagement predicts continued use. It found no significant link between competitive gamification and perceived social pressure. This is a student thesis, so weak evidence. — [LSE dissertation](https://www.lse.ac.uk/media-and-communications/assets/documents/research/msc-dissertations/2025/Jagoda-Feder-dissertation.pdf)
- Habitica's App Store listing pitches parties as extra accountability. That is marketing, not evidence of effect. A 2017 Octalysis design-challenge entry (practitioner analysis) treats social accountability as a core lever and notes Habitica has long-term engagement problems. — [App Store](https://apps.apple.com/app/994882113), [Yu-kai Chou](https://yukaichou.com/gamification-study/simon-duques-habitica-design-challenge/)
- A 2024 JMIR Games paper cites Diefenbach's 2019 work, which found counterproductive effects of Habitica's point system. A preregistered fitness-app experiment found adverse effects of competition-based gamification, mitigated in a self-exploration design. A systematic review found 19 of 27 experimental studies reporting a positive effect or trend on adherence. — [JMIR Games 2024](https://games.jmir.org/2024/1/e43078)
- Public vs. private goals: Hollenbeck, Williams & Klein found students with public GPA goals stayed more committed than those with private goals. Audience status affects goal commitment (J. Applied Psychology 2020). — [UW summary](https://dubdeck.uw.edu/goalsetting/encouragesharinggoals), [PubMed](https://pubmed.ncbi.nlm.nih.gov/31414830/)
- Counter-evidence: a 2023 randomized trial of 210 college students found that revealing names to other participants made students less likely to commit to a task, especially in face-to-face classes. Anonymity may help. — [Springer](https://link.springer.com/article/10.1007/s11294-023-09878-7)
- Korean competitor landscape (App Store listings): 와나리스트 (share a list with chosen friends or keep it private, a combined view of shared lists, and 행운쪽지 cheer notes), 버킷스 (make and share lists with family and friends), 마이버킷리스트 (public travel-record feed with follow). Usage and performance numbers were not found. — [와나리스트](https://apps.apple.com/kr/app/%EC%99%80%EB%82%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-%ED%96%89%EC%9A%B4%EC%9D%98-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6472613071), [버킷스](https://apps.apple.com/kr/app/%EB%B2%84%ED%82%B7%EC%8A%A4-%EA%BF%88%EC%9D%84-%EC%9D%B4%EB%A3%A8%EB%8A%94-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6741350409), [마이버킷리스트](https://apps.apple.com/kr/app/%EB%A7%88%EC%9D%B4%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1458058147)

### Inferences
- Bucket lists are low-frequency and long-horizon, so daily-streak pressure is a poor fit. Reciprocal, event-driven social acts (cheer, "me too", comment on completion) fit better than streaks.
- Honoring the mixed evidence on public sharing, the default should be private or friends/crew-only, with visibility chosen per item. Avoid leaderboards.
- Completion moments (a "done" story with a photo and a note) are natural prompts for kudos and comments, mirroring Strava's "special activity" kudos.
- Nobody else has shown a retention effect for any of these in a bucket-list context.

### Gaps
- No peer-reviewed evidence found that isolates the effect of Habitica parties, Strava kudos on long-term retention, or any bucket-list-specific community feature.
- Notion templates as a community or retention mechanic: not researched.
- No Korean community-product blog case studies found beyond App Store listings.

## 2. Safety and security basics for a comment feature

### Takeaway
Render all user text with safe sinks (`textContent`), never `innerHTML`. Validate length and allowlist input, rate-limit and layer anti-spam controls, and delay or moderate content from new accounts. Privacy comes from private-by-default visibility.

### Cited Findings
- Prefer safe sinks such as `textContent`, `value` and `setAttribute` with a fixed attribute name over `innerHTML`. If `innerHTML` is unavoidable, sanitize with DOMPurify first and don't modify the content afterward. Avoid `eval()` and string-argument `setTimeout()`. — [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- DOM-based XSS happens entirely client-side, so server-side filters and WAFs can miss it. Keep the sanitization library patched. — [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- Free-form comments can use a broad-Unicode allowlist with a length cap rather than a letters-only rule. Use a maintained sanitizer for user HTML, because regexes cannot do the job. — [OWASP Input Validation Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
- Rate limiting is the foundational anti-automation control. Per-IP limits are coarse but still a baseline. OWASP recommends layering honeypots, behavioral signals and CAPTCHA rather than relying on one. — [OWASP Bot Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet)
- A honeypot is a hidden form field that humans don't fill in and bots do. — [Flavio Copes](https://flaviocopes.com/courses/forms/rate-limits-and-bots/)
- Google advises delaying publication or indexing of content from new accounts until they build reputation, and notes that manual moderation reduces spam considerably. — [Google Search Central](https://developers.google.com/search/docs/monitor-debug/prevent-abuse)

### Inferences
- With a localStorage-only prototype, comments are only local to one browser. Real cross-user safety (rate limits, moderation, honeypot checks) needs a server, so client-side checks are demo-grade only.
- Minimum checklist for a student build: `textContent` rendering; max length (for example 200 characters); trim and reject empty comments; per-user cooldown; a report button that hides an item after N reports; a simple banned-word list; an owner-can-delete rule for comments on one's own list; and no personal data (real name, location) required.
- Korean legal and privacy requirements (personal-information handling, minors, defamation takedown practice) were not researched. Flag that for the writer; I cannot cite anything.

### Gaps
- No Korean-law or KISA guidance retrieved.
- OWASP has no dedicated UGC-spam sheet in what I found. The points above are assembled from several OWASP pages plus Google guidance.

## 3. Feasible differentiators for a vanilla JS site (localStorage or simple backend)

### Takeaway
Differentiate on a few low-cost, high-meaning mechanics rather than feature parity. The ideas below are my inferences from the findings above, not cited facts. Competitors exist in Korea (friend-share lists, a travel feed), so "crew + completion stories + privacy control" is the gap to aim at.

### Cited Findings
- Existing Korean apps already offer friend-level sharing with a private option, family/friend shared lists, and follow feeds. — see the App Store links under section 1.
- Duolingo's reciprocal "nudge" and friend-quest patterns are well documented. — [Duolingo blog](https://blog.duolingo.com/friends-social-features/)

### Inferences
Candidate differentiators, ordered by cost-to-value:
1. Per-item visibility (private / crew / public). Cheap, and it answers the public-vs-private evidence.
2. Crew (small group, for example up to 5, mirroring Duolingo's friend cap). A shared list with "claim" and "me too" so members can join the same item.
3. Completion story: a done item turns into a card with a note and photo, which is the natural target for reactions and comments.
4. Reactions as kudos with a small fixed emoji set (cheap to moderate, no free text), plus cheer notes inspired by 와나리스트.
5. Buddy accountability: pair up on one item with a target date and a mutual check-in or nudge (not a daily streak).
6. Template or inspiration board: seed lists by theme (season, budget, with-friends) that users can copy into their own list. A "복사해서 내 리스트에" button is trivial in vanilla JS.
7. Safe comments: textContent rendering, report and auto-hide, owner delete. Trust as a feature, shown in the UI.
8. Gentle milestone views (year-end recap, "completed this year" counter) rather than leaderboards, because of the mixed evidence on competition.
- Backend choice: localStorage suffices for demo, but crews, cross-user comments and moderation need a shared store (Firebase, Supabase or a small Node server).

### Gaps
- No usage data on which of these features Korean bucket-list users value. User interviews or a small survey would be needed to validate.
- Notion templates as an engagement model were not researched.
