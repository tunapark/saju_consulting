'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAppStore } from '@/store/app-store'
import { CAREER_TYPE_MAP } from '@/data/saju/career-types'
import type { CareerTypeCode } from '@/types'

export default function ReportPage() {
  const router = useRouter()
  const { report, userInput } = useAppStore()

  useEffect(() => {
    if (!report) router.replace('/input')
  }, [report, router])

  if (!report) return null

  const typeInfo = CAREER_TYPE_MAP[report.careerTypeCode as CareerTypeCode]

  return (
    <div className="min-h-screen bg-stone-950">
      {/* 헤더 */}
      <header className="px-6 py-4 border-b border-stone-800 sticky top-0 bg-stone-950/90 backdrop-blur z-10">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <a href="/" className="text-amber-400 font-bold">팔자핏</a>
          <Link
            href="/coaching"
            className="px-4 py-2 rounded-lg bg-amber-400 text-stone-950 text-sm font-semibold hover:bg-amber-300 transition-colors"
          >
            자소서 소재 찾기 →
          </Link>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-10 space-y-6">

        {/* 타입 카드 */}
        <div className="animate-fade-in p-8 rounded-2xl bg-gradient-to-br from-amber-400/10 to-stone-900 border border-amber-400/20 text-center space-y-3">
          <div className="text-5xl">{typeInfo?.emoji ?? '🔮'}</div>
          <div className="text-xs font-mono text-amber-400/60 tracking-widest uppercase">나의 커리어 타입</div>
          <h1 className="text-3xl font-bold">{report.careerTypeName}</h1>
          <p className="text-stone-300 text-base leading-relaxed">{report.oneLineSummary}</p>
          <div className="flex flex-wrap gap-2 justify-center pt-2">
            {report.interviewKeywords.map(kw => (
              <span key={kw} className="px-2.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs">
                #{kw}
              </span>
            ))}
          </div>
        </div>

        {/* 왜 이 타입인가요 */}
        {report.whyThisType && (
          <div className="animate-fade-in p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-3">
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">왜 이 타입인가요?</h2>
            <p className="text-stone-300 text-sm leading-relaxed">{report.whyThisType}</p>
          </div>
        )}

        {/* 사주 근거 */}
        {report.evidence && report.evidence.length > 0 && (
          <div className="animate-fade-in space-y-3">
            <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider px-1">사주 해석 근거</h2>
            {report.evidence.map((item, i) => (
              <div key={i} className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-amber-400/10 text-amber-400 text-xs font-mono">{item.sajuFactor}</span>
                </div>
                <p className="text-sm font-medium text-stone-200">{item.careerTranslation}</p>
                <p className="text-xs text-stone-500 leading-relaxed">{item.workBehavior}</p>
              </div>
            ))}
          </div>
        )}

        {/* 핵심 성향 */}
        <div className="animate-fade-in p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-4">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">핵심 성향</h2>
          <div className="space-y-2">
            {report.coreTraits.map((trait, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="text-amber-400 mt-0.5">•</span>
                <span className="text-stone-200 text-sm leading-relaxed">{trait}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 핵심 강점 */}
        <div className="animate-fade-in space-y-3">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider px-1">핵심 강점</h2>
          {report.strengths.map((s, i) => (
            <div key={i} className="p-5 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-amber-400">0{i + 1}</span>
                <span className="font-semibold text-stone-100">{s.name}</span>
                <span className="ml-auto px-2 py-0.5 rounded bg-amber-400/10 text-amber-400 text-xs">{s.resumeKeyword}</span>
              </div>
              <p className="text-sm text-stone-400 leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>

        {/* 주의 약점 */}
        <div className="animate-fade-in space-y-3">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider px-1">보완 포인트</h2>
          {report.weaknesses.map((w, i) => (
            <div key={i} className="p-5 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-stone-300">{w.name}</span>
              </div>
              <p className="text-sm text-stone-500 leading-relaxed">{w.description}</p>
              <div className="pt-1 pl-3 border-l-2 border-amber-400/30">
                <p className="text-xs text-amber-400/80 leading-relaxed">💡 {w.coachingTip}</p>
              </div>
            </div>
          ))}
        </div>

        {/* 업무 환경 */}
        <div className="animate-fade-in grid grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-stone-900 border border-stone-800 space-y-3">
            <h3 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">잘 맞는 환경</h3>
            <div className="space-y-1.5">
              {report.workEnvironmentFit.map((e, i) => (
                <div key={i} className="flex gap-2 text-sm text-stone-300">
                  <span className="text-emerald-400 shrink-0">✓</span>
                  <span>{e}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-5 rounded-xl bg-stone-900 border border-stone-800 space-y-3">
            <h3 className="text-xs font-semibold text-red-400 uppercase tracking-wider">힘들 수 있는 환경</h3>
            <div className="space-y-1.5">
              {report.workEnvironmentUnfit.map((e, i) => (
                <div key={i} className="flex gap-2 text-sm text-stone-300">
                  <span className="text-red-400 shrink-0">△</span>
                  <span>{e}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 추천 직무 */}
        <div className="animate-fade-in space-y-3">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider px-1">추천 직무</h2>
          {report.recommendedJobs.map((j, i) => (
            <div key={i} className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-stone-100 text-sm">{j.job}</span>
                </div>
                <p className="text-xs text-stone-400 mt-1 leading-relaxed">{j.reason}</p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg font-bold text-amber-400">{j.fitScore}%</div>
                <div className="text-xs text-stone-500">적합도</div>
              </div>
            </div>
          ))}
        </div>

        {/* 자소서 핵심 서사 */}
        <div className="animate-fade-in p-6 rounded-2xl bg-gradient-to-r from-amber-400/5 to-stone-900 border border-amber-400/20 space-y-3">
          <h2 className="text-sm font-semibold text-amber-400 uppercase tracking-wider">자소서에서 밀어야 할 서사</h2>
          <p className="text-stone-200 text-base leading-relaxed italic">&ldquo;{report.resumeNarrative}&rdquo;</p>
        </div>

        {/* 커리어 조언 */}
        <div className="animate-fade-in p-6 rounded-xl bg-stone-900 border border-stone-800 space-y-3">
          <h2 className="text-sm font-semibold text-stone-400 uppercase tracking-wider">커리어 방향 조언</h2>
          <p className="text-stone-300 text-sm leading-relaxed">{report.careerAdvice}</p>
        </div>

        {/* 하단 CTA */}
        <div className="animate-fade-in pt-4 pb-8 text-center space-y-4">
          <p className="text-stone-500 text-sm">이 강점으로 자소서 소재를 찾아볼까요?</p>
          <Link
            href="/coaching"
            className="inline-block w-full py-4 rounded-xl bg-amber-400 text-stone-950 font-bold text-base hover:bg-amber-300 transition-colors"
          >
            경험 발굴 코칭 시작하기 →
          </Link>
        </div>
      </div>
    </div>
  )
}
