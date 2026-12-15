# Leesy Blog

개인 블로그 겸 포트폴리오 — Observe. Think. Make.

## Prototype v0.7

HTML/CSS/JavaScript 정적 프로토타입. Works / Journal / About 및 Study Case Study 연결. 예시 콘텐츠이며 관리자 인증, DB, CMS는 아직 구현하지 않았다.

## Vercel 배포 설정

GitHub 저장소를 Vercel에서 Import한다. Production branch: main. Root Directory: 저장소 루트. Framework Preset: Other. Install Command: 빈 값. Build Command: `mkdir -p dist && cp index.html style.css app.js dist/`. Output Directory: `dist`. 환경변수 불필요. `vercel.json`이 설정을 관리한다. 배포 산출물에는 HTML/CSS/JS만 포함하며 docs는 제외한다. 현재 hash routing을 사용한다.

프로토타입은 X-Robots-Tag noindex, nofollow를 적용하지만 이는 인증 또는 비공개 보호가 아니다. 공개 전 예시 콘텐츠와 개인정보를 검토하고 Vercel Deployment Protection의 접근 범위를 확인한다. 공개 저장소에는 비밀 키, 비공개 글이나 회사 내부 자료를 저장하지 않는다. 공개 승인 후 검색 차단 해제를 검토한다.

## 로컬 확인

저장소 루트에서 `python3 -m http.server 8000` 실행 후 http://localhost:8000 접속. Vercel 설정과 실제 배포 URL에서 별도로 검증 필요.

## 기획 문서

- [PRD](docs/prd.md)
- [Design System](docs/Design-system.md)
