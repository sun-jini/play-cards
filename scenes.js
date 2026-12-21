// 그림과 움직임. 장면마다 svg(그림)와 moves(움직임)를 둔다.
// moves의 함수는 움직임 목록을 돌려주고, 모두 끝나면 그림은 처음 자세로 멈춘다.
const SCENES = {
  dog: {
    // 그림이 화면을 꽉 채우도록 자르며, 강아지는 항상 가운데 근처에 있다.
    svg: `
<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <rect width="1600" height="900" fill="#ffcf33"/>
  <circle cx="1330" cy="150" r="88" fill="#fff"/>
  <path d="M0 520 Q300 380 640 500 T1240 470 T1600 500 V900 H0Z" fill="#f2a71f"/>
  <!-- 강아지 집 -->
  <g>
    <path d="M150 390h270v230H150z" fill="#fff"/>
    <path d="M105 405 285 235 465 405z" fill="#e2452f"/>
    <path d="M220 620V510a65 65 0 0 1 130 0v110z" fill="#33201a"/>
  </g>
  <path d="M0 600 Q420 555 820 600 T1600 590 V900 H0Z" fill="#3f9b4f"/>
  <path d="M0 740 Q500 690 980 745 T1600 730 V900 H0Z" fill="#2f7f40"/>
  <g fill="#fff"><circle cx="1290" cy="650" r="13"/><circle cx="1330" cy="672" r="13"/><circle cx="1420" cy="642" r="13"/></g>

  <g class="who">
  <g id="dog" style="transform-box:fill-box;transform-origin:50% 100%">
    <ellipse cx="800" cy="706" rx="185" ry="20" fill="#225f2f"/>
    <g id="dogBody" style="transform-origin:800px 700px">
      <!-- 꼬리 -->
      <g id="tail" style="transform-origin:945px 545px">
        <path d="M930 560 C985 540 1030 490 1022 425 C1018 398 986 400 982 428 C978 470 950 500 915 515Z" fill="#a85a24" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>
      </g>
      <!-- 뒷다리, 앞다리 -->
      <g id="legA" style="transform-origin:900px 610px"><path d="M868 590h64v96q0 20-20 20h-40q-20 0-20-18 0-16 16-20z" fill="#a85a24"/></g>
      <g id="legB" style="transform-origin:720px 610px"><path d="M692 590h60v116h-56q-20 0-20-18 0-16 16-20z" fill="#a85a24"/></g>
      <!-- 몸 -->
      <path d="M690 500 Q800 455 915 500 Q965 530 955 605 Q945 660 880 660 H730 Q665 655 668 590Z" fill="#c97434" stroke="#fff" stroke-width="10"/>
      <path d="M735 655 Q800 610 875 655Z" fill="#fff"/>
      <g id="legC" style="transform-origin:860px 630px"><path d="M828 610h62v82q0 20-20 20h-40q-20 0-20-18 0-16 18-20z" fill="#c97434"/></g>
      <g id="legD" style="transform-origin:765px 630px"><path d="M735 610h62v100h-60q-20 0-20-18 0-16 18-20z" fill="#c97434"/></g>
      <!-- 머리 -->
      <g id="head" style="transform-origin:720px 480px">
        <path d="M575 330 Q700 255 825 330 Q880 400 850 480 Q800 565 700 565 Q600 565 550 480 Q520 400 575 330Z" fill="#c97434" stroke="#fff" stroke-width="10"/>
        <path d="M690 296 Q745 300 730 390 Q700 430 655 400 Q640 320 690 296Z" fill="#fff" transform="translate(12 0)"/>
        <g id="earL" style="transform-origin:590px 325px"><path d="M600 312 Q520 300 500 390 Q492 470 530 492 Q572 488 588 420Z" fill="#7d3f17"/></g>
        <g id="earR" style="transform-origin:812px 325px"><path d="M800 312 Q880 300 900 390 Q908 470 870 492 Q828 488 812 420Z" fill="#7d3f17"/></g>
        <ellipse cx="700" cy="488" rx="82" ry="58" fill="#fff"/>
        <path id="tongue" d="M680 508h42v34a21 21 0 0 1-42 0z" fill="#f0705f"/>
        <path d="M650 490 Q676 520 700 498 Q724 520 750 490" fill="none" stroke="#33201a" stroke-width="9" stroke-linecap="round"/>
        <path d="M668 446 Q700 430 732 446 Q732 480 700 488 Q668 480 668 446Z" fill="#33201a"/>
        <g id="eyes" style="transform-origin:700px 405px">
          <circle cx="632" cy="408" r="19" fill="#33201a"/><circle cx="768" cy="408" r="19" fill="#33201a"/>
          <circle cx="639" cy="401" r="6" fill="#fff"/><circle cx="775" cy="401" r="6" fill="#fff"/>
        </g>
      </g>
    </g>
  </g>
  </g>
</svg>`,
    moves: {
      // 강아지 와: 멀리서 뛰어와 화면 앞에 선다
      come($, a) {
        const run = 1900;
        const step = (id, d) => a($(id), [{ transform: `rotate(${26 * d}deg)` }, { transform: `rotate(${-26 * d}deg)` }],
          { duration: 170, iterations: Math.round(run / 170), direction: 'alternate' });
        return [
          a($('dog'), [
            { transform: 'translate(-420px,-110px) scale(.34)', offset: 0 },
            { transform: 'translate(130px,-40px) scale(.72)', offset: .38 },
            { transform: 'translate(0,70px) scale(1.24)', offset: .66 },
            { transform: 'translate(0,70px) scale(1.24)', offset: .88 },
            { transform: 'none', offset: 1 }], { duration: 3000, easing: 'ease-in-out' }),
          a($('dogBody'), [{ transform: 'none' }, { transform: 'translateY(-46px) rotate(-3deg)' }, { transform: 'none' }],
            { duration: 380, iterations: 5 }),
          step('legA', 1), step('legD', 1), step('legB', -1), step('legC', -1),
          a($('earL'), [{ transform: 'none' }, { transform: 'rotate(28deg)' }], { duration: 190, iterations: 10, direction: 'alternate' }),
          a($('earR'), [{ transform: 'none' }, { transform: 'rotate(-28deg)' }], { duration: 190, iterations: 10, direction: 'alternate' })
        ];
      },
      // 흔들흔들: 꼬리를 흔들고 고개를 갸웃한다
      wag($, a) {
        return [
          a($('tail'), [{ transform: 'rotate(-14deg)' }, { transform: 'rotate(38deg)' }], { duration: 170, iterations: 16, direction: 'alternate' }),
          a($('dogBody'), [{ transform: 'rotate(-1.6deg)' }, { transform: 'rotate(1.6deg)' }], { duration: 170, iterations: 16, direction: 'alternate' }),
          a($('head'), [{ transform: 'none' }, { transform: 'rotate(-13deg)', offset: .25 }, { transform: 'rotate(-13deg)', offset: .5 },
            { transform: 'rotate(9deg)', offset: .75 }, { transform: 'none' }], { duration: 2800, easing: 'ease-in-out' })
        ];
      }
    }
  }
};
