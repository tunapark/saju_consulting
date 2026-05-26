import Link from 'next/link'

const FEATURES = [
  { icon: '🔮', title: '사주 기반 성향 분석', desc: '생년월일로 커리어 타입, 강점, 업무 스타일을 해석합니다' },
  { icon: '💬', title: '경험 발굴 코칭', desc: 'AI가 1:1 질문으로 숨어있던 나만의 경험 소재를 찾아줍니다' },
  { icon: '✍️', title: '직무 맞춤 자소서', desc: '희망 직무 언어로 강점을 번역해 자소서 초안을 완성합니다' },
]

const FLOW = [
  { step: '01', title: '생년월일 입력', desc: '3분이면 완료' },
  { step: '02', title: '커리어 사주 리포트', desc: '나의 타입과 강점 확인' },
  { step: '03', title: '경험 발굴 질문', desc: 'AI와 5~7가지 대화' },
  { step: '04', title: '자소서 초안 완성', desc: '직무 맞춤으로 생성' },
]

export default function LandingPage() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* 헤더 */}
      <header className="px-6 py-4 border-b border-stone-800">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <span className="text-lg font-bold text-amber-400">팔자핏</span>
          <Link href="/input" className="text-sm text-stone-400 hover:text-stone-200 transition-colors">
            시작하기 →
          </Link>
        </div>
      </header>

      {/* 히어로 */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="inline-block px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/20 text-amber-400 text-xs font-medium mb-2">
            사주 × 커리어 × AI 자소서
          </div>

          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight">
            자소서가 막히는 이유는<br />
            <span className="text-amber-400">글을 못 써서가 아닙니다.</span>
          </h1>

          <p className="text-lg text-stone-400 leading-relaxed">
            나를 설명하는 언어를 아직 찾지 못했기 때문입니다.<br />
            생년월일 기반 커리어 성향 분석으로 나만의 강점과 자소서 서사를 찾아보세요.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Link
              href="/input"
              className="px-8 py-3.5 rounded-xl bg-amber-400 text-stone-950 font-semibold text-base hover:bg-amber-300 transition-colors"
            >
              내 커리어 사주 보기
            </Link>
            <Link
              href="/input?purpose=강점찾기"
              className="px-8 py-3.5 rounded-xl border border-stone-700 text-stone-300 font-medium text-base hover:border-stone-500 hover:text-stone-100 transition-colors"
            >
              자소서 필살기 찾기
            </Link>
          </div>
        </div>
      </section>

      {/* 기능 소개 */}
      <section className="px-6 py-16 border-t border-stone-800">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-stone-500 text-sm mb-10">기존 AI 자소서와 다릅니다</p>
          <div className="grid md:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="p-6 rounded-2xl bg-stone-900 border border-stone-800 space-y-3">
                <span className="text-2xl">{f.icon}</span>
                <h3 className="font-semibold text-stone-100">{f.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 플로우 */}
      <section className="px-6 py-16 border-t border-stone-800">
        <div className="max-w-3xl mx-auto">
          <p className="text-center text-stone-500 text-sm mb-10">진행 방식</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {FLOW.map((item, i) => (
              <div key={item.step} className="relative p-5 rounded-xl bg-stone-900 border border-stone-800 text-center space-y-2">
                <div className="text-xs font-mono text-amber-400/60">{item.step}</div>
                <div className="text-sm font-semibold text-stone-100">{item.title}</div>
                <div className="text-xs text-stone-500">{item.desc}</div>
                {i < FLOW.length - 1 && (
                  <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 text-stone-700 text-lg">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 하단 CTA */}
      <section className="px-6 py-16 border-t border-stone-800 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <p className="text-stone-400 text-sm">사주는 운명이 아니라, 나를 이해하는 프레임입니다.</p>
          <Link
            href="/input"
            className="inline-block px-10 py-4 rounded-xl bg-amber-400 text-stone-950 font-bold text-lg hover:bg-amber-300 transition-colors"
          >
            무료로 시작하기
          </Link>
        </div>
      </section>

      <footer className="py-6 border-t border-stone-800 text-center text-xs text-stone-600">
        팔자핏 — 사주 기반 커리어 코칭 서비스
      </footer>
    </main>
  )
}
