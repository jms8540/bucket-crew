/* =========================================================
   guide-bot.js — 전신 누끼 안내로봇 + MBTI 테스트
   로봇을 클릭하면 MBTI 테스트 창이 열립니다.
   ========================================================= */

(() => {
  if (window.__GUIDE_BOT_INITIALIZED__) return;
  window.__GUIDE_BOT_INITIALIZED__ = true;

  const BOT_CONFIG = {
    name: "안내로봇",
    imageSrc: "./assets/guide-bot-fullbody.png",
    greeting: "나의 MBTI가 궁금하다면 테스트를 시작해 보세요!"
  };

  // 문항: dim = 차원, a/b = 선택지 (letter = 해당 선택지가 가리키는 유형 글자)
  const QUESTIONS = [
    { dim: "EI", q: "새 버킷리스트를 시작할 때 나는?",
      a: { t: "크루원들과 떠들면서 같이 시작한다", l: "E" },
      b: { t: "혼자 조용히 계획부터 세운다", l: "I" } },
    { dim: "EI", q: "주말에 에너지를 충전하는 방법은?",
      a: { t: "사람들을 만나 수다 떨기", l: "E" },
      b: { t: "집에서 혼자 쉬기", l: "I" } },
    { dim: "EI", q: "처음 보는 크루 모임에 갔다. 나는?",
      a: { t: "먼저 말을 걸며 분위기를 만든다", l: "E" },
      b: { t: "누가 말을 걸어줄 때까지 지켜본다", l: "I" } },

    { dim: "SN", q: "목표를 세울 때 나는?",
      a: { t: "숫자와 일정까지 구체적으로 정한다", l: "S" },
      b: { t: "큰 그림과 상상부터 펼친다", l: "N" } },
    { dim: "SN", q: "여행지를 고를 때 더 믿는 것은?",
      a: { t: "실제 후기와 사실 정보", l: "S" },
      b: { t: "직감과 영감", l: "N" } },
    { dim: "SN", q: "새로운 도전을 할 때 나는?",
      a: { t: "검증된 방법을 따라 한다", l: "S" },
      b: { t: "나만의 새로운 방식을 시도한다", l: "N" } },

    { dim: "TF", q: "친구가 도전을 포기하고 싶다고 말한다. 나는?",
      a: { t: "현실적인 해결책을 같이 찾아준다", l: "T" },
      b: { t: "먼저 마음을 알아주고 공감한다", l: "F" } },
    { dim: "TF", q: "크루 안에서 의견이 충돌하면?",
      a: { t: "논리적으로 옳은 쪽을 따른다", l: "T" },
      b: { t: "모두의 감정과 분위기를 살핀다", l: "F" } },
    { dim: "TF", q: "중요한 결정을 내릴 때 기준은?",
      a: { t: "효율과 결과", l: "T" },
      b: { t: "사람들의 마음", l: "F" } },

    { dim: "JP", q: "여행을 떠날 때 나는?",
      a: { t: "시간별 계획표를 짜 둔다", l: "J" },
      b: { t: "일단 떠나고 그때그때 정한다", l: "P" } },
    { dim: "JP", q: "체크리스트를 대하는 나의 방식은?",
      a: { t: "순서대로 하나씩 완료한다", l: "J" },
      b: { t: "끌리는 것부터 손댄다", l: "P" } },
    { dim: "JP", q: "마감이 다가올 때 나는?",
      a: { t: "미리미리 끝내 둔다", l: "J" },
      b: { t: "막판 집중력을 발휘한다", l: "P" } }
  ];

  const TYPES = {
    ISTJ: ["청렴결백한 논리주의자", "원칙과 책임감으로 목표를 하나씩 끝내는 꾸준한 실행가예요."],
    ISFJ: ["용감한 수호자", "조용히 곁을 챙기며 크루의 든든한 버팀목이 되어주는 타입이에요."],
    INFJ: ["선의의 옹호자", "깊은 통찰로 의미 있는 버킷리스트를 그리는 이상주의자예요."],
    INTJ: ["용의주도한 전략가", "큰 목표를 치밀한 로드맵으로 바꾸는 계획의 달인이에요."],
    ISTP: ["만능 재주꾼", "직접 부딪히며 배우는 현장형 도전가예요."],
    ISFP: ["호기심 많은 예술가", "자유롭게 경험을 모으며 순간의 감성을 즐기는 타입이에요."],
    INFP: ["열정적인 중재자", "나만의 가치와 꿈을 소중히 여기는 몽상가예요."],
    INTP: ["논리적인 사색가", "호기심 가득한 아이디어로 새로운 도전을 발견하는 탐구가예요."],
    ESTP: ["모험을 즐기는 사업가", "생각보다 행동! 즉흥 도전에 강한 에너자이저예요."],
    ESFP: ["자유로운 영혼의 연예인", "어디서든 분위기를 띄우는 크루의 분위기 메이커예요."],
    ENFP: ["재기발랄한 활동가", "아이디어와 열정으로 사람들을 도전에 끌어들이는 타입이에요."],
    ENTP: ["뜨거운 논쟁을 즐기는 변론가", "새로운 시도를 좋아하는 아이디어 뱅크예요."],
    ESTJ: ["엄격한 관리자", "계획을 세우고 팀을 이끌어 결과를 만드는 리더예요."],
    ESFJ: ["사교적인 외교관", "크루원을 살뜰히 챙기며 함께하는 즐거움을 아는 타입이에요."],
    ENFJ: ["정의로운 사회운동가", "사람들의 성장을 응원하며 크루를 이끄는 따뜻한 리더예요."],
    ENTJ: ["대담한 통솔자", "목표를 향해 추진력 있게 밀고 나가는 타고난 리더예요."]
  };

  function createBotUI() {
    document
      .querySelectorAll("#guide-bot-root, .guide-bot-root, .guide-bot-widget, #guide-bot-mbti")
      .forEach((el) => el.remove());

    /* ---------- 로봇 본체 ---------- */
    const root = document.createElement("aside");
    root.id = "guide-bot-root";
    root.className = "guide-bot-root";
    root.setAttribute("aria-label", BOT_CONFIG.name);

    const panel = document.createElement("div");
    panel.className = "guide-bot-panel";
    panel.id = "guide-bot-panel";
    panel.innerHTML = `
      <img class="guide-bot-panel__img" src="${BOT_CONFIG.imageSrc}" alt="">
      <p class="guide-bot-panel__text">${BOT_CONFIG.greeting}</p>
      <button type="button" class="guide-bot-panel__start">MBTI 테스트 시작</button>
    `;
    const panelImg = panel.querySelector("img");
    panelImg.addEventListener("error", () => { panelImg.remove(); }, { once: true });
    const startBtn = panel.querySelector(".guide-bot-panel__start");

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "guide-bot-trigger";
    trigger.setAttribute("aria-label", "MBTI 안내 열기");
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", "guide-bot-panel");

    const img = document.createElement("img");
    img.className = "guide-bot-sprite";
    img.src = BOT_CONFIG.imageSrc;
    img.alt = `${BOT_CONFIG.name} 전신 캐릭터`;
    img.addEventListener("error", () => {
      console.warn("[guide-bot] 전신 이미지를 찾지 못했습니다:", BOT_CONFIG.imageSrc);
      const fallbackSvg = encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 320">
          <rect x="55" y="18" width="70" height="58" rx="18" fill="#2563eb"/>
          <circle cx="76" cy="46" r="6" fill="#ffffff"/>
          <circle cx="104" cy="46" r="6" fill="#ffffff"/>
          <rect x="45" y="84" width="90" height="115" rx="22" fill="#1d4ed8"/>
          <rect x="18" y="92" width="22" height="82" rx="11" fill="#3b82f6"/>
          <rect x="140" y="92" width="22" height="82" rx="11" fill="#3b82f6"/>
          <rect x="56" y="204" width="26" height="96" rx="12" fill="#1e3a8a"/>
          <rect x="98" y="204" width="26" height="96" rx="12" fill="#1e3a8a"/>
        </svg>
      `);
      img.src = `data:image/svg+xml;charset=utf-8,${fallbackSvg}`;
    }, { once: true });

    trigger.appendChild(img);
    root.appendChild(panel);
    root.appendChild(trigger);
    document.body.appendChild(root);

    /* ---------- MBTI 모달 ---------- */
    const overlay = document.createElement("div");
    overlay.id = "guide-bot-mbti";
    overlay.className = "mbti-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "MBTI 테스트");
    overlay.innerHTML = `
      <div class="mbti-card">
        <button type="button" class="mbti-close" aria-label="테스트 닫기">✕</button>
        <div class="mbti-body"></div>
      </div>
    `;
    document.body.appendChild(overlay);

    const body = overlay.querySelector(".mbti-body");
    const closeBtn = overlay.querySelector(".mbti-close");

    let index = 0;
    let answers = [];

    function esc(s) {
      return String(s).replace(/[&<>"']/g, (c) => (
        { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
      ));
    }

    function renderIntro() {
      body.innerHTML = `
        <div class="mbti-title">나의 MBTI는?</div>
        <p class="mbti-desc">12개의 간단한 질문으로 나의 도전 스타일을 알아보세요.<br>소요 시간은 약 1분이에요.</p>
        <button type="button" class="mbti-primary" data-act="start">테스트 시작하기</button>
      `;
    }

    function renderQuestion() {
      const item = QUESTIONS[index];
      const pct = Math.round((index / QUESTIONS.length) * 100);
      body.innerHTML = `
        <div class="mbti-progress"><span style="width:${pct}%"></span></div>
        <div class="mbti-step">${index + 1} / ${QUESTIONS.length}</div>
        <div class="mbti-question">${esc(item.q)}</div>
        <div class="mbti-options">
          <button type="button" class="mbti-option" data-pick="a">${esc(item.a.t)}</button>
          <button type="button" class="mbti-option" data-pick="b">${esc(item.b.t)}</button>
        </div>
        ${index > 0 ? '<button type="button" class="mbti-link" data-act="back">← 이전 질문</button>' : ""}
      `;
    }

    function calcType() {
      const count = { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 };
      answers.forEach((l) => { count[l] += 1; });
      return (
        (count.E >= count.I ? "E" : "I") +
        (count.S >= count.N ? "S" : "N") +
        (count.T >= count.F ? "T" : "F") +
        (count.J >= count.P ? "J" : "P")
      );
    }

    function renderResult() {
      const type = calcType();
      const info = TYPES[type] || ["", ""];
      body.innerHTML = `
        <div class="mbti-progress"><span style="width:100%"></span></div>
        <div class="mbti-result-label">나의 MBTI</div>
        <div class="mbti-result-type">${type}</div>
        <div class="mbti-result-name">${esc(info[0])}</div>
        <p class="mbti-desc">${esc(info[1])}</p>
        <div class="mbti-row">
          <button type="button" class="mbti-secondary" data-act="retry">다시 하기</button>
          <button type="button" class="mbti-primary" data-act="close">닫기</button>
        </div>
      `;
    }

    function openModal() {
      index = 0;
      answers = [];
      renderIntro();
      overlay.classList.add("is-open");
      setPanel(false);
      closeBtn.focus();
    }

    function closeModal() {
      overlay.classList.remove("is-open");
      trigger.focus();
    }

    body.addEventListener("click", (e) => {
      const pick = e.target.closest("[data-pick]");
      if (pick) {
        const item = QUESTIONS[index];
        answers[index] = item[pick.getAttribute("data-pick")].l;
        index += 1;
        if (index >= QUESTIONS.length) renderResult();
        else renderQuestion();
        return;
      }
      const act = e.target.closest("[data-act]");
      if (!act) return;
      const name = act.getAttribute("data-act");
      if (name === "start") { index = 0; answers = []; renderQuestion(); }
      else if (name === "back") { index = Math.max(0, index - 1); answers.length = index; renderQuestion(); }
      else if (name === "retry") { index = 0; answers = []; renderQuestion(); }
      else if (name === "close") closeModal();
    });

    function setPanel(open) {
      panel.classList.toggle("is-open", open);
      trigger.setAttribute("aria-expanded", String(open));
      trigger.setAttribute("aria-label", open ? "MBTI 안내 닫기" : "MBTI 안내 열기");
    }

    trigger.addEventListener("click", () => setPanel(!panel.classList.contains("is-open")));
    startBtn.addEventListener("click", openModal);
    document.addEventListener("click", (e) => {
      if (panel.classList.contains("is-open") && !root.contains(e.target)) setPanel(false);
    });
    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", (e) => { if (e.target === overlay) closeModal(); });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (overlay.classList.contains("is-open")) closeModal();
      else if (panel.classList.contains("is-open")) { setPanel(false); trigger.focus(); }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", createBotUI);
  } else {
    createBotUI();
  }
})();