<div align="center">

# GSD CLAUDE PACK

</div>

[English](README.md) · [Português](README.pt-BR.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja-JP.md) · **한국어**

<div align="center">

**사양 주도 개발을 위한 Claude Code 명령 및 에이전트 팩입니다.**
**Get Shit Done에서 영감을 받았습니다.**

</div>

---

> 🙏 **TÂCHES의 [Get Shit Done](https://github.com/glittercowboy/get-shit-done)을 기반으로 합니다.**
> 이것은 원본 GSD 워크플로우 시스템의 독립적인 Claude Code 개선입니다.
> 원본 개념, 워크플로우 설계 및 컨텍스트 엔지니어링 패턴에 대한 모든 인정은 GSD 프로젝트 및 그 커뮤니티에 돌아갑니다.

---

## 이것은 무엇인가요?

GSD Claude Pack은 입증된 Get Shit Done 방법론을 Claude Code에 가져옵니다. GSD의 강력한 워크플로우 시스템의 네이티브 Claude 구현입니다—외부 의존성 없음, 런타임 전환 없음. 당신, Claude, 그리고 실제로 작동하는 것을 출시하기 위한 전투 테스트된 6 단계 사이클만 있으면 됩니다.

TÂCHES의 원본 GSD 프로젝트는 Claude를 사용한 소프트웨어 개발의 체계적인 접근 방식을 개척했습니다. 이 팩은 이러한 입증된 패턴을 Claude Code용으로 특별히 개선하여 일상적인 워크플로우에 더 쉽게 통합할 수 있게 합니다.

## 빠른 시작

### 설치

```bash
node bin/install.js --local
```

### 첫 번째 프로젝트

```bash
/gsd:init
```

프로젝트를 설명합니다. 계획자 에이전트가 이를 실행 가능한 단계로 분해합니다. 그런 다음:

```bash
/gsd:plan
```

상세한 사양을 생성합니다. 실행:

```bash
/gsd:execute
```

코드를 빌드합니다. 작동하는지 확인:

```bash
/gsd:verify
```

그런 다음 출시:

```bash
/gsd:ship
```

## 작동 방식

GSD Claude Pack은 입증된 6 단계 사이클을 실행합니다. 각 단계는 이전 단계를 기반으로 합니다:

| 단계 | 명령 | 무엇이 발생합니까 |
|------|------|-----------|
| **Init** | `/gsd:init` | 프로젝트를 설명합니다. Claude가 범위와 제약을 이해합니다. |
| **Discuss** | `/gsd:discuss` | 연구자 에이전트와 함께 아이디어, 엣지 케이스 및 접근 방식을 탐색합니다. |
| **Plan** | `/gsd:plan` | 상세한 사양을 생성하고 작업을 구체적인 작업으로 분해합니다. |
| **Execute** | `/gsd:execute` | 코드를 빌드합니다. 실행자 에이전트가 작성, 테스트 및 개선합니다. |
| **Verify** | `/gsd:verify` | 철저히 테스트합니다. 버그가 프로덕션에 도달하기 전에 포착합니다. |
| **Ship** | `/gsd:ship` | 릴리스합니다. 검토자가 품질 게이트를 충족하는지 확인합니다. |

출시 후 `next`를 사용하여 새 작업을 시작하거나 `resume`을 사용하여 현재 작업을 계속할 수 있습니다.

## 명령

GSD는 13개의 명령을 제공합니다. 모두 `/gsd:` 접두사를 사용합니다.

| 명령 | 목적 | 사용 시점 |
|------|------|----------|
| `/gsd:init` | 프로젝트 초기화 | 처음부터 |
| `/gsd:discuss` | 연구 & 탐색 | 계획 전; 접근 방식에 막혔을 때 |
| `/gsd:plan` | 상세 사양 생성 | 초기 논의 후; 코딩 전 |
| `/gsd:execute` | 코드 작성 & 반복 | 계획 후; 기능을 빌드할 때마다 |
| `/gsd:verify` | 테스트 & 검증 | 각 기능 후; 출시 전 |
| `/gsd:ship` | 릴리스 & 문서화 | 완료 및 배포할 준비가 되었을 때 |
| `/gsd:next` | 다음 작업 시작 | 기능을 출시하거나 작업을 완료한 후 |
| `/gsd:quick` | 작은 작업 빠르게 처리 | 작은 수정, 문서 업데이트, 빠른 승리의 경우 |
| `/gsd:progress` | 프로젝트 상태 보기 | 사이클의 위치를 확인합니다 |
| `/gsd:resume` | 중단된 작업 계속 | 미완료 작업으로 돌아올 때 |
| `/gsd:debug` | 문제 해결 | 뭔가 깨지거나 예상치 못하게 작동할 때 |
| `/gsd:settings` | 선호 사항 구성 | Claude Code 팩 동작 조정 |
| `/gsd:help` | 설명서 표시 | 모든 명령에 대해 자세히 알아보기 |

## 에이전트

GSD는 6개의 전문화된 에이전트를 사용하며, 각각 깊은 초점을 가지고 있습니다. 그들은 워크플로우의 다양한 단계를 처리합니다:

| 에이전트 | 초점 | 역할 |
|---------|------|------|
| `gsd-researcher` | 탐색 & 분석 | 접근 방식을 연구하고, 엣지 케이스를 발견하고, 약정 전에 아이디어를 탐색합니다 |
| `gsd-planner` | 사양 & 설계 | 요구 사항을 상세하고 실행 가능한 사양 및 작업 분해로 변환합니다 |
| `gsd-executor` | 구현 & 반복 | 코드를 작성하고, 논리를 개선하고, 컴포넌트를 통합하고, 테스트를 실행합니다 |
| `gsd-verifier` | 품질 & 테스트 | 기능을 포괄적으로 테스트하고, 동작을 검증하고, 버그를 포착합니다 |
| `gsd-reviewer` | 릴리스 & 마무리 | 코드 품질을 검토하고, 모범 사례를 보장하고, 출시 준비를 합니다 |
| `gsd-debugger` | 문제 해결 | 장애를 진단하고, 근본 원인을 찾고, 복잡한 문제를 수정합니다 |

## 팀을 위해

GSD Claude Pack은 2~5명의 팀에 가장 적합합니다. 방법은 다음과 같습니다:

- **연구자**가 요구사항을 파고, **계획자**가 사양을 스케치합니다
- **실행자**가 구축하고 **검증자**가 병렬로 테스트합니다
- **검토자**가 출시 전 품질을 통제합니다
- **디버거**가 에스컬레이션 및 차단 항목을 처리합니다

팀 구성원의 강점에 따라 에이전트를 할당합니다. 각자는 자신이 집중하고 있는 에이전트와 함께 자신의 Claude Code 세션을 열 수 있습니다. 컨텍스트는 6 단계 사이클 전체에서 자연스럽게 흐릅니다.

## 설정

프로젝트 루트에 `.gsd.json`을 만듭니다:

```json
{
  "projectName": "내 프로젝트",
  "teams": ["frontend", "backend"],
  "maxContextTokens": 100000,
  "defaultAgent": "gsd-planner",
  "autoVerify": true,
  "strictMode": false
}
```

주요 설정:

- **projectName**: 로그 및 에이전트 컨텍스트에서 사용됩니다
- **teams**: 팀 영역 (에이전트가 작업 범위를 정하는 데 도움)
- **maxContextTokens**: 에이전트 호출당 토큰 예산
- **defaultAgent**: `/gsd:init`에서 시작할 에이전트
- **autoVerify**: `/gsd:execute` 후 자동으로 `/gsd:verify` 실행
- **strictMode**: 사양 준수를 엄격하게 적용 (규제 환경에 유용)

## vs 원본 GSD

TÂCHES의 원본 Get Shit Done 프로젝트는 이 워크플로우 시스템을 개척했고 이를 지원하는 패턴을 설계했습니다. 이 Claude Code 개선이 관련되는 방식은 다음과 같습니다:

| 측면 | 원본 GSD | GSD Claude Pack |
|------|----------|-----------------|
| **런타임** | Node.js, Python, 셸 등의 커스텀 명령 | 네이티브 Claude Code만 해당 |
| **백엔드** | 커스텀 gsd-tools.cjs 서버 & 컨텍스트 엔진 | 자체 포함된 Claude Code 팩 |
| **워크플로우** | 6 단계 사이클 (init → discuss → plan → execute → verify → ship) | 동일한 6 단계 사이클 |
| **에이전트** | 도구 전체에 GSD 방법론 구현 | Claude 네이티브 에이전트 (gsd-researcher, gsd-planner 등) |
| **의존성** | 외부 도구 & 조정 필요 | 외부 의존성 없음 |
| **통합** | Cursor, VSCode, 터미널 전체에서 작동 | Claude Code에 직접 통합 |
| **사용 사례** | 언어 전체의 전체 개발 워크플로우 | Claude Code의 Claude 우선 개발 |

GSD Claude Pack은 원본 GSD의 **대체품이 아닙니다**. 이는 GSD의 입증된 워크플로우를 Claude Code로 직접 가져오는 독립적인 개선입니다. 원본 GSD를 사용하는 경우, 즉시 패턴을 인식할 것입니다.

## 라이선스

MIT

---

<div align="center">

**이 워크플로우 시스템을 개척한 [TÂCHES](https://github.com/glittercowboy)와 [Get Shit Done](https://github.com/glittercowboy/get-shit-done) 프로젝트에 감사합니다.**

</div>
