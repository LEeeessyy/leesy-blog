# Leesy Blog — Design System

- 버전: v0.5
- 작성일: 2026-12-15
- 상태: 브랜드 카피·카테고리 기본색 확정 / 세부 UI 가이드 제안
- 관련 문서: [prd.md](./prd.md)

## 1. Art Direction

**Editorial Index + Art Book**

Observe. Think. Make.

관찰하고, 질문하고, 만드는 사람의 기록.

- 미니멀: 흰 배경과 검정 타이포그래피, 넓은 여백, 필요한 구분선.
- 에디토리얼: 비대칭 그리드, 인덱스 번호, 날짜, 카테고리, 콘텐츠별 이미지.
- 담백한 실험성: 탐색 방식은 익숙하게 유지하고 조형·컬러·타이포그래피에서 개성을 표현한다.
- 레퍼런스: [일상의실천](https://everyday-practice.com/)의 작업 인덱스와 레이아웃, [오이뮤](https://oimu-seoul.com/)의 판매 제품 및 일러스트의 색채와 인쇄물 감각. 라이프집·그라운드시소의 콘텐츠 큐레이션도 참고한다.
- 제외: 네온/사이버펑크, 베이지 감성 중심, 과도한 카드·그림자, 강제 스크롤, 장식적 모션, 레퍼런스의 직접 복제.

## 2. Color System

### 2.1 Base / Text

| 토큰 | HEX | 용도 |
|---|---|---|
| paper | `#FFFFFF` | 기본 페이지 배경 |
| surface | `#F4F4F4` | 보조 면, 플레이스홀더 |
| line | `#D9D9D9` | 장식적 구분선 |
| ink | `#171717` | 제목, 주요 텍스트, 강한 구분선 |
| text-primary | `#171717` | 본문 |
| text-secondary | `#595959` | 요약 및 보조 설명 |
| text-muted | `#767676` | 날짜 및 메타데이터 (흰 배경 기준) |

### 2.2 Category & Brand Accent Colors — Option E: Art Book (확정)

| 카테고리 | 컬러명 | HEX | 의미 |
|---|---|---|---|
| Works | 쪽빛 / Indigo Blue | `#405D8C` | 전문성, 구조, 설계 |
| Journal | 동백색 / Camellia Red | `#C74740` | 질문, 사고, 표현 |
| Brand Accent | 등꽃색 / Wisteria | `#ADA0C5` | 관찰, 기억, 영감 |

컬러는 오이뮤 제품의 색채 감각에서 영감을 받아 별도로 제안한 값이며, 오이뮤 공식 색상 규격이 아니다.

### 2.3 Extended Colors (제안)

| 카테고리 | Surface | Soft | Base | Strong |
|---|---|---|---|---|
| Works | `#E9EDF4` | `#8B9FBD` | `#405D8C` | `#30466A` |
| Journal | `#F8EAE9` | `#E39A96` | `#C74740` | `#96332E` |
| Brand Accent | `#F1EDF5` | `#D2C9E0` | `#ADA0C5` | `#6D5B87` |

Surface: 선택 배경, 강조 면. Soft: 보조 그래픽. Base: 카테고리 식별 및 그래픽. 등꽃색은 특정 메뉴와 무관한 브랜드 보조색으로 사용한다. Strong: 텍스트 링크, 활성 상태, 강조 텍스트.

### 2.4 적용 규칙

- UI 컬러 면적의 초기 지향점: White 80%, Black/Neutral 15%, Accent 5%. 콘텐츠 이미지 제외. 강제 비율은 아니다.
- GNB, 워드마크, Hero 및 본문은 무채색 유지. 포인트는 인덱스, 마커, 필터, 작은 그래픽에 사용.
- 프로젝트 이미지에는 프로젝트 자체 컬러를 허용하며 카테고리 색으로 강제 보정하지 않는다.
- 링크는 Strong 또는 Ink를 기본으로 사용하고 밑줄·아이콘·텍스트로 링크임을 구분한다.
- 밝은 등꽃색은 흰 바탕의 작은 텍스트나 단독 포커스 표시로 사용하지 않는다.
- 연한 line은 장식적 구분선에 사용한다. 조작에 필요한 경계선 및 포커스는 대비를 확보한 Ink 또는 Strong을 사용한다.
- 오류·성공·경고의 의미는 카테고리와 분리하고 텍스트/아이콘으로 함께 표시한다. 상태 전용 색은 실제 관리 UI 설계 시 확정한다.

### 2.5 접근성 대비 예비 검증

WCAG 일반 텍스트 4.5:1, 큰 텍스트 및 필요한 UI 그래픽 3:1을 목표로 한다. 아래 수치는 색상 조합의 계산값이며 실제 화면의 대비 검증을 대체하지 않는다.

| 전경 / 배경 | 대비 | 일반 텍스트 |
|---|---:|---|
| `#171717` / `#FFFFFF` | 17.93:1 | 통과 |
| `#595959` / `#FFFFFF` | 7.00:1 | 통과 |
| `#767676` / `#FFFFFF` | 4.54:1 | 통과 |
| `#405D8C` / `#FFFFFF` | 6.64:1 | 통과 |
| `#C74740` / `#FFFFFF` | 4.77:1 | 통과 |
| `#ADA0C5` / `#FFFFFF` | 2.44:1 | 미충족 |
| `#171717` / `#ADA0C5` | 7.35:1 | 통과 |
| `#30466A` / `#E9EDF4` | 8.09:1 | 통과 |
| `#96332E` / `#F8EAE9` | 6.38:1 | 통과 |
| `#6D5B87` / `#F1EDF5` | 5.20:1 | 통과 |

## 3. Typography

| 역할 | 서체 제안 | 대체 서체 |
|---|---|---|
| 한글 제목·본문 | Pretendard | system-ui, sans-serif |
| 영문 제목·워드마크 | Inter | system-ui, sans-serif |
| 번호·날짜·메타데이터 | IBM Plex Mono | monospace |

| 스타일 | Desktop | Mobile | Weight | Line height 제안 |
|---|---:|---:|---:|---:|
| Display | 88px | 44px | 500 | 1.05–1.15 |
| H1 | 56px | 36px | 500–600 | 1.15–1.3 |
| H2 | 36px | 28px | 500–600 | 1.25–1.4 |
| H3 | 24px | 22px | 600 | 1.35–1.5 |
| Body Large | 18px | 17px | 400 | 1.7–1.85 |
| Body | 16px | 16px | 400 | 1.7–1.85 |
| Caption | 13px | 13px | 400 | 1.5–1.65 |
| Index | 12px | 12px | 400 | 1.4–1.5 |

- Hero 영문 자간은 -0.03em부터 검토. 한글은 과도한 음수 자간을 지양한다.
- 제목은 시각 크기와 별개로 h1~h3 의미 구조를 유지한다. 페이지마다 주 제목 H1 하나를 기본으로 한다.
- 한글 줄바꿈은 단어 단위 우선, 긴 URL과 단어는 필요 시 줄바꿈 허용. 200% 확대에서도 콘텐츠 손실 없이 동작.
- 아티클 본문 최대 폭 680~720px, 기본 제안 720px. 이미지와 도표는 별도의 확장 영역을 사용한다.
- 워드마크는 Leesy Blog 또는 Leesy Blog. 표기 후보 중 실제 브랜드 디자인에서 확정한다.
- 폰트는 사용 전 라이선스와 웹 배포 조건 확인, 필요한 웨이트만 로딩하고 fallback을 제공한다.

## 4. Grid & Spacing

| 항목 | Desktop | Tablet | Mobile |
|---|---:|---:|---:|
| 디자인 기준 너비 | 1440px | 768px | 390px |
| 컬럼 | 12 | 8 | 4 |
| 좌우 마진 | 64px | 32px | 20px |
| Gutter | 24px | 20px | 16px |
| 섹션 간격 | 120px | 80px | 64px |

- 브레이크포인트 제안: Mobile 0–767px, Tablet 768–1199px, Desktop 1200px 이상. 중간 너비에서 실제 콘텐츠 줄바꿈을 검증한다.
- 페이지 컨테이너 최대 외곽 너비 1440px(마진 포함) 제안. 1440px 기준 내부 유효 폭 1312px. 넓은 화면에서는 중앙 정렬.
- Desktop 대표 콘텐츠는 8:4 컬럼 분할, Tablet은 4:4 또는 전체 폭, Mobile은 4컬럼 전체 폭으로 배치한다.
- Journal 사진 노트는 선택적 썸네일을 지원하고 좁은 화면에서 자연스럽게 축소한다. 별도 Archive 그리드는 MVP에서 제외한다.
- 4px 미세 단위, 8px 기본 단위. 간격 토큰: 4, 8, 16, 24, 32, 48, 64, 80, 96, 120px.
- 카드 Radius 0~4px, 기본 0px. 그림자 없음. 구분선 1px 기본.

## 5. Layout Patterns

### Home

```text
[Leesy Blog.]                 [Works Journal About]
──────────────────────────────────────────────────────────
Observe.
Think.                          (선택적 작은 브랜드 그래픽)
Make.
관찰하고, 질문하고, 만드는 사람의 기록.      Explore Works ↗

01 / Selected Works                               View all
[대표 프로젝트 — 8 columns] [프로젝트 — 4 columns]
[세 번째 프로젝트]

02 / Latest Journal                               View all
[카테고리] [글 제목]                       [날짜] [화살표]
──────────────────────────────────────────────────────────
About & Contact
──────────────────────────────────────────────────────────
Footer
```

모바일에서는 Hero → Works → Journal → About → Footer 순서를 유지한다. 모든 메뉴와 CTA는 터치만으로 이용 가능해야 한다.

### Index / Detail

- Works: 이미지 그리드 기본, 리스트 전환 P1. 카드 내 이미지·제목·메타데이터의 정보 위계를 유지한다.
- Works 상세: Behance형 결과물 Showcase, 개별 반응형 이미지·영상·짧은 설명을 활용한다. 역할·기간·상태·핵심 결과를 간결하게 표시한다. 구체적 레이아웃과 실제 이미지 배치는 후속 디자인에서 확정한다.
- Related Case Studies: 관련 공개 Study 글이 있을 때만 표시하며 Journal 동백색 계열을 사용하고 제목과 링크를 제공한다. 글에는 공개 프로젝트로 복귀하는 링크를 제공한다. 기존 GNB·필터와 기본 토큰은 유지한다.
- Journal: Reflection / Insight / Study 필터, 제목과 요약 중심 리스트, 선택적 이미지 썸네일 및 사진 노트. 이미지가 없어도 빈 공간을 남기지 않는다. 세 카테고리는 모두 동백색 계열을 사용한다.
- 상세 공통: 상단 제목 및 메타데이터, 콘텐츠 본문, 목록 복귀 및 다음 탐색. 관련 콘텐츠는 P1.
- About: 텍스트 중심 소개, 이력은 시간순 목록, 연락 링크는 쉽게 발견 가능하도록 배치.

## 6. Components & States

| 컴포넌트 | 구성 | 상태/규칙 |
|---|---|---|
| Header / GNB | 워드마크, 메뉴, 모바일 메뉴 트리거 | default, active, hover, focus; 현재 페이지 표시 |
| Mobile Menu | 메뉴 목록, 닫기 | open/closed, 키보드 조작 및 닫기 후 포커스 복귀 |
| Section Header | 번호, 제목, 전체 보기 링크 | 카테고리 컬러는 작은 마커 또는 Strong 텍스트 |
| Project Card | 이미지, 제목, 분류, 연도 | hover/focus, 이미지 실패; 전체 카드 하나의 상세 링크 |
| Journal Row | 카테고리, 제목, 요약/날짜, 화살표 | hover/focus, 긴 제목/이미지 없음 지원 |
| Journal Photo Note | 선택적 이미지, 제목, 요약, 메타데이터 | Journal Row의 변형; 이미지 실패 시 대체 표시 |
| Category Filter | All 및 카테고리 선택 | default, selected, hover, focus; 색 외에 선택 표시 및 접근 가능한 상태명 |
| View Switch | Grid/List (P1) | selected/unselected, 접근 가능한 이름 |
| Text Link / CTA | 동작명, 선택적 화살표 | default, hover, focus, visited(필요 시); 링크와 버튼 역할 구분 |
| Content Body | 제목, 문단, 목록, 인용, 이미지, 캡션, 링크 | 본문 폭, 긴 콘텐츠, 표 및 코드 넘침 처리 |
| Contact | 이메일 링크, 선택적 복사 버튼 | 복사 성공/실패 안내, 실제 주소만 표시 |
| Empty / Error / Loading | 설명, 필요한 복귀 또는 재시도 | 원인에 맞는 안내; 로딩은 실제 비동기 작업에서만 사용 |
| Footer | 연락처, SNS, 저작권, 선택적 상단 이동 | 일관된 링크 순서 |

조작 영역 목표 최소 44×44px, 명확한 키보드 포커스(제안: 2px Ink/Strong outline 및 2px offset), 모든 버튼과 아이콘에 접근 가능한 이름 제공. 비활성 상태는 필요한 경우만 사용하며 색만으로 전달하지 않는다.

## 7. Image & Graphic System

| 용도 | 기본 비율 | 정책 |
|---|---|---|
| 메인 대표 Works | 16:9 | 핵심 UI 잘림 방지, 필요 시 contain |
| Works 인덱스 | 4:3 | 통일된 외곽 비율, 실제 작업물 중심 |
| Journal | 선택적 16:9 | 이미지 없이도 게시 가능 |
| Journal 사진 노트 | 4:3 기본 / 모바일 1:1 선택 | 작품 훼손 방지, 초점 위치 또는 contain 지정 |
| 상세 이미지 | 원본 비율 우선 | 확대 필요 시 별도 접근 가능한 기능 검토 |
| OG 이미지 | 1200×630px 제안 | 제목·카테고리·브랜드 요소 중심 |

- 기본 썸네일 모티프 후보: Works — 격자/사각형(구조), Journal — 겹친 원(질문과 연결), Brand Accent — 꽃 형태(발견과 축적). 확정되지 않은 조형이다.
- 일러스트와 포스터는 단색 면과 단순 조형 위주. 종이 질감이나 인쇄 질감은 콘텐츠 이미지 안에서 제한적으로 사용한다.
- 작품 출처, 작가명, 사용 허가를 관리한다. 이미지 alt는 의미를 전달하고 순수 장식에는 빈 alt를 사용한다.
- WebP/AVIF 및 responsive srcset/sizes 또는 동등한 최적화 사용, 이미지 비율 예약, 첫 화면 주요 이미지는 불필요한 지연 로딩 금지.

## 8. Micro-interactions

| 동작 | 규칙 | Duration |
|---|---|---:|
| Project Hover | 이미지 scale 1.03~1.05, 제목 밑줄 | 250ms |
| Link Hover | 밑줄 또는 화살표 2~4px 이동 | 150ms |
| Filter | 선택 상태 및 콘텐츠 변경 | 150ms |
| Grid/List (P1) | 짧은 페이드, 필터 유지 | 200ms |
| Page Transition | 필요한 경우 최소 페이드, 탐색 지연 금지 | 150ms |
| Copy Email | 성공/실패 텍스트 피드백 | 즉시 |

기본 easing 제안: ease-out 또는 cubic-bezier(0.2, 0, 0, 1). Hover 확대는 레이아웃 이동 없이 이미지 영역 안에서만 발생. 모바일에서는 hover 전용 정보 금지. prefers-reduced-motion 설정 시 확대·이동·페이드를 제거하거나 최소화한다. 기본 브라우저 스크롤 유지.

## 9. Implementation Tokens

```css
:root {
  --color-paper: #FFFFFF;
  --color-surface: #F4F4F4;
  --color-line: #D9D9D9;
  --color-ink: #171717;
  --color-text-primary: #171717;
  --color-text-secondary: #595959;
  --color-text-muted: #767676;
  --color-works: #405D8C;
  --color-works-surface: #E9EDF4;
  --color-works-soft: #8B9FBD;
  --color-works-strong: #30466A;
  --color-journal: #C74740;
  --color-journal-surface: #F8EAE9;
  --color-journal-soft: #E39A96;
  --color-journal-strong: #96332E;
  --color-brand: #ADA0C5;
  --color-brand-surface: #F1EDF5;
  --color-brand-soft: #D2C9E0;
  --color-brand-strong: #6D5B87;
  --font-body: 'Pretendard', system-ui, sans-serif;
  --font-display: 'Inter', 'Pretendard', system-ui, sans-serif;
  --font-index: 'IBM Plex Mono', monospace;
  --type-display: 44px;
  --type-h1: 36px;
  --type-h2: 28px;
  --type-h3: 22px;
  --type-body-lg: 17px;
  --type-body: 16px;
  --type-caption: 13px;
  --type-index: 12px;
  --space-4: 4px;
  --space-8: 8px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-48: 48px;
  --space-64: 64px;
  --space-80: 80px;
  --space-96: 96px;
  --space-120: 120px;
  --grid-columns: 4;
  --grid-gutter: 16px;
  --page-margin: 20px;
  --section-gap: 64px;
  --container-max: 1440px;
  --article-max: 720px;
  --radius-none: 0px;
  --radius-sm: 4px;
  --duration-fast: 150ms;
  --duration-normal: 200ms;
  --duration-slow: 250ms;
  --ease-out: cubic-bezier(0.2, 0, 0, 1);
}
@media (min-width: 768px) {
  :root {
    --grid-columns: 8;
    --grid-gutter: 20px;
    --page-margin: 32px;
    --section-gap: 80px;
  }
}
@media (min-width: 1200px) {
  :root {
    --grid-columns: 12;
    --grid-gutter: 24px;
    --page-margin: 64px;
    --section-gap: 120px;
    --type-display: 88px;
    --type-h1: 56px;
    --type-h2: 36px;
    --type-h3: 24px;
    --type-body-lg: 18px;
  }
}
```

위 CSS는 토큰 시작점이며 완성된 스타일시트가 아니다. 실제 컴포넌트에서 focus, reduced-motion, fluid type 및 레이아웃을 구현해야 한다.

## 10. Figma 구조 제안

| 페이지 | 내용 |
|---|---|
| 00_Cover | 프로젝트명, 버전, 브랜드 카피, 레퍼런스 |
| 01_Foundations | 컬러 Variables, Text Styles, spacing, grid, 그래픽 후보 |
| 02_Components | 공통 컴포넌트 및 상태별 Variants |
| 03_Patterns | Header/Footer, Index, Detail, Empty/Error |
| 04_Wireframes | PC/Tablet/Mobile 정보 구조 |
| 05_UI | 실제 페이지 하이파이 |
| 06_QA | 접근성, 반응형, 개발 전달 및 검증 기록 |

Variables 컬렉션은 Primitive와 Semantic으로 나누고 CSS 토큰과 일관된 이름을 유지한다. Auto Layout과 컴포넌트 속성으로 긴 제목, 이미지 유무, 상태 변형을 검증한다. 라이트 모드만 우선 설계한다.

## 11. Design QA Checklist

### Layout & Responsive
- [ ] 320, 390, 768, 1024, 1440, 1920px에서 가로 넘침 및 잘림 확인
- [ ] 모바일 콘텐츠 순서와 메뉴 조작, 터치 영역 확인
- [ ] 긴 한글·영문 제목, 이미지 없는 게시물, 빈 필터 결과 확인

### Typography & Accessibility
- [ ] 본문 16px 이상, 행간, 읽기 폭 검증
- [ ] 실제 전경/배경 대비 및 키보드 Focus 검증
- [ ] 200% 확대, 제목 의미 구조, 이미지 alt, 색 외 상태 표시 확인
- [ ] 모바일 메뉴 열기/닫기 및 포커스 이동, 모션 감소 설정 확인

### Image & Interaction
- [ ] 비율·크롭·원본 작품 보존 및 이미지 권리 확인
- [ ] 로딩 중 레이아웃 이동 및 이미지 실패 상태 확인
- [ ] Hover와 터치 환경에서 동일한 기능 접근 확인
- [ ] 분석 성능 목표 LCP ≤2.5s / INP ≤200ms / CLS ≤0.1 예비 확인

### Consistency
- [ ] 확정 팔레트와 실제 토큰 일치
- [ ] 워드마크·간격·카테고리·CTA 표현의 일관성
- [ ] 실제 콘텐츠를 넣은 PC/모바일 상세 페이지 및 공유 이미지 검증

## 12. Decision Log

- 확정: Observe. Think. Make. / Art Book 기본색 3종. Archive는 Journal로 통합하고 등꽃색은 Brand Accent로 유지한다. 초기 GNB는 Works / Journal / About.
- 유지: 흑백 베이스, Editorial Index, 일상의실천 레이아웃, 오이뮤 제품 색채, Pretendard/Inter/IBM Plex Mono 방향.
- 제안: Extended Colors, 구체적 breakpoint, 최대 폭 해석, 그래픽 모티프, 상세 컴포넌트 상태, 토큰 네이밍, Figma 페이지 구조.
- 미검증: 실제 서체 렌더링, 모든 UI 상태의 대비, 실제 기기 반응형, 이미지 크롭, 성능. 디자인 및 개발 단계에서 검증한다.


### 콘텐츠 형식 추가 (v0.5)
- Journal / Study는 학습 기록과 Case Study를 포함한다. 별도 필터를 추가하지 않고 목록·상세에서 필요한 경우 Case Study 형식을 텍스트로 표시한다.
- 기존 반응형 그리드와 Art Book 팔레트를 유지하며 프로젝트 관련 글 연결에 필요한 최소 스타일만 추가한다.
