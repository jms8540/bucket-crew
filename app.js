/* 버킷노트 — 공용 스크립트 (localStorage 사용, 더미 데이터 포함) */
(() => {
  // 카테고리 = 분류 기준.png의 대분류 7개 + 기타. group-tag 에이전트가 고르는 이름과 같다.
  const CATS = { travel: '여행', challenge: '도전·모험', learn: '배움·성장', health: '건강·운동', culture: '취미·문화', relation: '관계·사랑', career: '커리어·재정', etc: '기타' };
  // 예전 5개 카테고리 키로 저장된 데이터를 읽을 때만 쓰는 변환표
  const LEGACY_CAT = { growth: 'learn', hobby: 'culture', create: 'culture' };
  const catKey = (k) => (Object.hasOwn(CATS, k) ? k : LEGACY_CAT[k] || '');
  const STATUS = {
    todo:  { name: '예정',   icon: '○' },
    doing: { name: '진행 중', icon: '●' },
    done:  { name: '완료',   icon: '✓' },
  };
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => localStorage.setItem(k, JSON.stringify(v));
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

  /* ---------- 공용 UI ---------- */
  function toast(msg) {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2200);
  }

  function modal(html, onMount, onClose) {
    const m = document.createElement('div');
    m.className = 'modal';
    m.innerHTML = `<div class="modal__box" role="dialog">${html}</div>`;
    const close = () => { if (!m.isConnected) return; m.remove(); document.removeEventListener('keydown', onKey); if (onClose) onClose(); };
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    m.addEventListener('mousedown', (e) => { if (e.target === m) close(); });
    m.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', close));
    document.body.appendChild(m);
    onMount(m, close);
    const first = m.querySelector('input,textarea,select'); if (first) first.focus();
  }

  // 확인 팝업: 확인을 누르면 onOk 실행
  function confirmBox(msg, onOk, okLabel) {
    modal(`
      <h3>확인</h3>
      <p style="font-size:14px;line-height:22px;color:var(--text)">${msg}</p>
      <div class="modal__btns"><button class="btn-ghost" data-close>취소</button><button class="btn-solid" id="c-ok">${okLabel || '확인'}</button></div>`,
      (m, close) => {
        const ok = m.querySelector('#c-ok');
        ok.addEventListener('click', () => { close(); onOk(); });
        ok.focus();
      });
  }

  function dropdown(btn, menu, options, current, onPick) {
    const render = () => {
      menu.innerHTML = options.map((o) => `<button data-v="${o[0]}" class="${o[0] === current ? 'on' : ''}">${o[1]}</button>`).join('');
    };
    render();
    btn.addEventListener('click', (e) => { e.stopPropagation(); menu.hidden = !menu.hidden; });
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      current = b.dataset.v; render(); menu.hidden = true; onPick(current);
    });
    document.addEventListener('click', () => { menu.hidden = true; });
  }

  async function copy(text) {
    try { await navigator.clipboard.writeText(text); } catch {
      const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); } catch {} t.remove();
    }
  }

  /* ---------- 계정 (브라우저 localStorage 기반 데모) ---------- */
  const users = () => load('bn_users', {});
  // 관리자: 가입 목록(bn_users)에 없는 내장 계정. 세션 값 '@admin'은 가입 규칙([a-z0-9_])으로는 만들 수 없는 이름이라
  // 일반 가입자와 겹치지 않는다. 비밀번호는 평문이 아니라 해시만 소스에 둔다.
  // ※ 정적 사이트라 이 검사는 화면을 숨기는 수준이며, 소스·콘솔을 보는 사람까지 막는 보안 경계는 아니다.
  const ADMIN = {
    id: 'admin', session: '@admin', salt: 'bn-admin',
    sha: '4a86242be97f5e648b8890ee5a83b3c824059354fec28f545afbd190fbe22e6d', weak: 'w2169463279',
  };
  const isAdmin = () => load('bn_session', null) === ADMIN.session;
  const me = () => {
    const u = load('bn_session', null);
    if (u === ADMIN.session) return { id: u, nick: '관리자', admin: true };
    const r = u && users()[u];
    if (!r) return null;
    // 가입 때 적은 만 나이는 해가 바뀌면 같이 올려 계산한다 (생일은 받지 않아서 해 단위로만 보정).
    const age = Number.isFinite(+r.age) && r.age > 0 ? Math.floor(+r.age) + Math.max(0, new Date().getFullYear() - (+r.ay || new Date().getFullYear())) : null;
    return { id: u, nick: r.nick, age, gender: r.gender === 'm' || r.gender === 'f' ? r.gender : '' };
  };
  async function hash(pw, salt) {
    const str = salt + ':' + pw;
    if (window.crypto && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
    }
    let x = 5381; for (const c of str) x = ((x << 5) + x + c.charCodeAt(0)) >>> 0; return 'w' + x;
  }
  const here = () => location.pathname.split('/').pop() || 'index.html';
  const goLogin = () => { location.href = 'login.html?next=' + encodeURIComponent(here()); };
  function needLogin(msg) {
    if (me()) return false;
    toast(msg || '로그인이 필요해요'); setTimeout(goLogin, 900); return true;
  }
  function renderAuthBox() {
    const box = $('#authBox'); if (!box) return;
    const u = me();
    box.innerHTML = u
      ? `<span class="auth-box"><span><b>${esc(u.nick)}</b>님</span><button class="auth-link" id="logoutBtn">로그아웃</button></span>`
      : `<a class="auth-link" href="login.html?next=${encodeURIComponent(here())}">로그인 / 회원가입</a>`;
    const menu = $('.menu');
    // 관리자 링크는 여기서만 만든다. 중복 확인은 href가 아니라 data 속성으로 한다 (호스팅이 링크 주소를 바꿔도 안전)
    if (isAdmin() && menu && !menu.querySelector('[data-admin-link]')) {
      const cur = document.body.dataset.page === 'admin' ? ' menu__item--current' : '';
      menu.insertAdjacentHTML('beforeend', `<a class="menu__item${cur}" href="admin.html" data-admin-link>관리자</a>`);
    }
    const lo = $('#logoutBtn');
    if (lo) lo.addEventListener('click', () => { localStorage.removeItem('bn_session'); toast('로그아웃했어요'); setTimeout(() => location.reload(), 500); });
  }

  // 비밀번호 규칙: 8자 이상 + 영문·숫자 함께 + 같은 글자 반복/연속(1234, abcd, qwer)/쉬운 단어 금지
  const SEQS = ['abcdefghijklmnopqrstuvwxyz', '0123456789', 'qwertyuiop', 'asdfghjkl', 'zxcvbnm', '1qaz2wsx3edc'];
  const EASY = ['password', 'passw0rd', 'iloveyou', 'bucket', 'crew', 'admin', 'welcome', 'letmein', 'monkey', 'dragon', 'abc123', 'a1b2c3', '1q2w3e', 'qwer1234', 'asdf1234'];
  function pwProblem(pw, id) {
    if (pw.length < 8) return '비밀번호는 8자 이상이어야 해요.';
    if (!/[a-z]/i.test(pw) || !/\d/.test(pw)) return '비밀번호에 영문과 숫자를 함께 써 주세요.';
    const low = pw.toLowerCase();
    if (/(.)\1{2,}/.test(low)) return '같은 글자를 3번 이상 반복하면 안 돼요. (예: aaa, 111)';
    for (const q of SEQS) {
      const rev = [...q].reverse().join('');
      for (let i = 0; i + 4 <= low.length; i++) {
        const w = low.slice(i, i + 4);
        if (q.includes(w) || rev.includes(w)) return '연속된 글자·숫자는 쓸 수 없어요. (예: 1234, abcd, qwer)';
      }
    }
    if (/^(.{1,4})\1+$/.test(low)) return '같은 패턴의 반복은 쓸 수 없어요. (예: abab, 123123)';
    if (EASY.some((w) => low.includes(w))) return '너무 쉬운 비밀번호예요. 다른 조합으로 만들어 주세요.';
    if (id.length >= 3 && low.includes(id)) return '아이디가 들어간 비밀번호는 쓸 수 없어요.';
    return '';
  }

  function initLogin() {
    if (me()) { location.replace('index.html'); return; }
    let mode = 'login';
    const next = new URLSearchParams(location.search).get('next') || 'index.html';
    const err = (m) => { $('#authErr').textContent = m || ''; };
    document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => {
      mode = b.dataset.mode; err('');
      document.querySelectorAll('[data-mode]').forEach((x) => x.classList.toggle('chip--active', x === b));
      const su = mode === 'signup';
      $('#a-nick-wrap').hidden = !su; $('#a-pw2-wrap').hidden = !su;
      ['#a-phone-wrap', '#a-age-wrap', '#a-gender-wrap', '#a-terms-wrap'].forEach((q) => { $(q).hidden = !su; });
      $('#authTitle').textContent = su ? '회원가입' : '로그인'; $('#authSubmit').textContent = su ? '가입하기' : '로그인';
      $('#a-pw').setAttribute('autocomplete', su ? 'new-password' : 'current-password');
    }));
    // ---- 약관: 체크하려 하면 운영정책 팝업을 띄우고, 끝까지 읽고 닫아야 체크된다 ----
    const tAll = $('#t-all'), tPolicy = $('#t-policy'), tItems = [...document.querySelectorAll('.t-item')];
    const syncAll = () => { tAll.checked = tItems.every((x) => x.checked); };
    function readPolicy(onRead) {
      let read = false;
      modal(`
        <h3>서비스 운영정책</h3>
        <p class="policy__guide" id="pl-guide" role="status" aria-live="polite">끝까지 스크롤해서 읽으면 닫을 때 동의로 체크돼요.</p>
        <div class="policy" id="pl-body" tabindex="0" aria-label="서비스 운영정책 전문">${window.BN_POLICY || '<p>정책 문서를 불러오지 못했어요.</p>'}</div>
        <div class="policy__bar"><span class="policy__bar-fill" id="pl-bar"></span></div>
        <div class="modal__btns"><button class="btn-solid" data-close id="pl-close">닫기</button></div>`,
      (m) => {
        const body = $('#pl-body', m), guide = $('#pl-guide', m), bar = $('#pl-bar', m);
        const check = () => {
          const left = body.scrollHeight - body.clientHeight;
          const ratio = left <= 0 ? 1 : Math.min(1, body.scrollTop / left);
          bar.style.width = Math.round(ratio * 100) + '%';
          if (ratio >= 0.99 && !read) { read = true; guide.textContent = '끝까지 읽었어요. 닫으면 동의로 체크돼요 ✓'; guide.classList.add('policy__guide--ok'); }
        };
        body.addEventListener('scroll', check);
        check(); body.focus();
      }, () => { if (read) onRead(); else toast('끝까지 읽어야 동의할 수 있어요'); });
    }
    let policyRead = false;
    tPolicy.addEventListener('click', (e) => {
      if (!tPolicy.checked) { syncAll(); return; }      // 체크 해제는 바로
      if (policyRead) { syncAll(); return; }              // 이미 읽었으면 다시 체크해도 됨
      e.preventDefault();                                 // 읽기 전에는 체크 막기
      readPolicy(() => { policyRead = true; tPolicy.checked = true; syncAll(); });
    });
    tAll.addEventListener('click', (e) => {
      if (tAll.checked && !policyRead) {
        e.preventDefault();
        readPolicy(() => { policyRead = true; tItems.forEach((c) => { c.checked = true; }); tAll.checked = true; });
        return;
      }
      tItems.forEach((c) => { c.checked = tAll.checked; });
    });
    tItems.filter((c) => c !== tPolicy).forEach((c) => c.addEventListener('change', syncAll));

    // ---- 나이(숫자만), 연락처 자동 하이픈 ----
    $('#a-phone').addEventListener('input', (e) => {
      const d = e.target.value.replace(/\D/g, '').slice(0, 11);
      e.target.value = d.length > 7 ? `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}` : d.length > 3 ? `${d.slice(0, 3)}-${d.slice(3)}` : d;
      if (phoneOk && e.target.value !== phoneOk) { phoneOk = ''; fakeCode = ''; $('#a-code-row').hidden = true; note('전화번호가 바뀌어서 다시 인증해야 해요.'); }
    });

    // ---- 연락처 인증: 실제 문자는 보내지 않는 테스트용 가짜 인증 ----
    let fakeCode = '', phoneOk = '';
    const note = (t, ok) => { const n = $('#a-phone-note'); n.textContent = t; n.classList.toggle('phone-note--ok', !!ok); };
    const PHONE_RE = /^01[016789]-\d{3,4}-\d{4}$/;
    $('#a-phone-send').addEventListener('click', () => {
      const ph = $('#a-phone').value;
      if (!PHONE_RE.test(ph)) { note('연락처를 010-0000-0000 형식으로 입력해 주세요.'); return; }
      fakeCode = String(Math.floor(100000 + Math.random() * 900000)); phoneOk = '';
      $('#a-code-row').hidden = false; $('#a-code').value = ''; $('#a-code').focus();
      note(`테스트 인증번호: ${fakeCode}  (실제 문자는 보내지 않아요)`);
    });
    $('#a-code-ok').addEventListener('click', () => {
      if (!fakeCode) { note('먼저 인증번호를 받아 주세요.'); return; }
      if ($('#a-code').value.trim() !== fakeCode) { note('인증번호가 달라요. 다시 확인해 주세요.'); return; }
      phoneOk = $('#a-phone').value; fakeCode = ''; $('#a-code-row').hidden = true; note('연락처 인증을 마쳤어요 ✓', true);
    });
    $('#authForm').addEventListener('submit', async (e) => {
      e.preventDefault(); err('');
      const id = $('#a-id').value.trim().toLowerCase(), pw = $('#a-pw').value;
      const all = users();
      if (mode === 'signup') {
        const nick = $('#a-nick').value.trim() || id;
        const ageRaw = $('#a-age').value.trim(), age = Number(ageRaw);
        const gender = (document.querySelector('input[name="a-gender"]:checked') || {}).value || '';
        if (id === ADMIN.id) return err('사용할 수 없는 아이디예요.');
        if (!/^[a-z0-9_]{3,20}$/.test(id)) return err('아이디는 영문 소문자/숫자/_ 3~20자예요.');
        if (all[id]) return err('이미 사용 중인 아이디예요.');
        const nk = nick.replace(/\s+/g, '').toLowerCase();
        if (nk === 'admin' || nk === '관리자' || nk === ADMIN.id) return err('사용할 수 없는 닉네임이에요.');
        if (Object.values(all).some((u) => String(u.nick).replace(/\s+/g, '').toLowerCase() === nk)) return err('이미 사용 중인 닉네임이에요.');
        const pwMsg = pwProblem(pw, id); if (pwMsg) return err(pwMsg);
        if (pw !== $('#a-pw2').value) return err('비밀번호 확인이 달라요.');
        if (!/^\d{1,3}$/.test(ageRaw)) return err('나이를 숫자로 입력해 주세요.');
        if (age < 14) return err('만 14세 이상만 가입할 수 있어요.');
        if (age > 120) return err('나이를 다시 확인해 주세요.');
        if (!gender) return err('성별을 선택해 주세요.');
        if (!phoneOk || phoneOk !== $('#a-phone').value) return err('연락처 인증을 완료해 주세요.');
        if (!$('#t-policy').checked) return err('이용약관·개인정보·운영정책을 읽고 동의해 주세요.');
        if (!$('#t-age14').checked) return err('만 14세 이상이라는 항목에 체크해 주세요.');
        const safe = await safetyCheck('nick', nick.slice(0, 12), '', [], '가입하지 않았어요');
        if (!safe.ok) return err(safe.msg);
        const salt = uid();
        // 연락처는 인증용으로만 쓰고 저장하지 않는다 (운영정책의 최소 수집 원칙).
        all[id] = { nick, salt, hash: await hash(pw, salt), age, ay: new Date().getFullYear(), gender, news: $('#t-news').checked };
        save('bn_users', all);
      } else if (id === ADMIN.id) {
        const expect = window.crypto && crypto.subtle ? ADMIN.sha : ADMIN.weak;
        if ((await hash(pw, ADMIN.salt)) !== expect) return err('아이디 또는 비밀번호가 맞지 않아요.');
        save('bn_session', ADMIN.session);
        location.href = 'admin.html';
        return;
      } else {
        const u = all[id];
        if (!u || u.hash !== (await hash(pw, u.salt))) return err('아이디 또는 비밀번호가 맞지 않아요.');
      }
      save('bn_session', id);
      location.href = /^[\w.-]+\.html$/.test(next) ? next : 'index.html';
    });
  }

  /* =====================================================
   * 내 리스트
   * ===================================================== */
  const SEED_GOALS = [
    { id: 'g1', group: '여행', cat: 'travel', title: '제주에서 한 달 살기', desc: '바다가 보이는 동네에서 한 달간 머물기.', status: 'doing', date: '2026-09' },
    { id: 'g2', group: '배움·성장', cat: 'learn', title: '책 12권 읽기', desc: '한 달에 한 권씩, 읽고 느낀 점 남기기.', status: 'doing', date: '2026-12' },
    { id: 'g3', group: '취미·문화', cat: 'culture', title: '나만의 도자기 만들기', desc: '물레를 배워 매일 쓸 머그잔을 빚기.', status: 'todo', date: '2026-10' },
    { id: 'g4', group: '건강·운동', cat: 'health', title: '첫 10km 완주하기', desc: '기록보다 완주를 목표로 달리기.', status: 'done', date: '2026-04' },
    { id: 'g5', group: '도전·모험', cat: 'challenge', title: '실내 암벽등반 체험하기', desc: '높이가 무서워도 첫 루트 끝까지 올라가 보기.', status: 'done', date: '2026-05' },
    { id: 'g6', group: '관계·사랑', cat: 'relation', title: '부모님과 매달 한 번 식사하기', desc: '바빠도 한 달에 한 번은 얼굴 보고 밥 먹기.', status: 'doing', date: '2026-12' },
    { id: 'g7', group: '커리어·재정', cat: 'career', title: '비상금 300만 원 모으기', desc: '월급날 바로 자동이체로 10만 원씩 쌓기.', status: 'todo', date: '2026-12' },
  ];
  // 로그인 안 했으면 기본(더미) 목록을 읽기 전용으로, 로그인하면 내 목록(처음엔 더미로 시작)
  const goalKey = () => 'bn_goals_' + me().id;
  // 저장소에서 읽은 값은 믿지 않고 형식만 보정한다 (허용된 값만). 글자 수 제한은 쓰는 쪽에서 건다.
  const GROUPS = Object.values(CATS);
  const GROUP_KEY = Object.fromEntries(Object.entries(CATS).map(([k, v]) => [v, k]));
  // 예전 10개 그룹 이름 → 새 8개 대분류 (저장된 목표를 읽을 때 한 번에 바꿔 주고, 다음 저장 때 새 이름으로 남는다)
  const OLD_GROUPS = { 성장: '배움·성장', 모험: '도전·모험', 건강: '건강·운동', 문화: '취미·문화', 취미: '취미·문화', 창작: '취미·문화', 음식: '취미·문화', 자연: '여행' };
  const normGoal = (g) => ({
    ...g, group: GROUPS.includes(g.group) ? g.group : (OLD_GROUPS[g.group] || ''),
    todos: Array.isArray(g.todos) ? g.todos.map((t) => (typeof t === 'string' ? { t, d: 0 } : t && typeof t === 'object' && typeof t.t === 'string' ? { t: t.t, d: t.d ? 1 : 0 } : null)).filter((t) => t && t.t.trim()).slice(0, 10) : [],
    id: String(g.id ?? uid()), title: String(g.title ?? ''), desc: String(g.desc ?? ''),
    cat: catKey(g.cat) || 'travel', status: Object.hasOwn(STATUS, g.status) ? g.status : 'todo',
    date: /^\d{4}-\d{2}$/.test(g.date || '') ? g.date : '',
    budget: Number.isFinite(+g.budget) && g.budget !== '' && g.budget != null && +g.budget >= 0 ? Math.min(Math.floor(+g.budget), 1e10) : '',
  });
  const getGoals = () => {
    if (!me()) return SEED_GOALS.map((g) => normGoal({ ...g }));
    const raw = load(goalKey(), null);
    const list = Array.isArray(raw) ? raw : (save(goalKey(), SEED_GOALS), SEED_GOALS);
    return list.filter((g) => g && typeof g === 'object').map(normGoal);
  };

  const fmtBudget = (b) => (b === '' || b == null ? '예산 미정' : '예산 ' + Number(b).toLocaleString('ko-KR') + '원');
  const fmtDate = (d) => (d ? d.replace('-', '. ') : '날짜 미정');
  const pad = (n) => String(n).padStart(2, '0');

  // 월 선택기: 브라우저 기본 <input type="month"> 대신 연도 넘기기 + 12개월 버튼.
  // 값은 숨은 input(#id)에 'YYYY-MM' (미정이면 '')로 들어가서 기존처럼 .value로 읽는다.
  const monthPickerHTML = (id, value) => `
    <div class="mp" data-mp>
      <input type="hidden" id="${esc(id)}" value="${esc(/^\d{4}-(0[1-9]|1[0-2])$/.test(value || '') ? value : '')}">
      <button type="button" class="mp__btn" aria-haspopup="true" aria-expanded="false"><span class="mp__label"></span><span class="mp__caret" aria-hidden="true">▾</span></button>
      <div class="mp__panel" hidden>
        <div class="mp__year">
          <button type="button" class="mp__nav" data-y="-1" aria-label="이전 해">‹</button>
          <strong class="mp__ytxt" aria-live="polite"></strong>
          <button type="button" class="mp__nav" data-y="1" aria-label="다음 해">›</button>
        </div>
        <div class="mp__grid"></div>
        <button type="button" class="mp__clear">미정으로 두기</button>
      </div>
    </div>`;

  function initMonthPicker(root) {
    const mp = root.querySelector('[data-mp]'); if (!mp) return;
    const input = mp.querySelector('input'), btn = mp.querySelector('.mp__btn'), panel = mp.querySelector('.mp__panel');
    const grid = mp.querySelector('.mp__grid'), ytxt = mp.querySelector('.mp__ytxt'), label = mp.querySelector('.mp__label');
    const now = new Date(), nowKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
    let year = Number((input.value || nowKey).slice(0, 4));
    const clamp = (y) => Math.min(2100, Math.max(2000, y));
    const draw = () => {
      label.textContent = input.value ? `${input.value.slice(0, 4)}년 ${Number(input.value.slice(5))}월` : '미정 (선택 안 함)';
      label.classList.toggle('mp__label--empty', !input.value);
      ytxt.textContent = `${year}년`;
      grid.innerHTML = Array.from({ length: 12 }, (_, i) => {
        const key = `${year}-${pad(i + 1)}`;
        return `<button type="button" class="mp__m" data-k="${key}" aria-pressed="${key === input.value}" ${key === nowKey ? 'aria-current="date"' : ''}>${i + 1}월</button>`;
      }).join('');
    };
    const setOpen = (open) => { panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => { if (panel.hidden) { year = Number((input.value || nowKey).slice(0, 4)); draw(); } setOpen(panel.hidden); });
    mp.querySelectorAll('.mp__nav').forEach((b) => b.addEventListener('click', () => { year = clamp(year + Number(b.dataset.y)); draw(); }));
    grid.addEventListener('click', (e) => {
      const b = e.target.closest('[data-k]'); if (!b) return;
      input.value = b.dataset.k; draw(); setOpen(false); btn.focus();
    });
    mp.querySelector('.mp__clear').addEventListener('click', () => { input.value = ''; draw(); setOpen(false); btn.focus(); });
    // Esc는 열린 선택기만 닫고, 모달까지 닫히지 않게 한다
    mp.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) { e.stopPropagation(); setOpen(false); btn.focus(); } });
    draw();
  }

  // 로컬 서버(node server.js)의 에이전트 API 호출. 실패 이유는 화면에 보여줄 한국어 문장으로 돌려준다.
  async function askAgent(url, payload) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 130000);
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctl.signal });
      const j = await r.json().catch(() => null);
      if (j && j.ok) return j;
      return { ok: false, reason: (j && j.reason) || '서버 응답이 올바르지 않아요.' };
    } catch (e) {
      return { ok: false, reason: e.name === 'AbortError' ? '응답이 너무 오래 걸려요. 잠시 후 다시 시도해 주세요.' : '서버에 연결하지 못했어요. node server.js로 서버를 켜고 127.0.0.1:4173으로 열어 주세요.' };
    } finally { clearTimeout(timer); }
  }

  const toTodos = (items) => items.map((t) => ({ t: String(t).replace(/^\d+\.\s*/, '').slice(0, 120), d: 0 })).slice(0, 5);
  // 에이전트 결과·실패 이유를 화면에 보여준다 (textContent만 사용). raw는 에이전트가 낸 원문.
  function showResult(box, msg, raw) {
    box.textContent = ''; box.hidden = !msg; if (!msg) return;
    const p = document.createElement('p'); p.textContent = msg; box.appendChild(p);
    if (raw) { const pre = document.createElement('pre'); pre.textContent = raw; box.appendChild(pre); }
  }

  // 안전 검사(safety-filter 에이전트). 차단되거나 검사를 못 하면 ok:false와 화면에 보여줄 문장을 돌려준다.
  async function safetyCheck(kind, title, desc, items, did = '등록하지 않았어요') {
    const r = await askAgent('/api/safety-filter', { kind, title, desc: desc || '', items: items || [] });
    if (!r.ok) return { ok: false, msg: '안전 검사를 하지 못해서 ' + did + '. ' + r.reason };
    if (!r.safe) return { ok: false, msg: `“${r.category}” 기준에 맞지 않는 내용이라 ${did}. 내용을 바꿔서 다시 시도해 주세요.` };
    return { ok: true };
  }

  function initHome() {
    let goals = getGoals();
    let filter = 'all', sort = 'created';
    const persist = () => save(goalKey(), goals);

    const loggedIn = !!me();
    $('#notice').hidden = loggedIn;
    $('#notice').innerHTML = '<span>지금은 기본 예시 리스트예요. 로그인하면 나만의 버킷리스트를 만들고 수정할 수 있어요.</span><a href="login.html?next=index.html">로그인 / 회원가입 →</a>';

    // 달성 현황 카드: 점을 눌러 직접 넘겨요
    $('#pDots').addEventListener('click', (e) => {
      const b = e.target.closest('button[data-i]'); if (!b) return;
      document.querySelector('.pslides__track').style.setProperty('--i', b.dataset.i);
      $('#pDots').querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    });

    function renderProgress() {
      const total = goals.length, done = goals.filter((g) => g.status === 'done').length;
      $('#pDone').textContent = pad(done);
      $('#pTotal').textContent = '/ ' + pad(total);
      $('#pBar').innerHTML = Array.from({ length: Math.max(total, 1) }, (_, i) =>
        `<span class="progress-bar__seg ${i < done ? 'progress-bar__seg--done' : ''}"></span>`).join('');
      $('#pDesc').textContent = total ? `${total}개 목표 중 ${done}개 달성` : '첫 목표를 추가해 보세요';
      $('#pPct').textContent = (total ? Math.round((done / total) * 100) : 0) + '%';
      $('#pBar').setAttribute('aria-label', `전체 ${total}개 중 ${done}개 달성`);
      // 카테고리별 달성률 (목표가 있는 카테고리만)
      const tally = {};
      goals.forEach((g) => { const t = (tally[g.group || CATS[g.cat]] ||= [0, 0]); t[1]++; if (g.status === 'done') t[0]++; });
      $('#pCats').innerHTML = Object.entries(tally).map(([name, [ok, all]]) => {
        return `<div class="cat-row"><span class="cat-row__name">${name}</span><span class="cat-row__bar"><span class="cat-row__fill" style="width:${Math.round((ok / all) * 100)}%"></span></span><span class="cat-row__n">${ok}/${all}</span></div>`;
      }).join('');
    }

    // 완료 축하: 카드가 찍히고 컨페티가 터져요 (움직임 줄이기 설정이면 컨페티 생략)
    function celebrate(id) {
      const card = [...document.querySelectorAll('.goal-card')].find((c) => c.dataset.id === id);
      if (card) card.classList.add('goal-card--just-done');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const r = (card || $('#pDone')).getBoundingClientRect();
      const layer = document.createElement('div');
      layer.className = 'confetti'; layer.setAttribute('aria-hidden', 'true');
      const colors = ['#d8fa79', '#2346d9', '#192343', '#9fb0f5'];
      for (let i = 0; i < 28; i++) {
        const p = document.createElement('i');
        const dx = (Math.random() - 0.5) * 360;
        p.style.cssText = `--x:${r.left + r.width / 2}px;--y:${r.top + r.height / 2}px;--c:${colors[i % colors.length]};` +
          `--dx:${dx}px;--up:${-80 - Math.random() * 140}px;--fall:${60 + Math.random() * 160}px;--rot:${(Math.random() - 0.5) * 900}deg;` +
          `animation-delay:${Math.random() * 80}ms`;
        layer.appendChild(p);
      }
      document.body.appendChild(layer);
      setTimeout(() => layer.remove(), 1500);
    }

    function renderFilters() {
      const c = (s) => goals.filter((g) => g.status === s).length;
      const items = [['all', '전체', goals.length], ['doing', '진행 중', c('doing')], ['todo', '예정', c('todo')], ['done', '완료', c('done')]];
      $('#filters').innerHTML = items.map(([k, n, v]) =>
        `<button class="chip ${filter === k ? 'chip--active' : ''}" data-f="${k}">${n} ${v}</button>`).join('');
    }

    function renderGrid() {
      const order = { doing: 0, todo: 1, done: 2 };
      let list = goals.map((g, i) => ({ ...g, no: i + 1 })).filter((g) => filter === 'all' || g.status === filter);
      if (sort === 'date') list.sort((a, b) => (a.date || '9999').localeCompare(b.date || '9999'));
      if (sort === 'status') list.sort((a, b) => order[a.status] - order[b.status]);
      $('#goalGrid').innerHTML = list.length ? list.map((g) => `
        <article class="goal-card goal-card--${g.status}" data-id="${esc(g.id)}">
          <div class="goal-card__top"><span class="goal-card__badges">${g.group ? `<span class="badge badge--group">#${esc(g.group)}</span>` : `<span class="badge badge--${esc(g.cat)}">${CATS[g.cat]}</span>`}</span>
            <span class="goal-card__tools">${loggedIn ? '<button class="icon-btn" data-act="edit">수정</button><button class="icon-btn icon-btn--del" data-act="del">삭제</button>' : ''}<span class="goal-card__no">${pad(g.no)}</span></span></div>
          <div class="goal-card__text"><h3 class="goal-card__title"><button type="button" class="goal-card__open" data-act="open" aria-haspopup="dialog">${esc(g.title)}</button></h3><p class="goal-card__desc">${esc(g.desc || '')}</p></div>
          <div class="goal-card__check">체크리스트 ${g.todos.filter((t) => t.d).length}/${g.todos.length}</div>
          <div class="divider"></div>
          <div class="goal-card__bottom"><button class="status status--${g.status}" data-act="cycle" title="클릭해서 상태 변경"><span class="status__icon">${STATUS[g.status].icon}</span><span class="status__name">${STATUS[g.status].name}</span></button><span class="goal-card__meta"><span class="goal-card__date">${fmtDate(g.date)}</span><span class="goal-card__budget">${fmtBudget(g.budget)}</span></span></div>
        </article>`).join('') : (goals.length
        ? '<div class="empty"><h3 class="empty__title">이 상태의 목표가 없어요</h3><p class="empty__desc">다른 필터를 보거나 새 목표를 추가해 보세요.</p><button class="btn-primary" data-empty-reset>전체 보기</button></div>'
        : '<div class="empty"><h3 class="empty__title">아직 목표가 없어요</h3><p class="empty__desc">하고 싶은 일을 하나만 적어도 시작이에요.</p><button class="btn-primary" data-empty-add>첫 목표 추가</button></div>');
    }
    const renderAll = () => { renderProgress(); renderFilters(); renderGrid(); };

    function goalForm(g) {
      const edit = !!g; g = g || { cat: 'travel', status: 'todo', date: '', budget: '', title: '', desc: '' };
      modal(`
        <h3>${edit ? '목표 수정' : '새 목표 추가'}</h3>
        <label class="field">목표<input id="f-title" maxlength="40" value="${esc(g.title)}" placeholder="예) 제주에서 한 달 살기"></label>
        <label class="field">설명<textarea id="f-desc" rows="2" maxlength="80" placeholder="어떤 목표인지 한 줄로 적어요">${esc(g.desc)}</textarea></label>
        <div class="field">목표 시기${monthPickerHTML('f-date', g.date)}</div>
        <label class="field">예산 (원)<input id="f-budget" type="number" inputmode="numeric" min="0" max="10000000000" step="1000" value="${esc(g.budget)}" placeholder="예) 500000 (비워두면 미정)"></label>
        <div id="f-result" class="agent-result" role="alert" aria-live="polite" hidden></div>
        <div class="modal__btns"><button class="btn-ghost" data-close>취소</button><button class="btn-solid" id="f-ok">${edit ? '저장' : '추가'}</button></div>`,
      (m, close) => {
        initMonthPicker(m);
        let busy = false;
        const okBtn = $('#f-ok', m);
        const submit = async () => {
          if (busy) return;
          const title = $('#f-title', m).value.trim();
          if (!title) { toast('목표를 입력해 주세요'); $('#f-title', m).focus(); return; }
          const data = { title: title.slice(0, 40), desc: $('#f-desc', m).value.trim().slice(0, 80), date: $('#f-date', m).value, budget: normGoal({ budget: $('#f-budget', m).value }).budget };
          // 먼저 안전 검사(safety-filter). 차단되거나 검사를 못 하면 저장하지 않는다.
          busy = true; okBtn.disabled = true; okBtn.textContent = '내용 확인 중…'; showResult($('#f-result', m), '');
          const safe = await safetyCheck('goal', data.title, data.desc);
          if (!m.isConnected) return;
          if (!safe.ok) { busy = false; okBtn.disabled = false; okBtn.textContent = edit ? '저장' : '추가'; showResult($('#f-result', m), safe.msg); return; }
          if (edit) {
            busy = false;
            goals = goals.map((x) => (x.id === g.id ? { ...x, ...data } : x));
            persist(); renderAll(); close(); toast('목표를 수정했어요');
            return;
          }
          // 새 목표: 할 일 만들기(check-list)와 키워드 그룹(group-tag)을 서버 에이전트에 맡긴다.
          // 할 일 검사에 실패하면 등록하지 않고, 그룹만 실패하면 그룹 없이 등록한다.
          okBtn.textContent = '할 일 만드는 중…';
          const [plan, grp] = await Promise.all([askAgent('/api/check-list', data), askAgent('/api/group-tag', data)]);
          busy = false;
          if (!m.isConnected) return; // 기다리는 동안 창을 닫았으면 등록하지 않는다
          if (!plan.ok) { okBtn.disabled = false; okBtn.textContent = '추가'; showResult($('#f-result', m), '검사를 통과하지 못해서 등록하지 않았어요. ' + plan.reason, plan.raw); return; }
          goals.push({ id: uid(), cat: 'travel', status: 'todo', ...data, todos: toTodos(plan.items), group: grp.ok && GROUPS.includes(grp.tag) ? grp.tag : '' });
          { const gg = goals[goals.length - 1]; if (gg.group) gg.cat = GROUP_KEY[gg.group]; }
          persist(); renderAll(); close(); toast(grp.ok ? '새 목표를 추가했어요' : '새 목표를 추가했어요 (그룹은 분류하지 못했어요)');
        };
        $('#f-ok', m).addEventListener('click', submit);
        $('#f-title', m).addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
      });
    }

    // 목표 상세: 체크리스트로 더 구체적으로 정리하는 모달
    const tagTried = new Set();
    function openDetail(id) {
      const cur = () => goals.find((x) => x.id === id);
      if (!cur()) return;
      const g0 = cur();
      modal(`
        <h3>${esc(g0.title)}</h3>
        <div class="detail__meta"><span class="badge badge--group" id="d-badge" ${g0.group ? '' : 'hidden'}>#${esc(g0.group || '')}</span><span>${esc(fmtDate(g0.date))}</span><span>${esc(fmtBudget(g0.budget))}</span></div>
        ${g0.desc ? `<p class="detail__desc">${esc(g0.desc)}</p>` : ''}
        <div class="check__head"><strong>체크리스트</strong><span id="d-count"></span></div>
        <ul class="check__list" id="d-list"></ul>
        ${loggedIn ? `<div class="check__add"><input id="d-new" maxlength="120" placeholder="할 일을 직접 추가해요" aria-label="할 일 추가"><button class="btn-ghost" id="d-add">추가</button></div>` : '<p class="detail__desc">로그인하면 체크리스트를 수정할 수 있어요.</p>'}
        <div id="d-result" class="agent-result" role="alert" aria-live="polite" hidden></div>
        <div class="modal__btns">${loggedIn ? '<button class="btn-ghost" id="d-regen">할 일 다시 만들기</button>' : ''}<button class="btn-solid" data-close>닫기</button></div>`,
      (m) => {
        const list = $('#d-list', m), result = $('#d-result', m);
        const draw = () => {
          const g = cur(); if (!g) return;
          list.innerHTML = g.todos.length ? g.todos.map((t, i) => `<li class="check__item"><label class="check__row"><input type="checkbox" data-i="${i}" ${t.d ? 'checked' : ''} ${loggedIn ? '' : 'disabled'}><span class="${t.d ? 'is-done' : ''}">${esc(t.t)}</span></label>${loggedIn ? `<button class="check__del" data-del="${i}" aria-label="${esc(t.t)} 삭제">삭제</button>` : ''}</li>`).join('')
            : '<li class="check__empty">아직 할 일이 없어요. “할 일 다시 만들기”로 만들어 보세요.</li>';
          $('#d-count', m).textContent = `${g.todos.filter((t) => t.d).length}/${g.todos.length}`;
        };
        const save = () => { persist(); renderAll(); draw(); };
        draw();
        list.addEventListener('change', (e) => {
          const c = e.target.closest('input[data-i]'); if (!c || !loggedIn) return;
          const t = cur().todos[Number(c.dataset.i)]; if (t) { t.d = c.checked ? 1 : 0; save(); }
        });
        list.addEventListener('click', (e) => {
          const b = e.target.closest('[data-del]'); if (!b || !loggedIn) return;
          cur().todos.splice(Number(b.dataset.del), 1); save();
        });
        let adding = false;
        const add = async () => {
          const inp = $('#d-new', m); if (!inp || adding) return;
          const v = inp.value.trim().slice(0, 120); const g = cur();
          if (!v) return;
          if (g.todos.length >= 10) { toast('할 일은 10개까지 담을 수 있어요'); return; }
          adding = true; inp.disabled = true;
          const safe = await safetyCheck('todo', v, '', [], '추가하지 않았어요');
          adding = false; inp.disabled = false;
          if (!m.isConnected) return;
          if (!safe.ok) { showResult(result, safe.msg); return; }
          showResult(result, '');
          const g2 = cur(); if (!g2 || g2.todos.length >= 10) return;
          g2.todos.push({ t: v, d: 0 }); inp.value = ''; save(); inp.focus();
        };
        if (loggedIn) {
          $('#d-add', m).addEventListener('click', add);
          $('#d-new', m).addEventListener('keydown', (e) => { if (e.key === 'Enter') add(); });
          const regen = $('#d-regen', m);
          regen.addEventListener('click', async () => {
            const g = cur();
            if (g.todos.length && !confirm('지금 체크리스트를 지우고 새로 만들까요?')) return;
            const data = { title: g.title, desc: g.desc, date: g.date, budget: g.budget };
            regen.disabled = true; regen.textContent = '만드는 중…'; showResult(result, '');
            const plan = await askAgent('/api/check-list', data);
            regen.disabled = false; regen.textContent = '할 일 다시 만들기';
            if (!m.isConnected) return;
            if (!plan.ok) { showResult(result, '검사를 통과하지 못해서 기존 체크리스트를 그대로 뒀어요. ' + plan.reason, plan.raw); return; }
            cur().todos = toTodos(plan.items); save(); toast('체크리스트를 새로 만들었어요');
          });
          // 카테고리가 없는 목표는 열 때 한 번만 자동 분류한다 (실패해도 조용히 넘어감)
          if (!g0.group && !tagTried.has(id)) {
            tagTried.add(id);
            askAgent('/api/group-tag', { title: g0.title, desc: g0.desc, date: g0.date, budget: g0.budget }).then((r) => {
              const g = cur(); if (!g || !r.ok || !GROUPS.includes(r.tag)) return;
              g.group = r.tag; g.cat = GROUP_KEY[r.tag]; persist(); renderAll();
              const b = $('#d-badge', m); if (b) { b.textContent = '#' + r.tag; b.hidden = false; }
            });
          }
        }
      });
    }

    $('#addGoalBtn').addEventListener('click', () => { if (!needLogin('로그인하면 목표를 추가할 수 있어요')) goalForm(); });
    $('#filters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]'); if (!b) return;
      filter = b.dataset.f; renderFilters(); renderGrid();
    });
    $('#goalGrid').addEventListener('click', (e) => {
      if (e.target.closest('[data-empty-add]')) { $('#addGoalBtn').click(); return; }
      if (e.target.closest('[data-empty-reset]')) { filter = 'all'; renderFilters(); renderGrid(); return; }
      const btn = e.target.closest('[data-act]');
      if (!btn) { const card = e.target.closest('.goal-card'); if (card) openDetail(card.dataset.id); return; }
      const id = btn.closest('.goal-card').dataset.id;
      if (btn.dataset.act === 'open') { openDetail(id); return; }
      if (needLogin('로그인 후 수정할 수 있어요')) return;
      const g = goals.find((x) => x.id === id);
      if (btn.dataset.act === 'cycle') {
        const next = { todo: 'doing', doing: 'done', done: 'todo' }[g.status];
        g.status = next; persist(); renderAll(); toast(`“${g.title}” → ${STATUS[next].name}`);
        if (next === 'done') celebrate(id);
      } else if (btn.dataset.act === 'edit') goalForm(g);
      else if (btn.dataset.act === 'del' && confirm(`“${g.title}” 목표를 삭제할까요?`)) {
        goals = goals.filter((x) => x.id !== id); persist(); renderAll(); toast('삭제했어요');
      }
    });
    const labels = { created: '등록순', date: '날짜순', status: '상태순' };
    dropdown($('#sortBtn'), $('#sortMenu'), Object.entries(labels), sort, (v) => {
      sort = v; $('#sortLabel').textContent = labels[v]; renderGrid();
    });
    renderAll();
  }

  /* =====================================================
   * 커뮤니티
   * ===================================================== */
  const h = (n) => Date.now() - n * 3600e3;
  const SEED_POSTS = [
    { id: 'p1', author: '느린여행자', ts: h(2), cat: 'travel', tag: '#혼자여행', title: '기차로 만나는 낯선 도시', intro: '주말마다 지도를 펼쳐, 처음 듣는 이름의 역으로 떠나요.',
      items: [{ t: '군산행 첫 기차 타기', d: 1 }, { t: '목포에서 일몰 보기', d: 0 }, { t: '안동에서 하룻밤 묵기', d: 0 }], cheers: 28, comments: [{ a: '바다집', t: '군산 근대문화거리 꼭 가보세요!' }, { a: '종이별', t: '저도 기차 여행 좋아해요 :)' }, { a: '아침러너', t: '목포 일몰 최고예요' }, { a: '하루한장', t: '응원합니다!' }] },
    { id: 'p2', author: '종이별', ts: h(5), cat: 'culture', tag: '#나의첫도전', title: '올해는 만드는 사람 되기', intro: '완벽하지 않아도, 내 손으로 만든 것들을 하나씩 남겨보려 해요.',
      items: [{ t: '독립서점에서 제본 수업 듣기', d: 1 }, { t: '하루 한 장, 드로잉 30일', d: 1 }, { t: '친구에게 첫 소책자 선물하기', d: 0 }], cheers: 19, comments: [{ a: '느린여행자', t: '소책자 기대돼요' }, { a: '모카', t: '드로잉 30일 같이 해요!' }, { a: '바다집', t: '멋져요' }] },
    { id: 'p3', author: '아침러너', ts: h(9), cat: 'health', tag: '#한달습관', title: '30일 아침 달리기 챌린지', intro: '거창한 기록 말고, 일단 현관문 나서는 것부터.',
      items: [{ t: '일주일 연속 5시 기상', d: 1 }, { t: '3km 쉬지 않고 달리기', d: 1 }, { t: '러닝 크루 정모 참석하기', d: 0 }, { t: '하프마라톤 신청하기', d: 0 }], cheers: 34, comments: [{ a: '모카', t: '아침 러닝 너무 멋져요' }, { a: '종이별', t: '저도 도전해 볼게요' }] },
    { id: 'p4', author: '모카', ts: h(14), cat: 'challenge', tag: '#나의첫도전', title: '무서워서 미뤄둔 것들 해보기', intro: '떨리는 일일수록 작게 쪼개서 하나씩 넘어 보려고요.',
      items: [{ t: '오픈마이크에서 3분 말하기', d: 0 }, { t: '실내 암벽등반 첫 루트 오르기', d: 1 }, { t: '낯선 모임에 혼자 참석하기', d: 0 }], cheers: 26, comments: [{ a: '아침러너', t: '오픈마이크 응원할게요!' }, { a: '하루한장', t: '저도 같이 도전해요' }] },
    { id: 'p5', author: '바다집', ts: h(26), cat: 'learn', tag: '#한달습관', title: '매일 15분, 외국어 습관', intro: '한 달만 꾸준히 해보면 달라질 거라 믿어요.',
      items: [{ t: '일본어 히라가나 외우기', d: 1 }, { t: '원어민과 10분 대화하기', d: 0 }, { t: '원서 한 챕터 읽기', d: 0 }], cheers: 15, comments: [{ a: '아침러너', t: '꾸준함이 최고!' }, { a: '모카', t: '화이팅' }] },
    { id: 'p6', author: '하루한장', ts: h(50), cat: 'travel', tag: '#혼자여행', title: '혼자서도 괜찮은 여행지', intro: '혼자라서 더 좋은 여행, 천천히 걷고 오래 머무르기.',
      items: [{ t: '통영 골목 걸으며 사진 찍기', d: 1 }, { t: '제주 오름 일출 보기', d: 0 }, { t: '혼밥 맛집 5곳 가기', d: 1 }], cheers: 41, comments: [{ a: '종이별', t: '통영 너무 좋죠' }, { a: '바다집', t: '오름 일출 저장!' }, { a: '모카', t: '혼밥 맛집 공유해주세요' }] },
    { id: 'p7', author: '저녁요가', ts: h(62), cat: 'relation', tag: '', title: '소중한 사람과 보내는 한 해', intro: '바쁘다는 핑계로 미뤘던 안부를 올해는 먼저 건네 볼게요.',
      items: [{ t: '부모님과 매달 한 번 식사하기', d: 1 }, { t: '오랜 친구에게 손편지 쓰기', d: 0 }, { t: '가족사진 같이 찍기', d: 0 }], cheers: 23, comments: [{ a: '느린여행자', t: '손편지 받으면 정말 좋아할 거예요' }, { a: '종이별', t: '저도 부모님께 전화해야겠어요' }] },
    { id: 'p8', author: '진로탐험대', ts: h(80), cat: 'career', tag: '#한달습관', title: '월급 쪼개기 1년 프로젝트', intro: '거창한 재테크 말고, 쓰는 돈부터 눈에 보이게 만들어요.',
      items: [{ t: '가계부 앱 설치하고 한 달 기록하기', d: 1 }, { t: '월급날 자동이체로 비상금 만들기', d: 0 }, { t: '고정지출 하나 줄이기', d: 0 }], cheers: 17, comments: [{ a: '하루한장', t: '자동이체가 제일 효과 있더라고요' }, { a: '바다집', t: '같이 해봐요' }] },
  ];
  const TAG_BASE = { '#나의첫도전': 21, '#혼자여행': 15, '#한달습관': 9 };

  // 크루 모집 예시 (크루장 owner가 없어서 일반 회원은 수정할 수 없다)
  const SEED_CREWS = [
    { id: 'c1', title: '제주에서 한 달 살기 크루', desc: '같이 숙소를 구하고 주말마다 오름을 걸어요.', cat: 'travel', date: '2027-03', max: 4, ts: h(30),
      members: [{ u: 'seed-1', nick: '느린여행자' }, { u: 'seed-2', nick: '바다집' }] },
    { id: 'c2', title: '한 달에 책 한 권, 독서 크루', desc: '읽고 나서 한 줄 소감을 나눠요. 부담 없이 시작해요.', cat: 'learn', date: '2027-12', max: 5, ts: h(52),
      members: [{ u: 'seed-3', nick: '종이별' }, { u: 'seed-4', nick: '모카' }, { u: 'seed-5', nick: '하루한장' }] },
    { id: 'c3', title: '30일 아침 러닝 크루', desc: '5시 반에 모여 3km부터 천천히 달려요.', cat: 'health', date: '2027-01', max: 4, ts: h(80), age: '20-29',
      members: [{ u: 'seed-6', nick: '아침러너' }] },
    { id: 'c4', title: '퇴근 후 요가 크루', desc: '주 2회 저녁에 모여 스트레칭과 요가를 해요. 초보 환영!', cat: 'health', date: '2027-02', max: 4, ts: h(20), gender: 'f',
      members: [{ u: 'seed-7', nick: '저녁요가' }] },
    { id: 'c5', title: '청소년 진로 탐색 스터디', desc: '관심 직업을 하나씩 조사하고 서로 발표해요.', cat: 'learn', date: '2027-04', max: 5, ts: h(10), age: '14-19',
      members: [{ u: 'seed-8', nick: '진로탐험대' }, { u: 'seed-9', nick: '궁금이' }] },
    { id: 'c6', title: '첫 오픈마이크 무대 도전 크루', desc: '3분 스피치를 같이 준비하고 한 번씩 무대에 올라요.', cat: 'challenge', date: '2027-02', max: 4, ts: h(18),
      members: [{ u: 'seed-10', nick: '떨리는마이크' }] },
    { id: 'c7', title: '주말 공방 클래스 크루', desc: '도자기, 뜨개, 가죽공예를 한 달에 하나씩 체험해요.', cat: 'culture', date: '2027-05', max: 6, ts: h(40),
      members: [{ u: 'seed-11', nick: '손재주' }, { u: 'seed-12', nick: '흙놀이' }] },
    { id: 'c8', title: '부모님과 식사 인증 크루', desc: '한 달에 한 번 부모님과 밥 먹고 사진 한 장씩 올려요.', cat: 'relation', date: '2027-01', max: 5, ts: h(26),
      members: [{ u: 'seed-13', nick: '효도챌린지' }] },
    { id: 'c9', title: '30대 비상금 만들기 크루', desc: '가계부와 자동이체 팁을 나누며 6개월 안에 비상금을 모아요.', cat: 'career', date: '2027-06', max: 5, ts: h(12), age: '30-39',
      members: [{ u: 'seed-14', nick: '차곡차곡' }, { u: 'seed-15', nick: '월급루팡' }] },
  ];

  const ago = (ts) => {
    const m = Math.max(1, Math.floor((Date.now() - ts) / 60000));
    if (m < 60) return `${m}분 전`;
    if (m < 60 * 24) return `${Math.floor(m / 60)}시간 전`;
    return `${Math.floor(m / 1440)}일 전`;
  };

  const normPost = (p) => ({
    ...p, id: String(p.id ?? uid()), author: String(p.author ?? ''), title: String(p.title ?? ''), intro: String(p.intro ?? ''),
    cat: catKey(p.cat) || 'travel', tag: Object.hasOwn(TAG_BASE, p.tag) ? p.tag : '',
    ts: Number(p.ts) || Date.now(), cheers: Number(p.cheers) || 0, cheeredBy: Array.isArray(p.cheeredBy) ? p.cheeredBy.map(String) : [],
    items: (Array.isArray(p.items) ? p.items : []).map((i) => ({ t: String(i?.t ?? ''), d: i?.d ? 1 : 0 })),
    comments: (Array.isArray(p.comments) ? p.comments : []).map((c) => ({ ...c, a: String(c?.a ?? ''), t: String(c?.t ?? '') })),
  });

  const readPosts = () => {
    const raw = load('bn_posts3', null);
    return (Array.isArray(raw) ? raw : (save('bn_posts3', SEED_POSTS), SEED_POSTS)).filter((p) => p && typeof p === 'object').map(normPost);
  };

  /* =====================================================
   * 크루원 모집 (community.html)
   * ===================================================== */
  const normCrew = (c) => {
    const max = Math.min(6, Math.max(2, Math.round(Number(c.max)) || 4));
    const seen = new Set();
    const members = (Array.isArray(c.members) ? c.members : []).filter((m) => m && typeof m === 'object' && !seen.has(String(m.u)) && seen.add(String(m.u)))
      .map((m) => ({ u: String(m.u), nick: String(m.nick ?? '') })).slice(0, max);
    return {
      ...c, id: String(c.id ?? uid()), owner: String(c.owner ?? ''), title: String(c.title ?? ''), desc: String(c.desc ?? ''),
      cat: catKey(c.cat) || 'travel', date: /^\d{4}-\d{2}$/.test(c.date || '') ? c.date : '',
      max, members, ts: Number(c.ts) || Date.now(), closed: !!c.closed,
      age: Object.hasOwn(CREW_AGES, c.age) ? c.age : 'all', gender: Object.hasOwn(CREW_GENDERS, c.gender) ? c.gender : 'any',
    };
  };
  // 크루 참여 조건: 연령대(만 나이)와 성별. 값이 없는 예전 크루·시드 크루는 '전체/누구나'로 본다.
  const CREW_AGES = { all: ['전체 연령', 0, 200], '14-19': ['14~19세', 14, 19], '20-29': ['20대', 20, 29], '30-39': ['30대', 30, 39], '40-120': ['40대 이상', 40, 120] };
  const CREW_GENDERS = { any: '성별 무관', m: '남성만', f: '여성만' };
  // 참여 가능 여부: 통과면 '', 아니면 이유 문구
  function crewBlock(c, u) {
    if (c.age === 'all' && c.gender === 'any') return '';
    if (!u || !u.age || !u.gender) return '회원 정보(나이·성별)가 없어 조건 있는 크루에는 참여할 수 없어요';
    const [, lo, hi] = CREW_AGES[c.age];
    if (u.age < lo || u.age > hi) return `이 크루는 ${CREW_AGES[c.age][0]}만 참여할 수 있어요`;
    if (c.gender !== 'any' && c.gender !== u.gender) return `이 크루는 ${CREW_GENDERS[c.gender]} 참여할 수 있어요`;
    return '';
  }
  const readCrews = () => {
    const raw = load('bn_crews2', null);
    return (Array.isArray(raw) ? raw : (save('bn_crews2', SEED_CREWS), SEED_CREWS)).filter((c) => c && typeof c === 'object').map(normCrew);
  };
  const crewFull = (c) => c.closed || c.members.length >= c.max;

  function initCrews() {
    const user = me();
    let crews = readCrews(), only = 'all';
    const persist = () => save('bn_crews2', crews);
    const isMember = (c) => !!user && c.members.some((m) => m.u === user.id);
    const isHost = (c) => !!user && c.owner === user.id;

    function renderFilters() {
      $('#crewFilters').innerHTML = [['all', '전체'], ['open', '모집 중']].map(([k, n]) =>
        `<button class="chip ${only === k ? 'chip--active' : ''}" data-cf="${k}">${n}</button>`).join('');
    }
    const card = (c) => {
      const f = crewFull(c);
      const slots = Array.from({ length: c.max }, (_, i) => `<span class="crew-slot ${i < c.members.length ? 'crew-slot--on' : ''}"></span>`).join('');
      let act;
      if (isHost(c)) act = `<button class="btn-small btn-small--line" data-crew="toggle">${c.closed ? '모집 다시 열기' : '모집 마감'}</button><button class="btn-danger" data-crew="del">삭제</button>`;
      else if (isMember(c)) act = '<button class="btn-small btn-small--line" data-crew="leave">참여 취소</button>';
      else if (f) act = '<button class="btn-small" disabled>모집 완료</button>';
      else if (user && crewBlock(c, user)) act = `<button class="btn-small" disabled title="${esc(crewBlock(c, user))}">조건이 맞지 않아요</button>`;
      else act = '<button class="btn-small" data-crew="join">참여하기</button>';
      const conds = [c.age !== 'all' ? CREW_AGES[c.age][0] : '', c.gender !== 'any' ? CREW_GENDERS[c.gender] : ''].filter(Boolean);
      const condHTML = conds.length ? `<p class="crew-cond">참여 조건 · ${conds.map((x) => `<span class="crew-cond__tag">${esc(x)}</span>`).join('')}${user && !isMember(c) && crewBlock(c, user) ? `<span class="crew-cond__why">${esc(crewBlock(c, user))}</span>` : ''}</p>` : '';
      return `
        <article class="crew-card" data-id="${esc(c.id)}">
          <div class="crew-card__top"><span class="badge badge--${esc(c.cat)}">${esc(CATS[c.cat])}</span><span class="crew-state ${f ? 'crew-state--closed' : ''}">${f ? '모집 완료' : '모집 중'}</span></div>
          <div class="post__text"><h3 class="post__title">${esc(c.title)}</h3><p class="post__intro">${esc(c.desc)}</p></div>
          <div class="crew-slots-row"><div class="crew-slots" role="img" aria-label="${c.members.length}명 참여, 최대 ${c.max}명">${slots}</div><span class="crew-count">${c.members.length} / ${c.max}명</span></div>
          ${condHTML}
          <p class="crew-members">${esc(c.members.map((m) => m.nick).join(', '))} · ${esc(fmtDate(c.date))} 목표</p>
          <div class="crew-card__foot">${act}</div>
        </article>`;
    };
    function render() {
      renderFilters();
      const list = crews.filter((c) => only === 'all' || !crewFull(c)).sort((x, y) => y.ts - x.ts);
      $('#crewGrid').innerHTML = list.length ? list.map(card).join('')
        : '<div class="empty"><h3 class="empty__title">모집 중인 크루가 없어요</h3><p class="empty__desc">같이 하고 싶은 목표가 있다면 먼저 크루를 만들어 보세요.</p></div>';
    }

    $('#crewFilters').addEventListener('click', (e) => { const b = e.target.closest('[data-cf]'); if (b) { only = b.dataset.cf; render(); } });
    $('#crewGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-crew]'); if (!btn) return;
      const c = crews.find((x) => x.id === btn.closest('.crew-card').dataset.id); if (!c) return;
      const act = btn.dataset.crew;
      if (act === 'join') {
        if (needLogin('로그인하면 크루에 참여할 수 있어요')) return;
        if (crewFull(c)) { toast('이미 모집이 끝난 크루예요'); render(); return; }
        const why = crewBlock(c, user); if (why) { toast(why); render(); return; }
        if (!isMember(c)) c.members.push({ u: user.id, nick: user.nick });
        persist(); render(); toast(`“${c.title}” 크루에 참여했어요`);
      } else if (act === 'leave') {
        if (!isMember(c) || isHost(c)) return;
        c.members = c.members.filter((m) => m.u !== user.id); persist(); render(); toast('참여를 취소했어요');
      } else if (act === 'toggle') {
        if (!isHost(c)) return;
        c.closed = !c.closed; persist(); render(); toast(c.closed ? '모집을 마감했어요' : '모집을 다시 열었어요');
      } else if (act === 'del') {
        if (!isHost(c)) return;
        confirmBox('이 크루 모집을 삭제할까요? 참여한 사람들에게서도 사라져요.', () => { crews = crews.filter((x) => x.id !== c.id); persist(); render(); toast('크루를 삭제했어요'); }, '삭제');
      }
    });

    $('#crewNew').addEventListener('click', () => {
      if (needLogin('로그인하면 크루를 만들 수 있어요')) return;
      if (crews.filter((c) => c.owner === user.id && !c.closed).length >= 3) { toast('모집 중인 크루는 3개까지 만들 수 있어요'); return; }
      modal(`
        <h3>크루 만들기</h3>
        <label class="field">함께 이룰 목표<input id="cr-title" maxlength="30" placeholder="예) 제주에서 한 달 살기"></label>
        <label class="field">소개<textarea id="cr-desc" rows="3" maxlength="100" placeholder="어떻게 함께할지 적어 주세요"></textarea></label>
        <div class="row2">
          <label class="field">카테고리<select id="cr-cat">${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
          <label class="field">모집 인원 (나 포함)<select id="cr-max">${[2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === 4 ? 'selected' : ''}>${n}명</option>`).join('')}</select></label>
        </div>
        <div class="row2">
          <label class="field">참여 연령<select id="cr-age">${Object.entries(CREW_AGES).map(([k, v]) => `<option value="${k}">${v[0]}</option>`).join('')}</select></label>
          <label class="field">참여 성별<select id="cr-gender">${Object.entries(CREW_GENDERS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
        </div>
        <div class="field">목표 시기${monthPickerHTML('cr-date', '')}</div>
        <div id="cr-result" class="agent-result" role="alert" aria-live="polite" hidden></div>
        <div class="modal__btns"><button class="btn-ghost" data-close>취소</button><button class="btn-solid" id="cr-ok">만들기</button></div>`,
      (m, close) => {
        initMonthPicker(m);
        let busy = false;
        $('#cr-ok', m).addEventListener('click', async () => {
          if (busy) return;
          const cAge = $('#cr-age', m).value, cGender = $('#cr-gender', m).value;
          const myWhy = crewBlock({ age: cAge, gender: cGender }, user);
          if (myWhy) { toast(user.age && user.gender ? '내 나이·성별에 맞지 않는 조건은 걸 수 없어요' : '회원 정보(나이·성별)가 없어 조건을 걸 수 없어요'); return; }
          const title = $('#cr-title', m).value.trim();
          if (!title) { toast('함께 이룰 목표를 입력해 주세요'); $('#cr-title', m).focus(); return; }
          const okBtn = $('#cr-ok', m), desc = $('#cr-desc', m).value.trim().slice(0, 100);
          busy = true; okBtn.disabled = true; okBtn.textContent = '내용 확인 중…'; showResult($('#cr-result', m), '');
          const safe = await safetyCheck('crew', title.slice(0, 30), desc);
          busy = false;
          if (!m.isConnected) return;
          if (!safe.ok) { okBtn.disabled = false; okBtn.textContent = '만들기'; showResult($('#cr-result', m), safe.msg); return; }
          crews.unshift(normCrew({
            id: uid(), owner: user.id, title: title.slice(0, 30), desc, cat: $('#cr-cat', m).value,
            date: $('#cr-date', m).value, max: Number($('#cr-max', m).value), age: cAge, gender: cGender, members: [{ u: user.id, nick: user.nick }], ts: Date.now(), closed: false,
          }));
          persist(); only = 'all'; render(); close(); toast('크루 모집을 시작했어요 🎉');
        });
      });
    });
    render();
  }

  /* =====================================================
   * 홈: 인기 버킷리스트 + MBTI별 추천
   * ===================================================== */
  function initLanding() {
    // 인기 = 응원(좋아요) 수 상위 3개. 조회수는 따로 기록하지 않는다.
    const score = (p) => p.cheers + p.cheeredBy.length;
    const top = readPosts().sort((a, b) => score(b) - score(a) || b.ts - a.ts).slice(0, 3);
    $('#popGrid').innerHTML = top.length ? top.map((p, i) => `
      <article class="pop-card">
        <div class="pop-card__top"><span class="pop-card__rank" aria-label="${i + 1}위">${i + 1}</span><span class="badge badge--${p.cat}">${CATS[p.cat]}</span></div>
        <div class="post__text"><h3 class="post__title">${esc(p.title)}</h3><p class="post__intro">${esc(p.intro)}</p></div>
        <ul class="checklist">${p.items.slice(0, 3).map((it) => `<li class="checklist__item"><span class="checkbox ${it.d ? 'checkbox--done' : ''}">${it.d ? '✓' : ''}</span><span class="checklist__label">${esc(it.t)}</span></li>`).join('')}</ul>
        <div class="pop-card__foot"><span>${esc(p.author)} · 응원 ${score(p)} · 댓글 ${p.comments.length}</span><a class="btn-share" href="community.html#${esc(encodeURIComponent(p.id))}">보러 가기 ↗</a></div>
      </article>`).join('')
      : '<div class="empty"><h3 class="empty__title">아직 공유된 리스트가 없어요</h3><p class="empty__desc">첫 번째로 내 버킷리스트를 공유해 보세요.</p><a class="btn-primary" href="community.html">커뮤니티로 가기</a></div>';

    const DATA = window.BN_MBTI || {};
    let cur = load('bn_mbti', null); if (typeof cur !== 'string' || !Object.hasOwn(DATA, cur)) cur = null;
    $('#mbtiChips').innerHTML = Object.keys(DATA).map((t) => `<button class="chip" data-mbti="${esc(t)}" aria-pressed="false">${esc(t)}</button>`).join('');

    function renderMbti() {
      document.querySelectorAll('[data-mbti]').forEach((b) => {
        const on = b.dataset.mbti === cur; b.classList.toggle('chip--active', on); b.setAttribute('aria-pressed', String(on));
      });
      const d = cur && DATA[cur];
      if (!d) { $('#mbtiPanel').innerHTML = '<div class="empty"><h3 class="empty__title">내 MBTI를 골라보세요</h3><p class="empty__desc">고르면 어울리는 버킷리스트를 4개 추천해 드려요.</p></div>'; return; }
      const mine = me() ? getGoals().map((g) => g.title) : [];
      $('#mbtiPanel').innerHTML = `
        <div class="mbti-panel">
          <div class="mbti-panel__head"><span class="mbti-panel__type">${esc(cur)}</span><span class="mbti-panel__tag">${esc(d.tag)}</span></div>
          <ul class="rec-list">${d.goals.map(([cat, t], i) => `
            <li class="rec"><span class="badge badge--${esc(cat)}">${esc(CATS[cat] || '')}</span><span class="rec__title">${esc(t)}</span>
              ${mine.includes(t) ? '<button class="btn-small" disabled>담았어요 ✓</button>' : `<button class="btn-small" data-add="${i}">내 리스트에 담기</button>`}</li>`).join('')}
          </ul>
        </div>`;
    }

    $('#mbtiChips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-mbti]'); if (!b) return;
      cur = b.dataset.mbti; save('bn_mbti', cur); renderMbti();
    });
    $('#mbtiPanel').addEventListener('click', (e) => {
      const b = e.target.closest('[data-add]'); if (!b || !cur) return;
      if (needLogin('로그인하면 내 리스트에 담을 수 있어요')) return;
      const pick = DATA[cur].goals[Number(b.dataset.add)]; if (!pick) return;
      const [cat, title] = pick, goals = getGoals();
      if (goals.some((g) => g.title === title)) { toast('이미 내 리스트에 있어요'); return; }
      goals.push({ id: uid(), cat, group: CATS[cat] || '', title: title.slice(0, 40), desc: `${cur} 추천 목표`, status: 'todo', date: '' });
      save(goalKey(), goals); toast(`“${title}”를 내 리스트에 담았어요`); renderMbti();
    });
    renderMbti();
  }

  /* =====================================================
   * 관리자 (admin / 비밀번호는 위 ADMIN 해시)
   * 관리자가 아니면 아무것도 그리기 전에 홈으로 돌려보낸다.
   * ===================================================== */
  function initAdmin() {
    if (!isAdmin()) { location.replace('index.html'); return; }
    document.body.classList.add('admin-ok');
    const goalsOf = (id) => { const g = load('bn_goals_' + id, []); return Array.isArray(g) ? g.length : 0; };

    function render() {
      const all = users(), posts = readPosts(), crews = readCrews();
      const ids = Object.keys(all);
      const comments = posts.reduce((n, p) => n + p.comments.length, 0);
      const cheers = posts.reduce((n, p) => n + p.cheers + p.cheeredBy.length, 0);
      const goals = ids.reduce((n, id) => n + goalsOf(id), 0);
      const stats = [['회원', ids.length], ['등록된 목표', goals], ['공유된 글', posts.length], ['크루', crews.length], ['댓글', comments], ['응원', cheers]];
      $('#adminStats').innerHTML = stats.map(([l, n]) => `<div class="stat"><div class="stat__n">${n}</div><div class="stat__label">${l}</div></div>`).join('');

      $('#adminUsers').innerHTML = ids.length ? ids.map((id) => `
        <tr><td>${esc(id)}</td><td>${esc(all[id].nick)}</td><td>${goalsOf(id)}</td><td>${posts.filter((p) => p.owner === id).length}</td>
        <td><button class="btn-danger" data-del-user="${esc(id)}">삭제</button></td></tr>`).join('')
        : '<tr><td colspan="5" class="table__empty">가입한 회원이 없어요.</td></tr>';

      $('#adminPosts').innerHTML = posts.length ? posts.map((p) => `
        <tr><td>${esc(p.title)}</td><td>${esc(p.author)}</td><td>${esc(CATS[p.cat])}</td><td>${p.cheers + p.cheeredBy.length}</td><td>${p.comments.length}</td>
        <td><button class="btn-danger" data-del-post="${esc(p.id)}">삭제</button></td></tr>`).join('')
        : '<tr><td colspan="6" class="table__empty">공유된 글이 없어요.</td></tr>';

      $('#adminCrews').innerHTML = crews.length ? crews.map((c) => `
        <tr><td>${esc(c.title)}</td><td>${esc(c.members[0] ? c.members[0].nick : '-')}</td><td>${c.members.length} / ${c.max}</td><td>${crewFull(c) ? '모집 완료' : '모집 중'}</td>
        <td><button class="btn-danger" data-del-crew="${esc(c.id)}">삭제</button></td></tr>`).join('')
        : '<tr><td colspan="5" class="table__empty">모집 중인 크루가 없어요.</td></tr>';

      const rows = posts.flatMap((p) => p.comments.map((c, i) => ({ p, c, i })));
      $('#adminComments').innerHTML = rows.length ? rows.map(({ p, c, i }) => `
        <tr><td>${esc(c.t)}</td><td>${esc(c.a)}</td><td>${esc(p.title)}</td>
        <td><button class="btn-danger" data-del-comment="${esc(p.id)}" data-i="${i}">삭제</button></td></tr>`).join('')
        : '<tr><td colspan="4" class="table__empty">댓글이 없어요.</td></tr>';
    }

    // 모든 삭제는 실행 직전에 관리자인지 다시 확인한다
    const guarded = (fn) => () => { if (!isAdmin()) { location.replace('index.html'); return; } fn(); render(); };
    const savePosts = (posts) => save('bn_posts3', posts);

    document.body.addEventListener('click', (e) => {
      const u = e.target.closest('[data-del-user]'), p = e.target.closest('[data-del-post]'), c = e.target.closest('[data-del-comment]'), cr = e.target.closest('[data-del-crew]');
      if (u) {
        const id = u.dataset.delUser, all = users(); if (!Object.hasOwn(all, id)) return;
        confirmBox(`회원 “${esc(all[id].nick)}”(${esc(id)})의 계정, 목표, 공유한 글, 댓글을 모두 삭제할까요?`, guarded(() => {
          delete all[id]; save('bn_users', all); localStorage.removeItem('bn_goals_' + id);
          const posts = readPosts().filter((x) => x.owner !== id);
          posts.forEach((x) => { x.comments = x.comments.filter((cm) => cm.u !== id); x.cheeredBy = x.cheeredBy.filter((v) => v !== id); });
          savePosts(posts);
          // 그 회원이 만든 크루는 삭제하고, 다른 크루의 참여 기록에서도 뺀다
          save('bn_crews2', readCrews().filter((x) => x.owner !== id).map((x) => ({ ...x, members: x.members.filter((m) => m.u !== id) })));
          toast('회원을 삭제했어요');
        }), '삭제');
      } else if (p) {
        const id = p.dataset.delPost;
        confirmBox('이 글을 삭제할까요? 달린 댓글도 함께 사라져요.', guarded(() => { savePosts(readPosts().filter((x) => x.id !== id)); toast('글을 삭제했어요'); }), '삭제');
      } else if (cr) {
        const id = cr.dataset.delCrew;
        confirmBox('이 크루 모집을 삭제할까요?', guarded(() => { save('bn_crews2', readCrews().filter((x) => x.id !== id)); toast('크루를 삭제했어요'); }), '삭제');
      } else if (c) {
        const id = c.dataset.delComment, i = Number(c.dataset.i);
        confirmBox('이 댓글을 삭제할까요?', guarded(() => {
          const posts = readPosts(), post = posts.find((x) => x.id === id);
          if (post && post.comments[i]) { post.comments.splice(i, 1); savePosts(posts); toast('댓글을 삭제했어요'); }
        }), '삭제');
      }
    });
    render();
  }

  function initCommunity() {
    let posts = readPosts();
    const user = me();
    const isMine = (p) => !!user && p.owner === user.id;
    let cat = 'all', sort = 'new', tag = null;
    const persist = () => save('bn_posts3', posts);
    const open = new Set();

    const cheered = (p) => !!user && (p.cheeredBy || []).includes(user.id);
    function renderFilters() {
      $('#filters').innerHTML = [['all', '전체'], ...Object.entries(CATS)].map(([k, n]) =>
        `<button class="chip ${cat === k ? 'chip--active' : ''}" data-f="${k}">${n}</button>`).join('');
    }
    function renderTrends() {
      const cnt = {}; Object.keys(TAG_BASE).forEach((t) => (cnt[t] = TAG_BASE[t]));
      posts.filter((p) => p.owner).forEach((p) => { if (p.tag) cnt[p.tag] = (cnt[p.tag] || 0) + 1; });
      const rows = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, 3);
      $('#trends').innerHTML = rows.map(([t, n], i) =>
        `<div class="trend" data-tag="${esc(t)}"><div class="trend__left"><span class="trend__rank">${pad(i + 1)}</span><span class="trend__tag">${esc(t)}</span></div><span class="trend__count">${n}개</span></div>`).join('');
      $('#trends').style.cssText = 'display:flex;flex-direction:column;gap:12px';
    }
    function renderTagbar() {
      const bar = $('#tagbar'); bar.hidden = !tag;
      if (tag) bar.innerHTML = `${esc(tag)} 글만 보는 중 <button data-clear>해제</button>`;
    }
    function renderFeed() {
      let list = posts.filter((p) => (cat === 'all' || p.cat === cat) && (!tag || p.tag === tag));
      list.sort(sort === 'cheer' ? (a, b) => b.cheers - a.cheers : (a, b) => b.ts - a.ts);
      $('#feed').innerHTML = list.length ? list.map((p) => `
        <article class="post" data-id="${esc(p.id)}">
          <div class="post__top">
            <div class="post__author"><span class="post__name">${esc(p.author)}</span><span class="post__time">·  ${ago(p.ts)}</span></div>
            <span class="post__top-right">${isMine(p) ? '<button class="icon-btn" data-act="edit">수정</button><button class="icon-btn icon-btn--del" data-act="del">삭제</button>' : ''}<span class="badge badge--${p.cat}">${CATS[p.cat]}</span></span>
          </div>
          <div class="post__text"><h3 class="post__title">${esc(p.title)}</h3><p class="post__intro">${esc(p.intro)}</p></div>
          <ul class="checklist">${p.items.map((it, i) => `<li class="checklist__item" style="cursor:${isMine(p) ? 'pointer' : 'default'}" data-i="${i}"><span class="checkbox ${it.d ? 'checkbox--done' : ''}">${it.d ? '✓' : ''}</span><span class="checklist__label">${esc(it.t)}</span></li>`).join('')}</ul>
          <div class="divider"></div>
          <div class="post__actions">
            <div class="post__stats"><button class="post__cheer ${cheered(p) ? 'on' : ''}" data-act="cheer">${cheered(p) ? '♥' : '♡'} 응원 ${p.cheers + (p.cheeredBy || []).length}</button><button class="post__comment" data-act="comments">댓글 ${p.comments.length}</button></div>
            <button class="btn-share" data-act="share">링크 공유  ↗</button>
          </div>
          <div class="comments" ${open.has(p.id) ? '' : 'hidden'}>
            ${p.comments.map((c, i) => `<p class="comment"><b>${esc(c.a)}</b>${esc(c.t)}${user && c.u === user.id ? `<button class="x" data-cedit="${i}">수정</button><button class="x" data-cdel="${i}">삭제</button>` : ''}</p>`).join('')}
            ${user ? '<form class="comment-form"><input placeholder="응원의 한마디를 남겨요" maxlength="80"><button>등록</button></form>' : '<p class="comment" style="color:var(--muted)">댓글은 <a href="login.html?next=community.html" style="color:var(--blue);font-weight:700">로그인</a> 후 남길 수 있어요.</p>'}
          </div>
        </article>`).join('') : '<p class="empty">조건에 맞는 리스트가 아직 없어요.</p>';
    }
    const renderAll = () => { renderFilters(); renderTrends(); renderTagbar(); renderFeed(); };
    const setTag = (t) => { tag = t; renderTagbar(); renderFeed(); window.scrollTo({ top: $('#feed').offsetTop - 200, behavior: 'smooth' }); };

    $('#filters').addEventListener('click', (e) => {
      const b = e.target.closest('[data-f]'); if (!b) return; cat = b.dataset.f; renderFilters(); renderFeed();
    });
    $('#tagbar').addEventListener('click', (e) => { if (e.target.closest('[data-clear]')) setTag(null); });
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-tag]'); if (t) setTag(tag === t.dataset.tag ? null : t.dataset.tag);
    });

    $('#feed').addEventListener('click', (e) => {
      const el = e.target.closest('.post'); if (!el) return;
      const p = posts.find((x) => x.id === el.dataset.id);
      const act = e.target.closest('[data-act]')?.dataset.act;
      const item = e.target.closest('.checklist__item');
      const cd = e.target.closest('[data-cdel]');
      const ce = e.target.closest('[data-cedit]');
      if (act === 'comments') { open.has(p.id) ? open.delete(p.id) : open.add(p.id); renderFeed(); }
      else if (act === 'share') {
        copy(location.href.split('#')[0].replace(/[^/]*$/, '') + 'community.html#' + p.id).then(() => toast('링크를 복사했어요 🔗'));
      }
      else if (item) { if (isMine(p)) { p.items[+item.dataset.i].d ^= 1; persist(); renderFeed(); } else toast(user ? '내가 올린 글만 체크할 수 있어요' : '로그인이 필요해요'); }
      else if (act === 'cheer') {
        if (needLogin('로그인하면 응원할 수 있어요')) return;
        p.cheeredBy = p.cheeredBy || [];
        const i = p.cheeredBy.indexOf(user.id); i < 0 ? p.cheeredBy.push(user.id) : p.cheeredBy.splice(i, 1);
        persist(); renderFeed();
      }
      else if (cd) {
        const c = p.comments[+cd.dataset.cdel]; if (!c || !user || c.u !== user.id) return;
        confirmBox('이 댓글을 삭제할까요?', () => {
          const i = p.comments.indexOf(c); if (i < 0) return;
          p.comments.splice(i, 1); persist(); renderFeed(); toast('댓글을 삭제했어요');
        }, '삭제');
      }
      else if (ce) {
        const c = p.comments[+ce.dataset.cedit]; if (!c || !user || c.u !== user.id) return;
        modal(`
          <h3>댓글 수정</h3>
          <label class="field">내용<input id="ce-t" maxlength="80" value="${esc(c.t)}"></label>
          <div class="modal__btns"><button class="btn-ghost" data-close>취소</button><button class="btn-solid" id="ce-ok">저장</button></div>`,
          (m, close) => {
            let checking = false;
            const save = async () => {
              if (checking) return;
              const v = m.querySelector('#ce-t').value.trim().slice(0, 80); if (!v) return;
              if (v === c.t) { close(); return; }
              checking = true;
              const safe = await safetyCheck('comment', v, '', [], '수정하지 않았어요');
              checking = false;
              if (!m.isConnected) return;
              if (!safe.ok) { toast(safe.msg); return; }
              confirmBox('댓글을 이렇게 수정할까요?', () => {
                c.t = v; persist(); close(); renderFeed(); toast('댓글을 수정했어요');
              }, '수정');
            };
            m.querySelector('#ce-ok').addEventListener('click', save);
            m.querySelector('#ce-t').addEventListener('keydown', (ev) => { if (ev.key === 'Enter') save(); });
          });
      }
      else if (act === 'del') { if (confirm('이 글을 삭제할까요?')) { posts = posts.filter((x) => x.id !== p.id); persist(); renderAll(); toast('삭제했어요'); } }
      else if (act === 'edit') editPost(p);
    });
    $('#feed').addEventListener('submit', async (e) => {
      e.preventDefault();
      const form = e.target;
      const el = form.closest('.post'); const p = posts.find((x) => x.id === el.dataset.id);
      const v = form.querySelector('input').value.trim().slice(0, 80); if (!v) return;
      if (!user || form.dataset.busy) return;
      form.dataset.busy = '1';
      const safe = await safetyCheck('comment', v, '', [], '등록하지 않았어요');
      delete form.dataset.busy;
      if (!safe.ok) { toast(safe.msg); return; }
      confirmBox('댓글을 등록할까요?', () => {
        p.comments.push({ a: user.nick, u: user.id, t: v }); open.add(p.id); persist(); renderFeed(); toast('댓글을 남겼어요');
      }, '등록');
    });

    const labels = { new: '최신순', cheer: '응원순' };
    dropdown($('#sortBtn'), $('#sortMenu'), Object.entries(labels), sort, (v) => { sort = v; $('#sortLabel').textContent = labels[v]; renderFeed(); });

    /* 내 리스트 공유 */
    function editPost(p) {
      modal(`
        <h3>글 수정</h3>
        <label class="field">제목<input id="e-title" maxlength="30" value="${esc(p.title)}"></label>
        <label class="field">소개<input id="e-intro" maxlength="60" value="${esc(p.intro)}"></label>
        <div class="row2">
          <label class="field">카테고리<select id="e-cat">${Object.entries(CATS).map(([k, v]) => `<option value="${k}" ${p.cat === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
          <label class="field">태그<select id="e-tag">${Object.keys(TAG_BASE).map((t) => `<option ${p.tag === t ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
        </div>
        <label class="field">목표 (한 줄에 하나, 완료는 앞에 [x])<textarea id="e-items" rows="5">${esc(p.items.map((i) => (i.d ? '[x] ' : '') + i.t).join('\n'))}</textarea></label>
        <div id="e-result" class="agent-result" role="alert" aria-live="polite" hidden></div>
        <div class="modal__btns"><button class="btn-ghost" data-close>취소</button><button class="btn-solid" id="e-ok">저장</button></div>`,
      (m, close) => {
        let busy = false;
        $('#e-ok', m).addEventListener('click', async () => {
          if (busy) return;
          const title = $('#e-title', m).value.trim();
          const items = $('#e-items', m).value.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => /^\[x\]\s*/i.test(l) ? { t: l.replace(/^\[x\]\s*/i, '').slice(0, 40), d: 1 } : { t: l.slice(0, 40), d: 0 }).filter((i) => i.t).slice(0, 20);
          if (!title) return toast('제목을 입력해 주세요');
          if (!items.length) return toast('목표를 한 개 이상 적어 주세요');
          const okBtn = $('#e-ok', m);
          busy = true; okBtn.disabled = true; okBtn.textContent = '내용 확인 중…'; showResult($('#e-result', m), '');
          const safe = await safetyCheck('post', title.slice(0, 30), $('#e-intro', m).value.trim().slice(0, 60), items.map((i) => i.t));
          busy = false;
          if (!m.isConnected) return;
          if (!safe.ok) { okBtn.disabled = false; okBtn.textContent = '저장'; showResult($('#e-result', m), safe.msg); return; }
          Object.assign(p, { title: title.slice(0, 30), intro: $('#e-intro', m).value.trim().slice(0, 60), cat: $('#e-cat', m).value, tag: $('#e-tag', m).value, items });
          persist(); renderAll(); close(); toast('글을 수정했어요');
        });
      });
    }

    document.querySelectorAll('[data-share-open]').forEach((b) => b.addEventListener('click', () => {
      if (needLogin('로그인하면 내 리스트를 공유할 수 있어요')) return;
      const goals = getGoals();
      modal(`
        <h3>내 리스트 공유</h3>
        <label class="field">제목<input id="s-title" maxlength="30" placeholder="예) 올해 꼭 해볼 것들"></label>
        <label class="field">소개<input id="s-intro" maxlength="60" placeholder="한 줄 소개"></label>
        <div class="row2">
          <label class="field">카테고리<select id="s-cat">${Object.entries(CATS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
          <label class="field">태그<select id="s-tag">${Object.keys(TAG_BASE).map((t) => `<option>${t}</option>`).join('')}</select></label>
        </div>
        <div class="field">공개할 목표 선택
          <div class="pick">${goals.length ? goals.map((g) => `<label><input type="checkbox" value="${esc(g.id)}" checked> ${esc(g.title)} <span style="color:var(--muted)">· ${STATUS[g.status].name}</span></label>`).join('') : '<span style="font-weight:400">내 리스트에 목표가 없어요. 먼저 목표를 추가해 주세요.</span>'}</div>
        </div>
        <div id="s-result" class="agent-result" role="alert" aria-live="polite" hidden></div>
        <div class="modal__btns"><button class="btn-ghost" data-close>취소</button><button class="btn-solid" id="s-ok">공유하기</button></div>`,
      (m, close) => {
        let busy = false;
        $('#s-ok', m).addEventListener('click', async () => {
          if (busy) return;
          const title = $('#s-title', m).value.trim();
          const ids = [...m.querySelectorAll('.pick input:checked')].map((i) => i.value);
          if (!title) { toast('제목을 입력해 주세요'); return; }
          if (!ids.length) { toast('공유할 목표를 선택해 주세요'); return; }
          const okBtn = $('#s-ok', m);
          const titles = ids.map((id) => goals.find((g) => g.id === id)).filter(Boolean).map((g) => g.title);
          busy = true; okBtn.disabled = true; okBtn.textContent = '내용 확인 중…'; showResult($('#s-result', m), '');
          const safe = await safetyCheck('post', title.slice(0, 30), $('#s-intro', m).value.trim().slice(0, 60), titles);
          busy = false;
          if (!m.isConnected) return;
          if (!safe.ok) { okBtn.disabled = false; okBtn.textContent = '공유하기'; showResult($('#s-result', m), safe.msg); return; }
          posts.unshift({
            id: uid(), owner: user.id, author: user.nick, ts: Date.now(), cat: $('#s-cat', m).value, tag: $('#s-tag', m).value,
            title: title.slice(0, 30), intro: $('#s-intro', m).value.trim().slice(0, 60) || '나의 버킷리스트를 공유해요.',
            items: ids.map((id) => goals.find((g) => g.id === id)).map((g) => ({ t: g.title, d: g.status === 'done' ? 1 : 0 })),
            cheers: 0, comments: [],
          });
          persist(); cat = 'all'; tag = null; sort = 'new'; $('#sortLabel').textContent = '최신순';
          renderAll(); close(); toast('내 리스트를 공유했어요 🎉');
        });
      });
    }));

    renderAll();
    if (location.hash) {
      const want = location.hash.slice(1);
      const el = [...document.querySelectorAll('.post')].find((x) => x.dataset.id === want); if (el) el.scrollIntoView({ block: 'center' });
    }
  }

  const page = document.body.dataset.page;
  renderAuthBox();
  if (page === 'login') initLogin();
  if (page === 'home') initHome();
  if (page === 'community') { initCommunity(); initCrews(); }
  if (page === 'admin') initAdmin();
  if (page === 'landing') initLanding();
})();


/* 상단 버튼이 화면 밖으로 사라지면 따라다니는 동그란 + 버튼 */
(function () {
  const src = document.querySelector('.nav .btn-primary');
  if (!src || !('IntersectionObserver' in window)) return;
  const label = (src.querySelector('span:last-child') || {}).textContent || '추가';
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'fab';
  fab.textContent = '+';
  fab.setAttribute('aria-label', label.trim());
  fab.title = label.trim();
  fab.hidden = true;
  fab.addEventListener('click', () => src.click());
  document.body.appendChild(fab);
  new IntersectionObserver(([e]) => { fab.hidden = e.isIntersecting; }).observe(src);
})();
