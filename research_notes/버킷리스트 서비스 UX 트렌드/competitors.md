# 버킷리스트 / 목표관리 / 공유 리스트 경쟁 서비스 (한국·글로벌)

## 1. 어떤 서비스가 있고 핵심 기능은 무엇인가?

### Takeaway
한국 버킷리스트 앱은 소규모 개발사의 iOS 중심 앱(친구/가족/커플 공유)이 대부분이고 평점 수가 수십 건 수준으로 시장이 작다. 글로벌은 커뮤니티형(Bucketlist.net, The Bucket List App), 커플형(TwoDo, brochi 등), 범용 생산성 도구(Todoist), 보드형(Pinterest)으로 갈린다. 대부분 앱스토어 설명 기반이라 개발사 주장임에 유의.

### Cited Findings
**한국 앱 (앱스토어 KR 목록 기준)**
- 와나리스트(주식회사 와나스): iPhone 전용, 무료, 4.9점/39건. 친구에게 선택 공유 또는 비공개("시크릿") 리스트, 우정 보드(친구와 공유한 리스트 모아보기), 만난 날 D-day, 친구에게 "행운 쪽지" 보내기, 카테고리/상태(Wanna·Done·Won't do) 보기, 완료일 알림, 커버/진행 로그, 위젯. 2025-09 v3.0에서 카드 UI·탭바·스와이프 탐색 추가 — [App Store](https://apps.apple.com/kr/app/%EC%99%80%EB%82%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-%ED%96%89%EC%9A%B4%EC%9D%98-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6472613071)
- 버킷스: 가족·친구와 함께 만드는 버킷리스트, 카테고리, 달성률 통계, 클라우드 동기화 (설명 요약) — [App Store](https://apps.apple.com/kr/app/%EB%B2%84%ED%82%B7%EC%8A%A4-%EA%BF%88%EC%9D%84-%EC%9D%B4%EB%A3%A8%EB%8A%94-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6741350409) (직접 fetch는 429로 실패, 검색 요약만 사용)
- Bucket(버킷리스트, Jiani Li): 개인용 목표 기록, 진행률 통계, 위젯, 친구 공유, iCloud 동기화 — [App Store](https://apps.apple.com/kr/app/bucket-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1534447271)
- 마이버킷리스트(Keytalk AI): 전 세계 여행자 버킷리스트 열람 + 숙소 예약 캐시백, 여행 중심 — [App Store](https://apps.apple.com/kr/app/%EB%A7%88%EC%9D%B4%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1458058147)
- 생활계획표(Bucket List ToDo): 5000개 이상 도전/체크리스트 아이디어 제공 중심 — [App Store](https://apps.apple.com/kr/app/%EC%83%9D%ED%99%9C%EA%B3%84%ED%9A%8D%ED%91%9C-%ED%95%98%EB%A3%A8%EC%9D%BC%EA%B3%BC-bucket-list-todo/id1529779129)
- Withly(커플 버킷리스트, 2025 출시 추정), OMDZ, Söka(AI 버킷리스트 생성), 스파크리스트(100가지 꿈) 등도 존재 — [검색결과 목록](https://apps.apple.com/kr/app/withly-%EC%BB%A4%ED%94%8C-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6752386496) (세부 미확인)
- 챌린저스: 원래 보증금형 목표 챌린지(참가비 걸고 인증, 85% 이상 달성 시 전액 환급+상금). 2026-06 보도 기준 페이백 커머스 플랫폼으로 전환, 협업 브랜드 1300곳 — [MTN 2026-06](https://news.mtn.co.kr/news-detail/2026062214005670349), [Byline 2019](https://byline.network/2019/03/28-46/)

**글로벌**
- Bucketlist.net (List IT Inc., 에스토니아 계열): 목록 생성, 아이디어 탐색, Liked/Hot/Top 20/New 정렬, 회원 "Buckaroos", Dream Guide, 블로그. 전체 사용자 수 미공개 — [bucketlist.net](https://bucketlist.net)
- The Bucket List App: 체크 시 스탬프, 친구·가족 공유, Adventure Map, DM, 공개 프로필, 체크 시 사진/영상 자동 생성, Explorers Club(가이드·영상·그룹·이벤트·Q&A). 4.9점/966건 — [App Store](https://apps.apple.com/app/id6451215432)
- 커플형: Our Bucket List(공유 버킷+투두+가상 펫), TwoDo(실시간 동기화, 100+ 아이디어, 스트릭), brochi(4.8/117건), Date & Frame — [검색결과](https://apps.apple.com/us/app/id6758780732)
- iBucket: 파트너/친구/가족 공유 리스트, 일회성 구매 선호 리뷰 존재 — [App Store](https://apps.apple.com/us/app/ibucket/id864052715)
- Pinterest 그룹 보드: 기존 보드에 초대해 생성, 소유자가 협업자 권한 관리, 가입 요청 가능 — [Pinterest Help](https://help.pinterest.com/en/article/group-boards)
- Todoist: 공유 프로젝트 협업. 무료 5개 개인 프로젝트·프로젝트당 5명, Pro $7/월($60/년), Business $10/월/인 — [Todoist Pricing](https://todoist.com/pricing)
- Notion: 이번 조사에서 확인한 1차 자료 없음 (Gaps 참조).

### Inferences
- 한국 시장은 "개인 기록 + 친구/커플 소규모 공유"에 집중, 공개 커뮤니티·크루 단위 목표는 확인된 선도 서비스가 없어 보임.
- 앱 평점 수(39건 등)로 볼 때 한국 버킷리스트 전용 앱의 사용자 규모는 작을 가능성이 높다 (다운로드 수는 미확인).

### Gaps
- 다운로드 수/MAU, 안드로이드 현황, 버킷플레이스 등 질문에서 언급된 서비스의 실체 확인 못함(검색에서 해당 서비스 미발견).
- Notion 템플릿·Pinterest 위시보드의 버킷리스트 활용 사례 1차 자료 미수집.
- 한국 IT 매체의 버킷리스트 앱 분석 기사 미발견.

## 2. 공유·커뮤니티·댓글·좋아요·그룹(크루) 목표는 어떻게 처리하나?

### Takeaway
공유는 대부분 "친구 단위 초대"이고, 공개 커뮤니티·좋아요는 Bucketlist.net과 The Bucket List App 정도에서만 확인된다. 한국 앱은 댓글/좋아요가 앱 내 기능으로 확인되지 않았고, 그룹 목표는 친구 수 제한이 걸려 있다.

### Cited Findings
- 와나리스트: 공유는 친구 지정 방식, 앱 내 댓글/좋아요는 페이지에서 확인 안 됨. 리뷰상 친구 7명 제한(개발자가 일부에게 20명으로 상향 선물, 2026-05까지) — [App Store](https://apps.apple.com/kr/app/%EC%99%80%EB%82%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-%ED%96%89%EC%9A%B4%EC%9D%98-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6472613071)
- Bucketlist.net: 공개 목록, 좋아요 기반 정렬(Liked/Hot/Top 20), 목표별 등록 수(예: 오로라 보기 7,271건), 친구·가족이 도움을 주는 구조 — [bucketlist.net](https://bucketlist.net)
- The Bucket List App: 공개 프로필, DM, 그룹·이벤트, 커뮤니티 Q&A — [App Store](https://apps.apple.com/app/id6451215432)
- 커플 앱 리뷰: 파트너 1:1만 지원하고 그룹 미지원에 대한 불만("Things With You") — [검색결과](https://apps.apple.com/au/app/id6443928590)
- Pinterest 그룹 보드는 다수 협업자가 핀하는 구조이나, 도달 제한은 서드파티(Tailwind) 주장일 뿐 공식 확인 아님 — [Tailwind](https://www.tailwindapp.com/blog/pinterest-group-boards-create-join-leave)
- 챌린저스는 그룹 챌린지+인증 구조(카메라 인증) — [Byline](https://byline.network/2019/03/28-46/)

### Inferences
- "크루" 단위(3~수십 명) 공동 목표 + 서로 인증/댓글/응원은 비어 있는 포지션으로 보임. 챌린저스는 습관 챌린지 쪽이라 버킷리스트(일회성·장기 꿈)와 성격이 다름.

### Gaps
- 각 앱의 실제 댓글/좋아요 기능 유무는 앱스토어 설명 기준이며 직접 사용 검증 안 함.
- 한국 앱 크루/그룹 기능 상세 미확인.

## 3. 약점·공백, 그리고 수익모델

### Takeaway
사용자 불만은 정렬/보기 필터 부족, 순서 변경 불가, 사진 업로드 버그, 낮은 공유 한도, 그리고 그룹 미지원이다. 수익은 구독/후원(The Bucket List App), 제휴·마켓플레이스(Bucketlist.net, 마이버킷리스트), 보증금→커머스(챌린저스), 무료(와나리스트)로 나뉜다.

### Cited Findings
- 와나리스트 리뷰 불만: 별도 뷰 분류 불가, 기본값 미유지, 사진 업로드 실패, 순서 변경 불가, 7명 제한 — [App Store](https://apps.apple.com/kr/app/%EC%99%80%EB%82%98%EB%A6%AC%EC%8A%A4%ED%8A%B8-%ED%96%89%EC%9A%B4%EC%9D%98-%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id6472613071)
- The Bucket List App 수익: Explorer 월 $4.99 / 연 $49.99 / VIP $239.99 / 후원 티어 $0.99~$99.99; 잦은 버그 수정 이력 — [App Store](https://apps.apple.com/app/id6451215432)
- Bucketlist.net: 체험 예약 마켓플레이스 연계, Experience Provider/Instructor/Dream Guide/Media Partner 모집, 선물 pledge 판매 (수익모델은 직접 명시 안 됨) — [bucketlist.net](https://bucketlist.net)
- 마이버킷리스트: 숙소 예약 캐시백 — [App Store](https://apps.apple.com/kr/app/%EB%A7%88%EC%9D%B4%EB%B2%84%ED%82%B7%EB%A6%AC%EC%8A%A4%ED%8A%B8/id1458058147)
- 챌린저스: 보증금 수수료 → 페이백 커머스로 전환 — [MTN](https://news.mtn.co.kr/news-detail/2026062214005670349)
- Todoist: 협업 인원 한도(프로젝트당 5명)가 무료·Pro 공통 — [Todoist](https://todoist.com/pricing)
- 커플 앱 대부분 무료+인앱결제 — [검색결과](https://apps.apple.com/us/app/id6758780732)

### Inferences
- 기회: (1) 크루/그룹 단위 목표와 넉넉한 인원, (2) 웹 기반(대부분 iOS 전용), (3) 완료 시 인증/추억 기록 + 댓글·응원, (4) 정렬·필터·순서 변경 같은 기본 UX 충실화.
- 한국에서 버킷리스트 전용 커뮤니티 수익화 성공 사례는 확인되지 않음.

### Gaps
- 매출·유료 전환율·사용자 수 데이터 없음.
- 안드로이드 리뷰, 네이버/카카오 기반 서비스, 클래스101·오하운 등은 조사하지 못함.
