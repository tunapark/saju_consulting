# 팔자핏 (Paljafit)

사주 기반 커리어 성향 분석 + AI 경험 발굴 코칭 + 자소서 초안 생성 서비스.

생년월일 입력 → 커리어 사주 리포트 → 경험 발굴 코칭 → 자소서 초안 완성

---

## 프로젝트 소개

- 회원가입 없이 사용 가능
- Supabase 등 외부 DB 없음 — JSON/TypeScript Knowledge DB 기반
- 사용자 데이터는 서버에 저장하지 않음 (브라우저 localStorage에만 임시 저장)
- LLM: OpenAI GPT-4o

---

## 로컬 실행 방법

```bash
# 1. 패키지 설치
npm install

# 2. 환경변수 설정
cp .env.example .env.local
# .env.local을 열고 OPENAI_API_KEY 값을 입력하세요

# 3. 개발 서버 실행
npm run dev
```

브라우저에서 http://localhost:3000 으로 접속

---

## 환경변수 설정

`.env.example`을 복사해 `.env.local`을 만들고 값을 채워주세요.

| 변수명 | 필수 | 설명 |
|---|---|---|
| `OPENAI_API_KEY` | ✅ | OpenAI API 키 (GPT-4o 사용) |
| `APP_ENV` | - | `development` 또는 `production` |
| `NEXT_PUBLIC_APP_NAME` | - | 앱 이름 (기본값: 팔자핏) |

> `.env.local`은 `.gitignore`에 포함되어 있어 git에 올라가지 않습니다.

---

## JSON Knowledge DB 구조

사주 해석 및 커리어 타입 데이터는 TypeScript/JSON 파일로 관리합니다.

```
src/data/
├── saju/
│   ├── day-masters.ts        # 갑·을·병·정·무·기·경·신·임·계 일간 프로필
│   ├── elements.ts           # 목·화·토·금·수 오행 강/약 해석
│   ├── ten-gods.ts           # 비견·겁재·식신·상관·편재·정재·편관·정관·편인·정인
│   ├── combination-rules.ts  # 요소 조합 패턴 해석
│   └── career-types.ts       # CT01~CT08 커리어 타입 정의
├── jobs/
│   └── index.ts              # 직무 목록 및 역량 정보
├── industries/
│   └── index.ts              # 산업 목록 및 자소서 전략
└── coaching/
    └── question-templates.json  # 커리어 타입별/강점 태그별 경험 발굴 질문
```

Knowledge DB 로딩 함수:

```
src/lib/knowledge/
├── getSajuKnowledge.ts    # 일간·오행·십성·조합 조회
├── getCareerTypes.ts      # 커리어 타입 매칭 및 조회
└── getQuestionTemplates.ts # 질문 템플릿 조회
```

---

## API 목록

| 메서드 | 경로 | 설명 |
|---|---|---|
| `POST` | `/api/saju/report` | 사주 계산 + 커리어 리포트 생성 |
| `POST` | `/api/coaching/start` | 코칭 첫 질문 생성 |
| `POST` | `/api/coaching/next` | 코칭 후속 질문 생성 |
| `POST` | `/api/resume/generate` | 자소서 초안 생성 |
| `POST` | `/api/resume/refine` | 자소서 수정 |
| `GET` | `/api/health` | 헬스 체크 |

---

## GitHub push 방법

```bash
# 1. git 초기화 (처음 한 번만)
git init
git remote add origin https://github.com/{username}/{repo}.git

# 2. 커밋 및 푸시
git add .
git commit -m "feat: initial MVP deployment"
git push -u origin main
```

> `.env.local`은 `.gitignore`에 포함되어 자동으로 제외됩니다.

---

## Vercel 배포 방법

### 1. Vercel 프로젝트 연결

1. https://vercel.com/new 접속
2. GitHub 저장소 선택
3. Framework: **Next.js** (자동 감지)
4. **Deploy** 클릭

### 2. Vercel 환경변수 등록

Vercel 대시보드 → 프로젝트 → **Settings → Environment Variables**

| 변수명 | 값 |
|---|---|
| `OPENAI_API_KEY` | OpenAI API 키 |
| `APP_ENV` | `production` |

> `NEXT_PUBLIC_APP_NAME`은 선택사항입니다.

### 3. 재배포

환경변수 추가 후 **Deployments → Redeploy** 클릭

---

## 배포 후 테스트 플로우

1. `GET /api/health` → `{"ok":true,"app":"paljafit","storage":"json-knowledge-db"}` 확인
2. `/input` 접속 → 생년월일/출생시간 입력
3. 상태(취준생 등)·목적·희망 직무 선택 후 제출
4. `/report` 페이지 → 커리어 타입, 강점, 추천 직무 확인
5. **코칭 시작** → `/coaching` 페이지 → AI 질문에 답변 3~5회
6. **자소서 작성** → `/resume` 페이지 → 기업명·문항 입력 후 초안 생성
7. 수정 버튼(더 구체적으로, 더 담백하게 등) 동작 확인

---

## 빌드 및 린트

```bash
npm run lint    # ESLint 검사
npm run build   # 프로덕션 빌드
npm run start   # 프로덕션 서버 실행
```
