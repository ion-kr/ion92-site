# ion92.cloud 웹사이트 구조 설계

스타트업 소개 사이트(ion92.cloud)의 콘텐츠와 기술 아키텍처 설계서입니다. AWS Startup Credit(AWS Activate) 신청 시 심사자가 확인하는 "실제로 운영 중인 회사 웹사이트" 요건을 충족하는 것이 1차 목표입니다.

- 문서는 **Part A 콘텐츠 설계**와 **Part B 기술 아키텍처**로 분리했습니다. A는 기획/작성 담당, B는 개발 담당이 각각 독립적으로 사용할 수 있습니다.
- 현재 저장소는 개인 포트폴리오 템플릿(Astro 정적 사이트, `src/data/site.ts` + 단일 `global.css`)입니다. 이 구조를 최대한 재사용하고, 부족한 부분만 추가합니다.
- `TODO`는 사업자가 직접 채워야 하는 사실 정보입니다. 실제 사실이 아닌 내용(가짜 고객, 가짜 수치, 가짜 팀원)은 넣지 않습니다. 심사에서 불리할 뿐 아니라 허위 기재 위험이 있습니다.

> 주의: AWS Activate의 세부 자격 요건과 심사 기준은 수시로 바뀝니다. 신청 직전에 공식 페이지(aws.amazon.com/activate)에서 현재 요건을 다시 확인하세요. 아래 "심사 체크리스트"는 일반적으로 알려진 기준에 기반한 가정이며 공식 보장이 아닙니다.

---

# Part A. 콘텐츠 설계

## A1. 사이트 목표와 심사 관점

| 항목 | 내용 |
|---|---|
| 1차 목표 | AWS Activate 신청서에 기재하는 웹사이트 URL이 "실재하는 스타트업"임을 즉시 보여줌 |
| 2차 목표 | 투자자/고객/채용 후보에게 회사와 제품을 소개 |
| 대상 언어 | 한국어 기본 + 영어(심사자는 영어권일 가능성 높음) |
| 톤 | 간결, 사실 중심, 과장 금지 |

### 심사 체크리스트 (웹사이트가 충족해야 할 것)

| # | 항목 | 충족 위치 |
|---|---|---|
| 1 | 회사명이 명확하고 신청서 회사명과 일치 | 헤더, 푸터, About |
| 2 | 제품/서비스가 무엇인지 첫 화면에서 이해됨 | Home Hero |
| 3 | 해결하는 문제와 대상 고객 설명 | Home Problem/Solution, Product |
| 4 | 팀 정보 (최소 창업자 이름, 역할) | About - Team |
| 5 | 연락 수단 (회사 도메인 이메일) | Contact, 푸터 |
| 6 | 신청서 이메일 도메인이 사이트 도메인과 일치 (`@ion92.cloud`) | Contact |
| 7 | 사이트가 공개 접근 가능하고 HTTPS | 기술 파트 B6 |
| 8 | "Coming soon", Lorem ipsum, TODO 문구가 남아 있지 않음 | 배포 전 점검 |
| 9 | AWS 사용 계획이 구체적 (선택 사항이나 신뢰도에 도움) | Product - Technology |
| 10 | 개인정보처리방침 (연락 폼/이메일 수집 시) | Legal |

## A2. 페이지 구조 (사이트맵)

```
/                    Home
/product/            제품/서비스 상세
/about/              회사 소개, 비전, 팀
/contact/            문의
/privacy/            개인정보처리방침
/en/                 영어 Home (심사자용, 1단계에서는 Home만)
/404                 오류 페이지
```

- 기존 `projects` 페이지는 `product`로 대체합니다. 제품이 여럿이면 `/product/<slug>/` 하위로 확장합니다.
- 1단계(신청에 필요한 최소): Home, About, Contact, Privacy, 404. Product는 Home 섹션으로 먼저 대체 가능.
- 블로그, 채용, 고객사례는 실제 내용이 생기기 전에는 만들지 않습니다. 빈 페이지가 가장 나쁩니다.

내비게이션: `제품 | 소개 | 문의` + 언어 전환(KO/EN). 모바일은 햄버거 대신 가로 배치(링크 3개뿐이라 충분).

## A3. 페이지별 필수 콘텐츠

### Home `/`

| 섹션 | 필수 내용 | 작성 가이드 |
|---|---|---|
| Hero | 한 줄 가치 제안 + 부연 한 문장 + CTA 버튼 1개(문의) | 업계 용어 대신 "누가 무엇을 얻는가"로 작성. 예: "[대상]이 [문제]를 [방법]으로 해결하도록 돕습니다" |
| Problem | 해결하려는 문제 2~3줄 | 가능하면 검증 가능한 사실만. 출처 없는 통계 금지 |
| Solution / Product 요약 | 제품이 하는 일 3가지 (아이콘+제목+두 줄 설명) | 기능이 아니라 이점 중심 |
| How it works | 3단계 흐름 | 단계 이름 + 한 줄 |
| Technology (AWS) | 사용/사용 예정 AWS 서비스와 용도 | 예: 정적 호스팅 S3+CloudFront(현재), 이후 사용할 서비스. 실제 계획만 기재 |
| Status / Traction | 현재 단계(아이디어, MVP, 베타 등)와 사실 기반 이정표 | 수치가 없으면 "현재 단계"만 정직하게 |
| CTA | 문의 유도 + 이메일 | 하단 반복 |

### Product `/product/`

- 제품명, 한 줄 정의, 대상 사용자
- 핵심 기능 목록 (3~6개)과 각 기능이 해결하는 문제
- 아키텍처 개요 도식(선택): 사용자 -> 앱 -> AWS 서비스. AWS 크레딧 사용처를 설명하는 근거로도 쓰임
- 로드맵(분기 단위, 3~4개 항목). 확정 아닌 항목은 "계획"으로 표기
- 스크린샷/데모(있을 때만)

### About `/about/`

| 섹션 | 필수 내용 |
|---|---|
| 미션/비전 | 2~3문장 |
| 회사 개요 | 회사 정식 명칭, 설립 연도, 소재지(도시 수준), 법인/개인사업자 여부 TODO |
| Team | 창업자 이름, 직함, 한 줄 경력, 사진(선택), LinkedIn/GitHub 링크. 신청서 담당자와 일치해야 함 |
| 가치/원칙 | 3개 이내 (선택) |

### Contact `/contact/`

- 회사 도메인 이메일 (`hello@ion92.cloud` 등, TODO: 실제 수신 가능한 주소로 설정)
- 문의 폼은 1단계에서 생략하고 `mailto:`로 충분 (백엔드 불필요, 개인정보 수집 최소화)
- 소재지(도시), 응답 소요 시간 안내
- 소셜 링크(LinkedIn, GitHub 등 실제 운영 중인 것만)

### Privacy `/privacy/`

- 수집 항목(이메일 문의 시 이메일), 목적, 보관 기간, 문의처
- 분석 도구(쿠키)를 쓰는 경우 명시. 쓰지 않으면 "쿠키/분석 도구를 사용하지 않습니다"로 정직하게 기재
- 법적 검토가 필요한 문서이므로 초안은 템플릿 기반, 게시 전 확인

### 공통 요소

- 헤더: 로고(텍스트 가능) + 내비게이션
- 푸터: 회사명, 연락 이메일, 소셜, Privacy 링크, `© 연도 회사명`

## A4. 콘텐츠 작성 시 금지/주의

- 근거 없는 "AI 기반", "글로벌 1위" 같은 표현 금지
- 실존하지 않는 고객 로고, 추천사, 수상 내역 금지
- 이미지는 라이선스가 확실한 것만 (직접 제작, 자체 스크린샷, CC0)
- 영어 버전은 기계 번역 후 반드시 사람이 검수

---

# Part B. 기술 아키텍처

## B1. 기술 스택 결정

| 영역 | 결정 | 이유 |
|---|---|---|
| 프레임워크 | Astro (현행 유지, `output: 'static'`) | 정적 출력으로 속도/SEO 유리, 서버 불필요 |
| 언어 | TypeScript strict | 현행 유지 |
| 스타일 | **Tailwind 도입 안 함**, 단일 CSS + CSS 변수 | 아래 B4 참고 |
| 콘텐츠 | `src/data/*.ts`(짧은 사실 정보) + Astro Content Collections(팀, 로드맵 등 반복 항목) | 비개발자도 텍스트만 수정 가능 |
| 다국어 | Astro 내장 i18n 라우팅 (`/` 한국어, `/en/` 영어) | 추가 의존성 없음 |
| 배포 | S3 + CloudFront + OAC (`docs/deploy-aws.md` 참고) | 이미 계획된 아키텍처. AWS 사용 사실을 보여주는 부수 효과 |
| 폼 | 없음 (`mailto:`) | 백엔드/스팸 대응 불필요 |
| 분석 | 1단계는 없음. 필요 시 CloudFront 로그 또는 개인정보 친화적 도구 | 쿠키 배너 회피 |

## B2. 디렉터리 구조

```
src/
  components/
    layout/
      Header.astro          내비게이션, 언어 전환
      Footer.astro          회사명, 이메일, 법적 링크
      SeoHead.astro         메타/OG/JSON-LD 전담 (BaseLayout에서 분리)
    ui/
      Button.astro          CTA 버튼 (variant: primary | secondary)
      Section.astro         섹션 래퍼 (id, 제목, 배경 variant)
      Card.astro            기능/원칙 카드
    home/
      Hero.astro
      ProblemSolution.astro
      FeatureGrid.astro
      HowItWorks.astro
      TechStack.astro       AWS 서비스 표
      StatusBar.astro       현재 단계/이정표
      ContactCta.astro
    about/
      Mission.astro
      CompanyFacts.astro    정식명칭, 설립, 소재지 (dl 요소)
      TeamGrid.astro
      TeamMember.astro
  content/
    team/*.md               팀원 (이름, 직함, bio, links)
    roadmap/*.md            로드맵 항목 (분기, 제목, 상태)
  content.config.ts         컬렉션 스키마 (team, roadmap)
  data/
    site.ts                 회사명, 도메인, 이메일, 소셜 (단일 진실 원천)
    i18n/ko.ts, en.ts       페이지 문구 사전
  layouts/
    BaseLayout.astro        html 골격, SeoHead, Header, Footer, slot
  pages/
    index.astro
    product.astro
    about.astro
    contact.astro
    privacy.astro
    404.astro
    en/index.astro
  styles/
    tokens.css              CSS 변수 (색, 간격, 글꼴)
    global.css              리셋 + 기본 요소
    components.css          공용 컴포넌트 클래스
public/
  favicon.svg, favicon.ico, apple-touch-icon.png
  og-image.png              1200x630
  robots.txt
```

### 컴포넌트 설계 원칙

- 페이지 파일(`pages/*.astro`)은 컴포넌트 조립만 하고 문구를 직접 갖지 않습니다. 문구는 `data/`에서 가져옵니다.
- 컴포넌트는 props로 데이터를 받습니다 (`Props` 인터페이스 필수). 전역 `site` import는 레이아웃/푸터/SEO에 한정합니다.
- 클라이언트 JS는 0을 목표로 합니다. 현재 필요한 상호작용(내비, 언어 전환)은 모두 링크로 구현 가능합니다. 하이드레이션 아일랜드 사용 금지(필요해지면 재검토).
- 한 컴포넌트 150줄 이내. 넘으면 분리합니다.

### 핵심 데이터 모델

```ts
// src/data/site.ts (확장안)
export const site = {
  legalName: 'TODO',          // 신청서 회사명과 동일해야 함
  brandName: 'TODO',
  domain: 'ion92.cloud',
  url: 'https://ion92.cloud',
  email: 'hello@ion92.cloud', // TODO: 수신 가능 확인
  foundedYear: 0,             // TODO
  location: 'TODO',           // 도시 수준
  social: [{ label: 'LinkedIn', href: 'TODO' }],
} as const;
```

```ts
// content.config.ts: team 컬렉션 스키마 예
schema: z.object({
  name: z.string(),
  role: z.string(),
  bio: z.string().max(200),
  photo: z.string().optional(),
  links: z.array(z.object({ label: z.string(), href: z.string().url() })).default([]),
  order: z.number().default(0),
})
```

## B3. 라우팅과 다국어

- `astro.config.mjs`에 `i18n: { defaultLocale: 'ko', locales: ['ko','en'], routing: { prefixDefaultLocale: false } }`
- 모든 페이지에 `<link rel="alternate" hreflang="ko|en|x-default">` 출력 (SeoHead가 담당)
- 1단계에서 영어는 Home만 제공. 영어 페이지가 없는 경로의 언어 전환 링크는 숨깁니다 (깨진 링크 방지)
- `site`: `https://example.com`을 `https://ion92.cloud`로 교체 (현재 TODO 상태)

## B4. 스타일링 접근법

**결론: 단일 CSS 파일 + CSS 변수(디자인 토큰). Tailwind는 도입하지 않음.**

| 기준 | Tailwind | 단일 CSS + 변수 (채택) |
|---|---|---|
| 페이지 수 | 대규모에 유리 | 5~7페이지 규모에서는 과잉 |
| 의존성/빌드 | 추가 필요 | 없음 (현재 저장소와 동일) |
| 유지보수 주체 | 개발자 | 비개발자도 색/글꼴 변수만 수정 가능 |
| 일관성 | 클래스 규율 필요 | 토큰 + 소수 컴포넌트 클래스로 충분 |
| 성능 | 퍼지 후 작음 | 수 KB |

세부 규칙:

- `tokens.css`에 색, 간격, 글꼴 크기, 반경을 변수로 정의. `docs/design-gemini.md`의 팔레트(대비 5:1 이상 검증)를 출발점으로 사용 가능
- 레이아웃은 CSS Grid/Flex + `clamp()`로 유체 타이포그래피. 브레이크포인트는 2개(`640px`, `960px`)
- Astro 컴포넌트 스코프 `<style>`은 컴포넌트 고유 규칙에만 사용, 공용 규칙은 `components.css`
- 다크 모드는 `prefers-color-scheme` 변수 스왑으로 선택 지원 (1단계 필수 아님)
- 글꼴: 시스템 글꼴 스택 우선(외부 요청 0). 웹폰트를 쓰면 Pretendard를 자체 호스팅(`font-display: swap`)
- 접근성: 본문 대비 4.5:1 이상, 포커스 링 유지, `skip-link` 유지, 터치 영역 44px 이상

> 향후 페이지가 15개를 넘거나 디자인 시스템이 복잡해지면 Tailwind 도입을 재검토합니다.

## B5. SEO 및 메타 태그

`SeoHead.astro`가 모든 페이지에 다음을 출력합니다.

### 필수

| 항목 | 값/규칙 |
|---|---|
| `<html lang>` | 페이지 언어에 맞춰 `ko` / `en` |
| `<title>` | `페이지명 \| 브랜드명`, 60자 이내, 페이지마다 고유 |
| `meta description` | 120~155자, 페이지마다 고유 |
| `link rel=canonical` | `https://ion92.cloud` + 경로 (끝 슬래시 일관) |
| `meta viewport` | `width=device-width, initial-scale=1` |
| `meta charset` | `utf-8` |
| Open Graph | `og:type`, `og:title`, `og:description`, `og:url`, `og:image`(1200x630 PNG, 절대 URL), `og:site_name`, `og:locale` (`ko_KR`/`en_US`) |
| Twitter | `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image` |
| `hreflang` | `ko`, `en`, `x-default` |
| 파비콘 | `favicon.svg`, `favicon.ico`, `apple-touch-icon.png`(180x180) |
| `theme-color` | 브랜드 색 |
| robots.txt | `Sitemap: https://ion92.cloud/sitemap-index.xml` (도메인 교체 필수) |
| sitemap | `@astrojs/sitemap` (이미 설치됨) + i18n 옵션 |

### JSON-LD (구조화 데이터)

- Home: `Organization` (name, url, logo, email, sameAs[소셜], foundingDate, address.addressLocality)
- Home: `WebSite` (name, url)
- About 팀 섹션: 필요 시 `Person`
- 입력 값은 모두 `site.ts`에서 가져와 콘텐츠와 불일치하지 않게 함

### 페이지 단위 규칙

- 페이지당 `h1` 하나, 제목 위계 건너뛰기 금지
- 이미지 `alt` 필수, `width`/`height` 명시(CLS 방지), `loading="lazy"`(Hero 제외)
- 내부 링크는 일관된 끝 슬래시
- 404 페이지: `noindex`
- Privacy 페이지: 색인 허용 (신뢰 신호)

### 성능/품질 목표

- Lighthouse: Performance, Accessibility, Best Practices, SEO 모두 95 이상
- 총 전송량 200KB 이하(이미지 제외), JS 0KB

## B6. 배포 및 보안 (심사 신뢰도 관련)

- `docs/deploy-aws.md`의 S3 + CloudFront + OAC 구성을 따름. HTTPS 필수, 루트와 `www` 모두 동작, `www`는 루트로 301 리다이렉트
- 응답 보안 헤더: HSTS, `X-Content-Type-Options`, `Referrer-Policy`, CSP (외부 스크립트 0이므로 엄격한 CSP 가능)
- 도메인 이메일(`@ion92.cloud`) 수신 설정: Google Workspace, Zoho 등 외부 서비스 MX 설정. 사이트 호스팅과 별개이므로 DNS에서 MX 충돌 확인

## B7. 구현 순서 (제안)

| 단계 | 작업 | 산출물 |
|---|---|---|
| 1 | `site.ts` 확장, `astro.config` 도메인/i18n 교체, `SeoHead` 분리 | 메타 태그 완성 |
| 2 | `tokens.css` + 레이아웃 컴포넌트(Header, Footer, Section, Button) | 공통 골격 |
| 3 | Home 컴포넌트 7개 + 한국어 문구 | Home 완성 |
| 4 | About(팀 컬렉션), Contact, Privacy, 404 | 신청 최소 요건 충족 |
| 5 | 사업자 TODO 값 채우기 (회사명, 팀, 이메일) | 실제 콘텐츠 |
| 6 | 영어 Home, hreflang | 심사자용 |
| 7 | 배포, Lighthouse, 심사 체크리스트(A1) 전체 점검 | 신청 준비 완료 |

단계 1~4는 개발, 5~6은 사업자 입력과 번역, 7은 검증입니다.

## B8. 사업자가 결정/제공해야 할 항목

1. 회사 정식 명칭과 브랜드명
2. 제품/서비스 한 줄 정의와 대상 고객
3. 현재 단계(아이디어/MVP/베타/출시)
4. 창업자/팀 정보 (이름, 직함, 경력, 공개 동의)
5. 수신 가능한 도메인 이메일 주소
6. AWS 사용 계획 (실제 사용할 서비스와 용도)
7. 로고와 브랜드 색상 (없으면 텍스트 로고로 시작)
8. 개인정보처리방침 법적 검토 여부
