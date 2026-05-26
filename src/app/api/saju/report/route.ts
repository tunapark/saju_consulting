import { NextRequest, NextResponse } from 'next/server'
import { calculateSaju } from '@/lib/saju/calculator'
import { extractTags, matchCareerType, buildSajuSummary } from '@/lib/saju/interpreter'
import { generateSajuReport } from '@/lib/ai/claude'
import type { UserInput } from '@/types'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json() as { userInput: UserInput }
    const { userInput } = body

    // 1. 사주 계산
    const sajuChart = calculateSaju(userInput)

    // 2. 태그 추출 및 커리어 타입 매칭
    const tags = extractTags(sajuChart)
    const { primary } = matchCareerType(tags)

    // 3. 프롬프트용 요약 생성
    const summary = buildSajuSummary(sajuChart, tags, primary)

    // 4. Claude API로 리포트 생성
    const report = await generateSajuReport(summary, {
      status: userInput.status,
      purpose: userInput.purpose,
      targetJob: userInput.targetJob,
      targetIndustry: userInput.targetIndustry,
    })

    return NextResponse.json({ sajuChart, report })
  } catch (err) {
    console.error('[/api/saju/report]', err)
    return NextResponse.json(
      { error: err instanceof Error ? err.message : '리포트 생성 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
