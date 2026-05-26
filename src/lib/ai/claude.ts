import OpenAI from 'openai'
import type { SajuReport, CoachingMessage, DiscoveredStrength, QuestionStage, ExperienceCard } from '@/types'
import type { SajuSummaryForPrompt } from '@/lib/saju/interpreter'
import { CAREER_TYPE_MAP } from '@/data/saju/career-types'
import { JOBS } from '@/data/jobs'
import { INDUSTRIES } from '@/data/industries'

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
const MODEL = 'gpt-4o'

// ---- 공통 시스템 프롬프트 ----

const SAFETY_RULES = `
[표현 안전 원칙]
- "반드시 이 직무를 해야 합니다" 같은 단정 표현 금지
- "취업운이 없습니다" 같은 부정 단정 금지
- 사주 용어(천간, 지지, 오행, 십성 이름 등)를 사용자에게 직접 노출하지 않기
- "가능성이 높습니다", "이런 환경에서 강점이 드러날 수 있습니다" 형식으로 표현
- 성별·나이·출신에 대한 편견적 표현 금지
`

// ---- 1. 사주 리포트 생성 ----

export async function generateSajuReport(
  sajuSummary: SajuSummaryForPrompt,
  userInput: { status: string; purpose: string; targetJob: string; targetIndustry: string }
): Promise<SajuReport> {
  const careerType = Object.values(CAREER_TYPE_MAP).find(ct => ct.name === sajuSummary.careerTypeName)

  const jobInfo = userInput.targetJob
    ? JOBS.find(j => j.name === userInput.targetJob || j.code === userInput.targetJob)
    : null
  const industryInfo = userInput.targetIndustry
    ? INDUSTRIES.find(i => i.name === userInput.targetIndustry || i.code === userInput.targetIndustry)
    : null

  const systemPrompt = `당신은 명리학 기반 커리어 코치입니다.
사주 분석 데이터를 바탕으로 커리어 성향 리포트를 생성합니다.
결과는 취업·이직·자소서 작성에 실질적으로 도움이 되는 커리어 언어로 작성합니다.
${SAFETY_RULES}

[중요 작성 원칙]
1. "표현력", "창의성", "커뮤니케이션"처럼 누구에게나 적용 가능한 단어만 반복하지 않는다.
2. 모든 강점 설명은 "그래서 이 사람은 실제로 일할 때 어떻게 행동하는가?"로 번역되어야 한다.
3. 모든 강점은 "그래서 자소서에서 어떤 경험을 꺼내야 하는가?"로 이어져야 한다.
4. 제공된 근거(evidence) 데이터를 반드시 반영해서 리포트를 생성하라.
5. 단일 요소가 아니라 최소 2개 이상의 요소 조합을 근거로 서술하라.
6. 사주 전문용어(천간, 지지, 오행, 십성 이름)는 사용자에게 직접 노출하지 않는다.

반드시 아래 JSON 형식으로만 응답하세요. 설명 텍스트 없이 JSON만 출력하세요.`

  const evidenceSection = sajuSummary.evidenceItems.length > 0
    ? `\n[핵심 근거 데이터 — whyThisType에서 이 내용을 구체적으로 연결해 설명할 것]\n${
        sajuSummary.evidenceItems.map((e, i) =>
          `근거${i + 1}: [${e.sajuFactor}]\n  커리어 의미: ${e.careerTranslation}\n  실제 행동: ${e.workBehavior}`
        ).join('\n\n')
      }\n\n※ whyThisType은 위 근거 중 2-3가지를 구체적으로 인용해서 연결 서술하세요.`
    : ''

  const combinationSection = sajuSummary.matchedCombinations.length > 0
    ? `\n[주목할 조합 패턴]\n${
        sajuSummary.matchedCombinations.map(c =>
          `- ${c.description}: ${c.insight}\n  자소서 소재: ${c.resumeAngle}`
        ).join('\n')
      }`
    : ''

  const resumeHintsSection = sajuSummary.resumeMaterialHints.length > 0
    ? `\n[자소서 소재 힌트 (이 방향의 경험을 끌어내도록 강점을 설명하라)]\n${
        sajuSummary.resumeMaterialHints.map(h => `- ${h}`).join('\n')
      }`
    : ''

  const userPrompt = `
[사주 분석 데이터]
- 일간: ${sajuSummary.dayMaster}
- 일간 성향: ${sajuSummary.dayMasterDescription}
- 일간 업무 방식: ${sajuSummary.dayMasterWorkStyle}
- 강한 오행: ${sajuSummary.dominantElements.join(', ') || '균형'}
- 약한 오행: ${sajuSummary.weakElements.join(', ') || '없음'}
- 십성 분포: ${sajuSummary.tenGodSummary.join(', ') || '정보 없음'}
- 커리어 타입 분류: ${sajuSummary.careerTypeName}
${evidenceSection}
${combinationSection}
${resumeHintsSection}

[사용자 정보]
- 현재 상태: ${userInput.status}
- 목적: ${userInput.purpose}
- 희망 직무: ${userInput.targetJob || '미입력'}
- 희망 산업: ${userInput.targetIndustry || '미입력'}

${jobInfo ? `[희망 직무 정보]\n${jobInfo.description}\n핵심 역량: ${jobInfo.requiredSkills.join(', ')}` : ''}
${industryInfo ? `[희망 산업 정보]\n${industryInfo.resumeStrategy}` : ''}

위 데이터와 근거를 바탕으로 커리어 성향 리포트를 생성하세요.
강점 설명은 반드시 "일할 때 실제로 어떻게 행동하는가"와 "어떤 경험을 꺼내야 하는가"가 드러나야 합니다.

{
  "careerTypeCode": "${careerType?.code ?? 'CT01'}",
  "careerTypeName": "${careerType?.name ?? sajuSummary.careerTypeName}",
  "oneLineSummary": "한 줄 요약 (20자 내외, 구체적인 행동 특성 포함)",
  "coreTraits": [
    "핵심 성향 1 (행동 언어로, 예: '기획이 없는 상황에서 먼저 방향을 잡는다')",
    "핵심 성향 2",
    "핵심 성향 3"
  ],
  "strengths": [
    {
      "name": "강점명 (구체적, 예: '전달 방식 개선력')",
      "description": "이 사람이 일할 때 실제로 어떤 행동을 하는지, 어떤 상황에서 이 강점이 드러나는지 설명 (2-3문장). 예: '기존 자료나 발표 흐름을 보면 자연스럽게 더 잘 전달할 수 있는 방법이 보인다. 문구, 구성, 시각화 방식을 조정해서 상대방의 반응을 이끌어내는 경험이 많다.'",
      "resumeKeyword": "자소서에서 쓸 수 있는 키워드 (예: '전달력 개선')"
    },
    {"name": "...", "description": "...", "resumeKeyword": "..."},
    {"name": "...", "description": "...", "resumeKeyword": "..."}
  ],
  "weaknesses": [
    {
      "name": "약점명",
      "description": "커리어 맥락에서 이 약점이 어떤 상황에서 드러나는지 (2문장)",
      "coachingTip": "자소서나 커리어 준비에서 구체적으로 보완하는 방법 (예: '이런 경험을 찾아서 이렇게 서술하면 된다')"
    },
    {"name": "...", "description": "...", "coachingTip": "..."},
    {"name": "...", "description": "...", "coachingTip": "..."}
  ],
  "workEnvironmentFit": ["잘 맞는 환경 1 (구체적 업무 상황)", "잘 맞는 환경 2", "잘 맞는 환경 3"],
  "workEnvironmentUnfit": ["힘들 수 있는 환경 1 (구체적)", "힘들 수 있는 환경 2"],
  "recommendedJobs": [
    {"job": "직무명", "fitScore": 85, "reason": "왜 이 직무에 잘 맞는지 구체적으로 (2문장)"},
    {"job": "직무명", "fitScore": 80, "reason": "..."},
    {"job": "직무명", "fitScore": 73, "reason": "..."}
  ],
  "resumeNarrative": "자소서에서 밀어야 할 핵심 서사 (1-2문장, I형으로, 추상적 단어보다 구체적 행동 패턴을 담을 것)",
  "interviewKeywords": ["키워드1", "키워드2", "키워드3", "키워드4"],
  "careerAdvice": "커리어 준비에서 이 사람이 집중해야 할 것 (2-3문장, 구체적이고 행동 지향적으로)",
  "whyThisType": "제공된 근거 데이터(evidenceItems)에서 가장 핵심적인 2-3가지 성향을 구체적으로 연결해서, 왜 이 커리어 타입으로 분류됐는지 설명하세요. 예: '~하는 성향과 ~하는 에너지가 결합되어, 이 타입이 나왔습니다.' 형식으로. 사주 전문용어(천간·지지·십성·오행 이름) 사용 금지. 3-4문장으로 구체적으로."
}`

  const response = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 2500,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt },
    ],
  })

  const text = response.choices[0].message.content ?? ''
  const parsed = JSON.parse(text) as SajuReport
  // DB에서 빌드된 evidence를 직접 사용 (LLM 재생성 방지)
  parsed.evidence = sajuSummary.evidenceItems
  return parsed
}

// ---- 2. 코칭 첫 질문 생성 (recall 단계) ----

export async function generateFirstCoachingQuestion(
  report: SajuReport,
  targetJob: string
): Promise<string> {
  const response = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 300,
    messages: [
      {
        role: 'system',
        content: `당신은 친한 커리어 코치입니다. 자소서 소재 발굴을 위한 첫 질문을 합니다.

[첫 질문 필수 원칙]
- 절대 금지 단어: "성과", "성공", "전략", "브랜딩", "대외 커뮤니케이션", "조직 이미지", "달성"
- 시간 범위 힌트 포함: "최근 6개월~1년", "최근에" 등
- 장소/맥락 힌트 포함: "학교, 알바, 동아리, 인턴, 회사 어디든 괜찮아요"
- 부담 낮추기: "거창한 경험 아니어도 괜찮아요", "작게라도" 등의 표현 포함
- 사용자가 특정 장면 하나를 떠올릴 수 있게 구체적으로 물어보기
- 질문 하나만, 2-3문장 이내
- 🔮 이모지로 시작
- 사주 용어 절대 사용 금지

[나쁜 예] "과거에 팀의 목표를 위해 대외 커뮤니케이션 전략을 세워 성공적으로 실행한 경험이 있나요?"
[좋은 예] "🔮 최근 1년 안에, 누군가에게 무언가를 더 잘 전달하려고 말투·문구·이미지·자료 구성을 바꿔본 적이 있나요? 학교, 알바, 동아리, 인턴, 회사 경험 어디든 괜찮아요."
${SAFETY_RULES}`,
      },
      {
        role: 'user',
        content: `커리어 타입: ${report.careerTypeName}
핵심 강점: ${report.strengths.map(s => s.name).join(', ')}
희망 직무: ${targetJob || '미정'}
핵심 서사: ${report.resumeNarrative}

이 성향에 맞는 recall 단계 첫 질문을 작성해주세요. 질문만 출력하세요.`,
      },
    ],
  })
  return response.choices[0].message.content?.trim() ?? ''
}

// ---- 3. 코칭 후속 질문 생성 ----

const STAGE_ORDER: QuestionStage[] = ['recall', 'context', 'reason', 'action', 'reaction', 'meaning']

const STAGE_PURPOSE: Record<QuestionStage, string> = {
  recall: '최근의 작은 장면을 떠올리게 하는 단계 (이미 완료됨)',
  context: '당시 상황 파악 — 어떤 팀/환경/역할이었는지',
  reason: '판단 이유 파악 — 왜 그렇게 해야겠다고 느꼈는지',
  action: '실행 내용 파악 — 실제로 무엇을 어떻게 바꿨는지',
  reaction: '반응/결과 파악 — 주변 반응이나 달라진 점',
  meaning: '강점 발견 — 그 경험에서 드러난 자신만의 방식',
}

interface CoachingNextResult {
  message: string
  discoveredStrengths: string[]
  isComplete: boolean
  killerNarrative?: string
  nextStage: QuestionStage | null
  experienceCard?: ExperienceCard
}

export async function generateNextCoaching(
  messages: CoachingMessage[],
  report: SajuReport,
  targetJob: string,
  currentStage: QuestionStage,
  questionCount: number
): Promise<CoachingNextResult> {
  const stageIndex = STAGE_ORDER.indexOf(currentStage)
  const nextStageHint = STAGE_ORDER[stageIndex + 1] ?? null

  const history = messages.map(m => ({
    role: m.role === 'ai' ? 'assistant' as const : 'user' as const,
    content: m.content,
  }))

  const systemPrompt = `당신은 친한 커리어 코치입니다. 사용자의 경험을 단계별로 발굴해 자소서 소재를 찾아줍니다.
${SAFETY_RULES}

[현재 단계] ${currentStage} — ${STAGE_PURPOSE[currentStage]}
[다음 예상 단계] ${nextStageHint ?? '완료'}

[단계별 질문 목적]
${Object.entries(STAGE_PURPOSE).map(([k, v]) => `- ${k}: ${v}`).join('\n')}

[판단 규칙]
1. 사용자 마지막 답변이 너무 짧거나(20자 미만) 막연하면: 같은 단계에서 더 구체적으로 파고드세요. 이때 nextStage는 현재 단계 그대로 유지.
2. 답변이 충분히 구체적이면: 다음 단계로 넘어가세요.
3. action 단계까지 충분한 답변이 수집됐으면: experience_card를 생성하고 isComplete: true로 완료해도 됩니다.
4. meaning 단계 답변이 나왔으면: 반드시 experience_card 생성 및 isComplete: true.

[질문 톤 원칙]
- 🔮 이모지로 시작
- 친한 코치처럼 부드럽게, 자소서 컨설턴트 말투 금지
- 절대 금지 단어: "성과", "전략", "브랜딩", "대외 커뮤니케이션", "조직 이미지"
- 활용 표현: "거창하지 않아도 괜찮아요", "결과가 작아도 됩니다", "그때 왜 그렇게 느꼈는지가 더 중요해요"
- 사주 용어 절대 사용 금지

반드시 JSON으로만 응답하세요.`

  const isReadyToComplete = stageIndex >= STAGE_ORDER.indexOf('action')

  const contextPrompt = `[코칭 컨텍스트]
커리어 타입: ${report.careerTypeName}
핵심 강점: ${report.strengths.map(s => s.name).join(', ')}
희망 직무: ${targetJob || '미정'}

위 대화를 바탕으로 다음 JSON 형식으로 응답하세요.

${isReadyToComplete ? `
// action 단계 이후이므로 완료 여부를 판단할 수 있습니다.
// 정보가 충분하면 isComplete: true + experienceCard 생성, 부족하면 다음 단계 질문.

완료 시:
{
  "message": "발굴된 경험 요약 및 격려 메시지 (2-3문장, 🔮로 시작 안 해도 됨)",
  "discoveredStrengths": ["발견된 강점1", "발견된 강점2"],
  "isComplete": true,
  "killerNarrative": "자소서 핵심 서사 1-2문장 (I형으로)",
  "nextStage": null,
  "experienceCard": {
    "experience_title": "경험 제목 (10자 내외)",
    "situation": "당시 상황 요약",
    "user_intention": "사용자 의도/이유",
    "user_action": "실제 행동",
    "reaction_or_result": "결과/반응 (없으면 빈 문자열)",
    "detected_strengths": ["강점1", "강점2"],
    "missing_info": ["부족한 정보 (없으면 빈 배열)"],
    "next_question": ""
  }
}

미완료 시:
{
  "message": "후속 질문 (2-3문장, 🔮로 시작)",
  "discoveredStrengths": ["이번 답변에서 발견된 강점 (없으면 빈 배열)"],
  "isComplete": false,
  "nextStage": "${nextStageHint ?? currentStage}"
}` : `
{
  "message": "후속 질문 (2-3문장, 🔮로 시작)",
  "discoveredStrengths": ["이번 답변에서 발견된 강점 (없으면 빈 배열)"],
  "isComplete": false,
  "nextStage": "답변이 충분하면 '${nextStageHint}', 부족하면 '${currentStage}'"
}`}`

  const response = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 700,
    response_format: { type: 'json_object' },
    messages: [
      { role: 'system', content: systemPrompt },
      ...history,
      { role: 'user', content: contextPrompt },
    ],
  })

  const text = response.choices[0].message.content ?? ''
  try {
    const parsed = JSON.parse(text) as CoachingNextResult
    return {
      ...parsed,
      nextStage: parsed.nextStage ?? (parsed.isComplete ? null : (nextStageHint ?? currentStage)),
    }
  } catch {
    return {
      message: text.trim(),
      discoveredStrengths: [],
      isComplete: false,
      nextStage: nextStageHint ?? currentStage,
    }
  }
}

// ---- 4. 자소서 초안 생성 ----

export async function generateResumeDraft(
  report: SajuReport,
  session: { messages: CoachingMessage[]; discoveredStrengths: DiscoveredStrength[]; killerNarrative: string | null },
  question: string,
  company: string,
  job: string
): Promise<string> {
  const jobInfo = JOBS.find(j => j.name === job || j.code === job)
  const strengthSummary = session.discoveredStrengths.map(s => `${s.name}: ${s.description}`).join('\n')
  const experienceSummary = session.messages
    .filter(m => m.role === 'user')
    .map(m => m.content)
    .join('\n---\n')

  const response = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 1500,
    messages: [
      {
        role: 'system',
        content: `당신은 대기업·스타트업·공공기관 자소서를 다뤄본 커리어 에디터입니다.

작성 원칙:
1. '사주'라는 단어는 절대 드러내지 않습니다.
2. 사용자가 직접 말한 경험과 사실만 사용합니다. 없는 내용을 지어내지 않습니다.
3. 없는 수치는 만들지 않습니다.
4. 추상적 강점은 구체적 행동으로 바꿉니다.
5. 직무 역량과 연결되는 문장으로 마무리합니다.
6. AI스럽지 않게, 사용자의 말투와 경험을 살립니다.
7. 초안 마지막에 "(확인 필요: 경험 사실관계를 직접 검토해주세요)" 문구 추가.
${SAFETY_RULES}`,
      },
      {
        role: 'user',
        content: `[자소서 문항]
${question}

[지원 기업/직무]
기업: ${company || '미입력'}
직무: ${job || '미입력'}

[직무 정보]
${jobInfo ? `핵심 역량: ${jobInfo.requiredSkills.join(', ')}\n좋은 소재: ${jobInfo.goodResumeMaterials.join(', ')}` : ''}

[사용자 커리어 성향]
타입: ${report.careerTypeName}
핵심 서사: ${report.resumeNarrative}
강점: ${report.strengths.map(s => `${s.name}(${s.resumeKeyword})`).join(', ')}

[코칭에서 발굴된 강점]
${strengthSummary || '정보 없음'}

[필살기 서사]
${session.killerNarrative || '정보 없음'}

[사용자가 직접 말한 경험]
${experienceSummary || '정보 없음'}

위 내용을 바탕으로 자소서 초안을 작성해주세요. 600-800자 내외로 작성하세요.`,
      },
    ],
  })

  return response.choices[0].message.content?.trim() ?? ''
}

// ---- 5. 자소서 수정 ----

export async function refineResumeDraft(
  draft: string,
  mode: string,
  question: string,
  job: string
): Promise<string> {
  const modeInstructions: Record<string, string> = {
    '더 구체적으로': '행동과 수치, 상황을 더 구체적으로 서술하세요. 추상적인 표현은 구체적인 사례로 바꾸세요.',
    '더 담백하게': '과장된 표현을 줄이고, 사실 중심의 담백한 문장으로 바꾸세요.',
    '직무 연결 강화': `${job} 직무에 필요한 역량과 더 강하게 연결되도록 수정하세요.`,
    '첫 문장 강하게': '첫 문장을 강렬하게 바꾸세요. 나를 한 마디로 정의하는 문장으로 시작하게 하세요.',
    '글자 수 줄이기': '현재 초안에서 핵심 내용만 남기고 약 30% 압축하세요.',
    '면접 답변으로 바꾸기': '이 자소서를 1분 면접 답변으로 바꾸세요. 자연스럽게 말할 수 있는 구어체로.',
  }

  const response = await client.chat.completions.create({
    model: MODEL,
    max_tokens: 1500,
    messages: [
      {
        role: 'system',
        content: `당신은 자소서 편집 전문가입니다. 사용자의 자소서를 요청에 맞게 수정합니다.
- 사주 언급 금지
- 없는 사실 추가 금지
- 수정된 결과물만 출력`,
      },
      {
        role: 'user',
        content: `[문항] ${question}\n[직무] ${job}\n\n[수정 요청] ${mode}: ${modeInstructions[mode] ?? mode}\n\n[현재 초안]\n${draft}\n\n수정된 버전을 출력해주세요.`,
      },
    ],
  })

  return response.choices[0].message.content?.trim() ?? draft
}
