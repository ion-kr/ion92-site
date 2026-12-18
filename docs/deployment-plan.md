# AWS S3 + CloudFront 배포 계획 (ion92.cloud)

**최종 목표**: ion92.cloud 도메인을 AWS 인프라(S3 + CloudFront)에 연결하여 고속, 안전한 정적 사이트 호스팅 구성

**프로젝트**: Astro 기반 정적 사이트 생성기  
**작성일**: 2026-12-18

---

## 1. 사전 준비 & 현재 상태 확인

### 1.1 필수 사항 확인

| 항목 | 상태 | 확인 사항 |
|------|------|---------|
| **ion92.cloud 도메인** | ✓ 보유중 | Gabia에서 구매 완료 (만료일 확인) |
| **AWS 계정** | 필요 | 활성 AWS 계정 필요 |
| **로컬 개발 환경** | ✓ 준비 | Astro 프로젝트 `npm install` 및 `npm run build` 가능 여부 |
| **IAM 권한** | 필요 | S3, CloudFront, Route 53, ACM 관리 권한 |

### 1.2 Gabia 도메인 현재 상태 확인

**작업 체크리스트:**

- [ ] Gabia 계정 접속 (https://www.gabia.com)
- [ ] "도메인 관리" → "My 도메인" 선택
- [ ] ion92.cloud 도메인 확인
  - 도메인 상태: 활성/만료예정/갱신 필요
  - 현재 DNS 서버: 무엇으로 설정되어 있는가?
  - Name Server: (기본값인 경우 Gabia NS 기본값)
- [ ] 현재 사용 중인 웹호스팅 또는 DNS 설정 현황 기록
- [ ] 도메인 이전 가능성 확인 (Lock 여부)

**기록할 정보:**
```
도메인: ion92.cloud
Registrar: Gabia
Name Servers (현재): [기록]
Expiration Date: [기록]
```

---

## 2. AWS 아키텍처 설계

### 2.1 아키텍처 다이어그램

```
사용자 요청
    ↓
CloudFront (CDN + SSL/TLS)
    ↓
S3 (정적 웹사이트 호스팅)
    ↓
Astro 빌드 결과 (HTML, JS, CSS, 이미지)
```

### 2.2 각 AWS 서비스 역할

| 서비스 | 목적 | 주요 기능 |
|--------|------|---------|
| **Route 53** | DNS 호스팅 | ion92.cloud DNS 관리, Gabia에서 NS 변경 |
| **S3** | 정적 콘텐츠 저장 | HTML, JS, CSS, 이미지 파일 저장 (Origin) |
| **CloudFront** | CDN | 전 세계 엣지 로케이션에서 캐싱 및 배포 |
| **ACM** | SSL/TLS 인증서 | HTTPS 보안 연결 (자동 갱신) |

### 2.3 배포 흐름

```
1. Astro 사이트 빌드 (로컬 또는 CI/CD)
   ↓
2. 빌드 결과(dist/)를 S3에 업로드
   ↓
3. CloudFront 캐시 무효화 (Cache Invalidation)
   ↓
4. 사용자가 ion92.cloud 접속
   ↓
5. CloudFront이 S3의 최신 콘텐츠 제공
```

---

## 3. AWS Route 53 호스팅 존 설정

### 3.1 Route 53 호스팅 존 생성

**단계:**

1. **AWS 콘솔 접속**
   - AWS Management Console 로그인
   - 검색창에 "Route 53" 입력

2. **호스팅 존 생성**
   - "Hosted zones" → "Create hosted zone" 클릭
   - 도메인명: `ion92.cloud` (선행 www. 불필요)
   - Type: Public Hosted Zone
   - "Create hosted zone" 버튼

3. **생성 후 얻을 정보**
   - **Hosted Zone ID**: Z1234567890ABC (기록 필수)
   - **Name Servers (NS 레코드 4개)**:
     ```
     ns-123.awsdns-45.com
     ns-456.awsdns-78.co.uk
     ns-789.awsdns-01.org
     ns-012.awsdns-34.net
     ```

**기록할 정보:**
```
Hosted Zone ID: [AWS에서 제공받은 ID]
Name Servers:
  - [NS 1]
  - [NS 2]
  - [NS 3]
  - [NS 4]
```

### 3.2 Gabia에서 DNS 서버 변경

**작업 순서:**

1. **Gabia 계정 접속**
   - https://www.gabia.com → "My 가비아" 로그인
   - "도메인 관리" → "My 도메인"

2. **DNS 설정 변경**
   - ion92.cloud 선택 → "관리" 또는 "설정" 클릭
   - "DNS 서버 변경" 또는 "Name Server 변경" 메뉴
   - 기본값(Gabia NS)에서 커스텀 NS로 변경
   - AWS Route 53에서 제공받은 4개 NS 레코드 입력:
     ```
     Primary: ns-123.awsdns-45.com
     Secondary: ns-456.awsdns-78.co.uk
     Tertiary: ns-789.awsdns-01.org
     Quaternary: ns-012.awsdns-34.net
     ```
   - "저장" 또는 "변경" 버튼 클릭

3. **DNS 전파 확인**
   - 소요 시간: 최대 48시간 (보통 15분~2시간)
   - 확인 명령어 (Windows PowerShell 또는 명령 프롬프트):
     ```powershell
     nslookup ion92.cloud
     ```
   - 결과에 AWS NS 서버가 표시되면 성공

---

## 4. S3 정적 웹사이트 호스팅 설정

### 4.1 S3 버킷 생성

**필수 조건:**
- 버킷명은 도메인명과 동일해야 함: `ion92.cloud`
- 리전: 가장 가까운 리전 추천 (예: ap-northeast-1 for 도쿄)

**생성 단계:**

1. **AWS S3 콘솔**
   - "S3" 서비스 열기
   - "Create bucket" 버튼

2. **기본 설정**
   - Bucket name: `ion92.cloud`
   - AWS Region: `ap-northeast-1` (또는 최적 리전)
   - ACL disabled (권장)
   - Block all public access: **체크 해제** (정적 사이트이므로 public 필요)
   - "Create bucket" 클릭

3. **버킷 설정 완료 후**
   - 생성된 버킷 선택
   - Properties 탭 → "Static website hosting" 섹션
     - Enable: 선택
     - Index document: `index.html`
     - Error document: `404.html`
     - Save 버튼

### 4.2 버킷 정책 설정 (공개 액세스)

**필요성**: CloudFront가 S3의 콘텐츠에 접근할 수 있도록 허용

1. **버킷 정책 추가**
   - 해당 버킷 선택
   - Permissions 탭 → "Bucket policy"
   - 아래 정책 추가:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontAccess",
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::cloudfront:user/CloudFront Origin Access Identity"
      },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::ion92.cloud/*"
    }
  ]
}
```

2. **Origin Access Control (OAC) 설정** (권장 방식)
   - CloudFront 배포 생성 시 함께 설정 (다음 섹션 참고)

### 4.3 Astro 빌드 결과 업로드

**로컬 환경:**

```bash
# 1. Astro 프로젝트 빌드
npm run build

# 2. dist 폴더의 모든 파일을 S3에 업로드
# AWS CLI 필요 (설치: https://aws.amazon.com/cli/)
aws s3 sync dist/ s3://ion92.cloud/ --delete
```

**또는 AWS 콘솔에서 수동 업로드**
- S3 버킷 → "Upload" → dist 폴더의 모든 파일 선택 및 업로드

---

## 5. CloudFront 배포 설정

### 5.1 CloudFront Distribution 생성

**단계:**

1. **CloudFront 콘솔**
   - AWS CloudFront 서비스 열기
   - "Create distribution" 버튼

2. **Origin 설정**
   - Origin domain: S3 버킷 선택 → `ion92.cloud.s3.ap-northeast-1.amazonaws.com`
   - Origin access control settings:
     - Create control setting 선택
     - Origin access control 생성 (자동 생성)
   - 이 설정으로 S3 버킷 정책이 자동 업데이트됨

3. **Viewer Protocol Policy**
   - "Redirect HTTP to HTTPS" 선택 (보안)

4. **Caching 설정**
   - Default TTL: 86400 (24시간)
   - Maximum TTL: 31536000 (1년)
   - 압축: Enable 선택

5. **Domain name 설정**
   - Alternate domain names (CNAMEs): 아래 추가
     ```
     ion92.cloud
     www.ion92.cloud
     ```

6. **SSL/TLS 인증서** (다음 섹션에서 ACM으로 생성)
   - 일단 "Create distribution" 진행 → 나중에 SSL 인증서 연결

### 5.2 CloudFront Distribution ID 기록

배포 생성 후:
- Distribution ID: `ABCDEFG1234567` (기록)
- Domain name: `d123abc456.cloudfront.net` (임시 도메인)
- Status: "Enabled" 확인

**기록할 정보:**
```
CloudFront Distribution ID: [기록]
CloudFront Domain Name: [기록]
```

---

## 6. AWS Certificate Manager (ACM) SSL/TLS 인증서

### 6.1 ACM에서 인증서 요청

**필수:** CloudFront는 US East (N. Virginia) 리전의 인증서만 지원

**단계:**

1. **AWS 리전 변경**
   - 콘솔 우측 상단 → "N. Virginia" (us-east-1) 선택

2. **ACM 콘솔**
   - Certificate Manager 서비스 열기
   - "Request" 또는 "Request a certificate" 버튼

3. **인증서 요청 옵션**
   - Request a public certificate 선택
   - Next 버튼

4. **도메인명 입력**
   - Fully qualified domain name:
     ```
     ion92.cloud
     ```
   - Add another name to this certificate (추가)
     ```
     *.ion92.cloud
     ```
   - Request 버튼

5. **검증 방식 선택**
   - DNS validation (권장)
   - Email validation

### 6.2 DNS 검증 완료

**ACM DNS Validation Record:**

인증서 요청 후 ACM 콘솔에서 "Pending validation" 상태의 인증서 선택

```
Type: CNAME
Name: _abc123def456.ion92.cloud
Value: _xyz789uvw123.acm-validations.aws
```

이 CNAME 레코드를 Route 53에 자동 추가하거나 수동 추가:

1. **Route 53 콘솔**
   - Hosted zones → ion92.cloud 선택
   - "Create record" 버튼
   - Type: CNAME
   - Name: `_abc123def456`
   - Value: `_xyz789uvw123.acm-validations.aws`
   - Create record 버튼

2. **검증 완료 확인**
   - ACM 콘솔에서 인증서 상태 → "Issued" (최대 30분 대기)

### 6.3 CloudFront에 인증서 연결

인증서 발급 완료 후:

1. **CloudFront Distribution 편집**
   - CloudFront 콘솔 → Distributions 선택
   - 해당 distribution 선택 → Edit

2. **SSL/TLS 설정**
   - SSL certificate: "Custom SSL certificate"
   - 드롭다운에서 위에서 발급받은 인증서 선택
   - Save changes 버튼

---

## 7. 도메인 연결 (Route 53 DNS 레코드 최종 설정)

### 7.1 Route 53 레코드 생성

**A 레코드 (ion92.cloud → CloudFront):**

1. **Route 53 콘솔**
   - Hosted zones → ion92.cloud 선택
   - "Create record" 버튼

2. **레코드 설정**
   - Record name: (비워두기 = ion92.cloud)
   - Record type: A
   - Alias: Toggle ON
   - Route traffic to:
     - AWS resource
     - CloudFront distribution: 해당 distribution 선택
   - Create record 버튼

### 7.2 WWW 서브도메인 (www.ion92.cloud) 설정

**CNAME 레코드:**

1. 같은 방식으로 "Create record"
2. **레코드 설정**
   - Record name: `www`
   - Record type: CNAME
   - Value: `ion92.cloud` (또는 CloudFront domain name)
   - Create record 버튼

**또는 A 레코드 (Alias):**
- Record name: `www`
- Record type: A
- Alias: ON
- Route traffic to: CloudFront distribution (동일)

### 7.3 DNS 전파 확인

```powershell
# Windows
nslookup ion92.cloud

# 또는
nslookup www.ion92.cloud
```

**예상 결과:**
```
Non-authoritative answer:
Name: ion92.cloud
Address: [CloudFront IP 주소들]
```

---

## 8. 배포 및 테스트

### 8.1 웹사이트 접근 테스트

1. **브라우저에서 접속**
   ```
   https://ion92.cloud
   https://www.ion92.cloud
   ```

2. **확인 사항**
   - [ ] 사이트 정상 로드 (ERR_TIMEOUT 또는 ERR_NAME_NOT_RESOLVED 없음)
   - [ ] HTTPS 연결 (주소창 자물쇠 표시)
   - [ ] SSL 인증서 유효 (인증서 클릭 → ion92.cloud 포함 확인)
   - [ ] HTTP → HTTPS 자동 리다이렉트 작동

3. **캐싱 확인**
   - Response headers에서:
     - `X-Cache: Hit from cloudfront` 또는 `Miss from cloudfront`
     - `Via: cloudfront` 표시 여부

### 8.2 성능 테스트

```
1. GTmetrix (https://gtmetrix.com) - 로드 타임 & 성능 분석
2. Google PageSpeed Insights - Core Web Vitals 분석
3. Lighthouse - 접근성 및 SEO 점수 확인
```

### 8.3 배포 자동화 (선택사항)

Astro 빌드 후 S3 자동 업로드:

**GitHub Actions 예시:**

```yaml
name: Deploy to S3 + CloudFront

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build Astro
        run: npm run build
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: ap-northeast-1
      
      - name: Upload to S3
        run: aws s3 sync dist/ s3://ion92.cloud/ --delete
      
      - name: Invalidate CloudFront cache
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

---

## 9. 단계별 체크리스트 (최종)

### 사전 준비 단계
- [ ] Gabia 계정에 ion92.cloud 보유 확인 (도메인 활성, 만료일 확인)
- [ ] AWS 계정 활성 (루트 또는 IAM 사용자)
- [ ] AWS CLI 설치 및 자격증명 설정
- [ ] 로컬 환경에서 `npm run build` 성공

### AWS 설정 단계
- [ ] Route 53 호스팅 존 생성 (ion92.cloud)
- [ ] Route 53 NS 레코드 4개 기록
- [ ] Gabia에서 DNS 서버를 Route 53 NS로 변경
- [ ] DNS 전파 완료 확인 (nslookup)

### S3 설정 단계
- [ ] S3 버킷 생성 (버킷명: ion92.cloud)
- [ ] 정적 웹사이트 호스팅 활성화 (index.html, 404.html)
- [ ] 버킷 정책 설정 (public access)
- [ ] Astro 빌드 결과 dist/ 폴더를 S3에 업로드

### CloudFront 설정 단계
- [ ] CloudFront Distribution 생성
- [ ] Origin: S3 버킷 (ion92.cloud)
- [ ] Viewer Protocol Policy: Redirect HTTP to HTTPS
- [ ] CNAMEs: ion92.cloud, www.ion92.cloud 추가
- [ ] Distribution ID 및 Domain Name 기록

### SSL/TLS 인증서 설정 단계
- [ ] AWS 리전을 N. Virginia (us-east-1)로 변경
- [ ] ACM에서 public certificate 요청
- [ ] 도메인: ion92.cloud, *.ion92.cloud
- [ ] DNS validation 선택
- [ ] Route 53에 ACM validation CNAME 레코드 추가
- [ ] 인증서 상태 "Issued" 확인 (최대 30분)
- [ ] CloudFront Distribution에 ACM 인증서 연결

### 최종 연결 단계
- [ ] Route 53에 A 레코드 생성 (ion92.cloud → CloudFront)
- [ ] Route 53에 CNAME 또는 A 레코드 생성 (www.ion92.cloud)
- [ ] DNS 전파 확인 (nslookup)

### 테스트 단계
- [ ] https://ion92.cloud 접속 성공
- [ ] https://www.ion92.cloud 접속 성공
- [ ] HTTPS 자동 리다이렉트 작동
- [ ] SSL 인증서 유효성 확인
- [ ] CloudFront 캐싱 정상 작동 (X-Cache 헤더)
- [ ] 성능 도구로 성능 분석 (GTmetrix, PageSpeed Insights)

### 선택사항 (자동 배포)
- [ ] GitHub Actions 워크플로우 설정 (`.github/workflows/deploy.yml`)
- [ ] AWS 자격증명을 GitHub Secrets에 추가
- [ ] CloudFront Distribution ID를 Secrets에 추가
- [ ] `git push` 시 자동 배포 확인

---

## 10. 비용 추정 (월간)

| 서비스 | 사용량 추정 | 월간 비용 |
|--------|-----------|---------|
| **Route 53** | Hosted Zone (1개) + 쿼리 (100만개/월) | ~1-2 USD |
| **S3** | 저장소 (1GB) + 요청 (100만개/월) | ~1 USD |
| **CloudFront** | 데이터 전송 (1TB/월) | ~100 USD |
| **ACM** | SSL 인증서 (1개) | 무료 |
| **합계** | | **약 $100-110 USD/월** |

*실제 비용은 트래픽 및 지역에 따라 변동할 수 있음*

---

## 11. 유지보수 가이드

### 정기 작업
- **월 1회**: CloudFront 캐싱 성능 모니터링
- **분기 1회**: SSL 인증서 만료일 확인 (ACM 자동 갱신)
- **변경 시**: 콘텐츠 업데이트 후 CloudFront 캐시 무효화

### 장애 대응
1. 사이트 접속 불가 → DNS 전파 상태 확인 (nslookup)
2. HTTPS 오류 → ACM 인증서 상태 확인
3. 콘텐츠 최신화 미흡 → CloudFront 캐시 무효화 (`/*` 패턴)

### 보안 고려사항
- S3 버킷 정책 최소 권한 유지
- CloudFront OAC로 direct S3 access 차단
- 정기적으로 AWS CloudTrail 로그 검토

---

## 12. 참고 링크

- [AWS Route 53 문서](https://docs.aws.amazon.com/route53/)
- [AWS S3 정적 웹사이트 호스팅](https://docs.aws.amazon.com/AmazonS3/latest/userguide/WebsiteHosting.html)
- [CloudFront 배포 설정](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/)
- [AWS ACM SSL/TLS 인증서](https://docs.aws.amazon.com/acm/)
- [Gabia 도메인 DNS 설정](https://www.gabia.com/support/)

---

**작성자**: Claude Haiku 4.5  
**최종 업데이트**: 2026-12-18  
**상태**: 계획 수립 단계 (검토 대기)
