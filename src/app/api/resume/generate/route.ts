import { NextRequest, NextResponse } from 'next/server'
import { generateResumeDraft } from '@/lib/ai/claude'
import type { SajuReport, CoachingMessage, DiscoveredStrength } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      report: SajuReport
      session: { messages: CoachingMessage[]; discoveredStrengths: DiscoveredStrength[]; killerNarrative: string | null }
      question: string
      company: string
      job: string
    }
    const { report, session, question, company, job } = body

    const draft = await generateResumeDraft(report, session, question, company, job)
    return NextResponse.json({ draft })
  } catch (err) {
    console.error('[/api/resume/generate]', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : '자소서 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
