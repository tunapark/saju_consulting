import { NextRequest, NextResponse } from 'next/server'
import { generateNextCoaching } from '@/lib/ai/claude'
import type { CoachingMessage, SajuReport, QuestionStage } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      messages: CoachingMessage[]
      report: SajuReport
      targetJob: string
      questionCount: number
      currentStage: QuestionStage
    }
    const { messages, report, targetJob, questionCount, currentStage } = body

    const result = await generateNextCoaching(messages, report, targetJob, currentStage ?? 'recall', questionCount)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[/api/coaching/next]', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : '응답 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
