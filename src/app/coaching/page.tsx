'use client'

import { useEffect, useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAppStore } from '@/store/app-store'

export default function CoachingPage() {
  const router = useRouter()
  const {
    report, userInput, coachingSession,
    addCoachingMessage, addDiscoveredStrength, setCoachingStage, completeCoaching,
  } = useAppStore()

  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isStarting, setIsStarting] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!report) router.replace('/input')
  }, [report, router])

  // 첫 질문 로드
  useEffect(() => {
    if (!report || coachingSession.messages.length > 0) return
    startCoaching()
  }, [report])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [coachingSession.messages, isLoading])

  const startCoaching = async () => {
    setIsStarting(true)
    try {
      const res = await fetch('/api/coaching/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ report, targetJob: userInput?.targetJob ?? '' }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)
      addCoachingMessage('ai', data.question)
    } catch (err) {
      addCoachingMessage('ai', '안녕하세요! 지금부터 자소서 소재가 될 경험을 함께 찾아볼게요. 지금까지 가장 몰입했던 경험이 있었나요? 학교, 아르바이트, 동아리, 프로젝트 무엇이든 좋아요.')
    } finally {
      setIsStarting(false)
    }
  }

  const handleSend = async () => {
    if (!input.trim() || isLoading || coachingSession.isComplete) return
    const userMsg = input.trim()
    setInput('')
    addCoachingMessage('user', userMsg)
    setIsLoading(true)

    try {
      const updatedMessages = [
        ...coachingSession.messages,
        { role: 'user' as const, content: userMsg },
      ]

      const res = await fetch('/api/coaching/next', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updatedMessages,
          report,
          targetJob: userInput?.targetJob ?? '',
          questionCount: coachingSession.questionCount,
          currentStage: coachingSession.currentStage,
        }),
      })
      const data = await res.json()
      if (data.error) throw new Error(data.error)

      // 발견된 강점 추가
      for (const s of (data.discoveredStrengths ?? [])) {
        if (s && typeof s === 'string') {
          addDiscoveredStrength({ name: s, description: '', resumeMaterial: '' })
        }
      }

      addCoachingMessage('ai', data.message, data.discoveredStrengths)

      if (data.nextStage) {
        setCoachingStage(data.nextStage)
      }

      if (data.isComplete) {
        completeCoaching(data.killerNarrative ?? '', data.experienceCard)
      }
    } catch {
      addCoachingMessage('ai', '죄송해요, 응답 중 오류가 생겼어요. 다시 입력해주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!report) return null

  const STAGE_ORDER = ['recall', 'context', 'reason', 'action', 'reaction', 'meaning'] as const
  const STAGE_LABELS: Record<string, string> = {
    recall: '경험 떠올리기',
    context: '상황 파악',
    reason: '이유 탐색',
    action: '행동 확인',
    reaction: '결과/반응',
    meaning: '강점 발견',
  }
  const stageIndex = STAGE_ORDER.indexOf(coachingSession.currentStage as typeof STAGE_ORDER[number])
  const progressPercent = Math.min(100, ((stageIndex + 1) / STAGE_ORDER.length) * 100)

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col">
      {/* 헤더 */}
      <header className="px-6 py-4 border-b border-stone-800 sticky top-0 bg-stone-950/90 backdrop-blur z-10">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a href="/report" className="text-stone-500 hover:text-stone-300 text-sm transition-colors">← 리포트</a>
            <span className="text-stone-700">|</span>
            <span className="text-sm font-medium text-stone-300">경험 발굴 코칭</span>
          </div>
          {coachingSession.isComplete && (
            <Link
              href="/resume"
              className="px-4 py-2 rounded-lg bg-amber-400 text-stone-950 text-sm font-semibold hover:bg-amber-300 transition-colors"
            >
              자소서 쓰러 가기 →
            </Link>
          )}
        </div>
        {/* 진행도 바 */}
        <div className="max-w-3xl mx-auto mt-3">
          <div className="h-1 bg-stone-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </header>

      <div className="flex-1 flex max-w-3xl mx-auto w-full gap-0 md:gap-6 px-0 md:px-6 py-0">
        {/* 메인 채팅 영역 */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 overflow-y-auto px-4 md:px-0 py-6 space-y-4">

            {/* 타입 소개 메시지 */}
            {coachingSession.messages.length === 0 && !isStarting && (
              <div className="animate-fade-in text-center py-10 space-y-3">
                <div className="text-4xl">✨</div>
                <p className="text-stone-400 text-sm">질문을 준비하고 있어요...</p>
              </div>
            )}

            {isStarting && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-sm">🔮</div>
                <div className="flex-1 pt-1">
                  <div className="animate-pulse-slow text-stone-400 text-sm">질문을 생각하고 있어요...</div>
                </div>
              </div>
            )}

            {coachingSession.messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-3 animate-fade-in ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                {msg.role === 'ai' && (
                  <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-sm mt-1">
                    🔮
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'ai'
                      ? 'bg-stone-900 border border-stone-800 text-stone-200 rounded-tl-sm'
                      : 'bg-amber-400 text-stone-950 rounded-tr-sm'
                  }`}
                >
                  {msg.content}
                  {msg.discoveredStrengths && msg.discoveredStrengths.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-stone-700/50 flex flex-wrap gap-1.5">
                      {msg.discoveredStrengths.map((s, j) => (
                        <span key={j} className="px-2 py-0.5 rounded-full bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 text-xs">
                          ✓ {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-sm mt-1">🔮</div>
                <div className="bg-stone-900 border border-stone-800 rounded-2xl rounded-tl-sm px-4 py-3">
                  <div className="flex gap-1">
                    {[0, 1, 2].map(i => (
                      <div key={i} className="w-1.5 h-1.5 rounded-full bg-stone-500 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* 발견된 강점 요약 (모바일) */}
          {coachingSession.discoveredStrengths.length > 0 && (
            <div className="md:hidden px-4 py-3 border-t border-stone-800">
              <div className="flex flex-wrap gap-1.5">
                <span className="text-xs text-stone-500 mr-1">발견된 강점:</span>
                {coachingSession.discoveredStrengths.map((s, i) => (
                  <span key={i} className="px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 text-xs border border-emerald-400/20">
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* 완료 상태 */}
          {coachingSession.isComplete && (
            <div className="px-4 md:px-0 py-4 animate-fade-in">
              <div className="p-5 rounded-xl bg-emerald-400/5 border border-emerald-400/20 space-y-3">
                <p className="text-sm font-semibold text-emerald-400">✅ 경험 발굴 완료!</p>
                {coachingSession.killerNarrative && (
                  <div className="space-y-1">
                    <p className="text-xs text-stone-500">필살기 서사</p>
                    <p className="text-sm text-stone-200 italic leading-relaxed">&ldquo;{coachingSession.killerNarrative}&rdquo;</p>
                  </div>
                )}
                <Link
                  href="/resume"
                  className="block text-center py-3 rounded-xl bg-amber-400 text-stone-950 font-semibold text-sm hover:bg-amber-300 transition-colors"
                >
                  이 강점으로 자소서 쓰기 →
                </Link>
              </div>
            </div>
          )}

          {/* 입력창 */}
          {!coachingSession.isComplete && (
            <div className="px-4 md:px-0 py-4 border-t border-stone-800">
              <div className="flex gap-3 items-end">
                <textarea
                  ref={textareaRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="경험을 자유롭게 입력해주세요. (Enter로 전송, Shift+Enter 줄바꿈)"
                  rows={2}
                  disabled={isLoading || isStarting}
                  className="flex-1 px-4 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 resize-none text-sm disabled:opacity-50 transition-colors"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isLoading || isStarting}
                  className="px-4 py-3 rounded-xl bg-amber-400 text-stone-950 font-semibold disabled:opacity-40 hover:bg-amber-300 transition-colors shrink-0"
                >
                  전송
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 사이드 패널 (데스크탑) */}
        <div className="hidden md:flex flex-col w-56 shrink-0 py-6 space-y-4">
          {/* 내 타입 요약 */}
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
            <p className="text-xs text-stone-500">내 커리어 타입</p>
            <p className="text-sm font-semibold text-amber-400">{report.careerTypeName}</p>
            <div className="flex flex-wrap gap-1">
              {report.strengths.slice(0, 3).map(s => (
                <span key={s.name} className="px-1.5 py-0.5 rounded bg-stone-800 text-stone-400 text-xs">{s.name}</span>
              ))}
            </div>
          </div>

          {/* 발견된 강점 */}
          {coachingSession.discoveredStrengths.length > 0 && (
            <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
              <p className="text-xs text-stone-500">발견된 강점</p>
              <div className="space-y-1">
                {coachingSession.discoveredStrengths.map((s, i) => (
                  <div key={i} className="flex items-center gap-1.5">
                    <span className="text-emerald-400 text-xs">✓</span>
                    <span className="text-xs text-stone-300">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 질문 진행 */}
          <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 space-y-2">
            <p className="text-xs text-stone-500">진행 현황</p>
            <p className="text-sm text-stone-300">{STAGE_LABELS[coachingSession.currentStage] ?? '시작'}</p>
            <div className="h-1.5 bg-stone-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="flex gap-0.5 mt-1">
              {STAGE_ORDER.map((s, i) => (
                <div
                  key={s}
                  className={`flex-1 h-1 rounded-full ${i <= stageIndex ? 'bg-amber-400' : 'bg-stone-700'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
