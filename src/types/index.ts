// ---- 사주 계산 관련 타입 ----

export type HeavenlyStem = '갑' | '을' | '병' | '정' | '무' | '기' | '경' | '신' | '임' | '계'
export type EarthlyBranch = '자' | '축' | '인' | '묘' | '진' | '사' | '오' | '미' | '신' | '유' | '술' | '해'
export type Element = '목' | '화' | '토' | '금' | '수'
export type TenGod = '비견' | '겁재' | '식신' | '상관' | '편재' | '정재' | '편관' | '정관' | '편인' | '정인'
export type YinYang = '양' | '음'

export interface Pillar {
  stem: HeavenlyStem
  branch: EarthlyBranch
  stemElement: Element
  branchElement: Element
}

export interface SajuChart {
  year: Pillar
  month: Pillar
  day: Pillar
  hour: Pillar | null
  dayMaster: HeavenlyStem
  dayMasterElement: Element
  elementDistribution: Record<Element, number>
  tenGods: Record<string, TenGod>
}

// ---- 사용자 입력 타입 ----

export type CalendarType = 'solar' | 'lunar'
export type UserStatus = '취준생' | '대학생' | '이직준비' | '커리어전환' | '기타'
export type Purpose = '자소서작성' | '직무추천' | '강점찾기' | '면접준비'

export interface UserInput {
  birthYear: number
  birthMonth: number
  birthDay: number
  birthHour: number | null // null = 모름
  birthMinute: number | null
  calendarType: CalendarType
  gender: 'male' | 'female' | null
  status: UserStatus
  purpose: Purpose
  targetIndustry: string
  targetJob: string
}

// ---- 리포트 타입 ----

export type CareerTypeCode = 'CT01' | 'CT02' | 'CT03' | 'CT04' | 'CT05' | 'CT06' | 'CT07' | 'CT08'

export interface CareerStrength {
  name: string
  description: string
  resumeKeyword: string
}

export interface CareerWeakness {
  name: string
  description: string
  coachingTip: string
}

export interface RecommendedJob {
  job: string
  fitScore: number
  reason: string
}

export interface EvidenceItem {
  sajuFactor: string
  careerTranslation: string
  workBehavior: string
}

export interface SajuReport {
  careerTypeCode: CareerTypeCode
  careerTypeName: string
  oneLineSummary: string
  coreTraits: string[]
  strengths: CareerStrength[]
  weaknesses: CareerWeakness[]
  workEnvironmentFit: string[]
  workEnvironmentUnfit: string[]
  recommendedJobs: RecommendedJob[]
  resumeNarrative: string
  interviewKeywords: string[]
  careerAdvice: string
  whyThisType: string
  evidence: EvidenceItem[]
}

// ---- 코칭 세션 타입 ----

export type QuestionStage = 'recall' | 'context' | 'reason' | 'action' | 'reaction' | 'meaning'

export interface ExperienceCard {
  experience_title: string
  situation: string
  user_intention: string
  user_action: string
  reaction_or_result: string
  detected_strengths: string[]
  missing_info: string[]
  next_question: string
}

export interface CoachingMessage {
  role: 'ai' | 'user'
  content: string
  discoveredStrengths?: string[]
}

export interface DiscoveredStrength {
  name: string
  description: string
  resumeMaterial: string
}

export interface CoachingSession {
  messages: CoachingMessage[]
  discoveredStrengths: DiscoveredStrength[]
  killerNarrative: string | null
  isComplete: boolean
  questionCount: number
  currentStage: QuestionStage
  experienceCard: ExperienceCard | null
}

// ---- 자소서 타입 ----

export type RefineMode =
  | '더 구체적으로'
  | '더 담백하게'
  | '직무 연결 강화'
  | '첫 문장 강하게'
  | '글자 수 줄이기'
  | '면접 답변으로 바꾸기'

export interface ResumeDraft {
  questionType: string
  question: string
  company: string
  job: string
  draft: string
  charCount: number
}

// ---- 앱 전체 상태 타입 ----

export interface AppState {
  userInput: UserInput | null
  sajuChart: SajuChart | null
  report: SajuReport | null
  coachingSession: CoachingSession
  resumeDraft: ResumeDraft | null
}
