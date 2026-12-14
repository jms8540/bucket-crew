<div align="center">

# ✦ 버킷크루

**언젠가 하고 싶은 일, 오늘의 리스트로.**

하고 싶은 일을 기록하고, 나만의 속도로 하나씩 이뤄보는 버킷리스트 웹 — *BUCKET NOTE*

![HTML](https://img.shields.io/badge/HTML5-2346d9?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1836b5?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-d8fa79?style=flat-square&logo=javascript&logoColor=192343)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_·_Tablet_·_Desktop-192343?style=flat-square)

</div>

---

## ✨ 주요 기능

### 📝 내 리스트
- 버킷리스트 **추가 · 수정 · 삭제**
- 카테고리 5종 — `여행` `성장` `취미` `건강` `창작`
- 상태 3단계 — `예정` → `진행 중` → `완료` (배지를 눌러 바로 변경)
- 카테고리 필터와 정렬
- 상단 **달성 현황 카드**: 완료 개수, 진행 바, 달성률을 한눈에

### 💬 커뮤니티
- 내 리스트를 **공유**하고 다른 사람의 리스트 구경하기
- **응원** 누르기와 **댓글** 달기
- 이번 주 질문 · 인기 태그로 둘러보기
- 카테고리 필터와 최신순 · 인기순 정렬

### 🔐 계정
- 회원가입 · 로그인 · 로그아웃
- 로그인 전에는 둘러보기만(읽기 전용), 로그인하면 나만의 리스트가 생겨요

### 📱 반응형
- 데스크톱 · 태블릿 · 모바일 대응
- 상단의 추가 버튼이 화면 밖으로 나가면 **동그란 `+` 버튼**이 따라다녀요

---

## 🚀 실행하기

빌드나 설치가 필요 없어요. 정적 파일이라 바로 열면 됩니다.

```bash
git clone https://github.com/jms8540/bucket-crew.git
cd bucket-crew
```

`index.html`을 브라우저로 열거나, VS Code의 **Live Server**(포트 `5501`)로 실행하세요.

---

## 🗂 구조

```
bucket-crew/
├── index.html       # 내 리스트 (홈)
├── community.html   # 커뮤니티
├── login.html       # 로그인 · 회원가입
├── style.css        # 전체 스타일 + 반응형
└── app.js           # 공용 스크립트 (데이터 · 계정 · 렌더링)
```

---

## 🎨 디자인

| 역할 | 색상 |
| --- | --- |
| Blue (메인) | `#2346d9` |
| Lime (포인트) | `#d8fa79` |
| Navy (텍스트) | `#192343` |
| Background | `#f9f8f2` |

폰트는 **Noto Sans KR**과 **Inter**를 사용해요.

---

## 💾 데이터 저장

> 데모용이라 서버 없이 **브라우저 `localStorage`** 에 저장돼요.
> 계정과 글은 이 브라우저에만 남고, 다른 기기와는 공유되지 않아요.

처음에는 더미 데이터가 들어 있어요. 되돌리고 싶다면 개발자도구(`F12`) → Console에서:

| 상황 | 명령어 |
| --- | --- |
| 전부 초기화 (계정·글 포함) | `localStorage.clear(); location.reload()` |
| 내 리스트만 더미 6개로 복구 | `localStorage.removeItem('bn_goals_아이디')` |
| 커뮤니티 글만 복구 | `localStorage.removeItem('bn_posts2')` |

---

<div align="center">

© 2026 BUCKET NOTE · *하고 싶은 일을 잊지 않도록.*

</div>
