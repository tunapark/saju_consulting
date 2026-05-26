'use client'

import { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useAppStore } from '@/store/app-store'
import type { UserInput, UserStatus, Purpose, CalendarType } from '@/types'
import { JOB_NAMES, JOB_GROUPS, JOBS } from '@/data/jobs'
import { INDUSTRY_NAMES } from '@/data/industries'

const STATUSES: UserStatus[] = ['취준생', '대학생', '이직준비', '커리어전환', '기타']
const PURPOSES: Purpose[] = ['자소서작성', '직무추천', '강점찾기', '면접준비']
const HOURS = ['모름', ...Array.from({ length: 24 }, (_, i) => `${i}시`)]

function InputForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setUserInput, resetAll } = useAppStore()

  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<Partial<UserInput>>({
    calendarType: 'solar',
    gender: null,
    birthHour: null,
    birthMinute: null,
    status: '취준생',
    purpose: (searchParams.get('purpose') as Purpose) ?? '자소서작성',
    targetIndustry: '',
    targetJob: '',
  })

  const update = (key: keyof UserInput, value: UserInput[keyof UserInput]) =>
    setForm(prev => ({ ...prev, [key]: value }))

  const canProceed = () => {
    if (step === 1) return form.birthYear && form.birthMonth && form.birthDay
    if (step === 2) return form.status && form.purpose
    if (step === 3) return true
    return false
  }

  const handleSubmit = async () => {
    setLoading(true)
    resetAll()
    const input = form as UserInput
    setUserInput(input)

    try {
      const res = await fetch('/api/saju/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userInput: input }),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      const data = await res.json()
      useAppStore.getState().setSajuChart(data.sajuChart)
      useAppStore.getState().setReport(data.report)
      router.push('/report')
    } catch (err) {
      alert('리포트 생성 중 오류가 발생했습니다. 다시 시도해주세요.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const jobsByGroup = JOB_GROUPS.map(g => ({
    group: g,
    jobs: JOBS.filter(j => j.group === g).map(j => j.name),
  }))

  return (
    <div className="min-h-screen bg-stone-950 flex flex-col">
      {/* 헤더 */}
      <header className="px-6 py-4 border-b border-stone-800">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <a href="/" className="text-amber-400 font-bold">팔자핏</a>
          <div className="flex gap-2">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`h-1.5 w-8 rounded-full transition-colors ${s <= step ? 'bg-amber-400' : 'bg-stone-700'}`}
              />
            ))}
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10">
        <div className="w-full max-w-xl animate-fade-in">

          {/* STEP 1: 생년월일 */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">생년월일을 입력해주세요</h2>
                <p className="text-stone-400 text-sm">정확한 시간을 몰라도 괜찮아요. 이 서비스는 운명을 단정하기보다, 자기 이해를 위한 도구입니다.</p>
              </div>

              {/* 양력/음력 */}
              <div className="flex gap-3">
                {(['solar', 'lunar'] as CalendarType[]).map(t => (
                  <button
                    key={t}
                    onClick={() => update('calendarType', t)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                      form.calendarType === t
                        ? 'bg-amber-400 text-stone-950 border-amber-400'
                        : 'border-stone-700 text-stone-400 hover:border-stone-500'
                    }`}
                  >
                    {t === 'solar' ? '양력' : '음력'}
                  </button>
                ))}
              </div>

              {/* 날짜 */}
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-500">년도</label>
                  <input
                    type="number"
                    placeholder="1998"
                    min={1930} max={2010}
                    value={form.birthYear ?? ''}
                    onChange={e => update('birthYear', (parseInt(e.target.value) || null) as unknown as number)}
                    className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 text-center"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-500">월</label>
                  <input
                    type="number"
                    placeholder="6"
                    min={1} max={12}
                    value={form.birthMonth ?? ''}
                    onChange={e => update('birthMonth', (parseInt(e.target.value) || null) as unknown as number)}
                    className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 text-center"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs text-stone-500">일</label>
                  <input
                    type="number"
                    placeholder="15"
                    min={1} max={31}
                    value={form.birthDay ?? ''}
                    onChange={e => update('birthDay', (parseInt(e.target.value) || null) as unknown as number)}
                    className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 placeholder-stone-600 focus:outline-none focus:border-amber-400 text-center"
                  />
                </div>
              </div>

              {/* 출생 시간 */}
              <div className="space-y-1.5">
                <label className="text-xs text-stone-500">출생 시간 (선택)</label>
                <select
                  value={form.birthHour !== null ? `${form.birthHour}시` : '모름'}
                  onChange={e => {
                    const v = e.target.value
                    update('birthHour', v === '모름' ? null : parseInt(v))
                  }}
                  className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-400"
                >
                  {HOURS.map(h => (
                    <option key={h} value={h} className="bg-stone-900">{h}</option>
                  ))}
                </select>
              </div>

              {/* 성별 */}
              <div className="space-y-1.5">
                <label className="text-xs text-stone-500">성별 (선택)</label>
                <div className="flex gap-3">
                  {[
                    { v: 'male', label: '남성' },
                    { v: 'female', label: '여성' },
                    { v: null, label: '선택 안 함' },
                  ].map(({ v, label }) => (
                    <button
                      key={label}
                      onClick={() => update('gender', v as 'male' | 'female' | null)}
                      className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                        form.gender === v
                          ? 'bg-amber-400 text-stone-950 border-amber-400'
                          : 'border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: 상태/목적 */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">지금 어떤 상황인가요?</h2>
                <p className="text-stone-400 text-sm">목적에 맞게 리포트와 질문을 맞춤 제공합니다.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-500">현재 상태</label>
                <div className="flex flex-wrap gap-2">
                  {STATUSES.map(s => (
                    <button
                      key={s}
                      onClick={() => update('status', s)}
                      className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                        form.status === s
                          ? 'bg-amber-400 text-stone-950 border-amber-400'
                          : 'border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-500">서비스 목적</label>
                <div className="flex flex-wrap gap-2">
                  {PURPOSES.map(p => (
                    <button
                      key={p}
                      onClick={() => update('purpose', p)}
                      className={`px-4 py-2 rounded-lg text-sm border transition-colors ${
                        form.purpose === p
                          ? 'bg-amber-400 text-stone-950 border-amber-400'
                          : 'border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: 직무/산업 */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-bold">희망 직무와 산업을 알려주세요</h2>
                <p className="text-stone-400 text-sm">없으면 건너뛰어도 됩니다. 더 맞춤화된 리포트를 위한 정보입니다.</p>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-500">희망 직무 (선택)</label>
                <select
                  value={form.targetJob ?? ''}
                  onChange={e => update('targetJob', e.target.value)}
                  className="w-full px-3 py-3 rounded-xl bg-stone-900 border border-stone-700 text-stone-100 focus:outline-none focus:border-amber-400"
                >
                  <option value="" className="bg-stone-900">선택 안 함</option>
                  {jobsByGroup.map(({ group, jobs }) => (
                    <optgroup key={group} label={group}>
                      {jobs.map(j => (
                        <option key={j} value={j} className="bg-stone-900">{j}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs text-stone-500">희망 산업 (선택)</label>
                <div className="flex flex-wrap gap-2">
                  {INDUSTRY_NAMES.map(name => (
                    <button
                      key={name}
                      onClick={() => update('targetIndustry', form.targetIndustry === name ? '' : name)}
                      className={`px-3 py-1.5 rounded-lg text-xs border transition-colors ${
                        form.targetIndustry === name
                          ? 'bg-amber-400 text-stone-950 border-amber-400'
                          : 'border-stone-700 text-stone-400 hover:border-stone-500'
                      }`}
                    >
                      {name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 로딩 */}
          {loading && (
            <div className="mt-6 p-4 rounded-xl bg-stone-900 border border-amber-400/20 text-center space-y-2">
              <div className="animate-pulse-slow text-amber-400 text-sm">✨ 사주를 분석하고 있어요...</div>
              <p className="text-xs text-stone-500">Claude가 커리어 성향 리포트를 생성 중입니다. 30초 정도 걸릴 수 있어요.</p>
            </div>
          )}

          {/* 네비게이션 */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <button
                onClick={() => setStep(s => s - 1)}
                disabled={loading}
                className="px-5 py-3 rounded-xl border border-stone-700 text-stone-400 text-sm hover:border-stone-500 disabled:opacity-40 transition-colors"
              >
                이전
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(s => s + 1)}
                disabled={!canProceed()}
                className="flex-1 py-3 rounded-xl bg-amber-400 text-stone-950 font-semibold disabled:opacity-40 hover:bg-amber-300 transition-colors"
              >
                다음
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 py-3 rounded-xl bg-amber-400 text-stone-950 font-semibold disabled:opacity-40 hover:bg-amber-300 transition-colors"
              >
                {loading ? '분석 중...' : '내 커리어 사주 보기 →'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function InputPage() {
  return (
    <Suspense>
      <InputForm />
    </Suspense>
  )
}
