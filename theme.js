/* 라이트 / 다크 테마
 * <head>에서 동기로 불러 첫 화면이 깜빡이지 않게 한다.
 * 저장된 선택(localStorage 'bn_theme')이 없으면 시스템 설정을 따른다. */
(() => {
  const root = document.documentElement;
  const mq = matchMedia('(prefers-color-scheme: dark)');
  const stored = () => { try { const t = localStorage.getItem('bn_theme'); return t === 'light' || t === 'dark' ? t : null; } catch { return null; } };
  const current = () => stored() || (mq.matches ? 'dark' : 'light');
  let btn = null;

  const apply = (t) => {
    root.setAttribute('data-theme', t);
    if (!btn) return;
    const next = t === 'dark' ? '라이트' : '다크';
    btn.setAttribute('aria-label', next + ' 모드로 전환'); btn.title = next + ' 모드로 전환';
  };
  apply(current());
  mq.addEventListener('change', () => { if (!stored()) apply(current()); });

  document.addEventListener('DOMContentLoaded', () => {
    const right = document.querySelector('.nav__right'); if (!right) return;
    btn = document.createElement('button');
    btn.type = 'button'; btn.id = 'themeBtn'; btn.className = 'theme-btn';
    btn.innerHTML =
      '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
      '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
    btn.addEventListener('click', () => {
      const t = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('bn_theme', t); } catch {}
      apply(t);
    });
    right.prepend(btn);
    apply(current());
  });
})();
