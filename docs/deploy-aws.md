# AWS 배포 계획: Astro 정적 웹사이트

이 문서는 `dist/`에 빌드되는 Astro 사이트를 AWS에 게시하기 위한 계획입니다. 아래 `<PLACEHOLDER>`는 모두 실제 값을 입력해야 하는 자리표시자입니다. AWS 계정 ID, 액세스 키, 비밀 키 같은 비밀값을 문서나 저장소에 기록하지 마세요.

## 1. 권장 아키텍처

**S3 비공개 버킷 + CloudFront + Origin Access Control(OAC)** 구성을 권장합니다. S3는 파일을 보관하고 CloudFront가 HTTPS 및 전 세계 캐시를 제공합니다. 버킷은 Block Public Access를 켠 채로 유지하고 CloudFront OAC만 객체를 읽을 수 있게 설정합니다. S3 웹사이트 엔드포인트가 아닌 S3 REST origin을 사용해야 OAC로 버킷을 비공개로 유지할 수 있습니다.

### 사전 준비

1. AWS Management Console에 로그인하고 사용할 리전을 정합니다. S3 버킷은 가까운 AWS 리전에 만듭니다. CloudFront 배포는 글로벌 서비스입니다.
2. 도메인과 서브도메인을 정합니다: `<PLACEHOLDER>` (예: 루트 도메인) 및 `www.<PLACEHOLDER>`.
3. 로컬에서 `npm ci`와 `npm run build`를 실행해 `dist/` 산출물을 확인합니다.
4. AWS CLI를 쓸 경우 `aws --version`으로 v2 설치를 확인하고, 사람용 배포 작업은 IAM Identity Center 등 단기 자격 증명으로 로그인합니다. 루트 사용자 키를 만들지 않습니다.

### AWS 콘솔에서 만들기

1. **S3 버킷**: AWS Console → **S3** → **Create bucket**. 버킷 이름에 `<PLACEHOLDER>`를 입력하고 사이트가 사용할 리전을 선택합니다. **Block all public access**를 켜고 ACL은 비활성화한 뒤 생성합니다. **Properties → Static website hosting**은 켜지 않습니다.
2. **ACM 인증서**: 리전 선택기를 **US East (N. Virginia) `us-east-1`**로 바꿉니다. **Certificate Manager (ACM) → Request → Request a public certificate**를 선택하고 `<PLACEHOLDER>`와 `www.<PLACEHOLDER>`를 도메인 이름으로 입력합니다. **DNS validation**을 선택하고 요청합니다. 인증서 상세 화면의 각 CNAME 이름/값을 Gabia DNS에 추가하거나 Route 53에서 레코드를 생성합니다. 상태가 **Issued**가 될 때까지 기다립니다. CloudFront용 인증서는 반드시 `us-east-1`에 있어야 합니다.
3. **CloudFront 배포**: **CloudFront → Distributions → Create distribution**. Origin domain에서 앞서 만든 S3 버킷을 선택합니다(정적 웹사이트 엔드포인트를 선택하지 않음). **Origin access**에서 **Origin access control settings (recommended)**를 선택하고 새 OAC를 생성합니다. Viewer protocol policy는 **Redirect HTTP to HTTPS**, Allowed HTTP methods는 **GET, HEAD**로 설정합니다. Default root object에 `index.html`을 입력합니다.
4. Alternate domain names (CNAMEs)에 `<PLACEHOLDER>` 및 `www.<PLACEHOLDER>`를 넣고 Custom SSL certificate에서 2단계 인증서를 선택합니다. 배포를 생성합니다. CloudFront가 제안하는 S3 bucket policy 갱신을 승인하거나, 배포의 **Origins → S3 origin → Copy policy**의 버킷 정책을 S3 **Permissions → Bucket policy**에 붙여 넣습니다. 정책은 이 배포의 서비스 주체만 허용해야 합니다.
5. **기본 404**: Astro `dist/404.html`이 빌드되는지 확인합니다. CloudFront 배포의 **Error pages → Create custom error response**에서 HTTP 403 및 404 각각에 대해 Response page path `/404.html`, HTTP response code `404`, Error caching minimum TTL `10`초를 설정합니다. S3 REST origin은 없는 객체에 403을 돌려줄 수 있어 403도 처리합니다. 이 설정은 실제 권한 오류도 404로 감출 수 있으므로 OAC/버킷 정책 오류는 배포 검증 때 별도로 확인합니다.
6. **응답 보안 헤더**: CloudFront **Policies → Response headers → Create response headers policy**에서 보안 헤더를 추가합니다. 최소 권장값은 `Strict-Transport-Security: max-age=31536000; includeSubDomains`(모든 하위 도메인도 HTTPS일 때만), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`입니다. CSP는 실제 Astro 사이트의 스크립트/폰트/이미지 출처를 확인해 `Content-Security-Policy`를 작성합니다. 처음에는 `Content-Security-Policy-Report-Only`로 점검한 후 적용합니다. 배포의 **Behaviors → Edit → Response headers policy**에 연결합니다.
7. **배포 및 확인**: 상태가 **Deployed**가 되면 기본 CloudFront 도메인 `<PLACEHOLDER>`로 HTTPS 접속을 확인합니다. 아래 2절의 DNS 레코드를 추가한 뒤 루트 도메인과 `www` 양쪽이 인증서와 함께 열리는지 확인합니다.

### Astro 경로를 깔끔하게 처리하기

Astro 정적 출력은 보통 `/about/`를 `about/index.html`로 저장합니다. CloudFront Function을 만들어 **viewer request** 이벤트에 연결해 확장자가 없는 요청 경로에 `index.html`을 붙입니다. AWS Console → CloudFront → **Functions → Create function**에서 이름을 `<PLACEHOLDER>`로 정하고 다음 코드를 붙여 넣은 뒤 **Save changes → Publish**합니다. 배포의 **Behaviors → Edit → Function associations → Viewer request**에서 해당 함수의 **LIVE** 버전을 연결합니다.

```javascript
function handler(event) {
  var request = event.request;
  var uri = request.uri;

  // 확장자가 없는 경로는 Astro의 디렉터리 인덱스 파일로 보냅니다.
  if (uri.indexOf('.') === -1) {
    if (!uri.endsWith('/')) uri += '/';
    request.uri = uri + 'index.html';
  }
  return request;
}
```

이 방식은 `/about`와 `/about/`를 `about/index.html`로 연결합니다. 실제 생성된 파일 구조와 페이지 경로를 스테이징에서 확인하세요. `.well-known` 같은 확장자 없는 파일 경로를 쓰면 예외 처리 조건을 함수에 추가해야 합니다.

### 단일 EC2 서버와 비교

| 선택 | 비용 특성 | 운영 부담 |
|---|---|---|
| S3 + CloudFront (권장) | 사용량 기반이며 트래픽이 적으면 서버 상시 비용이 없습니다. TLS 인증서와 정적 호스팅 비용을 낮게 유지할 수 있습니다. | OS 패치, 웹 서버 상시 운영, 장애 복구가 필요 없습니다. 배포와 DNS 구성이 처음에는 다소 복잡합니다. |
| 단일 EC2 | 작은 인스턴스도 계속 켜두면 매월 고정 컴퓨팅 요금과 디스크/전송 비용이 생깁니다. 트래픽이 없어도 인스턴스 요금은 발생합니다. | OS 및 웹 서버 패치, 보안 그룹, 인증서 갱신, 프로세스 감시, 백업과 복구를 직접 담당합니다. 단일 서버는 장애 시 사이트가 중단됩니다. |

정적 Astro 사이트에는 **S3 + CloudFront**를 선택합니다. 서버에서 실행할 백엔드가 필요한 경우에만 EC2 등을 별도 검토합니다.

## 2. Gabia 도메인 연결

먼저 인증서 검증 CNAME 레코드를 DNS에 게시하고 ACM 상태가 **Issued**인지 확인합니다. 이후 사이트 주소 레코드를 추가합니다. 도메인 값은 `<PLACEHOLDER>`로 표시된 실제 이름으로 교체합니다.

### 옵션 A — Gabia DNS 유지

Gabia의 DNS 관리 화면에서 CloudFront 배포 도메인 `<PLACEHOLDER>`(예: `<PLACEHOLDER>`)을 대상으로 레코드를 추가합니다.

- `www` 같은 **서브도메인**은 일반적으로 `CNAME`으로 연결할 수 있습니다. Gabia 레코드 이름/호스트 칸에 `www`를 넣고 값/대상에 CloudFront 도메인을 넣습니다.
- **루트(apex, zone apex) 도메인**은 표준 DNS에서 CNAME을 둘 수 없습니다. DNS 공급자가 ALIAS/ANAME 또는 CNAME flattening을 제공하면 그 기능으로 CloudFront를 가리킬 수 있습니다. Gabia DNS 화면에서 해당 기능을 실제로 제공하는지 확인하세요. 단순 A 레코드에 CloudFront IP를 입력하면 안 됩니다. CloudFront IP는 고정 목적지로 보장되지 않습니다.
- ACM DNS 검증에서 보여준 CNAME의 호스트 이름과 값을 그대로 등록합니다. Gabia가 도메인 접미사를 자동으로 붙이는지 확인해 이름이 중복되지 않게 합니다.

**장단점**: 익숙한 DNS를 유지하고 NS 변경이 없습니다. 다만 루트 도메인을 CloudFront에 연결할 ALIAS/ANAME/flattening이 없다면 apex를 연결할 수 없어 `www`만 쓰거나 옵션 B로 바꿔야 합니다.

### 옵션 B — DNS를 Route 53으로 위임 (권장)

루트 도메인과 `www`를 모두 일관되게 CloudFront에 연결하고 싶은 초보 운영자에게 이 방법을 권장합니다. Route 53의 Alias A/AAAA 레코드는 apex에서도 CloudFront를 대상으로 지정할 수 있습니다.

1. AWS Console → **Route 53 → Hosted zones → Create hosted zone**. Domain name에 `<PLACEHOLDER>`를 넣고 **Public hosted zone**으로 생성합니다.
2. 생성된 호스팅 영역의 **NS** 레코드에 표시된 네 개의 네임서버를 복사합니다.
3. Gabia 도메인 관리 → 네임서버 설정에서 사용자 지정 네임서버를 선택하고 Route 53의 네임서버를 모두 입력합니다. 저장 후 DNS 전파를 기다립니다. 위임이 완료되기 전에는 기존 Gabia DNS 레코드를 삭제하지 않습니다. 메일을 쓰는 도메인이면 기존 MX, TXT(SPF/DKIM/DMARC 등), 기타 서비스 레코드를 먼저 Route 53에 복사해야 합니다.
4. Route 53 hosted zone → **Create record**에서 루트 도메인의 **A**, **Alias**를 켜고 **Route traffic to → Alias to CloudFront distribution**을 선택해 `<PLACEHOLDER>` 배포를 고릅니다. 같은 방식으로 **AAAA**도 만듭니다.
5. `www.<PLACEHOLDER>`용 **A**와 **AAAA** 레코드도 Alias로 같은 CloudFront 배포를 가리킵니다. 필요하면 한 주소만 대표 주소로 정하고 다른 호스트는 앱 또는 CloudFront 리디렉션으로 정규화합니다.
6. ACM 인증서 검증 CNAME 레코드도 Route 53 hosted zone에 생성합니다. ACM에서 **Create records in Route 53** 버튼이 제공되면 이를 사용합니다. 인증서가 갱신될 수 있도록 검증 CNAME을 삭제하지 않습니다.

Route 53은 hosted zone별 월 요금과 DNS 질의 요금이 발생합니다. Gabia에 등록된 도메인의 등록/갱신은 계속 Gabia에서 관리할 수 있으며, NS 위임은 DNS 운영만 Route 53으로 옮깁니다.

## 3. 배포 스크립트와 GitHub Actions

아래 수동 명령은 로컬에서 `dist/`가 만들어진 뒤 실행합니다. 먼저 배포용 AWS 프로필로 로그인하고 `<PLACEHOLDER>`를 실제 버킷명/배포 ID로 바꿉니다.

```powershell
aws s3 sync dist/ s3://<PLACEHOLDER>/ --delete --exclude "_astro/*" --cache-control "no-cache,max-age=0,must-revalidate"
aws s3 sync dist/_astro/ s3://<PLACEHOLDER>/_astro/ --delete --cache-control "public,max-age=31536000,immutable"
aws cloudfront create-invalidation --distribution-id <PLACEHOLDER> --paths "/*"
```

Astro의 해시 파일이 모두 `dist/_astro/`에 있을 때 두 번째 명령을 사용합니다. 해시되지 않은 파일을 장기 캐시하지 마세요. `--delete`는 S3의 이전 산출물을 제거하므로 동기화 대상 버킷이 웹사이트 전용인지 확인합니다.

### GitHub Actions OIDC 설정

AWS IAM → **Identity providers → Add provider**에서 OpenID Connect provider를 만들고 Provider URL `https://token.actions.githubusercontent.com`, Audience `sts.amazonaws.com`을 입력합니다. GitHub OIDC 공급자 `token.actions.githubusercontent.com`가 등록되어 있어야 하며, 저장소 변수 `AWS_ROLE_ARN`, `AWS_REGION`, `S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`를 GitHub **Settings → Secrets and variables → Actions → Variables**에 설정합니다. 값은 모두 `<PLACEHOLDER>`로 대체할 배포 설정이며, 키/시크릿은 만들지 않습니다. AWS IAM 역할의 신뢰 정책은 해당 GitHub 저장소와 브랜치로 제한합니다(아래 JSON). GitHub에서 **Settings → Actions → General → Workflow permissions**는 별도 광범위 권한이 필요하지 않습니다. 워크플로의 `id-token: write`가 OIDC 토큰 발급에 필요합니다.

다음 파일 내용을 저장소의 `.github/workflows/deploy.yml`에 사용합니다(이 계획 문서에는 파일을 생성하지 않습니다). `<PLACEHOLDER>`가 포함된 액션 버전과 환경값을 실제 유효한 값으로 바꾸고, 액션 버전은 검증한 태그 또는 전체 커밋 SHA로 고정합니다.

```yaml
name: Deploy Astro site

on:
  push:
    branches: ["<PLACEHOLDER>"]
  workflow_dispatch:

permissions:
  contents: read
  id-token: write

concurrency:
  group: deploy-production
  cancel-in-progress: true

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Check out source
        uses: actions/checkout@<PLACEHOLDER>
      - name: Set up Node.js
        uses: actions/setup-node@<PLACEHOLDER>
        with:
          node-version: "<PLACEHOLDER>"
          cache: npm
      - name: Install and build
        run: |
          npm ci
          npm run build
      - name: Configure AWS credentials with OIDC
        uses: aws-actions/configure-aws-credentials@<PLACEHOLDER>
        with:
          role-to-assume: ${{ vars.AWS_ROLE_ARN }}
          aws-region: ${{ vars.AWS_REGION }}
      - name: Publish files
        run: |
          aws s3 sync dist/ "s3://${{ vars.S3_BUCKET }}/" --delete --exclude "_astro/*" --cache-control "no-cache,max-age=0,must-revalidate"
          if [ -d dist/_astro ]; then
            aws s3 sync dist/_astro/ "s3://${{ vars.S3_BUCKET }}/_astro/" --delete --cache-control "public,max-age=31536000,immutable"
          fi
      - name: Invalidate CloudFront
        run: aws cloudfront create-invalidation --distribution-id "${{ vars.CLOUDFRONT_DISTRIBUTION_ID }}" --paths "/*"
```

첫 명령은 `_astro/`를 제외해 일반 HTML/파일을 동기화하고, 두 번째 명령은 해시 에셋을 따로 올려 장기 캐시 메타데이터를 확실히 설정합니다. 두 동기화 모두 `--delete`를 쓰므로 전용 버킷만 대상으로 합니다. 해시 파일이 다른 디렉터리에 있으면 해당 경로도 같은 방식으로 분리합니다.

### IAM 역할 정책

IAM → **Policies → Create policy → JSON**에서 다음 권한 정책을 만들고, 웹사이트 전용 배포 역할에 연결합니다. `<PLACEHOLDER>`는 실제 리소스로 바꿉니다. `ListBucket`은 버킷 ARN, 객체 작업은 객체 ARN, invalidation은 배포 ARN에만 허용합니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "ListOnlySiteBucket",
      "Effect": "Allow",
      "Action": ["s3:ListBucket"],
      "Resource": "arn:aws:s3:::<PLACEHOLDER>"
    },
    {
      "Sid": "PublishOnlySiteObjects",
      "Effect": "Allow",
      "Action": ["s3:PutObject", "s3:DeleteObject"],
      "Resource": "arn:aws:s3:::<PLACEHOLDER>/*"
    },
    {
      "Sid": "InvalidateOnlySiteDistribution",
      "Effect": "Allow",
      "Action": ["cloudfront:CreateInvalidation"],
      "Resource": "arn:aws:cloudfront::<PLACEHOLDER>:distribution/<PLACEHOLDER>"
    }
  ]
}
```

배포 역할의 **Trust relationships → Edit trust policy**에는 OIDC 신뢰 정책을 별도로 넣습니다. `<PLACEHOLDER>`는 GitHub 계정/조직, 저장소, 브랜치 및 AWS 계정 ID입니다. GitHub Actions OIDC provider ARN은 IAM의 **Identity providers**에서 생성/확인합니다.

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": {
        "Federated": "arn:aws:iam::<PLACEHOLDER>:oidc-provider/token.actions.githubusercontent.com"
      },
      "Action": "sts:AssumeRoleWithWebIdentity",
      "Condition": {
        "StringEquals": {
          "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
          "token.actions.githubusercontent.com:sub": "repo:<PLACEHOLDER>/<PLACEHOLDER>:ref:refs/heads/<PLACEHOLDER>"
        }
      }
    }
  ]
}
```

`<PLACEHOLDER>` 자리에 대괄호 문자를 남겨두면 ARN과 YAML이 유효하지 않으므로 실제 배포 전에 반드시 전부 치환합니다. IAM 역할 신뢰 정책의 브랜치 조건과 워크플로 트리거 브랜치는 일치시킵니다.

## 4. 캐시와 보안 헤더

- **해시된 정적 파일**: Astro가 생성한 콘텐츠 해시 파일(일반적으로 `dist/_astro/`)은 `Cache-Control: public,max-age=31536000,immutable`로 캐시합니다. 파일 내용이 바뀌면 파일명 해시도 바뀐다는 전제입니다.
- **HTML 및 해시되지 않은 파일**: `index.html`, 경로별 `index.html`, `404.html`은 `Cache-Control: no-cache,max-age=0,must-revalidate`로 설정해 새 배포 HTML이 빠르게 반영되도록 합니다. HTML 캐시 TTL도 CloudFront behavior에서 적절히 짧게 설정합니다.
- CloudFront 기본 behavior의 **Cache policy**는 캐시 키에 불필요한 쿠키/쿼리 문자열/헤더를 포함하지 않는 managed policy를 선택합니다. Astro 사이트 기능이 쿼리 문자열에 의존하는지 확인하세요.
- **보안 헤더**: 1절에서 만든 response headers policy를 기본 behavior에 연결합니다. CSP를 먼저 report-only로 관찰하고 실제 외부 스크립트/분석 도구/폰트 출처를 확인한 뒤 강제합니다. HSTS의 `includeSubDomains`는 모든 하위 도메인이 HTTPS를 지원하는 경우에만 사용합니다.
- 보안 헤더 정책 변경은 향후 응답에 적용되며 HTML 콘텐츠 자체의 헤더로 들어가는 것은 아닙니다. S3 객체 메타데이터와 CloudFront response headers policy 중 어느 계층에서 헤더를 설정하는지 일관되게 관리합니다.

## 5. 월 비용 감과 출시 전 점검

### 대략적인 월 비용

실제 비용은 사용자 위치, 요청 수, 전송량, S3 저장량, 계정 자격 및 요금제에 따라 달라집니다. 아래는 **미국 달러 기준 계획용 범위**이며 견적이 아닙니다. 현재 CloudFront 정액 플랜을 선택할 수 있는 계정이면 Free는 월 $0에 CloudFront 요청 1M/전송 100GB와 S3 Standard 저장 5GB 등을 포함합니다. AWS Free Tier 계정은 이 정액 플랜을 사용할 수 없으므로 계정 조건을 확인합니다.

| 사용량 가정 | 계획용 범위 |
|---|---:|
| 개인/소규모 사이트, 월 CloudFront 전송 10–100 GB, 1M 미만 요청 | 정액 Free 플랜 자격이 있으면 약 **$0/월**(포함 한도 내); 사용량 기반 과금이면 대략 **$1–$10/월**을 계획 |
| Route 53 hosted zone을 추가한 경우 | 사용량 기반 과금이면 위 금액에 hosted zone 약 **$0.50/월** 및 DNS 질의 요금 추가; CloudFront 정액 플랜에는 Route 53 DNS가 포함됨 |
| 월 전송량 수백 GB 이상 또는 아시아/남미 등 고비용 엣지 사용 | 지역별 CloudFront 전송 단가에 따라 **수십 달러 이상** 가능 |
| 단일 상시 EC2 + 디스크/공인 IPv4/전송 | 유형과 리전에 따라 매월 고정 서버 비용이 발생하며 운영 시간과 관계없이 과금될 수 있음 |

CloudFront 가격은 지역별 전송/요청 요율 또는 계정에서 선택 가능한 정액 요금제에 따라 달라집니다. 포함 한도 초과 또는 유료 기능은 선택한 요금제 조건을 확인하세요. AWS Pricing Calculator에서 **CloudFront, S3, Route 53**를 선택해 예상 리전/트래픽을 넣고, 출시 후 Billing → **Budgets**에서 월 예산 알림을 설정하세요. Gabia 도메인 등록/갱신 비용, 세금, 유료 AWS Support는 표에 포함하지 않았습니다.

### 출시 전 체크리스트

- [ ] S3 버킷 이름, 리전, Astro 배포 경로 `dist/`가 확인되었다.
- [ ] S3 Block Public Access가 켜져 있고 공개 ACL/정책이 없다.
- [ ] CloudFront origin은 S3 REST origin이며 OAC와 해당 배포만 허용하는 bucket policy가 연결되었다.
- [ ] CloudFront Viewer protocol policy가 HTTP를 HTTPS로 리디렉션하고 기본 객체가 `index.html`이다.
- [ ] `us-east-1` ACM 인증서가 apex와 `www` 이름을 모두 포함하며 상태가 **Issued**이다.
- [ ] 오류 응답 403/404에서 `404.html`이 반환되고 사용자에게 HTTP 404 상태 코드가 보인다.
- [ ] `/`, `/about`, `/about/`, 존재하지 않는 경로, `.well-known` 경로(사용 시)를 확인했다.
- [ ] 해시 에셋은 장기 immutable, HTML은 재검증 캐시 헤더를 가진다.
- [ ] 보안 헤더 정책이 연결되었고 CSP 출처/HSTS 범위를 검토했다.
- [ ] Gabia NS 위임 또는 DNS 레코드가 정확하고, 메일 등 기존 DNS 레코드를 보존했다.
- [ ] GitHub Actions OIDC trust policy는 정확한 저장소/배포 브랜치만 허용하고 장기 AWS 키를 쓰지 않는다.
- [ ] 배포 역할 정책은 사이트 버킷 객체와 배포 하나에만 제한되며 `--delete` 대상이 전용 버킷이다.
- [ ] 배포와 CloudFront invalidation 이후 루트 도메인/`www`의 인증서, 페이지 링크, 이미지, 캐시 반영을 확인했다.
- [ ] AWS Billing Budget 알림 및 비용 연락처를 설정했다.

## 공식 참고 자료

- [CloudFront S3 origin과 OAC](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistS3AndCustomOrigins.html)
- [CloudFront 인증서 리전 요구사항](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html)
- [ACM DNS 검증](https://docs.aws.amazon.com/acm/latest/userguide/dns-validation.html)
- [CloudFront 기본 루트 객체](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html)
- [CloudFront Function URL rewrite 예제](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/example_cloudfront_functions_url_rewrite_single_page_apps_section.html)
- [CloudFront 사용자 정의 오류 응답](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages-procedure.html)
- [CloudFront 요금](https://aws.amazon.com/cloudfront/pricing/)
- [S3 요금](https://aws.amazon.com/s3/pricing/)
- [CloudFront 정액 플랜 계정 자격과 사용 한도](https://docs.aws.amazon.com/PricingPlanManager/latest/UserGuide/plans.html)
- [CloudFront IAM 권한 리소스 범위](https://docs.aws.amazon.com/service-authorization/latest/reference/list_cloudfront.html)






