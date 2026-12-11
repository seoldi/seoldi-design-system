/* seoldi.com/brand — 공통 머리줄·바닥줄·로고·테마 전환
   - 머리줄: <header data-top></header> 자리에 그린다
   - 바닥줄: <footer data-foot></footer> 자리에 그린다
   - 로고:  <span class="sd-mark" data-v="dark|light|auto"></span>
            dark = 다크 그라데이션(어두운 배경) / light = 라이트 그라데이션(밝은 배경) / auto = 현재 테마를 따름 (2026-12-10)
            star = 별 마크 라임 버전(assets/logo/mark-dark-lime.svg, 어두운 배경 전용 · 2026-12-12)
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

  // Sd! 레터마크 — 2026-12-10 확정 그라데이션 로고. 원본 assets/logo/logo-dark-gradient.svg · logo-light-gradient.svg
  // (Figma 내보내기, viewBox 294×215, 필터 없음) 그대로 옮김. 색은 파일 값 고정, 코드로 다시 칠하지 않는다.
  // 그라데이션 id는 로고마다 접두사를 붙여 한 페이지에 여러 개 넣어도 겹치지 않게 한다.
  var LOGO = {
    dark:  '<path d="M271.489 0H271.476C259.725 0 250.2 9.53572 250.2 21.2986V127.163C250.2 138.926 259.725 148.462 271.476 148.462H271.489C283.24 148.462 292.766 138.926 292.766 127.163V21.2986C292.766 9.53572 283.24 0 271.489 0Z" fill="url(#{u}0)"/><path d="M271.717 214.578C283.6 214.578 293.234 204.935 293.234 193.039C293.234 181.143 283.6 171.5 271.717 171.5C259.833 171.5 250.2 181.143 250.2 193.039C250.2 204.935 259.833 214.578 271.717 214.578Z" fill="url(#{u}1)"/><path d="M230.313 191.996C230.313 203.903 220.69 213.535 208.809 213.535C184.018 213.535 161.725 202.766 146.37 185.655C159.734 170.778 167.873 151.084 167.873 129.478C167.873 152.115 186.196 170.456 208.809 170.456C220.69 170.456 230.313 180.089 230.313 191.983V191.996Z" fill="url(#{u}2)"/><path d="M292.766 129.478C292.766 141.384 283.143 151.017 271.262 151.017C259.381 151.017 249.745 141.384 249.745 129.478C249.745 106.854 231.422 88.5125 208.822 88.5125C186.223 88.5125 167.887 106.854 167.887 129.478C167.887 152.101 159.748 170.777 146.383 185.654C131.014 202.765 108.721 213.535 83.9433 213.535C37.568 213.535 0 175.901 0 129.478C0 83.054 37.5814 45.447 83.9433 45.447C95.8245 45.447 105.447 55.0795 105.447 66.9864C105.447 78.8933 95.8245 88.5125 83.9433 88.5125C61.3303 88.5125 43.0074 106.854 43.0074 129.478C43.0074 152.101 61.3303 170.456 83.9433 170.456C106.556 170.456 124.866 152.114 124.866 129.478C124.866 106.841 133.005 88.1914 146.383 73.3145C161.739 56.2033 184.044 45.4336 208.822 45.4336C255.198 45.4336 292.766 83.0674 292.766 129.464V129.478Z" fill="url(#{u}3)"/><defs><linearGradient id="{u}0" x1="271.483" y1="0" x2="271.483" y2="148.462" gradientUnits="userSpaceOnUse"><stop stop-color="#FF523F"/><stop offset="0.336538" stop-color="#BA4768"/><stop offset="0.788462" stop-color="#235DCB"/></linearGradient><linearGradient id="{u}1" x1="271.717" y1="171.5" x2="271.717" y2="214.578" gradientUnits="userSpaceOnUse"><stop stop-color="#FF8DCC"/><stop offset="0.466346" stop-color="#F36667"/><stop offset="1" stop-color="#AA4327"/></linearGradient><radialGradient id="{u}2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(227.5 209.5) rotate(-144.767) scale(87.5357 87.4169)"><stop offset="0.149878" stop-color="#515C73"/><stop offset="0.343998" stop-color="#515C73"/><stop offset="1" stop-color="#21203D"/></radialGradient><radialGradient id="{u}3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(14 89.5) rotate(19.1069) scale(310.083 178.044)"><stop offset="0.0846132" stop-color="#2F5CDB"/><stop offset="0.367499" stop-color="#1F18D3"/><stop offset="0.68902" stop-color="#2F5CDB"/><stop offset="0.87681" stop-color="#42ADE4"/></radialGradient></defs>',
    light: '<path d="M271.49 0H271.476C259.726 0 250.2 9.53572 250.2 21.2986V127.163C250.2 138.926 259.726 148.462 271.476 148.462H271.49C283.24 148.462 292.766 138.926 292.766 127.163V21.2986C292.766 9.53572 283.24 0 271.49 0Z" fill="url(#{u}0)"/><path d="M271.717 214.578C283.6 214.578 293.234 204.935 293.234 193.039C293.234 181.143 283.6 171.5 271.717 171.5C259.833 171.5 250.2 181.143 250.2 193.039C250.2 204.935 259.833 214.578 271.717 214.578Z" fill="url(#{u}1)"/><path d="M230.313 191.996C230.313 203.903 220.69 213.535 208.809 213.535C184.018 213.535 161.726 202.766 146.37 185.655C159.734 170.778 167.873 151.084 167.873 129.478C167.873 152.115 186.196 170.456 208.809 170.456C220.69 170.456 230.313 180.089 230.313 191.983V191.996Z" fill="url(#{u}2)"/><path d="M292.766 129.478C292.766 141.384 283.143 151.017 271.262 151.017C259.381 151.017 249.745 141.384 249.745 129.478C249.745 106.854 231.422 88.5125 208.822 88.5125C186.223 88.5125 167.887 106.854 167.887 129.478C167.887 152.101 159.748 170.777 146.383 185.654C131.014 202.765 108.721 213.535 83.9433 213.535C37.568 213.535 0 175.901 0 129.478C0 83.054 37.5814 45.447 83.9433 45.447C95.8245 45.447 105.447 55.0795 105.447 66.9864C105.447 78.8933 95.8245 88.5125 83.9433 88.5125C61.3303 88.5125 43.0074 106.854 43.0074 129.478C43.0074 152.101 61.3303 170.456 83.9433 170.456C106.556 170.456 124.866 152.114 124.866 129.478C124.866 106.841 133.005 88.1914 146.383 73.3145C161.739 56.2033 184.044 45.4336 208.822 45.4336C255.198 45.4336 292.766 83.0674 292.766 129.464V129.478Z" fill="url(#{u}3)"/><defs><linearGradient id="{u}0" x1="271.483" y1="0" x2="271.483" y2="148.462" gradientUnits="userSpaceOnUse"><stop stop-color="#DD5B54"/><stop offset="0.245192" stop-color="#C65B63"/><stop offset="0.74562" stop-color="#235DCB"/></linearGradient><linearGradient id="{u}1" x1="271.717" y1="171.5" x2="271.717" y2="214.578" gradientUnits="userSpaceOnUse"><stop stop-color="#FF8DCC"/><stop offset="0.466346" stop-color="#F36667"/><stop offset="1" stop-color="#AA4327"/></linearGradient><linearGradient id="{u}2" x1="146" y1="157" x2="229.943" y2="209.408" gradientUnits="userSpaceOnUse"><stop/><stop offset="0.403846" stop-color="#3E404B"/><stop offset="1" stop-color="#3A68CC"/></linearGradient><radialGradient id="{u}3" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(50.5 78.5) rotate(15.5546) scale(251.719 144.533)"><stop stop-color="#625EC5"/><stop offset="0.47" stop-color="#1F18D3"/><stop offset="1" stop-color="#42ADE4"/></radialGradient></defs>'
  };
  // 별 마크 — 블루 별 + 라임 태그. 원본 assets/logo/mark-dark-lime.svg (viewBox 166×166). 어두운 배경 전용
  var STAR = '<path d="M68.037 0C77.7925 0.126 87.7995 0.0142472 97.576 0.0189972C97.4483 15.3107 98.0032 32.208 97.4572 47.3097C99.439 44.779 107.648 36.826 110.251 34.2718C117.297 27.3573 124.522 19.7342 131.657 12.9805C133.885 15.5492 137.115 18.6312 139.553 21.0707C143.841 25.3902 148.164 29.6747 152.521 33.9242C148.739 38.207 142.589 44.001 138.377 48.2192L112.312 74.3128C114.014 75.6113 119.123 80.967 120.867 82.7407C122.937 80.4032 125.54 77.9445 127.678 75.7385C135.429 67.7383 139.901 67.9885 150.258 68.0015L165.552 68.0392L165.523 97.5563L129.833 97.5348C125.499 97.5332 121.032 97.5402 116.71 97.5472C94.729 97.582 97.5242 114.511 97.5367 130.03L97.5182 165.559L68.0277 165.543C68.0105 157.055 67.5618 147.192 68.6608 138.76C68.9697 136.39 70.8597 133.353 72.2575 131.435C74.1722 129.076 80.4357 122.856 82.835 120.972C80.723 119.021 76.0092 114.372 74.2855 112.291C70.1162 116.796 64.5655 122.058 60.1427 126.479L34.0087 152.564C27.1502 145.641 20.0052 138.334 12.9685 131.633C17.8587 126.25 24.6552 119.947 29.9345 114.63C35.0512 109.477 41.9662 102.135 47.31 97.4525C42.0462 97.7325 35.6042 97.5662 30.233 97.5662L0.0127487 97.56L0 68.0285L47.1842 68.0587C43.0537 64.368 38.3958 59.476 34.4333 55.507L12.9842 34.013C20.049 27.3205 27.2035 19.9553 34.0652 13.025C35.997 15.192 39.1865 18.1872 41.3267 20.3247L58.0723 37.0325C61.2677 40.2155 65.1722 43.8995 68.0795 47.2048C67.699 31.9748 68.0355 15.3405 68.037 0Z" fill="url(#{u}0)"/><path d="M116.336 109.874C119.594 109.799 122.875 109.695 126.133 109.789C127.552 109.83 129.489 109.91 130.735 110.603C133.837 112.327 149.091 128.336 152.516 131.956L138.637 145.768C136.283 148.12 133.948 150.491 131.634 152.883C124.737 146.601 117.895 139.163 111.335 132.49C109.182 130.161 109.438 126.333 109.509 123.402C109.659 117.173 108.268 111.082 116.336 109.874Z" fill="url(#{u}1)"/><defs><radialGradient id="{u}0" cx="0" cy="0" r="1" gradientTransform="matrix(165.685 99.9648 -32.9558 165.691 7.91667 43.3999)" gradientUnits="userSpaceOnUse"><stop offset="0.04" stop-color="#426EE0"/><stop offset="0.34" stop-color="#3836CD"/><stop offset="0.6" stop-color="#3658D8"/><stop offset="0.82" stop-color="#3888DB"/><stop offset="1" stop-color="#50B4E3"/></radialGradient><radialGradient id="{u}1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(109 110) rotate(43.7982) scale(50.5693 50.5311)"><stop stop-color="#A1CA00"/><stop offset="0.509615" stop-color="#DEFF5E"/><stop offset="1" stop-color="#D4FF46"/></radialGradient></defs>';
  // 옛 변형 이름도 받는다: base → light, neon·reverse → dark
  var ALIAS = { base: 'light', neon: 'dark', reverse: 'dark' };
  var uid = 0;
  function mark(v) {
    v = ALIAS[v] || v;
    if (v === 'star') return '<svg viewBox="0 0 166 166" width="100%" role="img" aria-label="설디그래픽스 별 마크">' + STAR.replace(/\{u\}/g, 'sgs' + (++uid) + '-') + '</svg>';
    if (v !== 'dark' && v !== 'light') v = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';   // auto = 현재 테마
    var u = 'sgl' + (++uid) + '-';
    return '<svg viewBox="0 0 294 215" width="100%" role="img" aria-label="Sd!">' + LOGO[v].replace(/\{u\}/g, u) + '</svg>';
  }
  function paintMarks(scope) {
    (scope || document).querySelectorAll('.sd-mark').forEach(function (el) {
      el.style.display = 'block';
      el.innerHTML = mark(el.getAttribute('data-v') || 'auto');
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
      '<a class="home" href="index.html"><span class="sd-mark" data-v="auto"></span>' +
      '<span><b>SEOLDI GRAPHICS</b><br><span>Design System · v2.0</span></span></a>' +
      '<nav aria-label="브랜드 시스템">' + links +
      '<button class="theme-btn" type="button" data-theme-btn></button></nav>';
  }
  function drawFoot(el) {
    el.className = 'foot';
    el.innerHTML = '<span>설디그래픽스 브랜드 시스템 · 원본 <code>seoldi-Branding/brand-tokens.css</code> v2.0 · 2026-12-10</span>' +
      '<span class="sd-mark" data-v="auto"></span>';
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
      document.querySelectorAll('.sd-mark[data-v="auto"]').forEach(function (el) { el.innerHTML = mark('auto'); });
      syncBtn();
    });
  });
})();
