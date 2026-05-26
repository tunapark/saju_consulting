import type { CareerTypeCode } from '@/types'
import type { QuestionStage } from '@/types'
import templates from '@/data/coaching/question-templates.json'

type StrengthTag = 'analysis' | 'execution' | 'creativity' | 'stability' | 'communication' | 'structure' | 'detail' | 'innovation'

interface StageQuestions {
  recall: string
  context: string
  reason: string
  action: string
  reaction?: string
  meaning?: string
}

export function getQuestionByCareerType(
  careerTypeCode: CareerTypeCode,
  stage: QuestionStage
): string | null {
  const typeQuestions = templates.byCareerType[careerTypeCode as keyof typeof templates.byCareerType]
  if (!typeQuestions) return null
  return (typeQuestions as Record<string, string>)[stage] ?? null
}

export function getQuestionByStrengthTag(
  tag: StrengthTag,
  stage: QuestionStage
): string | null {
  const tagQuestions = templates.byStrengthTag[tag]
  if (!tagQuestions) return null
  return (tagQuestions as Record<string, string>)[stage] ?? null
}

export function getFirstQuestion(careerTypeCode: CareerTypeCode): string {
  const fromType = getQuestionByCareerType(careerTypeCode, 'recall')
  return fromType ?? templates.universal.encouragement
}

export function getDepthProbe(): string {
  return templates.universal.depthProbe
}

export function getClosingQuestion(): string {
  return templates.universal.closing
}

export function getStageDescription(stage: QuestionStage): string {
  return templates.stages[stage] ?? stage
}

export function getQuestionsForCareerType(careerTypeCode: CareerTypeCode): StageQuestions | null {
  const typeQuestions = templates.byCareerType[careerTypeCode as keyof typeof templates.byCareerType]
  if (!typeQuestions) return null
  return typeQuestions as StageQuestions
}
