# Zoho Mail 설정 가이드: me@ion92.cloud

도메인 `ion92.cloud`(DNS: Gabia)에서 Zoho Mail로 `me@ion92.cloud` 메일 계정을 만들고, 필요한 DNS 레코드를 적용하는 절차입니다. 실제 적용은 ego-browser(Zoho, Gabia 로그인 상태)에서 직접 수행합니다.

> **중요: 이 문서의 값 중 일부는 Zoho가 계정별로 발급합니다.**
> - MX, SPF의 호스트명은 Zoho 데이터센터(리전)에 따라 다릅니다. (아래 표 참고)
> - TXT 소유권 인증 값(`zoho-verification=...`)과 DKIM 공개키는 Zoho 콘솔에서만 확인할 수 있습니다. 문서에는 `<...>` 플레이스홀더로 표기했으니 **반드시 Zoho 화면의 값을 복사해서** 쓰세요.
> - Zoho 요금제(Free/Lite 등)와 무료 플랜의 외부 도메인 지원 범위는 변동될 수 있으니, 가입 화면에서 확인하세요. 무료 플랜은 웹 접속 중심이고 IMAP/POP 제한이 있을 수 있습니다.

---

## 1. 사전 준비

| 항목 | 값 |
|------|----|
| 도메인 | `ion92.cloud` |
| 목표 주소 | `me@ion92.cloud` |
| DNS 관리처 | Gabia (네임서버가 Gabia인지 먼저 확인) |
| 사이트 호스팅 | AWS (웹용 A/CNAME 레코드는 건드리지 않음) |

**확인 사항**
1. 도메인의 네임서버가 Gabia인지 확인합니다. AWS Route 53 등 다른 곳을 쓰고 있다면 DNS 레코드는 **현재 네임서버를 가진 곳**에서 수정해야 합니다.
   ```
   nslookup -type=NS ion92.cloud
   ```
2. 기존에 MX 또는 SPF(TXT) 레코드가 있는지 확인합니다. (충돌 방지, 4장 참고)
   ```
   nslookup -type=MX ion92.cloud
   nslookup -type=TXT ion92.cloud
   ```

---

## 2. Zoho Mail 계정 생성 절차

### 2-1. Zoho Mail에 도메인 추가
1. ego-browser에서 Zoho Mail 접속: `https://www.zoho.com/mail/` (한국 계정은 보통 `zoho.com` 데이터센터. 로그인된 주소로 리전을 확인)
2. 가입/로그인 후 **Add your existing domain**(기존 도메인 사용) 선택, 도메인에 `ion92.cloud` 입력.
3. 요금제 선택 (Free Plan 또는 유료). 개인/소규모 단일 사용자라면 Free로 시작 가능(제약은 가입 화면에서 확인).
4. 관리자 계정(첫 사용자) 생성 시 사용자명을 `me`로 지정하면 `me@ion92.cloud`가 됩니다.

### 2-2. 도메인 소유권 인증
Zoho가 다음 중 한 방식을 제시합니다. **TXT 방식을 권장**합니다.
- **TXT 방식**: Zoho가 지정한 TXT 값을 DNS에 추가
- CNAME 방식 / HTML 파일 업로드 방식도 있으나 TXT가 가장 간단

| 항목 | 값 |
|------|----|
| 타입 | TXT |
| 호스트 | `@` |
| 값 | `zoho-verification=<Zoho가 발급한 값>.zmverify.zoho.com` (Zoho 화면의 값을 그대로 복사) |
| TTL | 3600 (또는 Gabia 기본값) |

DNS 적용(3장) 후 Zoho 화면에서 **Verify TXT Record**를 클릭합니다.

### 2-3. 사용자 계정 생성
1. 인증이 끝나면 **Create account**(사용자 추가) 단계로 이동합니다.
2. 사용자명: `me` / 도메인: `ion92.cloud` / 비밀번호 설정.
3. 필요하면 별칭(alias)으로 `admin@`, `contact@` 등을 `me` 계정에 추가합니다. (선택)
4. 관리자 2단계 인증(2FA)을 켭니다. (권장)

### 2-4. 이메일 전송/수신 설정 (DNS 단계로 이어짐)
Zoho 설정 마법사의 **Email Delivery / Configure Email Delivery** 단계에서 MX, SPF, DKIM 값을 보여줍니다. 아래 3장을 참고해 Gabia에 등록합니다.

---

## 3. 필요한 DNS 레코드 (목적과 설정값)

### 3-1. 리전별 Zoho 호스트명

Zoho 콘솔의 **Control Panel(관리 콘솔) > Domains > ion92.cloud** 에서 본인 리전의 값을 확인하세요. 일반적인 값은 다음과 같습니다.

| 데이터센터 | MX 호스트 (우선순위) | SPF include |
|-----------|---------------------|-------------|
| 미국/글로벌 (zoho.com) | `mx.zoho.com` (10), `mx2.zoho.com` (20), `mx3.zoho.com` (50) | `include:zoho.com` |
| 유럽 (zoho.eu) | `mx.zoho.eu` (10), `mx2.zoho.eu` (20), `mx3.zoho.eu` (50) | `include:zoho.eu` |
| 인도 (zoho.in) | `mx.zoho.in` (10), `mx2.zoho.in` (20), `mx3.zoho.in` (50) | `include:zoho.in` |
| 호주 (zoho.com.au) | `mx.zoho.com.au` (10), `mx2.zoho.com.au` (20), `mx3.zoho.com.au` (50) | `include:zoho.com.au` |

이하 예시는 **미국/글로벌(zoho.com)** 기준입니다.

### 3-2. 레코드 요약표

| # | 타입 | 호스트(이름) | 값 | 우선순위 | 목적 |
|---|------|-------------|----|---------|------|
| 1 | TXT | `@` | `zoho-verification=<발급값>.zmverify.zoho.com` | - | 도메인 소유권 인증 |
| 2 | MX | `@` | `mx.zoho.com` | 10 | 메일 수신 (주 서버) |
| 3 | MX | `@` | `mx2.zoho.com` | 20 | 메일 수신 (보조) |
| 4 | MX | `@` | `mx3.zoho.com` | 50 | 메일 수신 (보조) |
| 5 | TXT | `@` | `v=spf1 include:zoho.com ~all` | - | SPF: 발신 허용 서버 선언 |
| 6 | TXT | `<selector>._domainkey` | `v=DKIM1; k=rsa; p=<Zoho가 발급한 공개키>` | - | DKIM: 메일 서명 검증 |
| 7 | TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:me@ion92.cloud` | - | DMARC 정책 (선택) |

### 3-3. 각 레코드의 목적과 설정 상세

**MX (Mail Exchanger)**
- 목적: `@ion92.cloud` 로 오는 메일을 어느 서버가 받을지 지정.
- 3개를 모두 등록하고 우선순위 숫자가 낮을수록 먼저 시도됩니다.
- 기존 MX(가비아 메일 등)가 있으면 **삭제하거나 교체**해야 합니다. 섞어두면 수신이 분산/유실됩니다.

**SPF (Sender Policy Framework)**
- 목적: Zoho 서버가 `ion92.cloud` 이름으로 메일을 보낼 수 있다고 선언, 스푸핑/스팸 판정 방지.
- 도메인당 **SPF TXT 레코드는 1개만** 존재해야 합니다. 이미 있다면 `include:zoho.com`을 기존 레코드에 병합합니다.
  - 예: `v=spf1 include:amazonses.com include:zoho.com ~all`
- `~all`(softfail)로 시작해 안정화 후 `-all`(hardfail)로 강화할 수 있습니다.

**DKIM (DomainKeys Identified Mail)**
- 목적: 발송 메일에 디지털 서명을 붙여 위변조 방지, 수신측 신뢰도 상승.
- 셀렉터(selector)와 공개키는 **Zoho가 생성**합니다. (대개 `zmail` 같은 값, 실제 값은 화면 확인)
- 생성 위치: Zoho Mail 관리 콘솔 > **Email Configuration > DKIM** > Add Selector > 셀렉터 이름 입력 > 공개키 표시.
- 호스트: `<selector>._domainkey` (Gabia 입력창에는 도메인 부분을 빼고 `<selector>._domainkey`만 입력)
- 값: `v=DKIM1; k=rsa; p=MIGfMA0G...` 처럼 긴 공개키 문자열. **한 글자도 빠지면 안 되며** 따옴표/공백 줄바꿈이 섞이지 않게 주의.
- 공개키가 길어 Gabia 입력 제한에 걸리면 255자 단위로 분할되어야 하는지 Gabia 화면에서 확인 (자동 분할되는 경우가 많음).

**DMARC (선택)**
- 목적: SPF/DKIM 검증 실패 메일에 대한 처리 정책과 리포트 수신 주소 지정.
- 권장 단계:
  1. `p=none` (모니터링만) 으로 시작
  2. 리포트를 보고 문제 없으면 `p=quarantine`
  3. 충분히 안정화되면 `p=reject`
- 호스트: `_dmarc`

  ```
  v=DMARC1; p=none; rua=mailto:me@ion92.cloud; fo=1
  ```
- DMARC는 **SPF 또는 DKIM이 통과된 뒤**에 설정하세요.

---

## 4. Gabia DNS 레코드 적용 방법

### 4-1. 편집 화면 위치
1. ego-browser에서 Gabia(`https://www.gabia.com`) 로그인 상태 확인.
2. **My가비아** > **서비스 관리** > **도메인** > `ion92.cloud` 의 **관리** 클릭.
3. **DNS 정보** 항목에서 **DNS 설정**(또는 **DNS 관리**) 클릭. 필요 시 "DNS 레코드 수정" 버튼으로 진입.

> 가비아 UI는 개편될 수 있어 메뉴명이 약간 다를 수 있습니다. 위 경로에서 막히면 My가비아 > 도메인 > 해당 도메인 관리 > "DNS 설정"으로 찾으세요.
> 도메인의 네임서버가 Gabia가 아니면(예: AWS Route 53) 해당 서비스에서 편집해야 합니다.

### 4-2. 레코드 타입별 입력 단계

가비아 DNS 설정 화면에서 **레코드 추가** 후 아래처럼 입력합니다. (호스트 칸에는 도메인을 제외한 이름만 입력)

**(1) TXT: 소유권 인증**
1. 타입 `TXT` 선택
2. 호스트: `@`
3. 값/내용: `zoho-verification=<발급값>.zmverify.zoho.com`
4. TTL: 기본값(예: 3600) → 저장

**(2) MX 3건**
1. 타입 `MX` 선택
2. 호스트: `@`, 값: `mx.zoho.com`, 우선순위: `10` → 저장
3. 같은 방식으로 `mx2.zoho.com` / `20`, `mx3.zoho.com` / `50` 추가
4. 기존 MX가 있으면 삭제

**(3) SPF (TXT)**
1. 타입 `TXT`, 호스트 `@`
2. 값: `v=spf1 include:zoho.com ~all`
3. 기존 SPF가 있으면 새로 추가하지 말고 **그 레코드를 수정**

**(4) DKIM (TXT)**
1. Zoho 콘솔에서 DKIM 셀렉터와 공개키를 먼저 생성/복사
2. 타입 `TXT`, 호스트 `<selector>._domainkey`
3. 값: Zoho가 보여주는 `v=DKIM1; k=rsa; p=...` 전체
4. 저장 후 Zoho 콘솔의 DKIM 화면에서 **Verify** 클릭

**(5) DMARC (TXT, 선택)**
1. 타입 `TXT`, 호스트 `_dmarc`
2. 값: `v=DMARC1; p=none; rua=mailto:me@ion92.cloud; fo=1`

### 4-3. 주의사항
- `www`, 루트 `@`의 A/CNAME 등 **웹사이트용 레코드는 수정하지 않습니다.**
- 같은 호스트/타입의 중복 레코드는 정리합니다. (특히 SPF)
- DNS 전파는 보통 수 분~수 시간(최대 24~48시간) 걸립니다. TTL이 길면 더 오래 걸립니다.
- 적용 전, 기존 레코드 화면을 캡처해 두어 롤백이 가능하게 합니다.

---

## 5. 검증 명령어

### Windows (cmd / PowerShell)

```powershell
# MX
nslookup -type=MX ion92.cloud
# SPF / 소유권 인증 (TXT)
nslookup -type=TXT ion92.cloud
# DKIM (selector를 실제 값으로 교체)
nslookup -type=TXT <selector>._domainkey.ion92.cloud
# DMARC
nslookup -type=TXT _dmarc.ion92.cloud
# 특정 DNS 서버로 직접 조회 (전파 확인)
nslookup -type=MX ion92.cloud 8.8.8.8
```

### macOS / Linux / Git Bash (dig 설치된 경우)

```bash
dig MX ion92.cloud +short
dig TXT ion92.cloud +short
dig TXT <selector>._domainkey.ion92.cloud +short
dig TXT _dmarc.ion92.cloud +short
dig MX ion92.cloud @8.8.8.8 +short
```

### 기대 결과 예시

```
$ dig MX ion92.cloud +short
10 mx.zoho.com.
20 mx2.zoho.com.
50 mx3.zoho.com.

$ dig TXT ion92.cloud +short
"v=spf1 include:zoho.com ~all"
"zoho-verification=...zmverify.zoho.com"

$ dig TXT _dmarc.ion92.cloud +short
"v=DMARC1; p=none; rua=mailto:me@ion92.cloud; fo=1"
```

### 기능 테스트
1. 외부 계정(Gmail 등)에서 `me@ion92.cloud` 로 메일 발송 → Zoho 받은편지함 도착 확인
2. `me@ion92.cloud` 에서 외부 계정으로 발송 → 도착 확인
3. 받은 메일의 **원본 보기**(Gmail: 더보기 > 원본 보기)에서 `SPF: PASS`, `DKIM: PASS`, `DMARC: PASS` 확인
4. 웹 도구로 교차 확인 (예: MXToolbox `https://mxtoolbox.com/SuperTool.aspx`, mail-tester.com 점수 확인)

---

## 6. 체크리스트

### 준비
- [ ] 도메인 네임서버가 Gabia인지 확인 (`nslookup -type=NS ion92.cloud`)
- [ ] 기존 MX/SPF 레코드 확인 및 캡처 저장
- [ ] Zoho 계정 로그인, 데이터센터(리전) 확인

### Zoho
- [ ] Zoho에 `ion92.cloud` 도메인 추가
- [ ] 소유권 TXT 값 확인 후 Gabia에 등록, Zoho에서 인증 완료
- [ ] `me@ion92.cloud` 사용자 계정 생성
- [ ] 관리자 2FA 설정

### DNS
- [ ] **MX**: `mx`/`mx2`/`mx3` 3건 등록, 기존 MX 제거 (`dig MX` 결과 확인)
- [ ] **SPF**: TXT 1건만 존재, `include:zoho.com` 포함 (`dig TXT` 결과 확인)
- [ ] **DKIM**: 셀렉터/공개키 등록, Zoho 콘솔에서 Verify 성공
- [ ] **DMARC (선택)**: `_dmarc` TXT 등록, 처음엔 `p=none`

### 최종 확인
- [ ] 외부 -> `me@ion92.cloud` 수신 성공
- [ ] `me@ion92.cloud` -> 외부 발송 성공 (스팸함이 아닌 받은편지함)
- [ ] 헤더에서 SPF/DKIM PASS 확인
- [ ] (선택) 1~2주 DMARC 리포트 확인 후 `p=quarantine` 검토

---

## 7. 문제 해결

| 증상 | 원인 / 조치 |
|------|-------------|
| Zoho에서 TXT 인증 실패 | 전파 대기(최대 수 시간), 호스트가 `@`인지, 값에 공백/따옴표가 섞이지 않았는지 확인 |
| 메일이 수신되지 않음 | MX가 3건 모두 올바른지, 기존 MX가 남아있지 않은지 확인 |
| 발송 메일이 스팸함으로 감 | SPF 중복 여부, DKIM Verify 상태, DMARC 정책 확인 |
| SPF `permerror` | SPF TXT가 2건 이상이거나 include가 10회 초과. 하나로 병합 |
| DKIM 인증 실패 | 공개키 일부 누락, 호스트가 `<selector>._domainkey`가 아닌 전체 도메인으로 중복 입력된 경우(`...ion92.cloud.ion92.cloud`) |
| 가비아에서 호스트에 `@`가 안 됨 | 호스트란을 비우면 루트(@)로 처리되는 경우가 있으니 화면 안내를 따를 것 |

---

## 8. 참고

- Zoho Mail 도메인 설정 공식 문서: `https://www.zoho.com/mail/help/adminconsole/`
- Zoho DKIM 설정: Zoho 관리 콘솔 Email Configuration > DKIM
- 관련 문서: [deployment-plan.md](./deployment-plan.md), [deploy-aws.md](./deploy-aws.md)
