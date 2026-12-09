/* seoldi.com/brand — 공통 머리줄·바닥줄·로고·테마 전환
   - 머리줄: <header data-top></header> 자리에 그린다
   - 바닥줄: <footer data-foot></footer> 자리에 그린다
   - 로고:  <span class="sd-mark" data-v="base|reverse|auto"></span>
            base = 기본형(Royal S · Ink d) / reverse = 반전형 Royal 배경용(Peri S · Cream d)
            neon = 반전형 다크 배경용(일렉트릭 블루 S · Cream d · 원본 오렌지 !, 48px 이상이면 S 글로우) / auto = 현재 테마를 따름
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

  // Sd! 레터마크 — viewBox 78×58. 색은 변형별 고정값, auto만 역할 토큰을 따른다.
  var P = {
    bang: 'M77.8712 5.66477C77.8712 2.53621 75.3369 0 72.2108 0C69.0846 0 66.5503 2.53621 66.5503 5.66477V33.7824C66.5503 36.9108 69.0846 39.447 72.2108 39.447C75.3369 39.447 77.8712 36.9108 77.8712 33.7824V5.66477Z',
    dot:  'M72.2751 57.0261C75.437 57.0261 78.0001 54.463 78.0001 51.3011C78.0001 48.1394 75.437 45.5762 72.2751 45.5762C69.1134 45.5762 66.5503 48.1394 66.5503 51.3011C66.5503 54.463 69.1134 57.0261 72.2751 57.0261Z',
    s:    'M77.8711 34.4099C77.8711 37.5732 75.3096 40.1349 72.1547 40.1349C69 40.1349 66.4299 37.5732 66.4299 34.4099C66.4299 28.4012 61.556 23.5273 55.5473 23.5273C49.5388 23.5273 44.6562 28.4012 44.6562 34.4099C44.6562 40.4185 42.4901 45.3869 38.9399 49.3412C34.8482 53.8885 28.9256 56.751 22.3324 56.751C9.99714 56.751 0 46.7538 0 34.4185C0 22.0831 9.98855 12.0774 22.3238 12.0774C25.4871 12.0774 28.0401 14.6391 28.0401 17.8025C28.0401 20.9656 25.4785 23.5188 22.3238 23.5188C16.3066 23.5188 11.4327 28.3927 11.4327 34.4013C11.4327 40.4098 16.3066 45.2924 22.3238 45.2924C28.341 45.2924 33.2064 40.4185 33.2064 34.4013C33.2064 28.3841 35.3725 23.4327 38.9312 19.4787C43.0144 14.9313 48.9457 12.0688 55.5388 12.0688C67.8741 12.0688 77.8711 22.066 77.8711 34.4013V34.4099Z',
    d:    'M61.2637 51.0175C61.2637 54.1808 58.7021 56.7424 55.5474 56.7424C48.9543 56.7424 43.023 53.8799 38.9399 49.3328C42.4987 45.3785 44.6563 40.1436 44.6563 34.4014C44.6563 40.4187 49.5302 45.2926 55.5474 45.2926C58.7107 45.2926 61.2637 47.8543 61.2637 51.009V51.0175Z'
  };
  var COLORS = {
    base:    { s: '#0D21A5', d: '#1A1A1A', b: '#F97316', g: '' },
    reverse: { s: '#B9C7F8', d: '#F5F0E8', b: '#F97316', g: '' },
    neon:    { s: '#3B82F6', d: '#F5F0E8', b: '#F97316', g: 'rgba(59,130,246,.55)' },
    auto:    { s: 'var(--sg-logo-s)', d: 'var(--sg-logo-d)', b: 'var(--sg-logo-bang)', g: 'var(--sg-logo-glow)' }
  };
  var GLOW_MIN = 48;   // 이 너비 이상에서만 글로우. 32px 이하(머리줄·바닥줄)와 인쇄는 단색
  var uid = 0;
  function mark(v, glow) {
    var c = COLORS[v] || COLORS.auto, id = 'sgglow' + (++uid);
    // 글로우: 화면 픽셀 약 12px 번짐 = viewBox 기준으로 환산(가로 78 단위)
    var defs = glow && c.g ? '<defs><filter id="' + id + '" x="-40%" y="-40%" width="180%" height="180%">' +
      '<feDropShadow dx="0" dy="0" stdDeviation="' + glow + '" style="flood-color:' + c.g + '"/></filter></defs>' : '';
    return '<svg viewBox="0 0 78 58" width="100%" role="img" aria-label="Sd!" style="overflow:visible">' + defs +
      '<path d="' + P.bang + '" style="fill:' + c.b + '"/><path d="' + P.dot + '" style="fill:' + c.b + '"/>' +
      '<path d="' + P.s + '" style="fill:' + c.s + '"' + (defs ? ' filter="url(#' + id + ')"' : '') + '/>' +
      '<path d="' + P.d + '" style="fill:' + c.d + '"/></svg>';
  }
  function paintMarks(scope) {
    (scope || document).querySelectorAll('.sd-mark').forEach(function (el) {
      el.style.display = 'block';
      var w = el.getBoundingClientRect().width;
      var glow = w >= GLOW_MIN ? (12 * 78 / w / 2).toFixed(2) : 0;   // 12px 번짐 → stdDeviation(=반경/2)
      el.innerHTML = mark(el.getAttribute('data-v') || 'auto', glow);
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
      syncBtn();
    });
  });
})();
