import { NextRequest, NextResponse } from 'next/server'
import { generateFirstCoachingQuestion } from '@/lib/ai/claude'
import type { SajuReport } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { report: SajuReport; targetJob: string }
    const { report, targetJob } = body

    const question = await generateFirstCoachingQuestion(report, targetJob)
    return NextResponse.json({ question })
  } catch (err) {
    console.error('[/api/coaching/start]', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : '질문 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
