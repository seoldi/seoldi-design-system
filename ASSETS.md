# 설디그래픽스 자산

> 브랜드 작업 전에 이 파일을 먼저 읽는다.
> 색·폰트 값은 여기 적지 않는다 — `brand-tokens.css`가 원본이다. 로고 규칙의 정의는 `~/.claude/rules/brand.md`(CI).
> 남의 디자인(레퍼런스)은 여기 두지 않는다 — `D:\Workspace\50_Career\05_ax_motion\refs\`.
> 최종 갱신 2026-12-08 (설옥님이 폴더를 재정리한 뒤 실제 파일 기준으로 다시 씀).

## 저장소 공개 범위 — 먼저 읽을 것

`seoldi/seoldi-design-system`은 **PUBLIC** 저장소다. 저장소에 올리는 것은 공개해도 되는 것만:

| 올림 | 올리지 않음 (`.gitignore`) |
| --- | --- |
| 로고 SVG · 파비콘 · 명함 앞면 SVG(`seoldi_card_front.svg`, 로열 면, 연락처 없음) | `assets/profile/` 전체 · 명함 뒷면(크림 면, 연락처 있음: `seoldi_card_back.svg`, 앞면/뒷면 PNG, 인쇄 PDF) · 편집 원본(`*.af`, `*.ai`) · `assets/card/*.jpg` |

**증명사진은 어떤 경우에도 저장소에 올리지 않는다.**

## 로고

| 파일 | 용도 | 규격 | 배경 | 언제 씀 | 날짜 |
| --- | --- | --- | --- | --- | --- |
| `logo/logo.svg` | Sd! 레터마크 **기본형** (S 로열 `#0D21A5` · d 꼬리 잉크 `#1A1A1A` · ! 오렌지) | SVG, viewBox 78×58 | Cream(밝은 배경) | 기본. 밝은 배경 전부. seoldi.com 헤더 `img/logo.svg`와 같은 파일 | 2026-12-08 |
| `logo/mark-dark-lime.svg` | **별 마크 라임 (확정 2026-12-12)** — 블루 별 그라데이션(`#426EE0`→`#3836CD`→`#50B4E3`) + 라임 태그(`#A1CA00`→`#DEFF5E`→`#D4FF46`) | SVG, viewBox 166×166 | 다크·라이트 **구분 없이 전부** (2026-12-13 설옥 확정) | 사이트 헤더·카드·덱·파비콘·영상 끝 장면 심볼 — 유일한 별 마크 | 2026-12-12 |
| `logo/mark-light-lime.svg` | **~~별 마크 라이트본~~ 폐기 (2026-12-13)** — 쓰지 않음, 파일만 보존. — 다크본 복사, Snow 대비 보정: 시안 끝 `#50B4E3`→`#2A7BC4` · 라임 태그→딥 그린 `#365314`→`#4D7C0F`→`#3F6212` | SVG, viewBox 166×166 | Snow `#F7F8FA` · 흰 면 (박스·타일 없이) | 밝은 면의 별 마크. 공식 라이트본이 오면 교체 | 2026-12-12 |
| `logo/20261208_logo_wordmark-seoldi-graphics_seoldi-com.svg` | 워드마크 "SEOLDI / GRAPHICS" | SVG, viewBox 380×131 | 밝은 배경 | seoldi.com 메인 표기 | 2026-12-08 |

> 2026-12-10: 옛 반전형 `logo-reverse.svg`(Royal) · `logo-reverse-dark.svg` · `logo-reverse-dark-glow.svg`는 다크·라이트 그라데이션 로고로 교체되어 로컬에서 삭제됨(라이브 서버 `html/brand/assets/logo/`에는 아직 남아 있음). `logo.svg`(옛 기본형)는 seoldi.com 헤더가 쓰고 있어 유지.
> 2026-12-12: Sd! 그라데이션 2종(`logo-dark-gradient.svg`·`logo-light-gradient.svg`)은 설옥 별도 백업 후 원본·`source/`·공개 레포·서버 `html/brand/`에서 삭제. `source/`·서버의 `logo.svg`도 브랜드 사이트에서 안 써서 삭제(원본 `assets/logo/logo.svg`는 seoldi.com v1 헤더 호환용으로 유지).

**허용 변형은 기본형·반전형 두 가지** (옛 "다크형" 이름은 "반전형"으로 통일, 2026-12-08). 반전형은 배경에 따라 S 색만 갈림 — Royal = Peri, Night·Ink = 일렉트릭 블루(48px 이상 글로우) (2026-12-10). 금지 규칙은 CI(`~/.claude/rules/brand.md`)가 원본.

**여백(clear space)** — 사방 **로고 높이의 25%**. `logo.svg` 기준 그림 높이 57 → 약 14.3. 획 두께는 S·!·점 모두 약 11.4(가로의 14.6%)라 여백 ≈ 획 1.25개. **확정 (2026-12-08)** — 시험 이미지 3장 확인 후.

**최소 크기** — 화면 **가로 32px** · 인쇄 **10mm**. (CI v1.0의 16px/40px은 폐기, 2026-12-08 확정)

## 프로필 사진

| 파일 | 규격 | 역할 | 날짜 |
| --- | --- | --- | --- |
| `profile/20261208_profile_tablet-color_seoldi-com.jpg` | 1626×1994 JPG, 컬러 · 태블릿 든 상반신 | **대외 기본** (사이트·SNS·제안서) | 2026-12-08 |
| `profile/20261208_profile_tablet-gray-nobg_seoldi-com.png` | 761×738 PNG(투명), 흑백 | seoldi.com about | 2026-12-08 |
| `profile/20261208_profile_tablet-dark_business-card.png` | 943×666 PNG, 흑백 · 검정 배경 | 디지털 명함 | 2026-12-08 |
| `profile/Profil_neon.png` | 1396×1837 PNG(투명), 흑백 + 밝은 부분 라임 60% (원본 `Profil_light.png`) | seoldi.com v2 Founder 호버 | 2026-12-13 |
| `profile/` 증명사진 (파일명 생략) | 496×638 JPG | **이력서·관공서 서류 전용.** 저장소 금지 | — |

## 명함 (실물 인쇄 완료)

| 파일 | 무엇 | 저장소 |
| --- | --- | --- |
| `card/seoldi_card_front.svg` | **앞면 = 로열 면** (확정) — "Seoldi." 워드마크 · 크리에이티브 스튜디오 설디그래픽스 · seoldi.com. 연락처 없음. 1063×591 (= 90×50mm @300dpi) | 올림 |
| `card/seoldi_card_back.svg` | **뒷면 = 크림 면** — 로고 · 이름 · 직함 · 연락처 · 형압 미리보기(거울상 "Seoldi.") | 안 올림 (연락처) |
| `card/명함 앞면 (FRONT).png` · `명함 뒷면 (BACK).png` | 두 면 2126×1182 미리보기 | 안 올림 (연락처) |
| `card/명함_최종(인쇄).pdf` | 인쇄 넘긴 최종본, 3쪽 (1쪽 = 뒷면, 2쪽 = 앞면, 3쪽 = 형압판으로 보임) | 안 올림 (연락처) |
| `card/명함.af` | Affinity Designer 편집 원본 — 클코가 열 수 없음 | 안 올림 |

**실물 사양** (인쇄 PDF를 직접 읽은 결과)

| 항목 | 값 | 근거 |
| --- | --- | --- |
| 상태 | 인쇄 완료 | 설옥님 답변 |
| 파일 날짜 | 2026-05-27 09:18 생성 (Affinity 3.2.1) | PDF 메타데이터 |
| 페이지 크기 | 92.03×52.07mm (3쪽 모두) | PDF MediaBox |
| 재단 크기 | **확인 안 됨** — TrimBox·BleedBox가 따로 없음. 90×50mm + 사방 1mm 도련으로 *보이나* 파일에 적혀 있지 않음 | PDF |
| 색 | RGB 프로필 하나만 사용. CMYK·별색(Spot)·출력 인텐트 없음 | PDF 색공간 |
| 별색 이름 | **없음** | PDF 색공간 |
| 폰트 | Montserrat(ExtraBold·SemiBold·Medium·Regular) · Pretendard SemiBold | PDF |
| 후가공 | 형압 | 설옥님 답변 |
| 형압 위치 | **"Seoldi." 워드마크** — PDF 3쪽이 흰 바탕에 검정 "Seoldi."만 있고, 2쪽(앞면·로열) 글자 위치와 0.1mm 안에서 겹침. 크림 면 SVG에도 같은 글자의 거울상 음각이 그려져 있음. **파일상으로는 이렇게 보이나 "형압판"이라는 표기는 없음** | PDF 3쪽 · SVG |
| 용지 | **확인 안 됨** | — |

## 아이콘

| 파일 | 규격 | 쓰는 곳 | 날짜 |
| --- | --- | --- | --- |
| `icon/20261208_icon_favicon-101_seoldi-com.png` | 101×101 PNG(투명), Sd! 마크 | seoldi.com 파비콘 | 2026-12-08 |

## 문서

| 무엇 | 위치(복사 안 함) |
| --- | --- |
| 회사소개·포트폴리오 슬라이드 | `D:\Drive(G)\10_Seoldi_Graphics\14_포트폴리오_제안서\20_Portfolio_포트폴리오\1_슬라이드\` |
| 웹 포트폴리오 PDF | `D:\Workspace\10_Seoldi_Lab\_seoldi.com\img\pdf\portfolid(web).pdf` |

## 편집 원본 위치

저장소에는 Figma·Affinity 파일을 두지 않는다. 내보낸 SVG만 둔다.

| 자산 | 편집 원본 |
| --- | --- |
| 로고 (기본·반전) | Figma `포트폴리오` 파일. **컴포넌트 본체 = `Logo` (node `13:232`, 페이지 `CI/BI`)** — 기본형 색. 쓰임 섹션 `Section 1` (node `360-100`) — https://www.figma.com/design/cVzLmBaA6XXidNylSbSWbJ/포트폴리오?node-id=360-100 · `Logo_Light`(311:87) = 기본형, `Logo_Reverse`(320:93, 구 `Logo_Dark`) = 반전형. **반전형 색은 본체가 아니라 인스턴스 덮어쓰기(override)로만 있음** |
| 명함 | `assets/card/명함.af` (Affinity Designer) |
| 옛 초록 로고 (쓰지 않음) | `D:\Drive(G)\10_Seoldi_Graphics\14_포트폴리오_제안서\10_Company\로고(설디그래픽스).ai` |

## 빠진 것

1. **파비콘 세트** — `favicon.ico`·`apple-touch-icon`(180px)·SVG 파비콘 없음.
2. **SNS 프로필 이미지(원형 크롭용)** — 따로 정한 파일 없음.

## 질문 (설옥님만 아는 것)

1. 명함 용지·재단 크기 — 인쇄 완료라 기록만. 지금은 "확인 안 됨"
2. Figma 색 스타일 `Beige`가 `#F4EFE9`로 브랜드 Cream `#F5F0E8`과 1단계 다름 — 스타일 값을 맞출지
3. 명함 파일 이름(`명함 앞면 (FRONT).png` 등 한글·괄호) — 저장소에 안 올라가는 파일이라 그대로 둠. 바꿀지

## 갱신 규칙

- 새 자산은 파일을 넣고 이 표에 한 줄 추가한다.
- 이름: `YYYYMMDD_카테고리_키워드_출처.ext` (영문 소문자·하이픈만)
- **같은 이름으로 덮어쓰지 않는다.** `-v2`를 붙인다.
- **삭제하지 않는다.** 안 쓰게 되면 "언제 씀" 칸에 "쓰지 않음"과 이유를 적는다.
- 파일을 바꾸면 표의 날짜를 갱신한다.
