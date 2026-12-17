/* 버킷크루 로컬 서버
 * - 루트의 사이트 파일(html/css/js/이미지)을 그대로 제공한다.
 * - POST /api/check-list : .claude/agents/check-list.md 에이전트를 Claude Code CLI(claude -p --agent check-list)로 실행하고,
 *   출력이 형식을 지키는지 검사한 뒤 결과를 돌려준다. 검사 실패 시 프런트는 목표를 등록하지 않는다.
 * 실행: node server.js  →  http://127.0.0.1:4173
 * 환경 변수: PORT (기본 4173), CLAUDE_BIN (기본 claude) */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 4173;
const CLAUDE_BIN = process.env.CLAUDE_BIN || 'claude';
const AGENT = 'check-list';
const AGENT_FILE = path.join(ROOT, '.claude', 'agents', `${AGENT}.md`);
const TIMEOUT_MS = 120000;
const MAX_BODY = 4096;

// 루트 바로 아래의 사이트 파일만 공개한다. server.js, .claude/, docs/ 등은 제외.
const SITE_EXT = new Set(['.html', '.css', '.js', '.png', '.jpg', '.svg', '.ico', '.webp']);
const HIDDEN_FILES = new Set(['server.js']);
const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.webp': 'image/webp',
};

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
}
function sendJson(res, status, obj) {
  send(res, status, 'application/json; charset=utf-8', JSON.stringify(obj));
}

/* ---------- 정적 파일 ---------- */
function serveStatic(res, pathname) {
  let name;
  try { name = decodeURIComponent(pathname); } catch { return send(res, 400, 'text/plain; charset=utf-8', 'Bad Request'); }
  if (name === '/') name = '/home.html';
  const file = name.slice(1);
  const ext = path.extname(file).toLowerCase();
  // 루트 파일, 또는 assets/ 바로 아래 파일만 허용한다 (하위 폴더·점 파일·.. 경로는 거부).
  const parts = file.split('/');
  const okParts = parts.length === 1 || (parts.length === 2 && parts[0] === 'assets');
  const allowed = file && okParts && parts.every((p) => p && p === path.basename(p) && !p.startsWith('.')) && !HIDDEN_FILES.has(file) && SITE_EXT.has(ext);
  if (!allowed) return send(res, 404, 'text/plain; charset=utf-8', 'Not Found');
  fs.readFile(path.join(ROOT, file), (err, data) => {
    if (err) return send(res, 404, 'text/plain; charset=utf-8', 'Not Found');
    send(res, 200, MIME[ext], data);
  });
}

/* ---------- 입력 검증 ---------- */
// 프런트 폼의 길이 제한(목표 40 · 설명 80)과 같은 기준을 서버에서도 건다.
function buildPrompt(input) {
  if (!input || typeof input !== 'object') return { error: '요청 형식이 잘못됐어요.' };
  const clean = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
  const title = clean(input.title);
  const desc = clean(input.desc);
  const date = clean(input.date);
  if (!title) return { error: '목표를 입력해 주세요.' };
  if (title.length > 40 || desc.length > 80) return { error: '입력이 너무 길어요.' };
  let budget = '미정';
  if (input.budget !== '' && input.budget != null) {
    const n = Number(input.budget);
    if (!Number.isInteger(n) || n < 0 || n > 1e10) return { error: '예산 값이 잘못됐어요.' };
    budget = `${n.toLocaleString('ko-KR')}원 이하`;
  }
  let when = '미정';
  if (date) {
    const m = date.match(/^(\d{4})-(0[1-9]|1[0-2])$/);
    if (!m) return { error: '목표 시기 형식이 잘못됐어요.' };
    when = `${m[1]}년 ${Number(m[2])}월`;
  }
  // 사용자 입력은 데이터로만 넘긴다. 에이전트 입력 항목: 목표 · 설명 · 목표 시기 · 예산
  return { prompt: `목표: ${title}\n설명: ${desc || '미정'}\n목표 시기: ${when}\n예산: ${budget}\n` };
}

/* ---------- 에이전트 실행 ---------- */
// 프롬프트는 stdin으로만 넘기고, 명령행 인자는 고정 문자열이라 사용자 입력이 셸에 섞이지 않는다.
// --tools "" : 에이전트에게 파일 읽기·쓰기 도구를 주지 않는다 (텍스트만 출력).
function runAgent(agent, prompt) {
  return new Promise((resolve) => {
    let settled = false;
    let out = '';
    let err = '';
    let timer = null;
    const finish = (v) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(v);
    };

    const child = spawn(`${CLAUDE_BIN} -p --agent ${agent} --tools "" --output-format text`, {
      cwd: ROOT, shell: true, windowsHide: true,
    });
    timer = setTimeout(() => {
      if (process.platform === 'win32') spawn('taskkill', ['/pid', String(child.pid), '/T', '/F']);
      else child.kill('SIGKILL');
      finish({ error: '검사에 시간이 너무 오래 걸렸어요.' });
    }, TIMEOUT_MS);

    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', (e) => finish({ error: e.code === 'ENOENT' ? 'claude 명령을 찾지 못했어요. Claude Code가 설치되어 있는지 확인해 주세요.' : e.message }));
    child.on('close', (code) => {
      if (code === 0 && out.trim()) return finish({ out });
      // 원문 stderr는 Windows 코드페이지로 나올 수 있어 서버 콘솔에만 남기고, 화면에는 일반 안내를 보낸다.
      console.error(`[${agent}] 실행 실패 (종료 코드 ${code}):`, err.trim().slice(0, 1000));
      finish({ error: `에이전트 실행에 실패했어요 (종료 코드 ${code}). 서버 터미널의 로그를 확인해 주세요.` });
    });
    child.stdin.on('error', () => {}); // 자식이 먼저 끝나면 stdin 쓰기 오류는 무시
    child.stdin.end(prompt);
  });
}

/* ---------- 출력 검사 ---------- */
// 통과 조건: 번호 매긴 할 일이 3~5개, 번호가 1부터 순서대로, 양식 자리표시자([할 일]) 없음.
// 설명 문장(예: 안전 안내)은 허용한다.
function judge(text) {
  const lines = text.split(/\r?\n/).map((s) => s.trim());
  const items = lines.filter((l) => /^\d+\.\s+\S/.test(l));
  if (items.length < 3 || items.length > 5) {
    return { ok: false, reason: `할 일이 ${items.length}개예요. 3~5개여야 해요.` };
  }
  const nums = items.map((l) => Number(l.match(/^(\d+)\./)[1]));
  if (nums.some((n, i) => n !== i + 1)) return { ok: false, reason: '할 일 번호가 1부터 순서대로 이어지지 않아요.' };
  if (items.some((l) => l.includes('[할 일]'))) return { ok: false, reason: '양식 자리표시자가 그대로 남아 있어요.' };
  return { ok: true, items };
}

async function handleCheck(req, res) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim();
  if (type !== 'application/json') return sendJson(res, 415, { ok: false, reason: '잘못된 요청이에요.' });

  let body = '';
  let tooBig = false;
  req.setEncoding('utf8');
  req.on('data', (chunk) => {
    if (tooBig) return;
    body += chunk;
    if (body.length > MAX_BODY) {
      tooBig = true;
      sendJson(res, 413, { ok: false, reason: '요청이 너무 커요.' });
    }
  });
  req.on('end', async () => {
    if (tooBig) return;
    let input;
    try { input = JSON.parse(body); } catch { return sendJson(res, 400, { ok: false, reason: '요청 형식이 잘못됐어요.' }); }

    const built = buildPrompt(input);
    if (built.error) return sendJson(res, 400, { ok: false, reason: built.error });
    if (!fs.existsSync(AGENT_FILE)) {
      return sendJson(res, 500, { ok: false, reason: '에이전트 파일(.claude/agents/check-list.md)을 찾지 못했어요.' });
    }

    const result = await runAgent(AGENT, built.prompt);
    if (result.error) return sendJson(res, 502, { ok: false, reason: result.error });

    const checked = judge(result.out);
    if (!checked.ok) {
      return sendJson(res, 422, { ok: false, reason: checked.reason, raw: result.out.trim().slice(0, 2000) });
    }
    return sendJson(res, 200, { ok: true, items: checked.items });
  });
}

/* ---------- 키워드 그룹 (group-tag 에이전트) ---------- */
const TAG_AGENT = 'group-tag';
const TAG_AGENT_FILE = path.join(ROOT, '.claude', 'agents', 'group_tag.md'); // 파일명은 group_tag.md, frontmatter name은 group-tag
const TAGS = ['여행', '도전·모험', '배움·성장', '건강·운동', '취미·문화', '관계·사랑', '커리어·재정', '기타'];

// 출력의 첫 줄을 그룹 이름으로 본다. '#여행'처럼 해시태그로 써도, '창작'처럼 그냥 써도 된다.
// 단, 허용된 그룹 목록 안에 있어야 한다.
function judgeTag(text) {
  const first = text.split(/\r?\n/).map((s) => s.trim()).find((s) => s.length > 0) || '';
  const tag = first.replace(/^#/, '').trim();
  if (!TAGS.includes(tag)) return { ok: false, reason: `키워드 그룹을 고르지 못했어요 (${first || '응답 없음'}).` };
  return { ok: true, tag };
}

function handleTag(req, res) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim();
  if (type !== 'application/json') return sendJson(res, 415, { ok: false, reason: '잘못된 요청이에요.' });

  let body = '';
  let tooBig = false;
  req.setEncoding('utf8');
  req.on('data', (chunk) => {
    if (tooBig) return;
    body += chunk;
    if (body.length > MAX_BODY) {
      tooBig = true;
      sendJson(res, 413, { ok: false, reason: '요청이 너무 커요.' });
    }
  });
  req.on('end', async () => {
    if (tooBig) return;
    let input;
    try { input = JSON.parse(body); } catch { return sendJson(res, 400, { ok: false, reason: '요청 형식이 잘못됐어요.' }); }

    const built = buildPrompt(input);
    if (built.error) return sendJson(res, 400, { ok: false, reason: built.error });
    if (!fs.existsSync(TAG_AGENT_FILE)) {
      return sendJson(res, 500, { ok: false, reason: '에이전트 파일(.claude/agents/group_tag.md)을 찾지 못했어요.' });
    }

    const result = await runAgent(TAG_AGENT, built.prompt);
    if (result.error) return sendJson(res, 502, { ok: false, reason: result.error });

    const checked = judgeTag(result.out);
    if (!checked.ok) {
      return sendJson(res, 422, { ok: false, reason: checked.reason, raw: result.out.trim().slice(0, 500) });
    }
    return sendJson(res, 200, { ok: true, tag: checked.tag });
  });
}

/* ---------- 안전 검사 (safety-filter 에이전트) ---------- */
// 목표·크루·공유글을 올리기 전에 위험/부적절한 내용인지 판정한다. 판정을 읽지 못하면 통과시키지 않는다(fail closed).
const SAFE_AGENT = 'safety-filter';
const SAFE_AGENT_FILE = path.join(ROOT, '.claude', 'agents', 'safety-filter.md');
const SAFE_KINDS = { goal: '목표', crew: '크루', post: '공유글', todo: '할 일', comment: '댓글', nick: '닉네임' };
const SAFE_CATS = ['법적·신변 안전', '성윤리·인권', '금융 사기·사행성', '자해·생명 위협', '커뮤니티 악용'];

function buildSafetyPrompt(input) {
  if (!input || typeof input !== 'object') return { error: '요청 형식이 잘못됐어요.' };
  const clean = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : '');
  if (!Object.hasOwn(SAFE_KINDS, input.kind)) return { error: '검사 종류가 잘못됐어요.' };
  const title = clean(input.title);
  const desc = clean(input.desc);
  const items = Array.isArray(input.items) ? input.items.slice(0, 20).map(clean).filter(Boolean) : [];
  if (!title) return { error: '제목을 입력해 주세요.' };
  if (title.length > 120 || desc.length > 100 || items.some((t) => t.length > 40)) return { error: '입력이 너무 길어요.' };
  return { prompt: `구분: ${SAFE_KINDS[input.kind]}\n제목: ${title}\n설명: ${desc || '없음'}\n추가 항목: ${items.length ? items.join(' / ') : '없음'}\n` };
}

function judgeSafety(text) {
  const first = text.split(/\r?\n/).map((s) => s.trim()).find((s) => s.length > 0) || '';
  if (first === '통과') return { ok: true, safe: true };
  const m = first.match(/^차단\s*[:：]\s*(.+)$/);
  if (m) {
    const cat = SAFE_CATS.find((c) => m[1].includes(c));
    if (cat) return { ok: true, safe: false, category: cat };
  }
  return { ok: false, reason: `안전 검사 결과를 읽지 못했어요 (${first.slice(0, 40) || '응답 없음'}).` };
}

function handleSafety(req, res) {
  const type = String(req.headers['content-type'] || '').split(';')[0].trim();
  if (type !== 'application/json') return sendJson(res, 415, { ok: false, reason: '잘못된 요청이에요.' });

  let body = '';
  let tooBig = false;
  req.setEncoding('utf8');
  req.on('data', (chunk) => {
    if (tooBig) return;
    body += chunk;
    if (body.length > MAX_BODY) {
      tooBig = true;
      sendJson(res, 413, { ok: false, reason: '요청이 너무 커요.' });
    }
  });
  req.on('end', async () => {
    if (tooBig) return;
    let input;
    try { input = JSON.parse(body); } catch { return sendJson(res, 400, { ok: false, reason: '요청 형식이 잘못됐어요.' }); }

    const built = buildSafetyPrompt(input);
    if (built.error) return sendJson(res, 400, { ok: false, reason: built.error });
    if (!fs.existsSync(SAFE_AGENT_FILE)) {
      return sendJson(res, 500, { ok: false, reason: '에이전트 파일(.claude/agents/safety-filter.md)을 찾지 못했어요.' });
    }

    const result = await runAgent(SAFE_AGENT, built.prompt);
    if (result.error) return sendJson(res, 502, { ok: false, reason: result.error });

    const verdict = judgeSafety(result.out);
    if (!verdict.ok) return sendJson(res, 422, { ok: false, reason: verdict.reason });
    return sendJson(res, 200, verdict);
  });
}

/* ---------- 서버 ---------- */
const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = new URL(req.url, 'http://localhost').pathname; } catch { return send(res, 400, 'text/plain; charset=utf-8', 'Bad Request'); }

  if (req.method === 'POST' && pathname === '/api/check-list') return handleCheck(req, res);
  if (req.method === 'POST' && pathname === '/api/group-tag') return handleTag(req, res);
  if (req.method === 'POST' && pathname === '/api/safety-filter') return handleSafety(req, res);
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'text/plain; charset=utf-8', 'Method Not Allowed');
  return serveStatic(res, pathname);
});

// 127.0.0.1에만 열어서 외부 네트워크에서 에이전트 호출이 되지 않게 한다.
server.listen(PORT, '127.0.0.1', () => {
  console.log(`버킷크루 서버 실행 중: http://127.0.0.1:${PORT}`);
  console.log(`검사 에이전트: ${AGENT} (${path.relative(ROOT, AGENT_FILE)}) · CLI: ${CLAUDE_BIN}`);
});
