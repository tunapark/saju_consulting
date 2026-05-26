import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '팔자핏 — 사주로 찾는 나만의 자소서',
  description: '생년월일 기반 커리어 성향 분석으로 나만의 강점, 경험, 직무 서사를 찾아보세요.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-stone-950 text-stone-100 antialiased">
        {children}
      </body>
    </html>
  )
}
