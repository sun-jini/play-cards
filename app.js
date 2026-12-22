const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const KEY = 'cards.log.v1';

let cards = [], at = 0, turn = 0, moving = [], runId = 0;
// 오늘 볼 묶음: 0은 몸풀기 다섯 장, 1~5는 몸풀기 한 장 + 새 낱말 세 장
let deck = [], pos = 0, pick = +(localStorage.getItem('wordcards-set') ?? 1);
let slow = false, lastRecord = null, mute = false;

/* ---------- 읽어주기: 아이 목소리(나라킷 Hye-kyo)로 만든 소리 파일 ----------
   voice/<카드 id>-word.mp3, -ask.mp3, -<움직임 이름>.mp3
   카드에 sound가 있으면 voice/<카드 id>-<sound>.mp3 = 진짜 소리(예: 개 짖는 소리) */
const sound = new Audio();
const VOICE_V = 4;   // 소리 파일을 바꾸면 올린다(휴대폰에 남은 예전 파일을 쓰지 않게)
let queue = [], pause = 0, current = null;
function textOf(c, n) {
  if (n === 'word') return c.word;
  if (n === 'ask') return c.ask;
  return c.moves.find(m => m.name === n)?.say || '';   // 진짜 소리(멍멍)는 글이 없다
}
function speak(...names) {
  hush();
  const c = cards[at];
  if (mute || !c.voice) return;
  // 숫자는 쉬는 시간(초)
  queue = names.map(n => typeof n === 'number' ? n : { src: `voice/${c.id}-${n}.mp3?v=${VOICE_V}`, text: textOf(c, n) });
  next1();
}
function next1() {
  const item = queue.shift();
  if (item === undefined) { current = null; return; }
  if (typeof item === 'number') { pause = setTimeout(next1, item * 1000); return; }
  current = item;
  sound.src = item.src;
  sound.play().catch(fallback);
}
// 소리 파일이 안 나오면 휴대폰 목소리로 대신 읽고 다음으로 넘어간다
function fallback() {
  const item = current; current = null;
  if (!item) return;
  if (item.text && 'speechSynthesis' in window) {
    const u = new SpeechSynthesisUtterance(item.text);
    u.lang = 'ko-KR'; u.rate = 0.9;
    u.onend = u.onerror = () => { pause = setTimeout(next1, 350); };
    speechSynthesis.speak(u);
  } else pause = setTimeout(next1, 350);
}
sound.onerror = fallback;
sound.onended = () => { current = null; pause = setTimeout(next1, typeof queue[0] === 'number' ? 0 : 350); };
function hush() { queue = []; current = null; clearTimeout(pause); sound.pause(); if ('speechSynthesis' in window) speechSynthesis.cancel(); }

/* ---------- 노래: 유튜브 공식 동요를 작은 창(200x200, 유튜브 최소 크기)으로 틀고 그림이 춤춘다 ---------- */
let dance = null, songTimer = null;
function singing() { return $('card').classList.contains('sing'); }
function startDance(bpm) {
  const who = $('stage').querySelector('.who');
  dance?.cancel();
  if (!who || calm) return;
  const up = 'translateY(-28px) rotate(0deg)';
  dance = who.animate([
    { transform: 'translateY(0) rotate(-3deg)' }, { transform: up },
    { transform: 'translateY(0) rotate(3deg)' }, { transform: up },
    { transform: 'translateY(0) rotate(-3deg)' }
  ], { duration: 60000 / bpm * 2, iterations: Infinity, easing: 'ease-in-out' });
}
function sing() {
  const s = cards[at].song;
  if (!s) return;
  if (singing()) return stopSong();
  loadPlayer(); hush(); stopVideo(); stopMoves();
  $('note').hidden = true;
  $('card').classList.add('sing'); $('sing').setAttribute('aria-pressed', true);
  const began = Date.now();
  let asked = false, danced = false;
  songTimer = setInterval(() => {
    if (!ready) { if (Date.now() - began > 12000) songFail(); return; }
    if (!asked) {
      asked = true;
      player.loadVideoById({ videoId: s.yt, startSeconds: s.start || 0 });
      player.setPlaybackRate(1);
      return;
    }
    const st = player.getPlayerState();
    if (st === YT.PlayerState.PLAYING && !danced) { danced = true; startDance(s.bpm); }
    if (st === YT.PlayerState.ENDED || (s.end && player.getCurrentTime() >= s.end)) stopSong();
    else if (!danced && Date.now() - began > 45000) songFail();   // 광고가 끝날 시간을 준다
  }, 100);
}
function songFail() {
  stopSong();
  $('note').textContent = '노래를 불러오지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.'; $('note').hidden = false;
}
function stopSong() {
  clearInterval(songTimer); songTimer = null;
  dance?.cancel(); dance = null;
  if (!singing()) return;
  if (ready) player.pauseVideo();
  $('card').classList.remove('sing'); $('sing').setAttribute('aria-pressed', false);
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
  if (id !== 'card') { stopVideo(); stopMoves(); hush(); stopSong(); }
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

function openCard(p) {
  pos = p; at = deck[p]; turn = 0; lastRecord = null;
  stopVideo(); stopMoves(); stopSong();
  const c = cards[at];
  $('sing').hidden = !c.song;
  $('stage').innerHTML = SCENES[c.scene].svg;   // 우리가 만든 그림만 들어간다
  $('stage').setAttribute('aria-label', `${c.word} 그림 움직이기`);
  $('word').textContent = c.word;
  $('also').textContent = c.also || '';
  $('also').classList.toggle('tap', !!c.sound);
  $('say').textContent = c.ask;
  $('prev').disabled = pos === 0;
  $('undo').hidden = true;
  $('note').hidden = true;
  $('see').hidden = $('slow').hidden = !c.video;
  menu(false); show('card'); wake();
  // 낱말을 세 번 들려주고, 진짜 소리(멍멍)를 들려준 뒤 묻는다
  // (낱말 → 진짜 소리 멍멍)을 1.5초씩 쉬며 세 번, 그다음 옆 문장
  const one = c.sound ? ['word', c.sound, 1.5] : ['word', 1.5];
  speak(...one, ...one, ...one, 'ask');
}

/* ---------- 그림 움직이기 ---------- */
function stopMoves() { runId++; moving.forEach(m => m.cancel()); moving = []; }

function move() {
  if (moving.length || singing()) return;   // 노래하는 동안에는 춤만 춘다                 // 움직이는 동안에는 다시 시작하지 않는다
  stopVideo();
  const c = cards[at], m = c.moves[turn % c.moves.length];
  turn++;
  speak(m.name);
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
  loadPlayer(); stopMoves(); stopVideo(); hush(); stopSong();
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
  deck = buildDeck();
  openCard(0);
  try { await document.documentElement.requestFullscreen(); await screen.orientation.lock('landscape'); } catch {}
  keepAwake();
}
let lock = null;
async function keepAwake() { try { lock = await navigator.wakeLock.request('screen'); } catch {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('card').hidden) keepAwake(); });

function next() {
  if (pos + 1 < deck.length) return openCard(pos + 1);
  $('play').textContent = deck.slice(pick ? 1 : 0).map(i => cards[i].play).join('\n');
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
$('sing').onclick = () => { menu(false); wake(); sing(); };
$('see').onclick = () => { menu(false); wake(); see(); };
$('slow').onclick = () => { slow = !slow; $('slow').setAttribute('aria-pressed', slow); wake(); };
$('next').onclick = next;
$('prev').onclick = () => pos > 0 && openCard(pos - 1);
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
  .then(c => { cards = c; $('go').disabled = false; drawSets(); loadPlayer(); })
  .catch(() => { $('loadmsg').textContent = '카드를 불러오지 못했어요. 인터넷을 확인하고 새로고침해 주세요.'; });

/* ---------- 흉내말(멍멍)을 누르면 진짜 소리 ---------- */
$('also').addEventListener('click', e => { e.stopPropagation(); const c = cards[at]; if (c.sound) speak(c.sound); wake(); });

/* ---------- 옆 문장을 누르면 다시 읽어 준다 ---------- */
$('say').addEventListener('click', e => { e.stopPropagation(); speak(turn ? cards[at].moves[(turn - 1) % cards[at].moves.length].name : 'ask'); wake(); });

/* ---------- 확인용: 주소에 debug가 있으면 읽어주기 기록을 화면에 띄운다 ---------- */
if (/debug/.test(location.search)) {
  const box = document.createElement('pre');
  box.style.cssText = 'position:fixed;left:4px;top:4px;z-index:99;margin:0;padding:6px;max-width:60vw;max-height:70vh;overflow:auto;font:12px/1.3 monospace;background:rgba(0,0,0,.75);color:#fff;pointer-events:none;white-space:pre-wrap';
  document.body.append(box);
  const t0 = performance.now();
  const log = m => { box.textContent += ((performance.now() - t0) / 1000).toFixed(1) + ' ' + m + '\n'; box.scrollTop = 1e9; };
  const name = () => (sound.src.split('/').pop() || '').replace(/\?.*/, '');
  ['play', 'playing', 'ended', 'pause', 'error', 'stalled', 'waiting'].forEach(ev => sound.addEventListener(ev, () => log(ev + ' ' + name() + (ev === 'error' ? ' code' + sound.error?.code : ''))));
  const _play = sound.play.bind(sound);
  sound.play = () => _play().catch(e => { log('play 거절: ' + e.name); throw e; });
  const _hush = hush;
  hush = () => { log('멈춤 ← ' + ((new Error().stack || '').split('\n')[2] || '').trim().slice(0, 40)); _hush(); };
  const _next = next1;
  next1 = () => { log('다음: ' + (typeof queue[0] === 'number' ? queue[0] + '초 쉼' : queue[0] ? queue[0].src.split('/').pop() : '끝')); _next(); };
  document.addEventListener('visibilitychange', () => log('화면 ' + (document.hidden ? '숨김' : '보임')));
  addEventListener('error', e => log('오류: ' + e.message));
}
/* ---------- 오늘 볼 묶음 고르기 (시작 화면) ---------- */
function buildDeck() {
  const idx = set => cards.map((c, i) => c.set === set ? i : -1).filter(i => i >= 0);
  const warm = idx(0);
  if (!pick) return warm;
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  return [warm[day % warm.length], ...idx(pick)];   // 몸풀기는 날마다 돌아가며 한 장
}
function drawSets() {
  const box = $('sets'); box.textContent = '';
  const names = [0, 1, 2, 3, 4, 5].map(s => s ? cards.filter(c => c.set === s).map(c => c.word).join(', ') : '몸풀기 다섯 장');
  names.forEach((name, s) => {
    if (!name) return;
    const b = document.createElement('button');
    b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', s === pick);
    b.textContent = name;
    b.onclick = () => { pick = s; localStorage.setItem('wordcards-set', s); drawSets(); };
    box.append(b);
  });
}
