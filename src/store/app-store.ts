'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserInput, SajuChart, SajuReport, CoachingSession, ResumeDraft, QuestionStage, ExperienceCard } from '@/types'

interface AppStore {
  // 상태
  userInput: UserInput | null
  sajuChart: SajuChart | null
  report: SajuReport | null
  coachingSession: CoachingSession
  resumeDraft: ResumeDraft | null

  // 액션
  setUserInput: (input: UserInput) => void
  setSajuChart: (chart: SajuChart) => void
  setReport: (report: SajuReport) => void
  addCoachingMessage: (role: 'ai' | 'user', content: string, discoveredStrengths?: string[]) => void
  addDiscoveredStrength: (strength: { name: string; description: string; resumeMaterial: string }) => void
  setCoachingStage: (stage: QuestionStage) => void
  completeCoaching: (killerNarrative: string, experienceCard?: ExperienceCard) => void
  setResumeDraft: (draft: ResumeDraft) => void
  resetCoaching: () => void
  resetAll: () => void
}

const initialCoachingSession: CoachingSession = {
  messages: [],
  discoveredStrengths: [],
  killerNarrative: null,
  isComplete: false,
  questionCount: 0,
  currentStage: 'recall',
  experienceCard: null,
}

export const useAppStore = create<AppStore>()(
  persist(
    (set) => ({
      userInput: null,
      sajuChart: null,
      report: null,
      coachingSession: initialCoachingSession,
      resumeDraft: null,

      setUserInput: (input) => set({ userInput: input }),
      setSajuChart: (chart) => set({ sajuChart: chart }),
      setReport: (report) => set({ report }),

      addCoachingMessage: (role, content, discoveredStrengths) =>
        set((state) => ({
          coachingSession: {
            ...state.coachingSession,
            messages: [...state.coachingSession.messages, { role, content, discoveredStrengths }],
            questionCount: role === 'ai'
              ? state.coachingSession.questionCount + 1
              : state.coachingSession.questionCount,
          },
        })),

      addDiscoveredStrength: (strength) =>
        set((state) => ({
          coachingSession: {
            ...state.coachingSession,
            discoveredStrengths: [...state.coachingSession.discoveredStrengths, strength],
          },
        })),

      setCoachingStage: (stage) =>
        set((state) => ({
          coachingSession: {
            ...state.coachingSession,
            currentStage: stage,
          },
        })),

      completeCoaching: (killerNarrative, experienceCard) =>
        set((state) => ({
          coachingSession: {
            ...state.coachingSession,
            killerNarrative,
            isComplete: true,
            experienceCard: experienceCard ?? null,
          },
        })),

      setResumeDraft: (draft) => set({ resumeDraft: draft }),

      resetCoaching: () =>
        set({ coachingSession: initialCoachingSession }),

      resetAll: () =>
        set({
          userInput: null,
          sajuChart: null,
          report: null,
          coachingSession: initialCoachingSession,
          resumeDraft: null,
        }),
    }),
    {
      name: 'saju-consulting-store',
      partialize: (state) => ({
        userInput: state.userInput,
        sajuChart: state.sajuChart,
        report: state.report,
        coachingSession: state.coachingSession,
        resumeDraft: state.resumeDraft,
      }),
    }
  )
)
