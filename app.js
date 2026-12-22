const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'cards.log.v1';

let cards = [], at = 0, turn = 0, moving = [], runId = 0;
let slow = false, lastRecord = null, mute = false;

/* ---------- 낱말 읽어주기: 영상 선생님이 낱말만 말하는 구간을 소리로 튼다 ---------- */
let voiceTimer = null;
function speak(c) {
  hush();
  const v = c.video;
  if (mute || !v?.word || !ready || $('card').classList.contains('look')) return;
  const [a, b] = v.word;
  if (player.getVideoData().video_id !== v.id) player.loadVideoById({ videoId: v.id, startSeconds: a });
  else { player.seekTo(a, true); player.playVideo(); }
  player.setPlaybackRate(1);
  const began = Date.now();
  voiceTimer = setInterval(() => {
    const t = player.getCurrentTime();
    // 낱말이 끝났거나, 3초 안에 시작하지 못하면(광고 등) 멈춘다
    if (t >= b || (Date.now() - began > 3000 && t < a)) hush();
  }, 30);
}
function hush() {
  if (!voiceTimer) return;
  clearInterval(voiceTimer); voiceTimer = null;
  if (!$('card').classList.contains('look')) player.pauseVideo();
}

/* ---------- 기록: 이 휴대폰에만 저장 ---------- */
function readLog() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function writeLog(rows) {
  try { localStorage.setItem(KEY, JSON.stringify(rows)); return true; } catch { return false; }
}
function today() {
  const d = new Date(), p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/* ---------- 화면 전환 ---------- */
function show(id) {
  for (const s of ['home', 'card', 'end']) $(s).hidden = s !== id;
  if (id !== 'card') { stopVideo(); stopMoves(); hush(); }
}

let quietTimer;
function menu(open) {
  $('menu').hidden = !open; $('more').setAttribute('aria-expanded', open);
}
function wake() { // 버튼을 보여주고 3초 뒤 숨긴다. 메뉴가 열려 있으면 8초
  $('card').classList.remove('quiet');
  clearTimeout(quietTimer);
  quietTimer = setTimeout(() => { $('card').classList.add('quiet'); menu(false); }, $('menu').hidden ? 3000 : 8000);
}

function openCard(i) {
  at = i; turn = 0; lastRecord = null;
  stopVideo(); stopMoves();
  const c = cards[at];
  $('stage').innerHTML = SCENES[c.scene].svg;   // 우리가 만든 그림만 들어간다
  $('stage').setAttribute('aria-label', `${c.word} 그림 움직이기`);
  $('word').textContent = c.word;
  $('also').textContent = c.also || '';
  $('say').textContent = c.ask;
  $('prev').disabled = at === 0;
  $('undo').hidden = true;
  $('note').hidden = true;
  $('see').hidden = $('slow').hidden = !c.video;
  menu(false); show('card'); wake();
  speak(c);
}

/* ---------- 그림 움직이기 ---------- */
function stopMoves() { runId++; moving.forEach(m => m.cancel()); moving = []; }

function move() {
  if (moving.length) return;                 // 움직이는 동안에는 다시 시작하지 않는다
  stopVideo();
  const c = cards[at], m = c.moves[turn % c.moves.length];
  turn++;
  speak(c);
  $('say').textContent = m.say;
  const find = id => $('stage').querySelector('#' + id);
  const anim = (el, frames, opt) => el.animate(frames, calm ? { ...opt, iterations: Math.min(opt.iterations || 1, 2) } : opt);
  const mine = ++runId;
  moving = SCENES[c.scene].moves[m.name](find, anim);
  Promise.allSettled(moving.map(x => x.finished)).then(() => { if (mine === runId) moving = []; });
}

/* ---------- 입모양 영상 (유튜브 공식 재생기) ---------- */
let player = null, ready = false, watcher = null, giveUp = null;

function loadPlayer() {
  if (window.YT || document.getElementById('yt')) return;
  const s = document.createElement('script');
  s.id = 'yt'; s.src = 'https://www.youtube.com/iframe_api';
  s.onerror = () => s.remove();              // 다음에 누를 때 다시 시도
  document.head.append(s);
}
window.onYouTubeIframeAPIReady = () => {
  const v = cards.find(c => c.video)?.video;
  if (!v) return;
  player = new YT.Player('player', {
    videoId: v.id, width: '100%', height: '100%',
    playerVars: { controls: 0, playsinline: 1, rel: 0, fs: 0, disablekb: 1, start: Math.floor(v.lead ?? v.start) },
    events: { onReady: () => { ready = true; }, onError: () => fail() }
  });
};

function stopVideo() {
  clearInterval(watcher); clearTimeout(giveUp);
  if (ready && $('card').classList.contains('look')) player.pauseVideo();
  $('card').classList.remove('look');
}
function fail() {
  if (!$('card').classList.contains('look')) return;
  stopVideo();
  $('note').textContent = '영상을 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요. 그림은 그대로 쓸 수 있어요.';
  $('note').hidden = false;
}

function see() {
  const v = cards[at].video;
  if (!v) return;
  loadPlayer(); stopMoves(); stopVideo(); hush();
  $('note').hidden = true;
  $('card').classList.add('look');
  const began = Date.now();
  // 재생 직후 몇 초는 유튜브 버튼이 입을 가린다. 앞부분(lead)부터 틀고, 낱말은 두 번 보여준다.
  const from = v.lead ?? v.start;
  let asked = false, seen = false, left = v.times ?? 2;
  watcher = setInterval(() => {
    if (!ready) { if (Date.now() - began > 12000) fail(); return; }
    if (!asked) {
      asked = true;
      if (player.getVideoData().video_id !== v.id) player.loadVideoById({ videoId: v.id, startSeconds: from });
      else { player.seekTo(from, true); player.playVideo(); }
      player.setPlaybackRate(slow ? 0.75 : 1);
      giveUp = setTimeout(() => { if (!seen) fail(); }, 45000);   // 광고가 끝날 시간을 준다
    }
    const t = player.getCurrentTime();
    if (player.getPlayerState() === YT.PlayerState.PLAYING && t >= from - 1 && t < v.end) seen = true;
    if (seen && t >= v.end && --left > 0) { seen = false; player.seekTo(v.start, true); }
    else if (seen && t >= v.end) { stopVideo(); $('stage').focus({ preventScroll: true }); wake(); }
  }, 40);
}

/* ---------- 버튼 ---------- */
async function start() {
  loadPlayer();
  openCard(0);
  try { await document.documentElement.requestFullscreen(); await screen.orientation.lock('landscape'); } catch {}
  keepAwake();
}
let lock = null;
async function keepAwake() { try { lock = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('card').hidden) keepAwake(); });

function next() {
  if (at + 1 < cards.length) return openCard(at + 1);
  $('play').textContent = cards[at].play;
  const rows = readLog().filter(r => r.day === today());
  $('log').textContent = rows.length ? '오늘 기록: ' + rows.map(r => `${r.word} ${r.what}`).join(', ') : '';
  show('end');
}

$('go').onclick = start;
$('stage').onclick = e => {
  // 버튼이 숨어 있을 때 위아래 가장자리를 누르면 버튼만 다시 보여준다
  const edge = e.detail > 0 && (e.clientY < innerHeight * .2 || e.clientY > innerHeight * .8);
  const hidden = wasQuiet;
  if (!$('menu').hidden) { menu(false); return wake(); }   // 메뉴 밖을 누르면 메뉴만 닫는다
  wake();
  if (!(edge && hidden)) move();
};
$('more').onclick = () => { menu($('menu').hidden); wake(); };
$('see').onclick = () => { menu(false); wake(); see(); };
$('slow').onclick = () => { slow = !slow; $('slow').setAttribute('aria-pressed', slow); wake(); };
$('next').onclick = next;
$('prev').onclick = () => at > 0 && openCard(at - 1);
$('again').onclick = () => openCard(0);
$('home2').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); lock?.release?.(); show('home'); };
$('mute').onclick = () => { mute = !mute; if (mute) hush(); $('mute').setAttribute('aria-pressed', mute); wake(); };
$('hint').onclick = () => {
  const off = !$('say').hidden;
  $('say').hidden = off; $('hint').setAttribute('aria-pressed', off); wake();
};
document.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
  const row = { id: Date.now() + '-' + Math.random().toString(36).slice(2, 6), day: today(), word: cards[at].word, what: b.dataset.r };
  const ok = writeLog([...readLog(), row]);
  if (ok) { lastRecord = row.id; $('undo').hidden = false; }
  $('note').textContent = ok ? `기록했어요: ${row.word}, ${row.what}` : '이 휴대폰에 기록을 저장할 수 없어요.';
  $('note').hidden = false;
  setTimeout(() => { $('note').hidden = true; }, 1800);
  wake();
});
$('undo').onclick = () => {
  writeLog(readLog().filter(r => r.id !== lastRecord));
  lastRecord = null; $('undo').hidden = true; wake();
};
let wasQuiet = false;
$('card').addEventListener('pointerdown', () => { wasQuiet = $('card').classList.contains('quiet'); }, true);
$('card').addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) wake(); });
addEventListener('keydown', e => {
  if ($('card').hidden) return;
  if (e.key === 'ArrowRight') next();
  else if (e.key === 'ArrowLeft') $('prev').click();
  else if (e.key === ' ' && document.activeElement.tagName !== 'BUTTON') { e.preventDefault(); $('stage').click(); }
  else if (e.key.toLowerCase() === 'm') $('see').click();
});

$('go').disabled = true;
fetch('cards.json', { cache: 'no-cache' }).then(r => { if (!r.ok) throw 0; return r.json(); })
  .then(c => { cards = c; $('go').disabled = false; loadPlayer(); })
  .catch(() => { $('loadmsg').textContent = '카드를 불러오지 못했어요. 인터넷을 확인하고 새로고침해 주세요.'; });
