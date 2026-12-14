# 크루 단위 버킷리스트가 빈자리를 채운다

한국 버킷리스트 앱 시장은 **개인 기록과 친구·커플 단위의 소규모 공유**에 몰려 있고, 3~수십 명이 함께 목표를 세우고 서로 인증·응원하는 "크루" 포지션은 확인된 선도 서비스가 없다. 와나리스트(App Store 평점 4.9, 39건), 버킷스, Bucket 같은 국내 앱은 소규모 개발사의 iOS 전용 앱이고, 평점 수로 보면 사용자 규모도 작아 보인다. 글로벌에서는 커뮤니티형(Bucketlist.net, The Bucket List App), 커플형(TwoDo 등), 범용 협업 도구(Todoist, Pinterest 그룹 보드)로 갈린다. UX 흐름은 카드·벤토 그리드, 큰 타이포그래피, 시스템 연동 다크모드, 목적 있는 빈 상태, 진행률 시각화와 완료 축하로 모인다. 다만 버킷리스트는 저빈도·장기 목표라 듀오링고식 일일 스트릭보다 완료 순간 중심의 반응(응원, 댓글, 완료 스토리)이 더 잘 맞는다. 따라서 버킷크루·버킷노트의 차별화 후보는 크루 공동 목표, 항목별 공개 범위, 완료 스토리 카드, 안전한 댓글, 웹 접근성이다. 단, 근거 대부분이 앱스토어 설명, 업계 블로그, 기업 자체 발표여서 방향성 자료로 읽어야 하며 사용량·매출 데이터는 확보하지 못했다.

## 국내 앱은 친구 단위 공유에 머물고 글로벌은 커뮤니티·커플로 갈린다

국내 경쟁 서비스의 핵심 기능은 비슷하다. 와나리스트(주식회사 와나스)는 친구에게 선택 공유하거나 비공개("시크릿")로 두는 리스트, 공유 리스트를 모아 보는 우정 보드, D-day, "행운 쪽지", Wanna·Done·Won't do 상태 보기, 위젯을 제공하고, 2025년 9월 v3.0에서 카드 UI·탭바·스와이프 탐색을 넣었다 ([App Store](https://apps.apple.com/kr/app/%EC%99%80%EB%82%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-%ED%96%89%EC%9A%B4%EC%9D%98-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6472613071)). 버킷스는 가족·친구와 함께 만드는 리스트, 카테고리, 달성률 통계 그래프를 내세우고 ([App Store](https://apps.apple.com/kr/app/%EB%B2%84%ED%82%B7%EC%8A%A4-%EA%BF%88%EC%9D%84-%EC%9D%B4%EB%A3%A8%EB%8A%94-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6741350409)), Bucket은 연도별 완료 목표, 위젯, 진행 표시를 갖췄다 ([App Store](https://apps.apple.com/kr/app/bucket-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1534447271)). 마이버킷리스트는 여행 기록 공개 피드와 숙소 예약 캐시백으로 여행에 특화돼 있다 ([App Store](https://apps.apple.com/kr/app/%EB%A7%88%EC%9D%B4%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1458058147)). 습관 쪽에서는 챌린저스가 보증금을 걸고 인증하는 챌린지로 출발해 2026년 6월 보도 기준 페이백 커머스 플랫폼으로 옮겨 갔다 ([MTN](https://news.mtn.co.kr/news-detail/2026062214005670349), [Byline](https://byline.network/2019/03/28-46/)). 챌린저스는 그룹 인증 구조를 갖췄지만 반복 습관 중심이라 일회성·장기 꿈을 다루는 버킷리스트와 성격이 다르다.

글로벌은 세 갈래다. Bucketlist.net은 공개 목록과 Liked/Hot/Top 20 정렬, 목표별 등록 수(오로라 보기 7,271건), 체험 예약 마켓플레이스로 커뮤니티와 제휴를 결합했다 ([bucketlist.net](https://bucketlist.net)). The Bucket List App(4.9점, 966건)은 체크 시 스탬프와 사진·영상 자동 생성, 공개 프로필, DM, Explorers Club(그룹·이벤트·Q&A)을 제공한다 ([App Store](https://apps.apple.com/app/id6451215432)). TwoDo, Our Bucket List, brochi 같은 커플형은 1:1 실시간 동기화와 아이디어 목록이 중심이다 ([검색결과](https://apps.apple.com/us/app/id6758780732)). 범용 도구에서는 Pinterest 그룹 보드가 소유자 권한 관리와 가입 요청을 지원하고 ([Pinterest Help](https://help.pinterest.com/en/article/group-boards)), Todoist는 공유 프로젝트를 제공하되 프로젝트당 5명 한도가 있다 ([Todoist](https://todoist.com/pricing)). 한 가지 한계가 있다. 이 정보는 앱스토어 설명 기반이라 개발사 주장이며, 실제 댓글·좋아요 기능 유무는 직접 사용해 검증하지 못했다. 버킷플레이스 등 질문에 언급된 일부 서비스는 실체를 확인하지 못했고, Notion 활용 사례도 1차 자료를 모으지 못했다.

## 공유·댓글·그룹 목표에서 사용자 불만이 쏟아지는 지점

공유 방식은 대부분 친구 초대형이고, 공개 커뮤니티와 좋아요는 Bucketlist.net과 The Bucket List App에서만 확인된다. 와나리스트는 앱 내 댓글·좋아요가 페이지에서 확인되지 않으며, 리뷰상 친구 7명 제한이 있다(개발자가 일부 사용자에게 20명으로 상향) ([App Store](https://apps.apple.com/kr/app/%EC%99%80%EB%82%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-%ED%96%89%EC%9A%B4%EC%9D%98-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6472613071)). 같은 리뷰에는 보기 분류 불가, 기본값 미유지, 사진 업로드 실패, 순서 변경 불가 불만이 나온다. 커플 앱 리뷰에서는 파트너 1:1만 지원하고 그룹을 지원하지 않는다는 불만도 보인다 ([검색결과](https://apps.apple.com/au/app/id6443928590)). 즉 정렬·필터·순서 변경 같은 기본기와 인원 한도가 반복되는 약점이다.

수익모델은 서비스 성격에 따라 갈린다. The Bucket List App은 Explorer 월 $4.99·연 $49.99, VIP $239.99, 후원 티어 $0.99~$99.99의 구독·후원 구조이고 잦은 버그 수정 이력이 있다. Bucketlist.net과 마이버킷리스트는 체험·숙소 제휴 쪽이며, 와나리스트는 무료다. 국내에서 버킷리스트 전용 커뮤니티가 수익화에 성공한 사례는 확인되지 않았다. 이 공백이 곧 기회인지 시장이 작아서 비어 있는지는 현재 자료로 판별할 수 없다. 이 점은 불확실성으로 남긴다.

## 소셜 리텐션은 일일 스트릭보다 상호 응원과 공개 범위 통제에서 나온다

듀오링고 친구 스트릭은 최대 5명이 쌍별로 스트릭을 유지하고 서로 재촉(nudge)할 수 있으며, 회사는 공유 스트릭이 있는 학습자가 일일 레슨을 완료할 확률이 22% 높다고 밝혔다 ([Duolingo blog](https://blog.duolingo.com/friend-streak/)). 친구를 추가한 학습자는 과정 완주 확률이 5.6배라는 수치도 있다 ([Duolingo blog](https://blog.duolingo.com/friends-social-features/)). 둘 다 기업 자체 발표이며 상관관계일 뿐이다. 스트라바의 kudos 연구에서는 kudos를 끈 클럽 러너가 덜 달렸다는 결과가 나왔지만 뉴스 기사로만 확인했다 ([Running Magazine](https://runningmagazine.ca/?p=91520)). 스트라바 자체 조사는 kudos가 관계(클럽, 지인)와 특별한 활동(장거리, 기록 달성) 두 축으로 주어진다고 밝힌다 ([Strava Design](https://medium.com/strava-design/understanding-how-athletes-use-the-feed-aae986eaa818)). 반면 경쟁 기반 게임화는 근거가 엇갈린다. 한 사전등록 실험은 경쟁형 게임화의 부정 효과를 보고했고, 체계적 문헌 검토는 27개 실험 중 19개에서 순응도 개선 또는 경향을 보고했다 ([JMIR Games 2024](https://games.jmir.org/2024/1/e43078)).

공개 목표의 효과도 한쪽으로 기울지 않는다. 공개 목표를 가진 학생이 비공개 목표 학생보다 몰입을 더 유지했다는 연구가 있는 한편 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/31414830/)), 이름이 공개되면 과제 참여 의지가 낮아졌다는 210명 무작위 실험도 있다 ([Springer](https://link.springer.com/article/10.1007/s11294-023-09878-7)). 이 상충을 받아들이면 결론은 "기본은 비공개 또는 크루 한정, 공개 여부는 항목별 선택"이다. 버킷리스트는 저빈도·장기이므로 매일 압박하는 스트릭 대신 완료 순간에 터지는 반응(응원, "나도", 완료 후 댓글)이 맞는다. 이는 근거에서 끌어낸 추론이며, 버킷리스트 맥락에서 어떤 소셜 기능이 리텐션을 높이는지 직접 검증한 자료는 없다.

## 카드·벤토 레이아웃, 다크모드, 절제된 축하가 2026 UX 관용구다

시각 트렌드는 카드 기반 레이아웃이 기본이고 크기가 다른 카드를 섞는 벤토 그리드가 2026년의 대표 구성이다. 다만 카드 크기에 의미가 없으면 위계가 무너진다는 경고가 있다 ([Bubble](https://bubble.io/blog/web-design-trends/), [daisyUI](https://trends.daisyui.com/ui-design-trends-2026/)). 큰 타이포그래피와 고대비 색상이 시각의 주역이 되고 ([Line25](https://line25.com/articles/web-design-trends-2026/), [ABP](https://abp.io/community/articles/ui-ux-trends-that-will-shape-2026-bx4c2kow)), AI 생성물 같은 균질함에 대한 반작용으로 날카로운 기하와 1px 테두리가 등장했다 ([FireArt](https://fireart.studio/blog/the-best-web-design-trends/)). 이 자료들은 대부분 에이전시·벤더 블로그라 방향성 참고용이다. 다크모드는 CSS `prefers-color-scheme`으로 시스템 설정을 따르게 하고 수동 토글을 더하며, 채도 높은 색을 피하고 대비를 재검증하라는 권고가 일관된다 ([web.dev](https://web.dev/articles/prefers-color-scheme), [Smashing](https://smashingmagazine.com/2025/04/inclusive-dark-mode-designing-accessible-dark-themes/)). 빈 상태는 신뢰와 학습성을 높이며 명확한 제목, 한 줄 설명, 하나의 다음 행동 버튼이 정석이다 ([NN/g](https://nngroup.com/articles/empty-state-interface-design)). 국내 앱에서는 목표별 단계(Life Listr), 행성·우주선 은유와 마일스톤(Ad Astra), 달성률 통계(버킷스)가 진행 시각화의 변주로 나타난다.

진행률과 완료 축하는 가장 신중해야 할 영역이다. 진행 막대는 목표 접근 효과로 막바지 노력을 끌어올리며, 0%가 아닌 지점에서 시작하는 head-start 같은 기법이 있다 ([Laws of UX](https://lawsofux.com/goal-gradient-effect/index.md), [LogRocket](https://blog.logrocket.com/ux-design/goal-gradient-effect)). 듀오링고는 7일·30일 마일스톤 축하 애니메이션이 스트릭 유지와 연관된다고 주장하지만 효과 크기는 검증되지 않았다 ([Duolingo blog](https://blog.duolingo.com/streak-milestone-design-animation)). 비판도 분명하다. 축하는 의미 있는 순간에 아껴야 하고 ([The Cognitive Load](https://thecognitiveload.substack.com/p/a-40-day-duolingo-streak)), 스트릭 압박은 강압적이며 끊긴 순간 축하 시각 요소가 적대적으로 변한다 ([Devise](https://devise.substack.com/p/the-pleasure-and-pain-of-streaks)). 버킷리스트의 완료는 드문 이벤트이므로 완료 시 1~2초 컨페티는 잘 맞고, 완료율 링·바와 "올해 N개 달성" 누적 카운터가 일일 스트릭보다 적절하다는 것이 이 자료로부터의 추론이다. 컨페티의 효과를 입증한 통제 연구는 찾지 못했다.

접근성은 선택이 아니라 기준선이다. WCAG 2.2(2023년 10월 권고)의 SC 2.5.8은 포인터 대상 최소 24×24 CSS px(AA)를 요구하고, AAA 2.5.5는 44px, Apple은 44pt, Google은 48dp를 권한다 ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum), [Google Accessibility](https://support.google.com/accessibility/android/answer/7101858)). 텍스트 대비는 일반 4.5:1, 큰 글씨 3:1이며, 정보를 색에만 의존하지 않아야 한다 ([Chrome dev](https://developer.chrome.com/docs/modern-web-guidance/guides/visual-design/dark-mode)). 애니메이션은 `prefers-reduced-motion`으로 끌 수 있어야 한다 ([W3C C39](https://www.w3.org/WAI/WCAG22/Techniques/css/C39.html)). 실무적으로는 터치 요소를 44~48px로 키우고, 완료 상태를 취소선만이 아니라 체크 아이콘·날짜 배지로 표시하며, 실수 완료를 되돌리는 undo를 제공하는 것이 합리적이다. Apple HIG·Material 3 1차 문서, 한국형 웹 접근성 지침(KWCAG), 한글 타이포그래피는 확인하지 못했다.

## 차별화 포인트는 크루, 완료 스토리, 신뢰 가능한 댓글의 조합이다

경쟁 지형을 겹쳐 보면 비어 있는 자리는 네 곳이다. 첫째 크루 단위 공동 목표(친구 7명, 프로젝트당 5명, 1:1 커플 같은 한도가 현재의 병목), 둘째 웹 기반(확인된 국내 앱은 대부분 iOS 전용), 셋째 완료 인증·추억 기록과 그에 대한 댓글·응원, 넷째 정렬·필터·순서 변경 같은 기본 UX의 충실화다. 이를 구현 비용 순으로 정리하면 다음과 같다. 근거는 앞의 경쟁·리텐션 조사에서 끌어낸 추론이며, 한국 사용자가 어떤 기능을 원하는지 검증한 자료는 없다.

| 우선순위 | 차별화 후보 | 근거가 되는 공백 또는 선행 사례 |
|---|---|---|
| 1 | 항목별 공개 범위(비공개·크루·전체) | 공개/비공개 연구가 엇갈림, 와나리스트의 시크릿 리스트 |
| 2 | 크루(약 5명 이상) 공유 리스트, "나도" 합류 | 친구 7명·1:1 한도 불만, 듀오링고 5명 상한 |
| 3 | 완료 스토리 카드(사진·메모) | The Bucket List App의 완료 시 사진·영상 생성, 스트라바 kudos |
| 4 | 고정 이모지 리액션과 응원 쪽지 | 와나리스트 행운 쪽지, 자유 텍스트 없이 저비용 중재 |
| 5 | 목표 날짜 기반 버디 체크인(스트릭 아님) | 듀오링고 nudge, 일일 압박 비판 |
| 6 | 테마별 템플릿·"내 리스트로 복사" | Bucketlist.net 탐색, 생활계획표의 5000개 아이디어 |
| 7 | 안전한 댓글과 신뢰 표시 | 아래 설명 |
| 8 | 연말 회고·올해 달성 카운터(리더보드 배제) | 경쟁 게임화의 엇갈린 근거 |

댓글 기능은 안전 설계가 곧 차별점이 된다. OWASP는 사용자 텍스트를 `innerHTML`이 아니라 `textContent` 같은 안전한 싱크로 렌더링하라고 권고하며 ([OWASP XSS](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)), 길이 제한과 유니코드 허용 목록 검증을 제안한다 ([OWASP Input Validation](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)). 자동화 방지는 속도 제한에 허니팟·행동 신호·CAPTCHA를 겹치는 방식이고 ([OWASP Bot Management](https://cheatsheetseries.owasp.org/cheatsheets/Bot_Management_and_Anti-Automation_Cheat_Sheet)), Google은 신규 계정 콘텐츠 공개를 늦추고 수동 중재를 병행하라고 한다 ([Google Search Central](https://developers.google.com/search/docs/monitor-debug/prevent-abuse)). 현재 프로토타입처럼 localStorage만 쓰면 댓글이 한 브라우저에 갇히므로, 크루 공유·교차 사용자 댓글·중재에는 Firebase, Supabase 같은 공유 저장소가 필요하다. 대안 해석으로, 일부 필수 기능은 서버 없이는 데모 수준에 머문다. 한국 개인정보 보호법·미성년자·명예훼손 삭제 관행은 조사하지 못했으므로 서비스 출시 전 별도 검토가 필요하다.

## Conclusion

이번 조사로 바뀐 이해는 "버킷리스트 앱은 기능 경쟁이 아니라 관계 단위의 경쟁"이라는 점이다. 국내 앱은 개인 기록이라는 기본기를 갖췄지만 공유 단위가 친구 몇 명에 묶여 있고 댓글·반응이 확인되지 않는다. 글로벌 커뮤니티형은 수익화를 위해 구독이나 체험 마켓플레이스로 기울었다. 크루 단위 협업과 완료 스토리에 대한 반응이라는 중간 지대는 비어 있고, 웹 기반이라는 접근 방식 자체도 차별점이 된다.

동시에 근거의 한계를 인정해야 한다. 사용자 수, 전환율, 안드로이드 현황, 소셜 기능의 버킷리스트 내 리텐션 효과는 어디에서도 확인되지 않았다. 따라서 위 차별화 후보는 가설이며, 소규모 사용자 인터뷰나 설문으로 우선순위를 검증한 뒤 항목별 공개 범위와 크루 공유, 완료 스토리 카드 순으로 얇게 출시하는 것이 합리적이다.
