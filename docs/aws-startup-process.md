# AWS Startup Credit (AWS Activate) 신청 프로세스

> 조사일: 2026-12-18 / 출처: AWS 공식 페이지 (하단 참고). 금액·조건은 수시로 바뀌므로 신청 직전 공식 페이지 재확인 필요.

## 1. 신청 요구사항

### 티어
- **Activate Founders**: 자체 자금(self-funded) 스타트업, 직접 신청
  - $1,000부터 시작, 선별 시 최대 $5,000
- **Activate Portfolio**: Activate Provider(액셀러레이터/VC/엔젤 등) 소속
  - 최대 $200,000, 제공처가 발급한 **Org ID** 필요
- AI 스타트업 전용 티어: 초대제, $200,000+ (Account Manager 경유)

### 회사 조건
- Pre-Series B (자체 자금 또는 초기 단계)
- 설립 10년 이내
- Portfolio: 최근 투자 라운드가 12개월 이내 (해당 시)
- Activate Credits 신규 신청이거나, 이전 수령액보다 더 큰 금액 요청
- AWS 계정이 **Paid Tier Plan** (활성 상태, 정지 아님)
- **정상 작동하는 회사 웹사이트** (두 티어 모두)

### 필수 정보 / 서류
- 별도 증빙 서류(사업자등록증 등) 업로드 요구는 공식 문서에 없음 (온라인 폼 기반)
- AWS Builder ID (개인 이메일 권장, 인증 필요)
- Activate 프로필: **회사 도메인과 일치하는 업무용 이메일**
- 스타트업 정보: 제품, 타깃 시장, 트랙션, 현재 펀딩 단계, 최근 펀딩 일자
- 관리자 권한이 있는 AWS 계정 연결 (계정 1개당 Builder ID 1개만 연결 가능)
- Portfolio만: Org ID (대소문자 구분)

### 크레딧 사용 범위
- 200개 이상 AWS 서비스, Amazon Bedrock 포함
- 신규 사용 요금에만 월별 자동 적용 (과거 청구분 불가, 서비스 선택 불가)
- 제외: Mechanical Turk, Managed Services, Professional Services, Training/Certification
- 만료: 패키지에 따라 대개 1~2년

## 2. 웹사이트가 필요한 이유와 필수 콘텐츠

### 이유
- AWS 공식 요건: "fully functioning company website" (두 티어 공통)
- 회사의 실재성/정당성 검증 수단 (심사 시 제품·팀 확인)
- 업무용 이메일 도메인과 웹사이트 도메인의 일치 여부로 신원 확인
- 신청서에 입력한 제품/시장 설명과 사이트 내용의 일관성 검증 (추정)

### 필수 콘텐츠 (AWS는 구체 항목을 명시하지 않음 — 아래는 심사 통과 가능성을 높이는 권장 항목)
- 회사명 및 한 줄 소개 (무엇을 하는 회사인지)
- 제품/서비스 설명 (신청서에 쓴 내용과 일치)
- 타깃 고객/시장
- 팀/About 페이지 (창업자 정보)
- 연락처 (업무용 이메일, 문의 폼)
- 작동하는 페이지 (Under construction, 빈 템플릿, Lorem ipsum 금지)
- HTTPS 적용, 모바일 대응
- 개인정보처리방침/이용약관 (제품이 사용자 데이터를 다룰 경우)
- 트랙션/로드맵/데모 (있으면 가산 요소)

## 3. 심사 기준 및 절차

### 절차 (온라인)
1. AWS Builder ID 생성/로그인 후 이메일 인증
2. Activate 프로필 작성 (업무용 이메일)
3. 티어 선택 (Founders / Portfolio)
4. 스타트업 정보 입력 (제품, 시장, 트랙션, 펀딩 단계/일자)
5. AWS 계정을 Builder ID에 연결 (관리자 권한 필요)
6. 콘솔에서 연결 확인 ("Accounts linked successfully")
7. 검토 후 제출 (**제출 후 수정 불가**)

### 심사 기준 (공식 문서 + 추정)
- 자격 요건 충족 여부: 펀딩 단계, 설립 연도, 신규 신청 여부
- 웹사이트 작동 여부
- 이메일 도메인 일치 여부
- 입력 정보 정확성 (부정확하면 거절 사유가 될 수 있다고 AWS가 명시)
- AWS 계정 상태 (활성, 타 Builder ID에 미연결)
- 공식 거절 사유 목록은 없음. 이메일로 승인/거절만 통지

### 거절 시
- 오류 정정: 신청 취소 -> AWS 계정과 Builder ID 연결 해제 -> 재신청
- Portfolio 재신청: 이전 승인액보다 높은 금액일 때만 가능, 동일 제공처 소속 유지, 평생 한도 내

## 4. 예상 소요 기간

- 심사: 영업일 기준 **7~10일** (일부 AWS 페이지는 5~10일), 접수 순서대로 처리
- 10영업일 초과 시: 스팸함과 Credit Application Status 페이지 확인 후 Activate Support 문의
- 승인 후 크레딧 반영: Billing and Cost Management 콘솔에 **3~4시간 내**
- 사전 준비(웹사이트, 이메일, AWS 계정): 1~2주 소요 가정 (프로젝트 내부 추정)
- 거절 후 재신청까지 포함하면 총 3~4주 여유 권장

## 5. ion92.cloud 도메인 웹사이트 구축 체크리스트

### 도메인/DNS
- [ ] ion92.cloud 소유권 및 등록 정보 확인, 자동 갱신 설정
- [ ] Route 53 호스팅 영역 생성 또는 기존 DNS에 레코드 설정
- [ ] `ion92.cloud` 및 `www.ion92.cloud` 모두 연결, 한쪽으로 301 리다이렉트
- [ ] ACM 인증서 발급 (CloudFront용은 us-east-1), HTTPS 강제
- [ ] 도메인 WHOIS 개인정보 보호 설정 확인

### 업무용 이메일 (필수)
- [ ] `name@ion92.cloud` 형태의 메일박스 구성 (예: Google Workspace, Zoho, AWS WorkMail 등. 현재 AWS 지원 상태는 확인 필요)
- [ ] MX, SPF, DKIM, DMARC 레코드 설정
- [ ] 송수신 테스트
- [ ] Activate 프로필, 신청서, AWS 계정 루트/연락처 이메일을 모두 ion92.cloud 도메인으로 통일
- [ ] Builder ID는 개인 이메일 사용 (직장 변경에도 유지)

### 사이트 배포 (현재 프로젝트: Astro 정적 사이트 -> S3 + CloudFront, `docs/deploy-aws.md` 참고)
- [ ] `astro.config.mjs`의 `site`를 `https://ion92.cloud`로 변경
- [ ] `public/robots.txt`의 Sitemap URL을 실제 도메인으로 교체
- [ ] `src/data/site.ts`의 `TODO` 값 모두 실제 정보로 교체
- [ ] OG 이미지 1200x630 PNG/JPG로 교체 (`public/og-placeholder.svg` 대체)
- [ ] 프로덕션 빌드 후 S3 + CloudFront 배포, 캐시 무효화
- [ ] 외부(시크릿 창/모바일)에서 접속 확인, 404/깨진 링크 없음

### 콘텐츠 (2번 항목 기준)
- [ ] 회사명, 한 줄 소개, 제품/서비스 설명
- [ ] 타깃 시장, 핵심 가치
- [ ] About/팀, Contact (ion92.cloud 이메일)
- [ ] 신청서에 입력할 제품 설명과 사이트 문구 일치시키기
- [ ] 개인정보처리방침/이용약관 (필요 시)
- [ ] 플레이스홀더, TODO, Lorem ipsum 잔존 여부 점검

### 신청 직전 점검
- [ ] AWS 계정 Paid Tier Plan 전환, 관리자 권한 보유, 타 Builder ID 미연결
- [ ] 회사 설립 10년 이내, 펀딩 단계/일자 정확히 파악
- [ ] 이메일 도메인 = 웹사이트 도메인 (ion92.cloud) 일치
- [ ] 입력할 정보(제품, 시장, 트랙션)를 사전에 문서화 (제출 후 수정 불가)
- [ ] 크레딧 사용 계획 (S3, CloudFront, Route 53 등) 및 만료일 추적 방법 정리

### 확인 필요 사항 (미확정)
- ion92.cloud가 법인/사업자 명의로 등록되었는지, 회사 설립 형태(법인 vs 개인사업자 vs 예비창업)가 Activate에서 허용되는지는 신청 폼에서 확인 필요
- `.cloud` TLD 자체에 대한 제한은 공식 문서에 없음

## 출처
- [AWS Startups – Activate Credits](https://aws.amazon.com/startups/credits)
- [Applying for AWS Activate credits: step-by-step guide](https://aws.amazon.com/aws-startups/learn/applying-for-aws-activate-credits-a-step-by-step-guide/)
- [Everything you need to know about AWS Activate credits](https://aws.amazon.com/aws-startups/learn/everything-you-need-to-know-about-aws-activate-credits/)
