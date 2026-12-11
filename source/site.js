/* seoldi.com/brand — 공통 머리줄·바닥줄·로고·테마 전환
   - 머리줄: <header data-top></header> 자리에 그린다
   - 바닥줄: <footer data-foot></footer> 자리에 그린다
   - 로고:  <span class="sd-mark"></span> — 별 마크. 어두운 면은 mark-dark-lime.svg, 밝은 면(.f-light·라이트 테마)은 mark-light-lime.svg(임시) — 박스·타일 없이 그대로
   - 테마:  다크가 기본. 라이트는 html[data-theme="light"]. 선택은 localStorage에 남긴다. */
(function () {
  var root = document.documentElement;
  try { if (localStorage.getItem('sg-theme') === 'light') root.setAttribute('data-theme', 'light'); } catch (e) {}

  var PAGES = [
    { href: 'index.html',      label: '홈',      key: 'home' },
    { href: 'guide.html',      label: '브랜드 가이드', key: 'guide' },
    { href: 'tokens.html',     label: '디자인 토큰',  key: 'tokens' },
    { href: 'components.html', label: '컴포넌트',   key: 'components' },
    { href: 'decks.html',      label: '덱 템플릿',  key: 'decks' }
  ];

  // 별 마크 다크본 — 블루 별 + 라임 태그. 원본 assets/logo/mark-dark-lime.svg (viewBox 166×166)
  var STAR = '<path d="M68.037 0C77.7925 0.126 87.7995 0.0142472 97.576 0.0189972C97.4483 15.3107 98.0032 32.208 97.4572 47.3097C99.439 44.779 107.648 36.826 110.251 34.2718C117.297 27.3573 124.522 19.7342 131.657 12.9805C133.885 15.5492 137.115 18.6312 139.553 21.0707C143.841 25.3902 148.164 29.6747 152.521 33.9242C148.739 38.207 142.589 44.001 138.377 48.2192L112.312 74.3128C114.014 75.6113 119.123 80.967 120.867 82.7407C122.937 80.4032 125.54 77.9445 127.678 75.7385C135.429 67.7383 139.901 67.9885 150.258 68.0015L165.552 68.0392L165.523 97.5563L129.833 97.5348C125.499 97.5332 121.032 97.5402 116.71 97.5472C94.729 97.582 97.5242 114.511 97.5367 130.03L97.5182 165.559L68.0277 165.543C68.0105 157.055 67.5618 147.192 68.6608 138.76C68.9697 136.39 70.8597 133.353 72.2575 131.435C74.1722 129.076 80.4357 122.856 82.835 120.972C80.723 119.021 76.0092 114.372 74.2855 112.291C70.1162 116.796 64.5655 122.058 60.1427 126.479L34.0087 152.564C27.1502 145.641 20.0052 138.334 12.9685 131.633C17.8587 126.25 24.6552 119.947 29.9345 114.63C35.0512 109.477 41.9662 102.135 47.31 97.4525C42.0462 97.7325 35.6042 97.5662 30.233 97.5662L0.0127487 97.56L0 68.0285L47.1842 68.0587C43.0537 64.368 38.3958 59.476 34.4333 55.507L12.9842 34.013C20.049 27.3205 27.2035 19.9553 34.0652 13.025C35.997 15.192 39.1865 18.1872 41.3267 20.3247L58.0723 37.0325C61.2677 40.2155 65.1722 43.8995 68.0795 47.2048C67.699 31.9748 68.0355 15.3405 68.037 0Z" fill="url(#{u}0)"/><path d="M116.336 109.874C119.594 109.799 122.875 109.695 126.133 109.789C127.552 109.83 129.489 109.91 130.735 110.603C133.837 112.327 149.091 128.336 152.516 131.956L138.637 145.768C136.283 148.12 133.948 150.491 131.634 152.883C124.737 146.601 117.895 139.163 111.335 132.49C109.182 130.161 109.438 126.333 109.509 123.402C109.659 117.173 108.268 111.082 116.336 109.874Z" fill="url(#{u}1)"/><defs><radialGradient id="{u}0" cx="0" cy="0" r="1" gradientTransform="matrix(165.685 99.9648 -32.9558 165.691 7.91667 43.3999)" gradientUnits="userSpaceOnUse"><stop offset="0.04" stop-color="#426EE0"/><stop offset="0.34" stop-color="#3836CD"/><stop offset="0.6" stop-color="#3658D8"/><stop offset="0.82" stop-color="#3888DB"/><stop offset="1" stop-color="#50B4E3"/></radialGradient><radialGradient id="{u}1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(109 110) rotate(43.7982) scale(50.5693 50.5311)"><stop stop-color="#A1CA00"/><stop offset="0.509615" stop-color="#DEFF5E"/><stop offset="1" stop-color="#D4FF46"/></radialGradient></defs>';
  // 2026-12-12: 브랜드 사이트의 로고는 별 마크 하나로 통일. data-v 값과 상관없이 별 마크를 그린다(옛 dark·light·auto도 별 마크).
  // 라이트본(임시, 2026-12-12) — 원본 assets/logo/mark-light-lime.svg 와 같은 색: 시안 끝·라임 태그만 Snow 대비용으로 어둡게
  var STAR_LIGHT = STAR.replace('#50B4E3', '#2A7BC4').replace('#A1CA00', '#365314').replace('#DEFF5E', '#4D7C0F').replace('#D4FF46', '#3F6212');
  var uid = 0;
  function mark(light) {
    return '<svg viewBox="0 0 166 166" width="100%" role="img" aria-label="설디그래픽스 별 마크">' + (light ? STAR_LIGHT : STAR).replace(/\{u\}/g, 'sgs' + (++uid) + '-') + '</svg>';
  }
  function onLight(el) {
    if (el.getAttribute('data-v') === 'light' || el.closest('.f-light')) return true;
    if (el.getAttribute('data-v') === 'dark' || el.closest('.f-night, .f-ink, .f-royal')) return false;
    return root.getAttribute('data-theme') === 'light';
  }
  function paintMarks(scope) {
    (scope || document).querySelectorAll('.sd-mark').forEach(function (el) {
      el.style.display = 'block';
      el.innerHTML = mark(onLight(el));
    });
  }

  function here() {
    var f = decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
    return f || 'index.html';
  }

  function drawTop(el) {
    var cur = here();
    var links = PAGES.map(function (p) {
      return '<a href="' + p.href + '"' + (p.href === cur ? ' aria-current="page"' : '') + '>' + p.label + '</a>';
    }).join('');
    el.className = 'top';
    el.innerHTML =
      '<a class="home" href="index.html"><span class="sd-mark"></span>' +
      '<span><b>SEOLDI GRAPHICS</b><br><span>Design System · v2.0</span></span></a>' +
      '<nav aria-label="브랜드 시스템">' + links +
      '<button class="theme-btn" type="button" data-theme-btn></button></nav>';
  }
  function drawFoot(el) {
    el.className = 'foot';
    el.innerHTML = '<span>설디그래픽스 브랜드 시스템 · 원본 <code>seoldi-Branding/brand-tokens.css</code> v2.0 · 2026-12-10</span>' +
      '<span class="sd-mark"></span>';
  }
  function syncBtn() {
    var b = document.querySelector('[data-theme-btn]');
    if (b) b.textContent = root.getAttribute('data-theme') === 'light' ? '다크로 보기' : '라이트로 보기';
  }

  document.addEventListener('DOMContentLoaded', function () {
    var t = document.querySelector('[data-top]'); if (t) drawTop(t);
    var f = document.querySelector('[data-foot]'); if (f) drawFoot(f);
    paintMarks();
    syncBtn();
    document.addEventListener('click', function (e) {
      if (!e.target.closest('[data-theme-btn]')) return;
      var light = root.getAttribute('data-theme') !== 'light';
      if (light) root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme');
      try { localStorage.setItem('sg-theme', light ? 'light' : 'dark'); } catch (err) {}
      paintMarks();
      syncBtn();
    });
  });
})();
