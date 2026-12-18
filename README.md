# 포트폴리오 사이트

Astro(TypeScript strict) 기반 정적 사이트. 빌드 결과(`dist/`)를 AWS S3 + CloudFront로 배포할 예정입니다.

## 실행

```sh
npm install
npm run dev       # 개발 서버 http://localhost:4321
npm run build     # 정적 빌드 -> dist/
npm run preview   # 빌드 결과 미리보기
```

## 내용 수정

- 개인 정보(이름, 소개, 연락처, 내비게이션): `src/data/site.ts` — `TODO` 표시 값을 교체
- 프로젝트: `src/content/projects/*.md` (스키마는 `src/content.config.ts`)
- 디자인: `src/styles/global.css`의 `:root` CSS 변수 (마크업 수정 불필요)
- 도메인: `astro.config.mjs`의 `site`, `public/robots.txt`의 Sitemap URL을 실제 도메인으로 교체
- OG 이미지: `public/og-placeholder.svg`를 1200x630 PNG/JPG로 교체하고 `site.ts`의 `ogImage` 수정

## 구조

```
src/
  components/  (비어 있음, 필요 시 추가)
  content/projects/  프로젝트 마크다운
  data/site.ts       개인 텍스트 한 곳
  layouts/BaseLayout.astro
  pages/             index, projects, about, contact
  styles/global.css
public/              robots.txt, favicon, OG placeholder
```
