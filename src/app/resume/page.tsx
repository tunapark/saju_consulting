'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/store/app-store'
import type { RefineMode } from '@/types'
import { JOB_NAMES, JOB_GROUPS, JOBS } from '@/data/jobs'

const QUESTION_TYPES = [
  '지원동기',
  '직무 강점',
  '성장과정',
  '성취 경험',
  '실패 경험',
  '갈등 해결',
  '문제 해결',
  '도전 경험',
  '입사 후 포부',
]

const REFINE_MODES: RefineMode[] = [
  '더 구체적으로',
  '더 담백하게',
  '직무 연결 강화',
  '첫 문장 강하게',
  '글자 수 줄이기',
  '면접 답변으로 바꾸기',
]

export default function ResumePage() {
  const router = useRouter()
  const { report, coachingSession, userInput, resumeDraft, setResumeDraft } = useAppStore()

  const [questionType, setQuestionType] = useState('')
  const [question, setQuestion] = useState('')
  const [company, setCompany] = useState('')
  const [job, setJob] = useState(userInput?.targetJob ?? '')
  const [isGenerating, setIsGenerating] = useState(false)
  const [isRefining, setIsRefining] = useState(false)
  const [draft, setDraft] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!report) router.replace('/input')
  }, [report, router])

  useEffect(() => {
    if (resumeDraft) {
      setDraft(resumeDraft.draft)
      setQuestion(resumeDraft.question)
      setJob(resumeDraft.job)
      setCompany(resumeDraft.company)
    }
  }, [])

  if (!report) return null

  const charCount = draft.replace(/\s/g, '').length

  const handleGenerate = async () => {
    if (!question.trim()) return
    setIsGenerating(true)
    setDraft('')

    try {
      const res = await fetch('/api/resume/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report,
          session: {
            messages: coachingSession.messages,
            discoveredStrengths: coachingSession.discoveredStrengths,
            killerNarrative: coachingSession.killerNarrative,
          },
          question,
          company,
          job,
        }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setDraft(data.draft)
      setResumeDraft({
        questionType,
        question,
        company,
        job,
        draft: data.draft,
        charCount: data.draft.replace(/\s/g, '').length,
      })
    } catch (err) {
      alert('자소서 생성 중 오류가 발생했습니다.')
      console.error(err)
    } finally {
      setIsGenerating(false)
    }
  }

  const handleRefine = async (mode: RefineMode) => {
    if (!draft.trim() || isRefining) return
    setIsRefining(true)

    try {
      const res = await fetch('/api/resume/refine', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft, mode, question, job }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      setDraft(data.draft)
      setResumeDraft({
        questionType,
        question,
        company,
        job,
        draft: data.draft,
        charCount: data.draft.replace(/\s/g, '').length,
      })
    } catch (err) {
      alert('수정 중 오류가 발생했습니다.')
    } finally {
      setIsRefining(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(draft)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const jobsByGroup = JOB_GROUPS.map(g => ({
    group: g,
    jobs: JOBS.filter(j => j.group === g).map(j => j.name),
  }))

  return (
    <div className="min-h-screen bg-stone-950">
      {/* 헤더 */}
      <header className="px-6 py-4 border-b border-stone-800 sticky top-0 bg-stone-950/90 backdrop-blur z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/coaching" className="text-stone-500 hover:text-stone-300 text-sm transition-colors">← 코칭</a>
            <span className="text-stone-700">|</span>
            <span className="text-sm font-medium text-stone-300">자소서 작성</span>
          </div>
          <a href="/" className="text-amber-400 font-bold">팔자핏</a>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-2 gap-6">

          {/* 왼쪽: 입력 */}
          <div className="space-y-5">
            <div className="space-y-2">
              <h1 className="text-xl font-bold">자소서 초안 생성</h1>
              <p className="text-sm text-stone-400">문항을 입력하면 내 경험과 강점 기반으로 초안을 만들어드려요.</p>
            </div>

            {/* 코칭 요약 */}
            {coachingSession.killerNarrative && (
              <div className="p-4 rounded-xl bg-emerald-400/5 border border-emerald-400/20 space-y-2">
                <p className="text-xs text-emerald-400 font-medium">코칭에서 발굴된 필살기</p>
                <p className="text-sm text-stone-300 italic">&ldquo;{coachingSession.killerNarrative}&rdquo;</p>
              </div>
            )}

            {/* 문항 유형 선택 */}
            <div className="space-y-2">
              <label className="text-xs text-stone-500">문항 유형 (선택)</label>
              <div className="flex flex-wrap gap-1.5">
                {QUESTION_TYPES.map(qt => (
                  <button
                    key={qt}
                    onClick={() => setQuestionType(questionType === qt ? '' : qt)}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                      questionType === qt
                        ? 'bg-amber-400/10 border-amber-400/40 text-amber-400'
                        : 'border-stone-700 text-stone-500 hover:border-stone-500'
                    }`}
                  >
                    {qt}
                  </button>
                ))}
              </div>
            </div>

            {/* 자소서 문항 */}
            <div className="space-y-2">
              <label className="text-xs text-stone-500">자소서 문항 *</label>
              <textarea
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="예: 지원 직무를 선택한 이유와 본인의 강점을 서술해주세요."
                rows={3}
                className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 resize-none text-sm"
              />
            </div>

            {/* 기업/직무 */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <label className="text-xs text-stone-500">기업명 (선택)</label>
                <input
                  type="text"
                  value={company}
                  onChange={e => setCompany(e.target.value)}
                  placeholder="예: 카카오"
                  className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs text-stone-500">직무</label>
                <select
                  value={job}
                  onChange={e => setJob(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-400 text-sm"
                >
                  <option value="" className="bg-stone-900">미선택</option>
                  {jobsByGroup.map(({ group, jobs }) => (
                    <optgroup key={group} label={group}>
                      {jobs.map(j => (
                        <option key={j} value={j} className="bg-stone-900">{j}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!question.trim() || isGenerating}
              className="w-full py-3.5 rounded-xl bg-amber-400 text-stone-950 font-semibold disabled:opacity-40 hover:bg-amber-300 transition-colors"
            >
              {isGenerating ? '초안 생성 중...' : '자소서 초안 생성'}
            </button>

            {/* 강점 참고 */}
            {coachingSession.discoveredStrengths.length > 0 && (
              <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
                <p className="text-xs text-stone-500">활용할 수 있는 강점</p>
                <div className="flex flex-wrap gap-1.5">
                  {coachingSession.discoveredStrengths.map((s, i) => (
                    <span key={i} className="px-2 py-1 rounded-lg bg-stone-800 text-stone-300 text-xs border border-stone-700">
                      {s.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* 오른쪽: 결과 */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-stone-400">초안 결과</h2>
              {draft && (
                <div className="flex items-center gap-3">
                  <span className="text-xs text-stone-500">{charCount}자</span>
                  <button
                    onClick={handleCopy}
                    className="px-3 py-1.5 rounded-lg border border-stone-700 text-stone-400 text-xs hover:border-stone-500 hover:text-stone-200 transition-colors"
                  >
                    {copied ? '복사됨 ✓' : '복사'}
                  </button>
                </div>
              )}
            </div>

            {/* 초안 표시 */}
            <div className="min-h-64 relative">
              {isGenerating ? (
                <div className="flex flex-col items-center justify-center h-64 space-y-3 p-6 rounded-xl bg-stone-900 border border-stone-800">
                  <div className="animate-pulse-slow text-amber-400">✨</div>
                  <p className="text-sm text-stone-400 text-center">초안을 작성하고 있어요...<br />30초 정도 걸릴 수 있어요.</p>
                </div>
              ) : draft ? (
                <div className="space-y-3">
                  <textarea
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    rows={14}
                    className="w-full px-4 py-4 rounded-xl bg-stone-900 border border-stone-700 text-stone-200 text-sm leading-relaxed focus:outline-none focus:border-amber-400 resize-none"
                  />
                  {draft.includes('(확인 필요') && (
                    <p className="text-xs text-amber-400/60 px-1">* 경험 사실관계를 직접 검토해주세요.</p>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-64 p-6 rounded-xl bg-stone-900 border border-stone-800 border-dashed">
                  <p className="text-stone-600 text-sm text-center">왼쪽에서 문항을 입력하고<br />초안 생성 버튼을 눌러주세요.</p>
                </div>
              )}
            </div>

            {/* 수정 옵션 */}
            {draft && !isGenerating && (
              <div className="space-y-2">
                <p className="text-xs text-stone-500">수정 옵션</p>
                <div className="grid grid-cols-2 gap-2">
                  {REFINE_MODES.map(mode => (
                    <button
                      key={mode}
                      onClick={() => handleRefine(mode)}
                      disabled={isRefining}
                      className="px-3 py-2.5 rounded-xl border border-stone-700 text-stone-400 text-xs hover:border-amber-400/40 hover:text-amber-400 disabled:opacity-40 transition-colors text-left"
                    >
                      {isRefining ? '...' : mode}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
