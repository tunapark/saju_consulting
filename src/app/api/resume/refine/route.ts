import { NextRequest, NextResponse } from 'next/server'
import { refineResumeDraft } from '@/lib/ai/claude'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as {
      draft: string
      mode: string
      question: string
      job: string
    }
    const { draft, mode, question, job } = body

    const refined = await refineResumeDraft(draft, mode, question, job)
    return NextResponse.json({ draft: refined })
  } catch (err) {
    console.error('[/api/resume/refine]', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : '수정 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
