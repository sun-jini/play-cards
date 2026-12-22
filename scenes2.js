// 나머지 19장 그림과 움직임. 장면 이름은 카드 id와 같다.
// 움직이는 부분은 transform 속성이 없는 <g>에 두고, 기준점은 fill-box(제 몸 크기) 기준으로 잡는다.
(() => {
const SKIN = '#ffd6b0', HAIR = '#4a2c1d', INK = '#33201a', W = 'stroke="#fff" stroke-width="10" stroke-linejoin="round"';
const T = (id, origin, inner, extra = '') => `<g id="${id}" style="transform-box:fill-box;transform-origin:${origin}" ${extra}>${inner}</g>`;
const P = (x, y, s, inner) => `<g transform="translate(${x} ${y}) scale(${s})">${inner}</g>`;
const svg = inner => `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${inner}</svg>`;
const land = (sky, far, near, extra = '') => `<rect width="1600" height="900" fill="${sky}"/>${extra}
  <path d="M0 600 Q420 555 820 600 T1600 590 V900 H0Z" fill="${far}"/>
  <path d="M0 740 Q500 690 980 745 T1600 730 V900 H0Z" fill="${near}"/>`;
const room = (wall, floor) => `<rect width="1600" height="900" fill="${wall}"/><rect y="640" width="1600" height="260" fill="${floor}"/>
  <path d="M0 640H1600" stroke="#fff" stroke-width="8" opacity=".6"/>`;
const sun = (x = 1330, y = 150) => `<circle cx="${x}" cy="${y}" r="88" fill="#fff"/>`;
const shadow = (cx, cy, rx) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${Math.round(rx * .12)}" fill="#000" opacity=".15"/>`;
const sparkle = (x, y, s = 1, c = '#fff') => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -40 Q6 -6 40 0 Q6 6 0 40 Q-6 6 -40 0 Q-6 -6 0 -40Z" fill="${c}"/>`;
const heart = (x, y, s = 1) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30Z" fill="#ff5d7a"/>`;

// 아기: 발밑 가운데가 (0,0), 키 약 490
function baby(p, shirt = '#4a90e2') {
  return T(p, '50% 100%', `
    ${T(p + 'LegL', '50% 0%', `<rect x="-52" y="-125" width="44" height="125" rx="22" fill="#30508f"/>`)}
    ${T(p + 'LegR', '50% 0%', `<rect x="8" y="-125" width="44" height="125" rx="22" fill="#30508f"/>`)}
    ${T(p + 'ArmL', '50% 8%', `<rect x="-120" y="-262" width="42" height="132" rx="21" fill="${shirt}"/><circle cx="-99" cy="-132" r="25" fill="${SKIN}"/>`)}
    ${T(p + 'ArmR', '50% 8%', `<rect x="78" y="-262" width="42" height="132" rx="21" fill="${shirt}"/><circle cx="99" cy="-132" r="25" fill="${SKIN}"/>`)}
    <path d="M-88 -110 Q-96 -272 0 -274 Q96 -272 88 -110Z" fill="${shirt}" stroke="#fff" stroke-width="8"/>
    ${T(p + 'Head', '50% 95%', `
      <circle cx="0" cy="-372" r="112" fill="${SKIN}" stroke="#fff" stroke-width="8"/>
      <path d="M-104 -398 Q-92 -498 0 -490 Q76 -492 100 -416 Q44 -456 -18 -440 Q-62 -470 -104 -398Z" fill="${HAIR}"/>
      <circle cx="-40" cy="-374" r="13" fill="${INK}"/><circle cx="40" cy="-374" r="13" fill="${INK}"/>
      <circle cx="-74" cy="-336" r="18" fill="#ff9d8a" opacity=".6"/><circle cx="74" cy="-336" r="18" fill="#ff9d8a" opacity=".6"/>
      ${T(p + 'Mouth', '50% 50%', `<path d="M-28 -320 Q0 -292 28 -320" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`)}
      ${T(p + 'Sad', '50% 50%', `<path d="M-26 -302 Q0 -326 26 -302" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`, 'opacity="0"')}
    `)}`);
}
// 작은 강아지(와 카드): 발밑 가운데 (0,0)
function puppy(p) {
  return T(p, '50% 100%', `
    ${T(p + 'Tail', '0% 100%', `<path d="M120 -150 Q170 -200 160 -250" fill="none" stroke="#a85a24" stroke-width="26" stroke-linecap="round"/>`)}
    ${T(p + 'L1', '50% 0%', `<rect x="-95" y="-90" width="40" height="90" rx="18" fill="#a85a24"/>`)}
    ${T(p + 'L2', '50% 0%', `<rect x="60" y="-90" width="40" height="90" rx="18" fill="#a85a24"/>`)}
    <ellipse cx="0" cy="-130" rx="140" ry="75" fill="#c97434" ${W}/>
    ${T(p + 'L3', '50% 0%', `<rect x="-55" y="-90" width="40" height="90" rx="18" fill="#c97434"/>`)}
    ${T(p + 'L4', '50% 0%', `<rect x="95" y="-90" width="40" height="90" rx="18" fill="#c97434"/>`)}
    <circle cx="-130" cy="-210" r="82" fill="#c97434" ${W}/>
    <path d="M-195 -255 Q-240 -200 -205 -150 Q-180 -175 -180 -230Z" fill="#7d3f17"/>
    <path d="M-70 -260 Q-30 -205 -60 -155 Q-85 -180 -82 -235Z" fill="#7d3f17"/>
    <ellipse cx="-150" cy="-180" rx="42" ry="30" fill="#fff"/><ellipse cx="-160" cy="-192" rx="16" ry="12" fill="${INK}"/>
    <circle cx="-150" cy="-232" r="11" fill="${INK}"/><circle cx="-100" cy="-232" r="11" fill="${INK}"/>`);
}
function car(p, x, y, body = '#e2452f') {   // 옆에서 본 작은 차, 바퀴 아래가 y
  return T(p, '50% 50%', `
    <path d="M${x - 190} ${y - 60} V${y - 120} Q${x - 190} ${y - 150} ${x - 150} ${y - 150} H${x - 90} L${x - 40} ${y - 220} H${x + 80} Q${x + 110} ${y - 220} ${x + 130} ${y - 160} L${x + 150} ${y - 150} Q${x + 200} ${y - 145} ${x + 200} ${y - 100} V${y - 60}Z" fill="${body}" ${W}/>
    <path d="M${x - 30} ${y - 200} H${x + 25} V${y - 150} H${x - 75}Z" fill="#cdeeff"/><path d="M${x + 40} ${y - 200} H${x + 80} Q${x + 100} ${y - 200} ${x + 112} ${y - 150} H${x + 40}Z" fill="#cdeeff"/>
    ${T(p + 'W1', '50% 50%', `<circle cx="${x - 110}" cy="${y - 50}" r="50" fill="${INK}"/><circle cx="${x - 110}" cy="${y - 50}" r="20" fill="#ddd"/><path d="M${x - 110} ${y - 95}V${y - 5}" stroke="#ddd" stroke-width="10"/>`)}
    ${T(p + 'W2', '50% 50%', `<circle cx="${x + 120}" cy="${y - 50}" r="50" fill="${INK}"/><circle cx="${x + 120}" cy="${y - 50}" r="20" fill="#ddd"/><path d="M${x + 120} ${y - 95}V${y - 5}" stroke="#ddd" stroke-width="10"/>`)}`);
}
const spin = (a, $, ids, ms = 2600) => ids.map(id => a($(id), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(360deg)' }], { duration: 500, iterations: Math.round(ms / 500) }));
const walkLegs = (a, $, l, r, ms = 2600, deg = 22) => [
  a($(l), [{ transform: `rotate(${deg}deg)` }, { transform: `rotate(${-deg}deg)` }], { duration: 260, iterations: Math.round(ms / 260), direction: 'alternate' }),
  a($(r), [{ transform: `rotate(${-deg}deg)` }, { transform: `rotate(${deg}deg)` }], { duration: 260, iterations: Math.round(ms / 260), direction: 'alternate' })];
const pop = (a, el, delay = 0, ms = 2400) => a(el, [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1.1)', offset: .25 }, { opacity: 1, transform: 'scale(1)', offset: .8 }, { opacity: 0, transform: 'scale(1)' }], { duration: ms, delay, fill: 'backwards' });
const bob = (a, el, n = 4, h = 30, ms = 400) => a(el, [{ transform: 'none' }, { transform: `translateY(${-h}px)` }, { transform: 'none' }], { duration: ms, iterations: n });

Object.assign(SCENES, {
  /* ---------- 고양이 ---------- */
  goyangi: {
    svg: svg(`${land('#bfe3ff', '#8fcf6a', '#5daa47', sun())}
  <g class="who">${T('cat', '50% 100%', `${shadow(800, 712, 220)}
    ${T('catTail', '0% 100%', `<path d="M975 560 Q1070 520 1060 420 Q1055 370 1090 350" fill="none" stroke="#e08a3c" stroke-width="34" stroke-linecap="round"/>`)}
    ${T('catB1', '50% 0%', `<rect x="880" y="600" width="50" height="105" rx="24" fill="#e08a3c"/>`)}
    ${T('catF1', '50% 0%', `<rect x="640" y="600" width="50" height="105" rx="24" fill="#e08a3c"/>`)}
    ${T('catBody', '50% 100%', `<ellipse cx="800" cy="560" rx="200" ry="100" fill="#f4a259" ${W}/>
      <path d="M800 470 q15 40 0 80 M860 475 q15 40 0 75 M740 475 q15 40 0 75" stroke="#e08a3c" stroke-width="14" fill="none" stroke-linecap="round"/>`)}
    ${T('catB2', '50% 0%', `<rect x="930" y="610" width="50" height="100" rx="24" fill="#f4a259"/>`)}
    ${T('catF2', '50% 0%', `<rect x="690" y="610" width="50" height="100" rx="24" fill="#f4a259"/>`)}
    ${T('catHead', '70% 90%', `
      <path d="M520 360 L540 250 L610 320Z M690 320 L750 250 L760 360Z" fill="#f4a259" ${W}/>
      <circle cx="640" cy="420" r="120" fill="#f4a259" ${W}/>
      <path d="M548 290 L560 330 L590 315Z M740 290 L728 330 L700 315Z" fill="#ffb8a8"/>
      <ellipse cx="595" cy="410" rx="14" ry="20" fill="${INK}"/><ellipse cx="685" cy="410" rx="14" ry="20" fill="${INK}"/>
      <path d="M628 448 h24 l-12 14z" fill="#ff7d8e"/>
      <path d="M640 462 q-14 18 -30 8 M640 462 q14 18 30 8" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M560 455 h-70 M560 470 l-65 18 M720 455 h70 M720 470 l65 18" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`)}`)}</g>`),
    moves: {
      stretch($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [
          a($('catF1'), [{ transform: 'none' }, { transform: 'rotate(55deg)', offset: .35 }, { transform: 'rotate(55deg)', offset: .75 }, { transform: 'none' }], o),
          a($('catF2'), [{ transform: 'none' }, { transform: 'rotate(55deg)', offset: .35 }, { transform: 'rotate(55deg)', offset: .75 }, { transform: 'none' }], o),
          a($('catBody'), [{ transform: 'none' }, { transform: 'rotate(-7deg) scaleX(1.08)', offset: .35 }, { transform: 'rotate(-7deg) scaleX(1.08)', offset: .75 }, { transform: 'none' }], o),
          a($('catHead'), [{ transform: 'none' }, { transform: 'translate(-40px,110px) rotate(-8deg)', offset: .35 }, { transform: 'translate(-40px,110px) rotate(-8deg)', offset: .75 }, { transform: 'none' }], o),
          a($('catTail'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-25deg)' }], { duration: 500, iterations: 6, direction: 'alternate' })];
      },
      walk($, a) {
        return [
          a($('cat'), [{ transform: 'translateX(-1100px)' }, { transform: 'none' }], { duration: 3000, easing: 'ease-out' }),
          ...walkLegs(a, $, 'catF1', 'catF2', 3000, 18), ...walkLegs(a, $, 'catB2', 'catB1', 3000, 18),
          bob(a, $('catBody'), 7, 10, 430),
          a($('catTail'), [{ transform: 'rotate(0deg)' }, { transform: 'rotate(-18deg)' }], { duration: 430, iterations: 7, direction: 'alternate' })];
      }
    }
  },

  /* ---------- 벌 ---------- */
  beol: {
    svg: svg(`${land('#cdeaff', '#9ad36f', '#62b04a', sun(240, 140))}
  ${T('flower', '50% 100%', `<path d="M1150 720 Q1140 600 1150 500" stroke="#3f8f3a" stroke-width="22" fill="none"/>
    <path d="M1150 640 Q1080 600 1060 560 Q1120 560 1150 620Z" fill="#4fae48"/>
    <g fill="#ff7fa8" ${W}>${[0, 60, 120, 180, 240, 300].map(r => `<ellipse cx="1150" cy="400" rx="48" ry="80" transform="rotate(${r} 1150 480)"/>`).join('')}</g>
    <circle cx="1150" cy="480" r="58" fill="#ffd23f" ${W}/>`)}
  <g class="who">${T('bee', '50% 50%', `
    ${T('beeWings', '50% 100%', `<ellipse cx="560" cy="270" rx="60" ry="95" fill="#e9f7ff" opacity=".95" transform="rotate(-20 560 300)" ${W}/><ellipse cx="660" cy="270" rx="60" ry="95" fill="#e9f7ff" opacity=".95" transform="rotate(20 660 300)" ${W}/>`)}
    <path d="M760 380 l50 12 -50 14z" fill="${INK}"/>
    <ellipse cx="610" cy="390" rx="160" ry="105" fill="#ffcc1f" ${W}/>
    <path d="M590 292 q-30 98 0 196 M680 300 q-30 90 0 180" stroke="${INK}" stroke-width="34" fill="none"/>
    <circle cx="500" cy="370" r="16" fill="${INK}"/><path d="M478 420 q25 20 50 0" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <path d="M490 300 q-20 -60 -60 -70 M530 295 q0 -60 30 -80" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <circle cx="430" cy="230" r="13" fill="${INK}"/><circle cx="560" cy="215" r="13" fill="${INK}"/>`)}
  ${T('buzzLines', '50% 50%', `<path d="M380 360 h-80 M390 410 h-110 M380 460 h-80" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`, 'opacity="0"')}</g>`),
    moves: {
      fly($, a) {
        return [
          a($('bee'), [{ transform: 'none' }, { transform: 'translate(300px,-120px) rotate(8deg)' }, { transform: 'translate(560px,60px) rotate(-6deg)' },
            { transform: 'translate(220px,170px) rotate(6deg)' }, { transform: 'none' }], { duration: 3400, easing: 'ease-in-out' }),
          a($('beeWings'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.35)' }], { duration: 70, iterations: 48, direction: 'alternate' }),
          a($('buzzLines'), [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .9 }, { opacity: 0 }], { duration: 3400 })];
      },
      sit($, a) {
        const o = { duration: 3600, easing: 'ease-in-out' };
        return [
          a($('bee'), [{ transform: 'none' }, { transform: 'translate(560px,40px) scale(.8) rotate(12deg)', offset: .4 }, { transform: 'translate(560px,40px) scale(.8) rotate(12deg)', offset: .8 }, { transform: 'none' }], o),
          a($('beeWings'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(.35)' }], { duration: 70, iterations: 20, direction: 'alternate' }),
          a($('flower'), [{ transform: 'none' }, { transform: 'none', offset: .38 }, { transform: 'rotate(5deg)', offset: .45 }, { transform: 'rotate(-3deg)', offset: .55 }, { transform: 'none', offset: .65 }, { transform: 'none' }], o)];
      }
    }
  },

  /* ---------- 줘 ---------- */
  jwo: {
    svg: svg(`${room('#ffe9b8', '#e8b97a')}
  <g class="who">
  ${T('hand', '100% 50%', `<rect x="1180" y="470" width="480" height="110" rx="50" fill="${SKIN}" ${W}/>
    <ellipse cx="1170" cy="520" rx="100" ry="70" fill="${SKIN}" ${W}/>
    ${T('fingers', '100% 100%', `<g fill="${SKIN}" stroke="#fff" stroke-width="8">
      <rect x="1040" y="455" width="110" height="38" rx="19"/><rect x="1030" y="497" width="120" height="38" rx="19"/><rect x="1045" y="539" width="105" height="36" rx="18"/></g>`)}
    <rect x="1130" y="420" width="38" height="90" rx="19" fill="${SKIN}" stroke="#fff" stroke-width="8" transform="rotate(-25 1150 470)"/>`)}
  ${T('ball', '50% 50%', `<circle cx="480" cy="560" r="80" fill="#e2452f" ${W}/><path d="M410 520 q70 40 140 0 M420 610 q60 -30 120 0" stroke="#fff" stroke-width="12" fill="none"/>`)}
  ${T('cup', '50% 50%', `<path d="M250 480 h140 l-18 160 h-104z" fill="#3f88e0" ${W}/><path d="M388 510 q55 10 40 60 q-10 30 -45 30" stroke="#3f88e0" stroke-width="18" fill="none"/>`)}
  </g>`),
    moves: {
      ball($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [a($('ball'), [{ transform: 'none' }, { transform: 'translate(330px,-220px) rotate(200deg)', offset: .3 }, { transform: 'translate(600px,-60px) rotate(360deg)', offset: .5 },
          { transform: 'translate(600px,-60px) rotate(360deg)', offset: .9, opacity: 1 }, { transform: 'translate(600px,-60px)', opacity: 0, offset: .97 }, { transform: 'none', opacity: 0 }], o),
          a($('fingers'), [{ transform: 'none' }, { transform: 'none', offset: .48 }, { transform: 'scaleX(.8)', offset: .56 }, { transform: 'scaleX(.8)', offset: .9 }, { transform: 'none' }], o)];
      },
      cup($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [a($('cup'), [{ transform: 'none' }, { transform: 'translate(400px,-160px) rotate(10deg)', offset: .3 }, { transform: 'translate(790px,-60px)', offset: .5 },
          { transform: 'translate(790px,-60px)', offset: .9, opacity: 1 }, { transform: 'translate(790px,-60px)', opacity: 0, offset: .97 }, { transform: 'none', opacity: 0 }], o),
          a($('fingers'), [{ transform: 'none' }, { transform: 'none', offset: .48 }, { transform: 'scaleX(.8)', offset: .56 }, { transform: 'scaleX(.8)', offset: .9 }, { transform: 'none' }], o)];
      }
    }
  },

  /* ---------- 가 ---------- */
  ga: {
    svg: svg(`${land('#bfe3ff', '#9ad36f', '#62b04a', sun())}
  <path d="M640 600 L960 600 L1350 900 H250Z" fill="#c9c2b8"/><path d="M800 610 V650 M800 700 V760 M800 810 V890" stroke="#fff" stroke-width="16"/>
  ${car('carGo', 1260, 700, '#2f7be0')}
  <g class="who">${P(560, 820, .75, baby('kid', '#ff8a3d'))}</g>`),
    moves: {
      walk($, a) {
        const o = { duration: 3600, easing: 'ease-in-out' };
        return [
          a($('kid'), [{ transform: 'none' }, { transform: 'translate(170px,-180px) scale(.45)', offset: .8 }, { transform: 'translate(170px,-180px) scale(.45)', offset: .95, opacity: 1 }, { transform: 'none', opacity: 0 }], o),
          ...walkLegs(a, $, 'kidLegL', 'kidLegR', 2900),
          a($('kidArmR'), [{ transform: 'rotate(-150deg)' }, { transform: 'rotate(-120deg)' }], { duration: 300, iterations: 12, direction: 'alternate' })];
      },
      car($, a) {
        return [
          a($('carGo'), [{ transform: 'none' }, { transform: 'translateX(700px)', offset: .7, opacity: 1 }, { transform: 'translateX(700px)', offset: .9, opacity: 0 }, { transform: 'none', opacity: 0 }], { duration: 3000, easing: 'ease-in' }),
          ...spin(a, $, ['carGoW1', 'carGoW2'], 2200)];
      }
    }
  },

  /* ---------- 물 ---------- */
  mul: {
    svg: svg(`${room('#d8f1ff', '#b98a5a')}
  <rect x="200" y="640" width="1200" height="40" rx="12" fill="#8a5a33"/>
  <g class="who">
  ${T('glass', '50% 100%', `${T('level', '50% 100%', `<rect x="745" y="470" width="150" height="160" fill="#58b4ff"/>`)}
    <path d="M730 420 h180 l-18 220 h-144z" fill="#e9f7ff" opacity=".35" stroke="#fff" stroke-width="10"/>`)}
  ${T('stream', '50% 0%', `<rect x="760" y="250" width="26" height="230" rx="13" fill="#58b4ff"/>`, 'opacity="0"')}
  ${T('jug', '100% 100%', `<path d="M480 300 h170 l40 -40 v60 l-30 30 v250 h-180z" fill="#ff9f43" ${W}/><path d="M480 360 q-80 20 -60 110 q10 50 60 60" stroke="#ff9f43" stroke-width="26" fill="none"/>`)}
  ${T('bottle', '50% 100%', `<rect x="1120" y="380" width="120" height="260" rx="40" fill="#9fdcff" ${W}/><rect x="1150" y="320" width="60" height="70" rx="12" fill="#3f88e0"/>`)}
  ${T('drops', '50% 0%', `<g fill="#58b4ff"><circle cx="1180" cy="300" r="14"/><circle cx="1150" cy="250" r="10"/><circle cx="1210" cy="230" r="12"/></g>`, 'opacity="0"')}
  </g>`),
    moves: {
      pour($, a) {
        const o = { duration: 3400, easing: 'ease-in-out' };
        return [
          a($('jug'), [{ transform: 'none' }, { transform: 'translate(20px,-70px) rotate(38deg)', offset: .25 }, { transform: 'translate(20px,-70px) rotate(38deg)', offset: .8 }, { transform: 'none' }], o),
          a($('stream'), [{ opacity: 0 }, { opacity: 0, offset: .25 }, { opacity: 1, offset: .32 }, { opacity: 1, offset: .75 }, { opacity: 0, offset: .8 }, { opacity: 0 }], o),
          a($('level'), [{ transform: 'scaleY(.3)' }, { transform: 'scaleY(.3)', offset: .3 }, { transform: 'scaleY(1)', offset: .78 }, { transform: 'scaleY(1)' }], o)];
      },
      bottle($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('bottle'), [{ transform: 'none' }, { transform: 'translate(-230px,-300px) rotate(-115deg)', offset: .3 }, { transform: 'translate(-230px,-300px) rotate(-115deg)', offset: .75 }, { transform: 'none' }], o),
          a($('drops'), [{ opacity: 0, transform: 'translate(-370px,0px)' }, { opacity: 0, transform: 'translate(-370px,0px)', offset: .3 }, { opacity: 1, transform: 'translate(-370px,60px)', offset: .4 },
            { opacity: 1, transform: 'translate(-370px,200px)', offset: .65 }, { opacity: 0, transform: 'translate(-370px,230px)', offset: .72 }, { opacity: 0 }], o),
          a($('level'), [{ transform: 'scaleY(.3)' }, { transform: 'scaleY(.3)', offset: .4 }, { transform: 'scaleY(.8)', offset: .75 }, { transform: 'scaleY(.8)' }], o)];
      }
    }
  },

  /* ---------- 밥 ---------- */
  bap: {
    svg: svg(`${room('#fff1d6', '#c98f5a')}
  <rect x="200" y="640" width="1200" height="40" rx="12" fill="#8a5a33"/>
  <g class="who">
  ${T('steam', '50% 100%', `<path d="M720 330 q-30 -40 0 -80 q30 -40 0 -80 M800 320 q-30 -40 0 -80 q30 -40 0 -80 M880 330 q-30 -40 0 -80 q30 -40 0 -80" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round"/>`, 'opacity=".5"')}
  <path d="M600 420 q200 -90 400 0z" fill="#fffaf0" ${W}/><g fill="#f1eadc"><circle cx="700" cy="400" r="10"/><circle cx="780" cy="380" r="10"/><circle cx="860" cy="395" r="10"/><circle cx="930" cy="410" r="9"/></g>
  <path d="M580 420 h440 q-20 220 -220 220 q-200 0 -220 -220z" fill="#e2452f" ${W}/><path d="M640 480 h320" stroke="#fff" stroke-width="10" opacity=".6"/>
  ${T('spoon', '90% 90%', `<path d="M1300 640 L1080 400" stroke="#c8c8d0" stroke-width="22" stroke-linecap="round"/><ellipse cx="1060" cy="380" rx="55" ry="38" fill="#dcdce4" transform="rotate(45 1060 380)" stroke="#fff" stroke-width="8"/>
    ${T('lump', '50% 50%', `<ellipse cx="1055" cy="370" rx="42" ry="28" fill="#fffaf0" transform="rotate(45 1055 370)"/>`, 'opacity="0"')}`)}
  </g>`),
    moves: {
      scoop($, a) {
        const o = { duration: 3400, easing: 'ease-in-out' };
        return [
          a($('spoon'), [{ transform: 'none' }, { transform: 'translate(-180px,40px) rotate(-20deg)', offset: .35 }, { transform: 'translate(-180px,40px) rotate(-20deg)', offset: .45 }, { transform: 'translate(-60px,-120px)', offset: .7 }, { transform: 'translate(-60px,-120px)', offset: .9 }, { transform: 'none' }], o),
          a($('lump'), [{ opacity: 0 }, { opacity: 0, offset: .44 }, { opacity: 1, offset: .46 }, { opacity: 1, offset: .9 }, { opacity: 0 }], o)];
      },
      steam($, a) {
        return [a($('steam'), [{ opacity: .2, transform: 'translateY(40px) scaleY(.7)' }, { opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(-90px) scaleY(1.2)' }], { duration: 1100, iterations: 3 })];
      }
    }
  },

  /* ---------- 먹어 ---------- */
  meogeo: {
    svg: svg(`${land('#ffe3ef', '#9ad36f', '#62b04a', sun(1400, 130))}
  <g class="who">${P(520, 800, .8, baby('eater', '#ffb02e'))}
  ${T('apple', '50% 50%', `<circle cx="660" cy="560" r="62" fill="#e2452f" ${W}/><path d="M660 500 q5 -30 25 -40" stroke="#6b3e1d" stroke-width="10" fill="none"/><ellipse cx="690" cy="480" rx="22" ry="12" fill="#4fae48"/>`)}
  ${T('rabbit', '50% 100%', `<ellipse cx="1180" cy="620" rx="120" ry="95" fill="#fff" stroke="#e7dcd2" stroke-width="8"/>
    ${T('rabbitHead', '50% 100%', `<ellipse cx="1130" cy="330" rx="34" ry="105" fill="#fff" stroke="#e7dcd2" stroke-width="8"/><ellipse cx="1210" cy="330" rx="34" ry="105" fill="#fff" stroke="#e7dcd2" stroke-width="8"/>
      <ellipse cx="1130" cy="335" rx="14" ry="70" fill="#ffc2d1"/><ellipse cx="1210" cy="335" rx="14" ry="70" fill="#ffc2d1"/>
      <circle cx="1170" cy="480" r="95" fill="#fff" stroke="#e7dcd2" stroke-width="8"/><circle cx="1135" cy="465" r="12" fill="${INK}"/><circle cx="1205" cy="465" r="12" fill="${INK}"/>
      <path d="M1160 500 h20 l-10 10z" fill="#ff7d8e"/>`)}`)}
  ${T('carrot', '50% 50%', `<path d="M1010 600 l120 -30 l-110 -40z" fill="#ff8a1f" ${W}/><path d="M1000 565 l-40 -25 M1000 565 l-45 5" stroke="#4fae48" stroke-width="12" stroke-linecap="round"/>`)}
  </g>`),
    moves: {
      apple($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('apple'), [{ transform: 'none' }, { transform: 'translate(-110px,-10px)', offset: .3 }, { transform: 'translate(-110px,-10px)', offset: .8 }, { transform: 'none' }], o),
          a($('eaterArmR'), [{ transform: 'none' }, { transform: 'rotate(-150deg)', offset: .3 }, { transform: 'rotate(-150deg)', offset: .8 }, { transform: 'none' }], o),
          a($('eaterMouth'), [{ transform: 'none' }, { transform: 'scale(1.5,2.2)' }, { transform: 'none' }], { duration: 400, delay: 1000, iterations: 4 })];
      },
      rabbit($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('carrot'), [{ transform: 'none' }, { transform: 'translate(90px,-90px) rotate(-15deg)', offset: .3 }, { transform: 'translate(90px,-90px) rotate(-15deg) scaleX(.6)', offset: .85 }, { transform: 'none' }], o),
          a($('rabbitHead'), [{ transform: 'none' }, { transform: 'translateY(12px) rotate(-4deg)' }, { transform: 'none' }], { duration: 300, delay: 900, iterations: 6 })];
      }
    }
  },

  /* ---------- 있어 ---------- */
  isseo: {
    svg: svg(`${room('#e6e0ff', '#a9a0d8')}
  <g class="who">
  <circle cx="480" cy="580" r="72" fill="#e2452f" ${W}/><path d="M415 545 q65 40 130 0" stroke="#fff" stroke-width="12" fill="none"/>
  ${T('blanket', '50% 100%', `<path d="M260 660 Q270 470 480 450 Q690 470 700 660 Q640 630 590 665 Q530 630 480 665 Q420 630 370 665 Q310 630 260 660Z" fill="#ffd23f" ${W}/>
    <g fill="#ff9f43"><circle cx="400" cy="540" r="16"/><circle cx="500" cy="500" r="16"/><circle cx="590" cy="560" r="16"/><circle cx="470" cy="600" r="16"/></g>`)}
  ${T('bear', '50% 50%', `<circle cx="1050" cy="625" r="30" fill="#a0612b"/><circle cx="1170" cy="625" r="30" fill="#a0612b"/><circle cx="1110" cy="680" r="75" fill="#c27a3e" ${W}/>
    <ellipse cx="1110" cy="702" rx="32" ry="23" fill="#f2d2a9"/><circle cx="1110" cy="693" r="8" fill="${INK}"/><circle cx="1083" cy="665" r="8" fill="${INK}"/><circle cx="1137" cy="665" r="8" fill="${INK}"/>`)}
  <rect x="930" y="560" width="360" height="200" rx="14" fill="#c98f5a" ${W}/><path d="M930 600 h360" stroke="#a46d3c" stroke-width="10"/>
  ${T('lid', '0% 100%', `<rect x="910" y="530" width="400" height="50" rx="12" fill="#b07a47" ${W}/>`)}
  </g>`),
    moves: {
      blanket($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [a($('blanket'), [{ transform: 'none' }, { transform: 'translate(-60px,-240px) rotate(-14deg)', offset: .3 }, { transform: 'translate(-60px,-240px) rotate(-14deg)', offset: .8 }, { transform: 'none' }], o)];
      },
      box($, a) {
        const o = { duration: 3400, easing: 'ease-in-out' };
        return [
          a($('lid'), [{ transform: 'none' }, { transform: 'rotate(-75deg)', offset: .25 }, { transform: 'rotate(-75deg)', offset: .82 }, { transform: 'none' }], o),
          a($('bear'), [{ transform: 'none' }, { transform: 'none', offset: .25 }, { transform: 'translateY(-170px)', offset: .4 }, { transform: 'translateY(-150px) rotate(6deg)', offset: .55 }, { transform: 'translateY(-150px) rotate(-6deg)', offset: .7 }, { transform: 'none', offset: .82 }, { transform: 'none' }], o)];
      }
    }
  },

  /* ---------- 없어 ---------- */
  eopseo: {
    svg: svg(`${room('#e3f6e8', '#9fcfa8')}
  ${T('bowl', '50% 100%', `<path d="M260 520 h300 q-10 150 -150 150 q-140 0 -150 -150z" fill="#3f88e0" ${W}/><ellipse cx="410" cy="520" rx="150" ry="24" fill="#cfe6ff"/>`)}
  ${T('ebox', '50% 100%', `<rect x="1080" y="520" width="300" height="160" rx="12" fill="#c98f5a" ${W}/><path d="M1080 560 h300" stroke="#a46d3c" stroke-width="10"/>`)}
  ${T('elid', '0% 100%', `<rect x="1060" y="490" width="340" height="44" rx="12" fill="#b07a47" ${W}/>`)}
  <g class="who">${P(800, 820, .72, baby('shrug', '#7bc96f'))}</g>`),
    moves: {
      bowl($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('bowl'), [{ transform: 'none' }, { transform: 'rotate(-35deg) translateY(-40px)', offset: .3 }, { transform: 'rotate(-35deg) translateY(-40px)', offset: .75 }, { transform: 'none' }], o),
          ...shrug(a, $, o)];
      },
      box($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('elid'), [{ transform: 'none' }, { transform: 'rotate(-80deg)', offset: .25 }, { transform: 'rotate(-80deg)', offset: .8 }, { transform: 'none' }], o),
          ...shrug(a, $, o)];
      }
    }
  },

  /* ---------- 좋아 ---------- */
  joa: {
    svg: svg(`${land('#ffe3ef', '#ffc2d6', '#ff9fbd', sun(1380, 140))}
  <g class="who">${P(640, 820, .8, baby('hugKid', '#4a90e2'))}
  ${T('teddy', '50% 100%', `<circle cx="900" cy="300" r="45" fill="#a0612b"/><circle cx="1080" cy="300" r="45" fill="#a0612b"/>
    <ellipse cx="990" cy="610" rx="140" ry="170" fill="#c27a3e" ${W}/><ellipse cx="990" cy="640" rx="80" ry="100" fill="#f2d2a9"/>
    <circle cx="990" cy="390" r="115" fill="#c27a3e" ${W}/><ellipse cx="990" cy="420" rx="48" ry="34" fill="#f2d2a9"/>
    <circle cx="990" cy="408" r="12" fill="${INK}"/><circle cx="950" cy="370" r="11" fill="${INK}"/><circle cx="1030" cy="370" r="11" fill="${INK}"/>
    ${T('teddyArm', '100% 20%', `<rect x="830" y="520" width="60" height="150" rx="30" fill="#a0612b"/>`)}`)}
  ${T('hearts', '50% 50%', `${heart(820, 230, 1.4)}${heart(700, 300, 1)}${heart(940, 170, .9)}`, 'opacity="0"')}
  ${T('shine', '50% 50%', `${sparkle(460, 280, 1.2)}${sparkle(860, 250, 1)}${sparkle(380, 470, .8)}${sparkle(880, 480, .9)}`, 'opacity="0"')}
  </g>`),
    moves: {
      hug($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('hugKid'), [{ transform: 'none' }, { transform: 'translateX(140px) rotate(6deg)', offset: .3 }, { transform: 'translateX(140px) rotate(6deg)', offset: .8 }, { transform: 'none' }], o),
          a($('teddy'), [{ transform: 'none' }, { transform: 'translateX(-60px) rotate(-6deg)', offset: .3 }, { transform: 'translateX(-60px) rotate(-6deg)', offset: .8 }, { transform: 'none' }], o),
          a($('teddyArm'), [{ transform: 'none' }, { transform: 'rotate(50deg)', offset: .35 }, { transform: 'rotate(50deg)', offset: .8 }, { transform: 'none' }], o),
          a($('hugKidArmR'), [{ transform: 'none' }, { transform: 'rotate(-60deg)', offset: .35 }, { transform: 'rotate(-60deg)', offset: .8 }, { transform: 'none' }], o),
          pop(a, $('hearts'), 900, 2200)];
      },
      smile($, a) {
        return [
          bob(a, $('hugKid'), 4, 60, 500),
          a($('hugKidMouth'), [{ transform: 'none' }, { transform: 'scale(1.6,1.9)', offset: .2 }, { transform: 'scale(1.6,1.9)', offset: .85 }, { transform: 'none' }], { duration: 2600 }),
          a($('hugKidArmL'), [{ transform: 'none' }, { transform: 'rotate(150deg)', offset: .2 }, { transform: 'rotate(150deg)', offset: .85 }, { transform: 'none' }], { duration: 2600 }),
          a($('hugKidArmR'), [{ transform: 'none' }, { transform: 'rotate(-150deg)', offset: .2 }, { transform: 'rotate(-150deg)', offset: .85 }, { transform: 'none' }], { duration: 2600 }),
          pop(a, $('shine'), 200, 2400)];
      }
    }
  },

  /* ---------- 이거 ---------- */
  igeo: {
    svg: svg(`${room('#fff4c9', '#e8c77a')}
  <g class="who">
  ${car('toy', 470, 700, '#e2452f')}
  ${T('fruit', '50% 100%', `<circle cx="1150" cy="590" r="105" fill="#e2452f" ${W}/><path d="M1150 490 q8 -45 35 -60" stroke="#6b3e1d" stroke-width="14" fill="none"/><ellipse cx="1195" cy="440" rx="36" ry="18" fill="#4fae48"/><ellipse cx="1110" cy="555" rx="20" ry="32" fill="#fff" opacity=".5"/>`)}
  ${T('point', '50% 100%', `<rect x="770" y="620" width="90" height="320" rx="40" fill="${SKIN}" ${W}/><rect x="745" y="560" width="140" height="130" rx="50" fill="${SKIN}" ${W}/>
    <rect x="790" y="400" width="48" height="190" rx="24" fill="${SKIN}" ${W}/>`)}
  </g>`),
    moves: {
      toy($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [
          a($('point'), [{ transform: 'none' }, { transform: 'rotate(-38deg)', offset: .3 }, { transform: 'rotate(-38deg)', offset: .8 }, { transform: 'none' }], o),
          a($('toy'), [{ transform: 'none' }, { transform: 'none', offset: .3 }, { transform: 'translateY(-50px)', offset: .4 }, { transform: 'none', offset: .5 }, { transform: 'translateY(-50px)', offset: .6 }, { transform: 'none', offset: .7 }, { transform: 'none' }], o),
          ...spin(a, $, ['toyW1', 'toyW2'], 1500)];
      },
      fruit($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [
          a($('point'), [{ transform: 'none' }, { transform: 'rotate(36deg)', offset: .3 }, { transform: 'rotate(36deg)', offset: .8 }, { transform: 'none' }], o),
          a($('fruit'), [{ transform: 'none' }, { transform: 'none', offset: .3 }, { transform: 'scale(1.15,.9)', offset: .38 }, { transform: 'translateY(-60px)', offset: .48 }, { transform: 'none', offset: .58 }, { transform: 'none' }], o)];
      }
    }
  },

  /* ---------- 봐 ---------- */
  bwa: {
    svg: svg(`${land('#c9ecff', '#9ad36f', '#62b04a', sun())}
  <g class="who">
  <clipPath id="bushClip"><rect x="0" y="0" width="1600" height="700"/></clipPath><g clip-path="url(#bushClip)">${T('bunny', '50% 100%', `<ellipse cx="420" cy="380" rx="30" ry="95" fill="#fff" stroke="#e7dcd2" stroke-width="8"/><ellipse cx="500" cy="380" rx="30" ry="95" fill="#fff" stroke="#e7dcd2" stroke-width="8"/>
    <ellipse cx="420" cy="385" rx="12" ry="60" fill="#ffc2d1"/><ellipse cx="500" cy="385" rx="12" ry="60" fill="#ffc2d1"/>
    <circle cx="460" cy="530" r="95" fill="#fff" stroke="#e7dcd2" stroke-width="8"/><circle cx="425" cy="515" r="12" fill="${INK}"/><circle cx="495" cy="515" r="12" fill="${INK}"/><path d="M450 550 h20 l-10 10z" fill="#ff7d8e"/>`, 'transform="translate(0 210)"')}</g>
  <g fill="#3f9b4f" ${W}><circle cx="330" cy="640" r="110"/><circle cx="470" cy="600" r="130"/><circle cx="600" cy="650" r="105"/></g>
  ${T('bubbles', '50% 100%', `<g fill="#e9f7ff" fill-opacity=".45" stroke="#fff" stroke-width="7"><circle cx="1100" cy="420" r="60"/><circle cx="1220" cy="330" r="42"/><circle cx="1010" cy="300" r="35"/><circle cx="1180" cy="200" r="50"/><circle cx="1290" cy="450" r="30"/></g>`, 'opacity="0"')}
  <path d="M1180 760 L1120 560" stroke="#ff7fa8" stroke-width="16" stroke-linecap="round"/><circle cx="1110" cy="530" r="40" fill="none" stroke="#ff7fa8" stroke-width="14"/>
  </g>`),
    moves: {
      bunny($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [a($('bunny'), [{ transform: 'translateY(210px)' }, { transform: 'translateY(-40px)', offset: .25 }, { transform: 'translateY(-10px)', offset: .35 }, { transform: 'translateY(-10px) rotate(-6deg)', offset: .55 }, { transform: 'translateY(-10px) rotate(6deg)', offset: .7 }, { transform: 'translateY(210px)', offset: .9 }, { transform: 'translateY(210px)' }], o)];
      },
      bubble($, a) {
        return [a($('bubbles'), [{ opacity: 0, transform: 'translate(0,160px) scale(.4)' }, { opacity: 1, transform: 'translate(-20px,40px) scale(1)', offset: .3 }, { opacity: 1, transform: 'translate(30px,-80px) scale(1.05)', offset: .75 }, { opacity: 0, transform: 'translate(0,-200px) scale(1.1)' }], { duration: 3400, easing: 'ease-out' })];
      }
    }
  },

  /* ---------- 와 ---------- */
  wa: {
    svg: svg(`${land('#ffe7c2', '#b5dd7a', '#7cbf52', sun(250, 140))}
  <g class="who">${P(800, 820, .78, baby('comer', '#ff5d7a'))}
  ${P(1350, 790, .7, puppy('pup'))}</g>`),
    moves: {
      kid($, a) {
        const o = { duration: 3200, easing: 'ease-out' };
        return [
          a($('comer'), [{ transform: 'translateY(-200px) scale(.4)' }, { transform: 'none', offset: .75 }, { transform: 'none' }], o),
          ...walkLegs(a, $, 'comerLegL', 'comerLegR', 2400),
          a($('comerArmL'), [{ transform: 'none' }, { transform: 'rotate(110deg)', offset: .75 }, { transform: 'rotate(110deg)', offset: .9 }, { transform: 'none' }], o),
          a($('comerArmR'), [{ transform: 'none' }, { transform: 'rotate(-110deg)', offset: .75 }, { transform: 'rotate(-110deg)', offset: .9 }, { transform: 'none' }], o)];
      },
      dog($, a) {
        return [
          a($('pup'), [{ transform: 'translateX(700px)' }, { transform: 'translateX(-520px)', offset: .7 }, { transform: 'translateX(-520px)', offset: .9 }, { transform: 'none' }], { duration: 3400, easing: 'ease-out' }),
          ...walkLegs(a, $, 'pupL1', 'pupL2', 2400, 25), ...walkLegs(a, $, 'pupL4', 'pupL3', 2400, 25),
          a($('pupTail'), [{ transform: 'rotate(-15deg)' }, { transform: 'rotate(20deg)' }], { duration: 160, iterations: 20, direction: 'alternate' })];
      }
    }
  },

  /* ---------- 차 ---------- */
  cha: {
    svg: svg(`${land('#c9ecff', '#9ad36f', '#62b04a', sun())}
  <rect y="690" width="1600" height="150" fill="#8d8a86"/><path d="M0 765 H1600" stroke="#fff" stroke-width="12" stroke-dasharray="80 60"/>
  <g class="who">${car('red', 560, 760, '#e2452f')}
  ${T('bus', '50% 50%', `<rect x="950" y="470" width="520" height="260" rx="40" fill="#2f7be0" ${W}/>
    <g fill="#cdeeff"><rect x="990" y="510" width="90" height="80" rx="12"/><rect x="1100" y="510" width="90" height="80" rx="12"/><rect x="1210" y="510" width="90" height="80" rx="12"/><rect x="1320" y="510" width="110" height="80" rx="12"/></g>
    <path d="M950 640 h520" stroke="#fff" stroke-width="10" opacity=".6"/>
    ${T('busW1', '50% 50%', `<circle cx="1050" cy="740" r="52" fill="${INK}"/><circle cx="1050" cy="740" r="20" fill="#ddd"/>`)}
    ${T('busW2', '50% 50%', `<circle cx="1370" cy="740" r="52" fill="${INK}"/><circle cx="1370" cy="740" r="20" fill="#ddd"/>`)}`)}
  ${T('honk', '0% 50%', `<path d="M900 520 l-70 -40 M900 570 h-85 M900 620 l-70 40" stroke="#fff" stroke-width="14" stroke-linecap="round"/>`, 'opacity="0"')}</g>`),
    moves: {
      red($, a) {
        return [
          a($('red'), [{ transform: 'none' }, { transform: 'translateX(1300px)', offset: .45 }, { transform: 'translateX(-1000px)', offset: .46 }, { transform: 'none' }], { duration: 3600, easing: 'ease-in-out' }),
          ...spin(a, $, ['redW1', 'redW2'], 3500)];
      },
      bus($, a) {
        const o = { duration: 3400, easing: 'ease-out' };
        return [
          a($('bus'), [{ transform: 'translateX(800px)' }, { transform: 'none', offset: .5 }, { transform: 'none' }], o),
          ...spin(a, $, ['busW1', 'busW2'], 1700),
          a($('honk'), [{ opacity: 0 }, { opacity: 0, offset: .55 }, { opacity: 1, offset: .6 }, { opacity: 0, offset: .7 }, { opacity: 1, offset: .78 }, { opacity: 0, offset: .88 }, { opacity: 0 }], o)];
      }
    }
  },

  /* ---------- 꽃 ---------- */
  kkot: {
    svg: svg(`${land('#d6f0ff', '#9ad36f', '#62b04a', sun(250, 140))}
  ${T('windLines', '50% 50%', `<path d="M1150 300 q80 -30 160 0 M1120 380 q100 -30 200 0 M1180 460 q70 -25 140 0" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"/>`, 'opacity="0"')}
  <g class="who">${T('bloomFlower', '50% 100%', `<path d="M800 760 Q790 600 800 430" stroke="#3f8f3a" stroke-width="28" fill="none"/>
    <path d="M800 640 Q700 590 670 530 Q760 530 800 610Z M800 600 Q900 550 930 500 Q840 495 800 575Z" fill="#4fae48"/>
    ${T('petals', '50% 50%', `<g fill="#ff5d7a" ${W}>${[0, 45, 90, 135, 180, 225, 270, 315].map(r => `<ellipse cx="800" cy="250" rx="62" ry="105" transform="rotate(${r} 800 350)"/>`).join('')}</g>
      <circle cx="800" cy="350" r="78" fill="#ffd23f" ${W}/><circle cx="772" cy="335" r="10" fill="${INK}"/><circle cx="828" cy="335" r="10" fill="${INK}"/><path d="M780 370 q20 18 40 0" stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"/>`)}`)}</g>`),
    moves: {
      bloom($, a) {
        return [
          a($('petals'), [{ transform: 'scale(.15) rotate(-90deg)' }, { transform: 'scale(1.15) rotate(10deg)', offset: .55 }, { transform: 'none', offset: .75 }, { transform: 'none' }], { duration: 3000, easing: 'ease-out' }),
          a($('bloomFlower'), [{ transform: 'scaleY(.7)' }, { transform: 'none', offset: .5 }, { transform: 'none' }], { duration: 3000, easing: 'ease-out' })];
      },
      wind($, a) {
        return [
          a($('bloomFlower'), [{ transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }], { duration: 600, iterations: 5, direction: 'alternate', easing: 'ease-in-out' }),
          a($('windLines'), [{ opacity: 0, transform: 'translateX(120px)' }, { opacity: 1, offset: .3 }, { opacity: 0, transform: 'translateX(-300px)' }], { duration: 1500, iterations: 2 })];
      }
    }
  },

  /* ---------- 예뻐 ---------- */
  yeppeo: {
    svg: svg(`${room('#ffeaf3', '#f3b6cd')}
  <g class="who">
  ${T('bouquet', '50% 100%', `<path d="M420 760 L360 520 M440 760 L450 500 M460 760 L540 520" stroke="#3f8f3a" stroke-width="14"/>
    <g ${W}><circle cx="360" cy="480" r="62" fill="#ff5d7a"/><circle cx="455" cy="440" r="66" fill="#ffd23f"/><circle cx="545" cy="485" r="60" fill="#b07cff"/></g>
    <g fill="#fff"><circle cx="360" cy="480" r="20"/><circle cx="455" cy="440" r="20"/><circle cx="545" cy="485" r="20"/></g>
    <path d="M370 640 L440 600 L510 640 L480 720 H400Z" fill="#7fd0ff" ${W}/>`)}
  ${T('sparkA', '50% 50%', `${sparkle(280, 380, 1)}${sparkle(620, 400, .8)}${sparkle(460, 320, .9)}`, 'opacity="0"')}
  ${T('pin', '50% 50%', `<path d="M1100 480 Q1000 400 990 480 Q1000 560 1100 500 Q1200 560 1210 480 Q1200 400 1100 480Z" fill="#ff7fa8" ${W}/><circle cx="1100" cy="490" r="32" fill="#ffd23f" ${W}/>
    <rect x="1000" y="540" width="200" height="22" rx="11" fill="#c8c8d0"/>`)}
  ${T('sparkB', '50% 50%', `${sparkle(960, 390, .9)}${sparkle(1240, 400, 1)}${sparkle(1100, 340, .8)}`, 'opacity="0"')}
  </g>`),
    moves: {
      bouquet($, a) {
        return [a($('bouquet'), [{ transform: 'none' }, { transform: 'scale(1.15) rotate(-5deg)', offset: .3 }, { transform: 'scale(1.15) rotate(5deg)', offset: .6 }, { transform: 'none' }], { duration: 2800, easing: 'ease-in-out' }),
          pop(a, $('sparkA'), 300, 2400)];
      },
      pin($, a) {
        return [a($('pin'), [{ transform: 'none' }, { transform: 'scale(1.25) rotate(12deg)', offset: .3 }, { transform: 'scale(1.25) rotate(-12deg)', offset: .6 }, { transform: 'none' }], { duration: 2800, easing: 'ease-in-out' }),
          pop(a, $('sparkB'), 300, 2400)];
      }
    }
  },

  /* ---------- 코 ---------- */
  ko: {
    svg: svg(`${land('#d9f2ff', '#b5dd7a', '#7cbf52', sun(1420, 120))}
  <g class="who">${T('face', '50% 50%', `<circle cx="520" cy="450" r="230" fill="${SKIN}" ${W}/>
    <path d="M300 400 Q320 200 520 210 Q690 205 740 360 Q640 290 520 320 Q420 270 300 400Z" fill="${HAIR}"/>
    <circle cx="440" cy="440" r="20" fill="${INK}"/><circle cx="600" cy="440" r="20" fill="${INK}"/>
    <circle cx="390" cy="520" r="30" fill="#ff9d8a" opacity=".6"/><circle cx="650" cy="520" r="30" fill="#ff9d8a" opacity=".6"/>
    ${T('nose', '50% 50%', `<ellipse cx="520" cy="500" rx="34" ry="26" fill="#ffb89a" stroke="#fff" stroke-width="6"/>`)}
    <path d="M470 575 Q520 615 570 575" stroke="${INK}" stroke-width="12" fill="none" stroke-linecap="round"/>`)}
  ${T('finger', '50% 0%', `<rect x="495" y="760" width="56" height="220" rx="28" fill="#f7c59f" ${W}/>`, 'opacity="0"')}
  ${T('elephant', '50% 100%', `<ellipse cx="1200" cy="600" rx="200" ry="130" fill="#9aa7b8" ${W}/>
    <g fill="#9aa7b8"><rect x="1060" y="650" width="60" height="100" rx="20"/><rect x="1150" y="660" width="60" height="95" rx="20"/><rect x="1240" y="660" width="60" height="95" rx="20"/><rect x="1320" y="650" width="60" height="100" rx="20"/></g>
    <circle cx="1040" cy="470" r="120" fill="#9aa7b8" ${W}/><ellipse cx="1110" cy="470" rx="80" ry="105" fill="#b9c4d2" ${W}/>
    <circle cx="1000" cy="440" r="14" fill="${INK}"/>
    ${T('trunk', '50% 0%', `<path d="M950 500 Q930 620 960 700 Q975 730 1000 710" fill="none" stroke="#9aa7b8" stroke-width="54" stroke-linecap="round"/>`)}`)}
  ${T('toot', '50% 50%', `<path d="M900 300 l-50 -40 M920 270 l-10 -60 M960 280 l30 -50" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`, 'opacity="0"')}</g>`),
    moves: {
      mine($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [
          a($('finger'), [{ opacity: 0, transform: 'none' }, { opacity: 1, transform: 'translateY(-210px)', offset: .3 }, { opacity: 1, transform: 'translateY(-200px)', offset: .4 }, { opacity: 1, transform: 'translateY(-210px)', offset: .5 }, { opacity: 1, transform: 'translateY(-200px)', offset: .6 }, { opacity: 0, transform: 'none', offset: .85 }, { opacity: 0 }], o),
          a($('nose'), [{ transform: 'none' }, { transform: 'none', offset: .3 }, { transform: 'scale(1.5)', offset: .4 }, { transform: 'none', offset: .5 }, { transform: 'scale(1.5)', offset: .6 }, { transform: 'none', offset: .7 }, { transform: 'none' }], o),
          a($('face'), [{ transform: 'none' }, { transform: 'none', offset: .35 }, { transform: 'rotate(-4deg)', offset: .45 }, { transform: 'rotate(4deg)', offset: .6 }, { transform: 'none', offset: .7 }, { transform: 'none' }], o)];
      },
      elephant($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('trunk'), [{ transform: 'none' }, { transform: 'rotate(20deg)', offset: .2 }, { transform: 'rotate(-25deg)', offset: .4 }, { transform: 'rotate(150deg)', offset: .6 }, { transform: 'rotate(150deg)', offset: .8 }, { transform: 'none' }], o),
          a($('toot'), [{ opacity: 0 }, { opacity: 0, offset: .58 }, { opacity: 1, offset: .62 }, { opacity: 1, offset: .78 }, { opacity: 0, offset: .82 }, { opacity: 0 }], o)];
      }
    }
  },

  /* ---------- 아파 ---------- */
  apa: {
    svg: svg(`${room('#e8f4ff', '#a7c9e8')}
  <g class="who">${P(800, 840, .85, baby('owie', '#ffb02e'))}
  ${T('bandage', '50% 50%', `<rect x="745" y="770" width="64" height="30" rx="12" fill="#ffd8a8" stroke="#e8b07a" stroke-width="4" transform="rotate(-20 777 785)"/>`, 'opacity="0"')}
  ${T('ouch', '50% 50%', `<path d="M720 740 l-40 -30 M710 785 h-50 M720 830 l-40 30" stroke="#ff5d5d" stroke-width="12" stroke-linecap="round"/>`, 'opacity="0"')}
  ${T('blowAir', '0% 50%', `<path d="M380 640 q80 -20 160 10 M360 700 q100 -10 200 20 M390 760 q70 -10 140 15" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round"/>`, 'opacity="0"')}</g>`),
    moves: {
      knee($, a) {
        const o = { duration: 3200, easing: 'ease-in-out' };
        return [
          a($('owieHead'), [{ transform: 'none' }, { transform: 'rotate(-12deg) translateY(20px)', offset: .25 }, { transform: 'rotate(-12deg) translateY(20px)', offset: .8 }, { transform: 'none' }], o),
          a($('owieMouth'), [{ opacity: 1 }, { opacity: 0, offset: .2 }, { opacity: 0, offset: .85 }, { opacity: 1 }], o),
          a($('owieSad'), [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .85 }, { opacity: 0 }], o),
          a($('owieArmL'), [{ transform: 'none' }, { transform: 'rotate(-25deg)', offset: .25 }, { transform: 'rotate(-15deg)', offset: .5 }, { transform: 'rotate(-25deg)', offset: .75 }, { transform: 'none' }], o),
          a($('ouch'), [{ opacity: 0 }, { opacity: 1, offset: .25 }, { opacity: 0, offset: .4 }, { opacity: 1, offset: .55 }, { opacity: 0, offset: .7 }, { opacity: 0 }], o),
          a($('bandage'), [{ opacity: 0, transform: 'scale(.3)' }, { opacity: 0, offset: .6, transform: 'scale(.3)' }, { opacity: 1, transform: 'scale(1)', offset: .7 }, { opacity: 1, transform: 'scale(1)' }], o)];
      },
      blow($, a) {
        const o = { duration: 3400, easing: 'ease-in-out' };
        return [
          a($('blowAir'), [{ opacity: 0, transform: 'translateX(-60px)' }, { opacity: 1, transform: 'none', offset: .25 }, { opacity: 0, transform: 'translateX(80px)', offset: .5 }, { opacity: 0 }], o),
          a($('bandage'), [{ opacity: 1 }, { opacity: 1 }], o),
          a($('owieMouth'), [{ transform: 'none' }, { transform: 'none', offset: .5 }, { transform: 'scale(1.6,1.9)', offset: .6 }, { transform: 'scale(1.6,1.9)', offset: .9 }, { transform: 'none' }], o),
          a($('owie'), [{ transform: 'none' }, { transform: 'none', offset: .55 }, { transform: 'translateY(-40px)', offset: .65 }, { transform: 'none', offset: .75 }, { transform: 'translateY(-40px)', offset: .85 }, { transform: 'none' }], o)];
      }
    }
  },

  /* ---------- 싫어 ---------- */
  silheo: {
    svg: svg(`${room('#f1ecff', '#c3b6ea')}
  <rect x="980" y="600" width="420" height="30" rx="10" fill="#8a5a33"/>
  <ellipse cx="1190" cy="590" rx="150" ry="28" fill="#fff" ${W}/>
  <g fill="#4fae48" ${W}><circle cx="1150" cy="510" r="45"/><circle cx="1210" cy="495" r="50"/><circle cx="1250" cy="530" r="38"/></g><path d="M1180 590 v-60 M1215 590 v-50" stroke="#3f8f3a" stroke-width="22"/>
  <g class="who">${P(640, 840, .85, baby('nope', '#b07cff'))}</g>`),
    moves: {
      shake($, a) {
        return [
          a($('nopeHead'), [{ transform: 'rotate(-14deg)' }, { transform: 'rotate(14deg)' }], { duration: 260, iterations: 10, direction: 'alternate', easing: 'ease-in-out' }),
          a($('nopeMouth'), [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0, offset: .9 }, { opacity: 1 }], { duration: 2600 }),
          a($('nopeSad'), [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .9 }, { opacity: 0 }], { duration: 2600 })];
      },
      wave($, a) {
        const o = { duration: 3000, easing: 'ease-in-out' };
        return [
          a($('nopeArmR'), [{ transform: 'none' }, { transform: 'rotate(-165deg)', offset: .15 }, { transform: 'rotate(-130deg)', offset: .25 }, { transform: 'rotate(-165deg)', offset: .35 }, { transform: 'rotate(-130deg)', offset: .45 },
            { transform: 'rotate(-165deg)', offset: .55 }, { transform: 'rotate(-130deg)', offset: .65 }, { transform: 'rotate(-165deg)', offset: .75 }, { transform: 'none' }], o),
          a($('nopeHead'), [{ transform: 'none' }, { transform: 'rotate(-10deg) translateX(-15px)', offset: .2 }, { transform: 'rotate(-10deg) translateX(-15px)', offset: .8 }, { transform: 'none' }], o),
          a($('nopeMouth'), [{ opacity: 1 }, { opacity: 0, offset: .1 }, { opacity: 0, offset: .9 }, { opacity: 1 }], o),
          a($('nopeSad'), [{ opacity: 0 }, { opacity: 1, offset: .1 }, { opacity: 1, offset: .9 }, { opacity: 0 }], o)];
      }
    }
  }
});

// 없어: 아기가 두 손을 펴고 고개를 갸웃한다
function shrug(a, $, o) {
  return [
    a($('shrugArmL'), [{ transform: 'none' }, { transform: 'rotate(70deg)', offset: .35 }, { transform: 'rotate(70deg)', offset: .8 }, { transform: 'none' }], o),
    a($('shrugArmR'), [{ transform: 'none' }, { transform: 'rotate(-70deg)', offset: .35 }, { transform: 'rotate(-70deg)', offset: .8 }, { transform: 'none' }], o),
    a($('shrugHead'), [{ transform: 'none' }, { transform: 'rotate(10deg)', offset: .35 }, { transform: 'rotate(10deg)', offset: .8 }, { transform: 'none' }], o)];
}
})();
