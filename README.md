방법 1: 개발자도구로 초기화 (전부 원상복구)
1. 페이지에서 F12를 눌러요.
2. Console 탭에서 localStorage.clear(); location.reload()를 입력해요.
3. 더미 데이터가 다시 들어오고, 가입한 계정과 내가 쓴 글도 모두 사라져요.

방법 2: 일부만 되돌리기
- 내 리스트만 되돌리려면 localStorage.removeItem('bn_goals_아이디')를 실행해요. 로그인한 아이디를 넣으면, 다음 접속 때 더미 6개로 다시 시작해요.
- 커뮤니티 글만 되돌리려면 localStorage.removeItem('bn_posts2')를 실행해요.