// design-system.jsx — Seoldi Graphics Design System v1.0
// Layout structure inspired by Montage (wanteddev/montage-web):
//   sticky GNB · sticky LNB · max-width 840 content · sticky right TOC
// Requires brand.jsx loaded first (SG tokens + SGLogoMark).

'use strict';

// ── Layout constants (mirroring Montage dimensions) ───────────────────────────
const GNB_H  = 56;    // --gnb-height
const LNB_W  = 220;   // left nav width
const TOC_W  = 164;   // right TOC width (visible xl+)
const PAGE_MAX = 1360; // outer max-width
const CONTENT_MAX = 840; // content column max-width (Montage: min(840px, 100%))

const NAV_GROUPS = [
  { group: 'FOUNDATION', items: [
    { id: 'colors',    label: 'Colors' },
    { id: 'type',      label: 'Typography' },
    { id: 'logo',      label: 'Logo & Mark' },
  ]},
  { group: 'COMPONENTS', items: [
    { id: 'buttons',   label: 'Buttons' },
    { id: 'badges',    label: 'Badges & Tags' },
    { id: 'cards',     label: 'Cards' },
    { id: 'accents',   label: 'Accents & Dividers' },
  ]},
  { group: 'RESOURCES', items: [
    { id: 'downloads', label: 'Downloads' },
    { id: 'changelog', label: 'Changelog' },
  ]},
];

const ALL_IDS = NAV_GROUPS.flatMap(g => g.items.map(i => i.id));

// ── Hooks ─────────────────────────────────────────────────────────────────────
function useCopy(text) {
  const [copied, setCopied] = React.useState(false);
  const copy = React.useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }, [text]);
  return [copied, copy];
}

// Mirrors Montage's throttled scroll visibility check
function useActiveSection() {
  const [active, setActive] = React.useState('colors');
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter(e => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: `-${GNB_H + 8}px 0px -60% 0px`, threshold: 0 }
    );
    ALL_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}

// ── GNB (Global Nav Bar) — sticky, Royal Blue, blur ──────────────────────────
// Montage: position sticky, backdrop-filter blur(32px)
// Seoldi: keeps Royal Blue brand color, adds blur overlay effect
function GNB() {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 200, width: '100%',
      height: GNB_H, background: SG.royal,
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(185,199,248,0.12)',
    }}>
      <div style={{
        maxWidth: PAGE_MAX, margin: '0 auto', height: '100%',
        display: 'flex', alignItems: 'center',
        padding: '0 24px', gap: 12,
      }}>
        <a href="https://seoldi.com" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
          <SGLogoMark size={26} cdColor={SG.peri} bangColor={SG.orange} footColor={SG.cream} />
          <span style={{ fontFamily: SG.sans, fontWeight: 800, fontSize: 13, color: SG.cream, letterSpacing: '0.08em' }}>
            SEOLDI GRAPHICS
          </span>
        </a>
        <div style={{ width: 1, height: 16, background: 'rgba(185,199,248,0.22)', flexShrink: 0, marginLeft: 4 }} />
        {/* Nav links — Montage-style horizontal navigation */}
        <nav style={{ display: 'flex', gap: 0, height: '100%', alignItems: 'center' }}>
          {[
            { label: 'Design System', active: true },
            { label: 'Brand Guide',   href: 'guideline.html' },
            { label: 'IG Templates',  href: 'Seoldi Instagram Templates.html' },
          ].map(item => (
            <a key={item.label}
              href={item.href || '#'}
              style={{
                fontFamily: SG.kr, fontSize: 13, fontWeight: item.active ? 700 : 500,
                color: item.active ? SG.cream : SG.peri,
                opacity: item.active ? 1 : 0.6,
                textDecoration: 'none', padding: '0 14px', height: '100%',
                display: 'flex', alignItems: 'center', letterSpacing: '-0.01em',
                borderBottom: item.active ? `2px solid ${SG.orange}` : '2px solid transparent',
                transition: 'opacity 0.2s, border-color 0.2s',
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div style={{ flex: 1 }} />
        <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.peri, opacity: 0.5, letterSpacing: '0.16em' }}>v1.0</span>
        <a href="https://github.com/seoldi/seoldi-design-system" target="_blank"
          style={{ fontFamily: SG.mono, fontSize: 10, color: SG.peri, opacity: 0.5, letterSpacing: '0.1em', textDecoration: 'none' }}>
          GitHub →
        </a>
      </div>
    </header>
  );
}

// ── LNB (Left Nav Bar) — sticky, Montage-style ───────────────────────────────
// Montage: position sticky, top: var(--gnb-height), height: calc(100dvh - gnb-height)
// 56px top padding (matching Montage's `padding: '56px var(--lnb-padding) 20px'`)
function LNBLink({ item, active }) {
  const on = active === item.id;
  return (
    <a href={`#${item.id}`} style={{
      display: 'flex', alignItems: 'center', height: 32,
      padding: '0 16px 0 20px', textDecoration: 'none',
      fontFamily: SG.kr, fontSize: 13, fontWeight: on ? 700 : 400,
      color: on ? SG.royal : SG.ink,
      opacity: on ? 1 : 0.52,
      borderLeft: on ? `2px solid ${SG.orange}` : '2px solid transparent',
      background: on ? 'rgba(13,33,165,0.04)' : 'transparent',
      transition: 'opacity 0.18s, border-color 0.18s, background 0.18s',
      letterSpacing: '-0.01em',
    }}>
      {item.label}
    </a>
  );
}

function LNB({ active }) {
  return (
    <aside style={{
      position: 'sticky', top: GNB_H, alignSelf: 'flex-start',
      width: LNB_W, height: `calc(100dvh - ${GNB_H}px)`,
      overflowY: 'auto', flexShrink: 0,
      borderRight: `1px solid ${SG.creamDk}`,
      background: '#fff',
    }}>
      {/* Brand mark in LNB — compact (Montage-style logo in sidebar) */}
      <div style={{ padding: '20px 20px 16px', display: 'flex', alignItems: 'center', gap: 8, borderBottom: `1px solid ${SG.creamDk}`, marginBottom: 8 }}>
        <SGLogoMark size={18} cdColor={SG.royal} bangColor={SG.orange} footColor={SG.ink} />
        <div>
          <div style={{ fontFamily: SG.sans, fontWeight: 800, fontSize: 10, color: SG.royal, letterSpacing: '0.1em' }}>SEOLDI</div>
          <div style={{ fontFamily: SG.mono, fontSize: 7, color: SG.inkSoft, letterSpacing: '0.18em', opacity: 0.45, marginTop: 1 }}>DESIGN SYSTEM</div>
        </div>
      </div>

      {/* Nav groups — Montage: caption2 group label + links */}
      <nav style={{ padding: '8px 0 24px' }}>
        {NAV_GROUPS.map(g => (
          <div key={g.group} style={{ marginBottom: 4 }}>
            <div style={{
              padding: '10px 20px 6px', fontFamily: SG.mono, fontSize: 9,
              fontWeight: 700, letterSpacing: '0.22em',
              color: SG.inkSoft, opacity: 0.38,
            }}>
              {g.group}
            </div>
            {g.items.map(item => <LNBLink key={item.id} item={item} active={active} />)}
          </div>
        ))}
      </nav>

      {/* LNB footer */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '12px 20px', borderTop: `1px solid ${SG.creamDk}`, background: '#fff' }}>
        <div style={{ fontFamily: SG.mono, fontSize: 8, color: SG.inkSoft, opacity: 0.35, letterSpacing: '0.14em', lineHeight: 1.8 }}>
          v1.0 · 2025<br />© 설디그래픽스
        </div>
      </div>
    </aside>
  );
}

// ── Right TOC (Table of Contents) — sticky, Montage-style ────────────────────
// Montage: width 160px, "On this page" label, throttled scroll tracking
// Shows all sections; highlights active via IntersectionObserver
function RightTOC({ active }) {
  const flat = NAV_GROUPS.flatMap(g => g.items);
  return (
    <aside style={{
      position: 'sticky', top: GNB_H, alignSelf: 'flex-start',
      width: TOC_W, height: `calc(100dvh - ${GNB_H}px)`,
      overflowY: 'auto', flexShrink: 0,
      padding: `${GNB_H}px 0 20px`,
    }}>
      <div style={{
        padding: '0 20px 10px', fontFamily: SG.sans,
        fontSize: 12, fontWeight: 700,
        color: SG.ink, letterSpacing: '-0.01em',
        opacity: 0.85,
      }}>
        On this page
      </div>
      <nav>
        {flat.map(item => {
          const on = active === item.id;
          return (
            <a key={item.id} href={`#${item.id}`} style={{
              display: 'block', padding: '4px 20px',
              fontFamily: SG.kr, fontSize: 12, textDecoration: 'none',
              color: on ? SG.royal : SG.ink,
              fontWeight: on ? 700 : 400,
              opacity: on ? 1 : 0.45,
              transition: 'color 0.18s, opacity 0.18s',
              letterSpacing: '-0.01em',
            }}>
              {item.label}
            </a>
          );
        })}
      </nav>
    </aside>
  );
}

// ── Shared content primitives ─────────────────────────────────────────────────
// Montage: section padding 56px top, content max-width 840px
function Sec({ id, children, first }) {
  return (
    <section id={id} style={{
      paddingTop: first ? 0 : 56,
      paddingBottom: 72,
      borderTop: first ? 'none' : `1px solid ${SG.creamDk}`,
    }}>
      {children}
    </section>
  );
}

// Section title — Montage uses Typography display3 + body2-reading
// Seoldi: keep orange eyebrow accent line (brand identity)
function SectionHead({ id, eyebrow, title, desc }) {
  return (
    <div style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
        <div style={{ width: 24, height: 3, background: SG.orange, flexShrink: 0 }} />
        <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, letterSpacing: '0.26em', fontWeight: 600, opacity: 0.55 }}>
          {eyebrow}
        </span>
      </div>
      {/* data-heading for future TOC auto-detection */}
      <h2 id={id} data-heading style={{ margin: 0, fontFamily: SG.sans, fontWeight: 800, fontSize: 32, color: SG.ink, letterSpacing: '-0.025em', lineHeight: 1.08 }}>
        {title}
      </h2>
      {desc && (
        <p style={{ margin: '10px 0 0', fontFamily: SG.kr, fontSize: 14, color: SG.inkSoft, lineHeight: 1.75, maxWidth: 600, opacity: 0.82 }}>
          {desc}
        </p>
      )}
    </div>
  );
}

function Panel({ label, children, style: sx }) {
  return (
    <div style={{ background: '#fff', border: `1px solid ${SG.creamDk}`, borderRadius: 12, overflow: 'hidden', ...sx }}>
      {label && (
        <div style={{ padding: '7px 18px', borderBottom: `1px solid ${SG.creamDk}`, background: '#FAFAF9', fontFamily: SG.mono, fontSize: 9, color: SG.royal, letterSpacing: '0.24em', fontWeight: 700 }}>
          {label}
        </div>
      )}
      {children}
    </div>
  );
}

// Code block — Montage uses their own CodeBlock with copy
// Seoldi: dark theme code block with copy button
function CodeBlock({ code, lang = 'HTML' }) {
  const [copied, copy] = useCopy(code);
  return (
    <div style={{ background: '#0F1117', borderRadius: 10, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '7px 16px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <span style={{ fontFamily: SG.mono, fontSize: 9, color: '#5A6478', letterSpacing: '0.24em' }}>{lang}</span>
        <button onClick={copy} style={{ fontFamily: SG.mono, fontSize: 11, color: copied ? SG.orange : '#5A6478', background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '0.18em', fontWeight: copied ? 700 : 400, transition: 'color 0.2s', padding: '2px 6px' }}>
          {copied ? '✓ COPIED' : 'COPY'}
        </button>
      </div>
      <pre style={{ margin: 0, padding: '16px 18px', fontFamily: SG.mono, fontSize: 12.5, color: '#CDD7E5', overflowX: 'auto', lineHeight: 1.75, whiteSpace: 'pre' }}>
        {code}
      </pre>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════
// FOUNDATION · 01 — Colors
// ════════════════════════════════════════════════════════════════════════

const COLOR_TOKENS = [
  { name: 'Royal Blue',  hex: '#0D21A5', v: '--sg-royal',    role: 'PRIMARY · 60%', note: '주 배경 · 강조 영역 · 로고 S',         bordered: false },
  { name: 'Cream',       hex: '#F5F0E8', v: '--sg-cream',    role: 'BASE · 25%',    note: '기본 배경 · 반전 텍스트',               bordered: true  },
  { name: 'Orange',      hex: '#F97316', v: '--sg-orange',   role: 'ACCENT · 15%',  note: 'CTA · 강조 라인 전용 — 배경 금지',     bordered: false },
  { name: 'Periwinkle',  hex: '#B9C7F8', v: '--sg-peri',     role: 'SUPPORT',       note: '블루 배경 위 서브 텍스트',              bordered: false },
  { name: 'Ink Black',   hex: '#1A1A1A', v: '--sg-ink',      role: 'DARK',          note: '다크 베이스 · 본문 텍스트',             bordered: false },
  { name: 'Royal Dark',  hex: '#091676', v: '--sg-royal-dk', role: 'SUB',           note: '블루 위 중첩 박스',                     bordered: false },
  { name: 'Cream Dark',  hex: '#E8E0D2', v: '--sg-cream-dk', role: 'SUB',           note: '크림 배경 구분선 · 테두리',             bordered: true  },
  { name: 'Ink Soft',    hex: '#2A2A2A', v: '--sg-ink-soft', role: 'SUB',           note: '인크 위 중첩 박스',                     bordered: false },
];

function ColorSwatch({ c }) {
  const [ch, copyH] = useCopy(c.hex);
  const [cv, copyV] = useCopy(`var(${c.v})`);
  return (
    <div style={{ border: `1px solid ${SG.creamDk}`, borderRadius: 10, overflow: 'hidden', background: '#fff' }}>
      <button onClick={copyH} style={{
        display: 'block', width: '100%', height: 64, background: c.hex,
        border: 'none', cursor: 'pointer',
        borderBottom: c.bordered ? `1px solid ${SG.creamDk}` : 'none',
        position: 'relative',
      }}>
        {ch && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontFamily: SG.mono, fontSize: 11, color: '#fff', fontWeight: 700 }}>✓</span>
          </div>
        )}
      </button>
      <div style={{ padding: '9px 12px' }}>
        <div style={{ fontFamily: SG.sans, fontWeight: 700, fontSize: 12, color: SG.ink }}>{c.name}</div>
        <div style={{ display: 'flex', gap: 4, marginTop: 5, flexWrap: 'wrap' }}>
          <button onClick={copyH} style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, background: 'rgba(0,0,0,0.05)', border: 'none', padding: '2px 5px', borderRadius: 3, cursor: 'pointer' }}>
            {ch ? '✓' : c.hex}
          </button>
          <button onClick={copyV} style={{ fontFamily: SG.mono, fontSize: 9, color: SG.royal, background: 'rgba(13,33,165,0.07)', border: 'none', padding: '2px 5px', borderRadius: 3, cursor: 'pointer' }}>
            {cv ? '✓' : c.v}
          </button>
        </div>
        <div style={{ marginTop: 5, fontFamily: SG.kr, fontSize: 11, color: SG.inkSoft, opacity: 0.72, lineHeight: 1.4 }}>{c.note}</div>
        <div style={{ marginTop: 4, fontFamily: SG.mono, fontSize: 9, color: SG.orange, fontWeight: 700, letterSpacing: '0.1em' }}>{c.role}</div>
      </div>
    </div>
  );
}

function SectionColors() {
  return (
    <Sec id="colors" first>
      <SectionHead id="colors-heading" eyebrow="FOUNDATION · 01" title="Colors"
        desc="5가지 컬러로 구성된 브랜드 팔레트. Royal Blue 60% · Cream 25% · Orange 15% 비율을 유지합니다. Orange는 배경으로 사용하지 않습니다." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 12 }}>
        {COLOR_TOKENS.map(c => <ColorSwatch key={c.v} c={c} />)}
      </div>
      <div style={{ height: 34, display: 'flex', borderRadius: 8, overflow: 'hidden', border: `1px solid ${SG.creamDk}` }}>
        <div style={{ flex: 60, background: SG.royal, display: 'flex', alignItems: 'center', padding: '0 14px' }}>
          <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.peri, letterSpacing: '0.14em', fontWeight: 600 }}>60% ROYAL BLUE</span>
        </div>
        <div style={{ flex: 25, background: SG.cream, display: 'flex', alignItems: 'center', padding: '0 12px', borderLeft: `1px solid ${SG.creamDk}`, borderRight: `1px solid ${SG.creamDk}` }}>
          <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.ink, letterSpacing: '0.12em', fontWeight: 600 }}>25% CREAM</span>
        </div>
        <div style={{ flex: 15, background: SG.orange, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: SG.mono, fontSize: 9, color: '#fff', letterSpacing: '0.1em', fontWeight: 700 }}>15%</span>
        </div>
      </div>
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// FOUNDATION · 02 — Typography
// ════════════════════════════════════════════════════════════════════════

const TYPE_SCALE = [
  { name: 'Display', px: 96, fw: 800, var: '--sg-text-display', use: '카드 헤드라인',   s: 'Design.' },
  { name: 'H1',      px: 64, fw: 800, var: '--sg-text-h1',      use: '섹션 제목',       s: 'Brand System.' },
  { name: 'H2',      px: 40, fw: 700, var: '--sg-text-h2',      use: '서브섹션',        s: 'Component Lib.' },
  { name: 'Body L',  px: 24, fw: 600, var: '--sg-text-body-l',  use: '리드 본문',       s: '기획부터 구현까지.' },
  { name: 'Body',    px: 16, fw: 400, var: '--sg-text-body',    use: '기본 본문',       s: '설디그래픽스가 잇습니다.' },
  { name: 'Caption', px: 12, fw: 600, var: '--sg-text-caption', use: '메타 · 라벨',     s: 'SEOLDI · GRAPHICS · 2025' },
];

function SectionTypography() {
  const fonts = [
    { label: 'PRIMARY · LATIN', name: 'Montserrat',     weights: '800 / 700 / 400', sample: 'Aa',    bg: SG.royal,   fg: SG.cream,   sub: SG.peri,    font: SG.sans   },
    { label: 'SECONDARY · KR',  name: 'Pretendard',     weights: '700 / 500 / 400', sample: '가나다', bg: SG.cream,   fg: SG.royal,   sub: SG.inkSoft, font: SG.kr,  bordered: true },
    { label: 'ACCENT · CODE',   name: 'JetBrains Mono', weights: '700 / 400',       sample: '</>',   bg: SG.ink,     fg: SG.orange,  sub: SG.peri,    font: SG.mono   },
  ];
  return (
    <Sec id="type">
      <SectionHead id="type-heading" eyebrow="FOUNDATION · 02" title="Typography"
        desc="영문 Montserrat · 한글 Pretendard · 코드 JetBrains Mono. 세 폰트의 역할이 명확하게 구분됩니다." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 12 }}>
        {fonts.map(f => (
          <div key={f.name} style={{ background: f.bg, borderRadius: 12, padding: '22px 22px 18px', border: f.bordered ? `1px solid ${SG.creamDk}` : 'none' }}>
            <div style={{ fontFamily: SG.mono, fontSize: 9, color: f.sub, letterSpacing: '0.26em', opacity: 0.65 }}>{f.label}</div>
            <div style={{ fontFamily: f.font, fontWeight: 800, fontSize: 52, lineHeight: 1, color: f.fg, letterSpacing: '-0.02em', margin: '10px 0 8px' }}>{f.sample}</div>
            <div style={{ fontFamily: SG.sans, fontWeight: 800, fontSize: 14, color: f.fg }}>{f.name}</div>
            <div style={{ fontFamily: SG.mono, fontSize: 10, color: f.sub, opacity: 0.6, marginTop: 3, letterSpacing: '0.1em' }}>fw {f.weights}</div>
          </div>
        ))}
      </div>
      <Panel label="TYPE SCALE · MONTSERRAT">
        {TYPE_SCALE.map((t, i) => (
          <div key={t.name} style={{ display: 'grid', gridTemplateColumns: '64px 52px 1fr 168px 108px', alignItems: 'center', gap: 10, padding: '10px 18px', borderTop: i === 0 ? 'none' : `1px solid ${SG.creamDk}` }}>
            <div style={{ fontFamily: SG.mono, fontSize: 10, color: SG.orange, fontWeight: 700, letterSpacing: '0.1em' }}>{t.px}px</div>
            <div style={{ fontFamily: SG.mono, fontSize: 9, color: SG.inkSoft, opacity: 0.55 }}>{t.name}</div>
            <div style={{ fontFamily: SG.sans, fontWeight: t.fw, fontSize: Math.min(t.px, 44), color: SG.ink, lineHeight: 1, letterSpacing: '-0.01em', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>{t.s}</div>
            <div style={{ fontFamily: SG.mono, fontSize: 9, color: SG.royal, opacity: 0.75 }}>{t.var}</div>
            <div style={{ fontFamily: SG.kr, fontSize: 11, color: SG.inkSoft, opacity: 0.8 }}>{t.use}</div>
          </div>
        ))}
      </Panel>
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// FOUNDATION · 03 — Logo & Mark
// ════════════════════════════════════════════════════════════════════════

const LOGO_VARIANTS = [
  { name: '기본형', en: 'CREAM BASE', bg: SG.cream,  cd: SG.royal, foot: SG.ink,   use: 'SNS 메인 · 명함 앞면 · 웹 헤더',   bordered: true },
  { name: '반전형', en: 'BLUE · DARK BASE', bg: SG.royal, cd: SG.peri, foot: SG.cream, use: 'Royal · Ink 배경 공용 — SNS 강조 카드 · 명함 뒷면 · 다크 콘텐츠' },
];

function SectionLogo() {
  return (
    <Sec id="logo">
      <SectionHead id="logo-heading" eyebrow="FOUNDATION · 03" title="Logo & Mark"
        desc="Sd! 레터마크: S(설 · Royal Blue) + d(디 · Ink) + !(Orange). 아래 두 가지 색 조합(기본형 · 반전형)으로만 사용합니다." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10, marginBottom: 12 }}>
        {LOGO_VARIANTS.map(v => (
          <div key={v.name} style={{ border: `1px solid ${v.bordered ? SG.creamDk : 'transparent'}`, borderRadius: 12, overflow: 'hidden' }}>
            <div style={{ background: v.bg, aspectRatio: '4/3', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <SGLogoMark size={80} cdColor={v.cd} bangColor={SG.orange} footColor={v.foot} />
              <div style={{ position: 'absolute', top: 12, left: 14, fontFamily: SG.mono, fontSize: 9, letterSpacing: '0.2em', fontWeight: 700, color: v.bg === SG.royal ? SG.peri : SG.inkSoft, opacity: 0.5 }}>{v.en}</div>
            </div>
            <div style={{ padding: '14px 16px', background: '#fff', borderTop: `1px solid ${SG.creamDk}` }}>
              <div style={{ fontFamily: SG.sans, fontWeight: 800, fontSize: 14, color: SG.ink }}>{v.name}</div>
              <div style={{ marginTop: 4, fontFamily: SG.kr, fontSize: 11, color: SG.inkSoft, lineHeight: 1.5 }}>{v.use}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 10 }}>
        <Panel label="MINIMUM SIZE">
          <div style={{ padding: '18px 20px', display: 'flex', gap: 22, alignItems: 'flex-end' }}>
            {[{ s: 56, l: '40px\nWEB' }, { s: 34, l: '24px\nUI' }, { s: 22, l: '16px\nMIN' }].map(m => (
              <div key={m.l} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                <SGLogoMark size={m.s} cdColor={SG.royal} bangColor={SG.orange} footColor={SG.ink} />
                <div style={{ fontFamily: SG.mono, fontSize: 8, color: SG.inkSoft, letterSpacing: '0.12em', textAlign: 'center', whiteSpace: 'pre', opacity: 0.6 }}>{m.l}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: '0 20px 16px', fontFamily: SG.kr, fontSize: 11, color: SG.inkSoft, lineHeight: 1.6, opacity: 0.8 }}>
            인쇄 최소 <strong style={{ color: SG.royal }}>10mm</strong> · 디지털 최소 <strong style={{ color: SG.royal }}>16px</strong>
          </div>
        </Panel>
        <Panel label="DON'T — 사용 금지">
          <div style={{ padding: '14px 16px', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 8 }}>
            {[
              { l: '컬러 임의 변경', f: s => <SGLogoMark size={s} cdColor="#22A06B" bangColor="#E94B4B" footColor={SG.inkSoft} /> },
              { l: '왜곡 · 늘림',   f: s => <div style={{ transform: 'scaleX(0.55)', transformOrigin: 'center' }}><SGLogoMark size={s} cdColor={SG.royal} bangColor={SG.orange} footColor={SG.ink} /></div> },
              { l: '그림자 효과',   f: s => <div style={{ filter: 'drop-shadow(0 6px 12px rgba(13,33,165,0.7))' }}><SGLogoMark size={s} cdColor={SG.royal} bangColor={SG.orange} footColor={SG.ink} /></div> },
              { l: '회전',          f: s => <div style={{ transform: 'rotate(-20deg)' }}><SGLogoMark size={s} cdColor={SG.royal} bangColor={SG.orange} footColor={SG.ink} /></div> },
              { l: '저대비 배경',   f: s => <SGLogoMark size={s} cdColor={SG.peri} bangColor="#FBD38D" footColor="#A0AEC0" />, bg: SG.peri },
            ].map((d, i) => (
              <div key={i} style={{ background: d.bg || SG.cream, border: `1px solid ${SG.creamDk}`, borderRadius: 8, aspectRatio: '1/1', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, padding: 8, position: 'relative', overflow: 'hidden' }}>
                {d.f(36)}
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.15 }}>
                  <line x1="0" y1="0" x2="100" y2="100" stroke="#E53E3E" strokeWidth="1.5" />
                  <line x1="100" y1="0" x2="0" y2="100" stroke="#E53E3E" strokeWidth="1.5" />
                </svg>
                <div style={{ fontFamily: SG.kr, fontSize: 9, color: SG.ink, textAlign: 'center', lineHeight: 1.25, opacity: 0.6 }}>{d.l}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// COMPONENTS · 01 — Buttons
// ════════════════════════════════════════════════════════════════════════

const BTN_BASE = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  borderRadius: 100, fontFamily: "'Montserrat', sans-serif", fontWeight: 700,
  letterSpacing: '0.05em', cursor: 'pointer', lineHeight: 1, border: 'none',
};

const BUTTON_VARIANTS = [
  { label: 'Primary', cls: 'sg-btn-primary',  s: { background: '#0D21A5', color: '#F5F0E8' },                           note: '주요 CTA. 화면당 1개 권장' },
  { label: 'Outline', cls: 'sg-btn-outline',  s: { background: 'transparent', color: '#0D21A5', border: '2px solid #0D21A5' }, note: 'Primary와 함께 쓰는 보조 액션' },
  { label: 'Ghost',   cls: 'sg-btn-ghost',    s: { background: 'transparent', color: '#1A1A1A', border: '2px solid #E8E0D2' }, note: '가장 가벼운 3차 액션' },
  { label: 'Dark',    cls: 'sg-btn-dark',     s: { background: '#1A1A1A', color: '#F5F0E8' },                           note: '블루·크림 배경 위 강조' },
  { label: 'Orange',  cls: 'sg-btn-orange',   s: { background: 'transparent', color: '#F97316', border: '2px solid #F97316' }, note: 'CTA · 강조 전용' },
];

const BTN_CODE =
`<button class="sg-btn sg-btn-primary">Primary</button>
<button class="sg-btn sg-btn-outline">Outline</button>
<button class="sg-btn sg-btn-ghost">Ghost</button>
<button class="sg-btn sg-btn-dark">Dark</button>
<button class="sg-btn sg-btn-orange">Orange</button>

<!-- 크기 조합 -->
<button class="sg-btn sg-btn-primary sg-btn-sm">Small</button>
<button class="sg-btn sg-btn-primary">Default</button>
<button class="sg-btn sg-btn-primary sg-btn-lg">Large</button>`;

function SectionButtons() {
  const sizes = [
    { p: '7px 14px',  fs: 11 },
    { p: '11px 20px', fs: 13 },
    { p: '14px 26px', fs: 14 },
  ];
  return (
    <Sec id="buttons">
      <SectionHead id="buttons-heading" eyebrow="COMPONENTS · 01" title="Buttons"
        desc="5가지 variant × 3 size. sg-components.css 로드 후 클래스만으로 사용 가능합니다." />
      <Panel style={{ marginBottom: 12 }}>
        <div style={{ overflowX: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', minWidth: 520 }}>
            {BUTTON_VARIANTS.map((v, vi) => (
              <div key={v.label} style={{ padding: '20px 14px', borderRight: vi < 4 ? `1px dashed ${SG.creamDk}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
                {sizes.map((sz, si) => (
                  <button key={si} style={{ ...BTN_BASE, ...v.s, padding: sz.p, fontSize: sz.fs }}>{v.label}</button>
                ))}
              </div>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', borderTop: `1px solid ${SG.creamDk}`, minWidth: 520 }}>
            {BUTTON_VARIANTS.map((v, vi) => (
              <div key={v.label} style={{ padding: '10px 14px', borderRight: vi < 4 ? `1px dashed ${SG.creamDk}` : 'none' }}>
                <div style={{ fontFamily: SG.mono, fontSize: 9, color: SG.royal, fontWeight: 700, letterSpacing: '0.1em', marginBottom: 4 }}>.{v.cls}</div>
                <div style={{ fontFamily: SG.kr, fontSize: 10, color: SG.inkSoft, lineHeight: 1.5, opacity: 0.8 }}>{v.note}</div>
              </div>
            ))}
          </div>
        </div>
      </Panel>
      <CodeBlock code={BTN_CODE} lang="HTML" />
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// COMPONENTS · 02 — Badges & Tags
// ════════════════════════════════════════════════════════════════════════

const TAG_BASE = {
  display: 'inline-flex', alignItems: 'center',
  padding: '4px 12px', borderRadius: 4,
  fontFamily: "'Montserrat', sans-serif", fontWeight: 700,
  fontSize: 11, letterSpacing: '0.16em', lineHeight: 1,
};

const BADGE_GROUPS = [
  { label: 'SOLID', items: [
    { text: 'UI/UX',  s: { ...TAG_BASE, background: '#0D21A5', color: '#F5F0E8' } },
    { text: 'WEB',    s: { ...TAG_BASE, background: '#1A1A1A', color: '#F5F0E8' } },
    { text: 'BRAND',  s: { ...TAG_BASE, background: '#F97316', color: '#F5F0E8' } },
    { text: 'DESIGN', s: { ...TAG_BASE, background: '#F5F0E8', color: '#0D21A5', border: '1px solid #E8E0D2' } },
  ]},
  { label: 'OUTLINE', items: [
    { text: 'UI/UX',  s: { ...TAG_BASE, background: 'transparent', color: '#0D21A5', border: '1.5px solid #0D21A5' } },
    { text: 'WEB',    s: { ...TAG_BASE, background: 'transparent', color: '#1A1A1A', border: '1.5px solid #E8E0D2' } },
    { text: 'BRAND',  s: { ...TAG_BASE, background: 'rgba(249,115,22,0.08)', color: '#F97316', border: '1.5px solid #F97316' } },
  ]},
  { label: 'PILL', items: [
    { text: 'UI/UX',  s: { ...TAG_BASE, borderRadius: 100, padding: '5px 14px', background: '#0D21A5', color: '#F5F0E8' } },
    { text: 'v1.0',   s: { ...TAG_BASE, borderRadius: 100, padding: '5px 14px', background: '#F5F0E8', color: '#0D21A5', border: '1px solid #E8E0D2' } },
    { text: 'LIVE',   s: { ...TAG_BASE, borderRadius: 100, padding: '5px 14px', background: 'rgba(249,115,22,0.1)', color: '#F97316' } },
  ]},
];

const BADGE_CODE =
`<!-- Solid -->
<span class="sg-tag sg-tag-royal">UI/UX</span>
<span class="sg-tag sg-tag-dark">WEB</span>
<span class="sg-tag sg-tag-orange">BRAND</span>
<span class="sg-tag sg-tag-cream">DESIGN</span>

<!-- Outline -->
<span class="sg-tag sg-tag-outline-royal">UI/UX</span>
<span class="sg-tag sg-tag-outline-dark">WEB</span>
<span class="sg-tag sg-tag-outline-orange">BRAND</span>

<!-- Pill (add sg-pill) -->
<span class="sg-tag sg-pill sg-tag-royal">UI/UX</span>
<span class="sg-tag sg-pill sg-tag-cream">v1.0</span>`;

function SectionBadges() {
  return (
    <Sec id="badges">
      <SectionHead id="badges-heading" eyebrow="COMPONENTS · 02" title="Badges & Tags"
        desc="Solid · Outline · Pill 세 가지 형태. 카테고리 라벨, 상태 표시, 버전 배지에 활용합니다." />
      <Panel style={{ marginBottom: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {BADGE_GROUPS.map((g, gi) => (
            <div key={g.label} style={{ padding: '18px', borderRight: gi < 2 ? `1px solid ${SG.creamDk}` : 'none' }}>
              <div style={{ fontFamily: SG.mono, fontSize: 9, color: SG.royal, letterSpacing: '0.22em', fontWeight: 700, marginBottom: 14 }}>{g.label}</div>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                {g.items.map((it, i) => <span key={i} style={it.s}>{it.text}</span>)}
              </div>
            </div>
          ))}
        </div>
      </Panel>
      <CodeBlock code={BADGE_CODE} lang="HTML" />
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// COMPONENTS · 03 — Cards
// ════════════════════════════════════════════════════════════════════════

function MiniCard({ variant }) {
  const dark = variant === 'dark';
  const blue = variant === 'blue';
  const bg = dark ? SG.ink : blue ? SG.royal : '#fff';
  const titleC = (dark || blue) ? SG.cream : SG.royal;
  const descC = (dark || blue) ? SG.peri : '#666';
  const imgBg = dark ? SG.royalDk : blue ? 'rgba(255,255,255,0.12)' : SG.peri;
  const divC = (dark || blue) ? 'rgba(185,199,248,0.18)' : SG.creamDk;
  return (
    <div style={{ background: bg, border: !(dark || blue) ? `1px solid ${SG.creamDk}` : 'none', borderRadius: 10, overflow: 'hidden' }}>
      <div style={{ width: '100%', aspectRatio: '4/3', background: imgBg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <SGLogoMark size={32} cdColor={(dark || blue) ? SG.peri : SG.royal} bangColor={SG.orange} footColor={dark || blue ? SG.cream : SG.ink} />
      </div>
      <div style={{ padding: '12px 14px' }}>
        <span style={{ fontFamily: "'Montserrat',sans-serif", fontWeight: 700, fontSize: 9, letterSpacing: '0.14em', background: SG.royal, color: SG.cream, padding: '3px 6px', borderRadius: 3 }}>UI/UX</span>
        <div style={{ marginTop: 6, fontFamily: "'Montserrat',sans-serif", fontWeight: 800, fontSize: 12, color: titleC, letterSpacing: '-0.01em' }}>프로젝트 제목</div>
        <div style={{ marginTop: 3, fontFamily: SG.kr, fontSize: 10, color: descC, lineHeight: 1.5, opacity: 0.85 }}>짧은 설명 텍스트입니다.</div>
        <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px solid ${divC}`, display: 'flex', justifyContent: 'space-between', fontFamily: SG.mono, fontSize: 9, color: SG.orange, letterSpacing: '0.12em', fontWeight: 700 }}>
          <span>2025</span><span>VIEW →</span>
        </div>
      </div>
    </div>
  );
}

const CARD_CODE =
`<!-- Light (default) -->
<div class="sg-card">
  <div class="sg-card-img"></div>
  <div class="sg-card-body">
    <div class="sg-card-tag">
      <span class="sg-tag sg-tag-royal">UI/UX</span>
    </div>
    <div class="sg-card-title">프로젝트 제목</div>
    <p class="sg-card-desc">짧은 설명 텍스트입니다.</p>
    <div class="sg-card-meta">
      <span>2025</span>
      <span>VIEW →</span>
    </div>
  </div>
</div>

<!-- Dark variant: class="sg-card sg-card-dark" -->
<!-- Blue variant: class="sg-card sg-card-blue" -->`;

function SectionCards() {
  return (
    <Sec id="cards">
      <SectionHead id="cards-heading" eyebrow="COMPONENTS · 03" title="Cards"
        desc="Light · Dark · Blue 세 가지 variant. sg-card 기본 클래스에 modifier를 조합합니다." />
      <Panel style={{ marginBottom: 12 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)' }}>
          {[
            { v: 'light', l: 'LIGHT · .sg-card' },
            { v: 'dark',  l: 'DARK · .sg-card-dark' },
            { v: 'blue',  l: 'BLUE · .sg-card-blue' },
          ].map(({ v, l }, i) => (
            <div key={v} style={{ padding: '18px', borderRight: i < 2 ? `1px solid ${SG.creamDk}` : 'none' }}>
              <div style={{ fontFamily: SG.mono, fontSize: 9, color: SG.royal, letterSpacing: '0.2em', fontWeight: 700, marginBottom: 12 }}>{l}</div>
              <MiniCard variant={v} />
            </div>
          ))}
        </div>
      </Panel>
      <CodeBlock code={CARD_CODE} lang="HTML" />
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// COMPONENTS · 04 — Accents & Dividers
// ════════════════════════════════════════════════════════════════════════

const ACCENT_CODE =
`<!-- Orange accent lines -->
<span class="sg-accent-line"></span>
<span class="sg-accent-line sg-accent-line-sm"></span>
<span class="sg-accent-line sg-accent-line-lg"></span>

<!-- Eyebrow pattern -->
<div class="sg-eyebrow">
  <span class="sg-accent-line sg-accent-line-sm"></span>
  <span class="sg-eyebrow-text">SECTION · LABEL</span>
  <span class="sg-eyebrow-line"></span>
</div>
<h2>섹션 제목</h2>

<!-- Dividers -->
<hr class="sg-divider">
<hr class="sg-divider sg-divider-dark">`;

function SectionAccents() {
  return (
    <Sec id="accents">
      <SectionHead id="accents-heading" eyebrow="COMPONENTS · 04" title="Accents & Dividers"
        desc="Orange 액센트 라인이 브랜드 포인트의 핵심입니다. Eyebrow 패턴과 Divider를 함께 사용합니다." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
        <Panel label="ORANGE ACCENT LINES">
          <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 16 }}>
            {[
              { w: 32, h: 3, l: 'SM · 32px · .sg-accent-line-sm' },
              { w: 56, h: 4, l: 'DEFAULT · 56px · .sg-accent-line' },
              { w: 80, h: 4, l: 'LG · 80px · .sg-accent-line-lg' },
            ].map(a => (
              <div key={a.l} style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{ width: a.w, height: a.h, background: SG.orange, flexShrink: 0 }} />
                <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, letterSpacing: '0.12em', opacity: 0.75 }}>{a.l}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel label="EYEBROW PATTERN">
          <div style={{ padding: '18px 20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 26, height: 3, background: SG.orange, flexShrink: 0 }} />
              <div style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, letterSpacing: '0.28em', fontWeight: 600, opacity: 0.65, whiteSpace: 'nowrap' }}>SECTION · LABEL</div>
              <div style={{ flex: 1, height: 1, background: SG.creamDk }} />
            </div>
            <div style={{ fontFamily: SG.sans, fontWeight: 800, fontSize: 24, color: SG.ink, letterSpacing: '-0.025em', lineHeight: 1 }}>섹션 제목</div>
            <div style={{ marginTop: 16, height: 1, background: SG.creamDk }} />
            <div style={{ marginTop: 6, fontFamily: SG.mono, fontSize: 9, color: SG.inkSoft, opacity: 0.4, letterSpacing: '0.14em' }}>.sg-divider</div>
          </div>
        </Panel>
      </div>
      <CodeBlock code={ACCENT_CODE} lang="HTML" />
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// RESOURCES · 01 — Downloads
// ════════════════════════════════════════════════════════════════════════

const IMPORT_CODE =
`<!-- 1. 폰트 로드 -->
<link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;700;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
<link rel="stylesheet" crossorigin href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">

<!-- 2. 브랜드 토큰 + 컴포넌트 (순서 중요) -->
<link rel="stylesheet" href="./brand-tokens.css">
<link rel="stylesheet" href="./sg-components.css">`;

function SectionDownloads() {
  const files = [
    { name: 'brand-tokens.css',  desc: 'CSS 변수 토큰 — 컬러, 타입, 사이즈', size: '~2 KB', url: 'https://raw.githubusercontent.com/seoldi/seoldi-design-system/master/brand-tokens.css' },
    { name: 'sg-components.css', desc: '웹 컴포넌트 CSS — Button, Tag, Card, Accent', size: '~4 KB', url: 'https://raw.githubusercontent.com/seoldi/seoldi-design-system/master/sg-components.css' },
  ];
  return (
    <Sec id="downloads">
      <SectionHead id="downloads-heading" eyebrow="RESOURCES · 01" title="Downloads"
        desc="두 CSS 파일을 프로젝트에 복사해서 사용합니다. brand-tokens.css 먼저 로드 후 sg-components.css를 로드하세요." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 12 }}>
        {files.map(f => (
          <Panel key={f.name}>
            <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ fontFamily: SG.mono, fontSize: 13, fontWeight: 700, color: SG.royal, letterSpacing: '0.03em' }}>{f.name}</div>
                  <div style={{ marginTop: 4, fontFamily: SG.kr, fontSize: 12, color: SG.inkSoft, lineHeight: 1.5 }}>{f.desc}</div>
                </div>
                <div style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, opacity: 0.4, letterSpacing: '0.06em', flexShrink: 0 }}>{f.size}</div>
              </div>
              <a href={f.url} target="_blank" download style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '9px 18px', background: SG.royal, color: SG.cream, borderRadius: 100, fontFamily: SG.sans, fontWeight: 700, fontSize: 12, letterSpacing: '0.06em', textDecoration: 'none', width: 'fit-content' }}>
                ↓ Download
              </a>
            </div>
          </Panel>
        ))}
      </div>
      <Panel label="QUICK START">
        <div style={{ padding: '16px 18px' }}>
          <CodeBlock code={IMPORT_CODE} lang="HTML" />
        </div>
      </Panel>
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// RESOURCES · 02 — Changelog
// ════════════════════════════════════════════════════════════════════════

const CHANGELOG = [
  { v: 'v1.0', date: '2025.05.22', stable: true, notes: [
    'Sd! 레터마크 명명 정정 · 슬로건 "Design meets Development." 변경',
    '브랜드 가이드라인 9섹션 완성 · IG 플레이북 · 카드 템플릿 9종 배포',
    'brand-tokens.css v1.0 · sg-components.css 컴포넌트 라이브러리 배포',
    '설디그래픽스 Design System (seoldi.com/brand/) 런칭',
  ]},
  { v: 'v0.9', date: '2025.05.18', notes: [
    '컬러 시스템 60·25·15 비율 확정 — Orange 배경 사용 금지 명시',
    '인스타그램 카드 캔버스 3종 × 3변형 셋업 완료',
  ]},
  { v: 'v0.5', date: '2025.05.10', notes: [
    'Royal Blue · Cream · Orange 브랜드 컬러 트리오 확정',
    'Montserrat + Pretendard 폰트 페어링 결정',
  ]},
];

function SectionChangelog() {
  return (
    <Sec id="changelog">
      <SectionHead id="changelog-heading" eyebrow="RESOURCES · 02" title="Changelog" />
      <Panel>
        {CHANGELOG.map((row, i) => (
          <div key={row.v} style={{ display: 'grid', gridTemplateColumns: '100px 120px 1fr', gap: 16, padding: '18px 22px', borderTop: i === 0 ? 'none' : `1px solid ${SG.creamDk}` }}>
            <div>
              <div style={{ fontFamily: SG.sans, fontWeight: 800, fontSize: 17, color: SG.royal, letterSpacing: '-0.01em' }}>{row.v}</div>
              {row.stable && (
                <span style={{ display: 'inline-block', marginTop: 6, fontFamily: SG.mono, fontSize: 8, background: 'rgba(13,33,165,0.09)', color: SG.royal, padding: '2px 7px', borderRadius: 3, letterSpacing: '0.14em', fontWeight: 700 }}>STABLE</span>
              )}
            </div>
            <div style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, opacity: 0.5, letterSpacing: '0.1em', paddingTop: 3 }}>{row.date}</div>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 5 }}>
              {row.notes.map((n, j) => (
                <li key={j} style={{ display: 'flex', gap: 8, fontFamily: SG.kr, fontSize: 13, color: SG.ink, lineHeight: 1.6 }}>
                  <span style={{ color: SG.orange, fontFamily: SG.mono, fontSize: 10, paddingTop: 3, flexShrink: 0 }}>—</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Panel>
    </Sec>
  );
}

// ════════════════════════════════════════════════════════════════════════
// Page footer — Montage-style footer at content bottom
// ════════════════════════════════════════════════════════════════════════
function PageFooter() {
  return (
    <footer style={{
      marginTop: 80, paddingTop: 24, paddingBottom: 40,
      borderTop: `1px solid ${SG.creamDk}`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      flexWrap: 'wrap', gap: 12,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <SGLogoMark size={14} cdColor={SG.royal} bangColor={SG.orange} footColor={SG.ink} />
        <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, opacity: 0.45, letterSpacing: '0.12em' }}>
          © 2025 설디그래픽스. All rights reserved.
        </span>
      </div>
      <div style={{ display: 'flex', gap: 24 }}>
        {[
          { label: 'Brand Guide', href: 'guideline.html' },
          { label: 'IG Templates', href: 'Seoldi Instagram Templates.html' },
          { label: 'seoldi.com', href: 'https://seoldi.com' },
        ].map(link => (
          <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined}
            style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, opacity: 0.5, textDecoration: 'none', letterSpacing: '0.1em' }}>
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}

// ════════════════════════════════════════════════════════════════════════
// ROOT — Montage layout: sticky GNB + sticky LNB + content + sticky TOC
// Montage with-lnb layout: FlexBox gap=40, LNB | content max-width 840 | Sidebar
// ════════════════════════════════════════════════════════════════════════
function DesignSystem() {
  const active = useActiveSection();

  return (
    <div style={{ minHeight: '100vh', background: '#fff' }}>
      <GNB />

      {/* Outer flex container — Montage: maxWidth var(--layout-max-width), margin 0 auto */}
      <div style={{
        maxWidth: PAGE_MAX, margin: '0 auto',
        display: 'flex', alignItems: 'flex-start',
      }}>

        {/* LNB — sticky left nav */}
        <LNB active={active} />

        {/* Main content — Montage: flex 1, paddingLeft 60px, maxWidth min(840px, 100%) */}
        <main style={{ flex: 1, minWidth: 0, borderRight: `1px solid ${SG.creamDk}` }}>
          <div style={{ maxWidth: CONTENT_MAX, padding: `${GNB_H}px 52px 0 52px`, margin: '0 auto' }}>

            {/* Page header — Montage: Typography display3 + body2-reading desc */}
            <div style={{ paddingBottom: 48, marginBottom: 48, borderBottom: `1px solid ${SG.creamDk}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 4, background: SG.orange }} />
                <span style={{ fontFamily: SG.mono, fontSize: 10, color: SG.inkSoft, letterSpacing: '0.26em', opacity: 0.5 }}>SEOLDI GRAPHICS · DESIGN SYSTEM</span>
              </div>
              <h1 style={{ margin: 0, fontFamily: SG.sans, fontWeight: 800, fontSize: 44, color: SG.ink, letterSpacing: '-0.03em', lineHeight: 1.08 }}>
                Brand <span style={{ color: SG.royal }}>Tokens</span> &amp;<br />
                <span style={{ color: SG.royal }}>Component</span> Library<span style={{ color: SG.orange }}>.</span>
              </h1>
              <p style={{ margin: '16px 0 0', fontFamily: SG.kr, fontSize: 15, color: SG.inkSoft, lineHeight: 1.75, maxWidth: 560, opacity: 0.82 }}>
                브랜드 토큰과 웹 컴포넌트를 한 곳에서 확인하고 복사해서 사용하세요.{' '}
                <code style={{ fontFamily: SG.mono, fontSize: 12, color: SG.royal }}>brand-tokens.css</code>
                {' + '}
                <code style={{ fontFamily: SG.mono, fontSize: 12, color: SG.royal }}>sg-components.css</code>
                를 로드하면 바로 사용 가능합니다.
              </p>
            </div>

            {/* Sections */}
            <SectionColors />
            <SectionTypography />
            <SectionLogo />
            <SectionButtons />
            <SectionBadges />
            <SectionCards />
            <SectionAccents />
            <SectionDownloads />
            <SectionChangelog />

            <PageFooter />
          </div>
        </main>

        {/* Right TOC — sticky, Montage sidebar pattern */}
        <RightTOC active={active} />
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<DesignSystem />);
