import type { HeavenlyStem, Element, TenGod } from '@/types'
import type { SajuTags } from '@/lib/saju/interpreter'
import { DAY_MASTER_DATA, type DayMasterProfile } from '@/data/saju/day-masters'
import { ELEMENT_DATA, type ElementProfile } from '@/data/saju/elements'
import { TEN_GOD_DATA, type TenGodProfile } from '@/data/saju/ten-gods'
import { COMBINATION_RULES, type CombinationRule } from '@/data/saju/combination-rules'

export type { DayMasterProfile, ElementProfile, TenGodProfile, CombinationRule }

export function getDayMaster(stem: HeavenlyStem): DayMasterProfile | null {
  return DAY_MASTER_DATA[stem] ?? null
}

export function getElement(element: Element): ElementProfile | null {
  return ELEMENT_DATA[element] ?? null
}

export function getTenGod(tenGod: TenGod): TenGodProfile | null {
  return TEN_GOD_DATA[tenGod] ?? null
}

export function getMatchedCombinations(
  dominantElements: Element[],
  weakElements: Element[],
  tenGods: TenGod[],
  limit = 3
): CombinationRule[] {
  return COMBINATION_RULES
    .filter(rule => {
      const c = rule.condition
      const hasTenGods = !c.ten_gods || c.ten_gods.some(g => tenGods.includes(g as TenGod))
      const hasDominant = !c.dominant_elements || c.dominant_elements.some(e => dominantElements.includes(e as Element))
      const hasWeak = !c.weak_elements || c.weak_elements.some(e => weakElements.includes(e as Element))
      const lacksAbsent = !c.absent_ten_gods || !c.absent_ten_gods.every(g => tenGods.includes(g as TenGod))
      return hasTenGods && hasDominant && hasWeak && lacksAbsent
    })
    .sort((a, b) => b.weight - a.weight)
    .slice(0, limit)
}

export function getSajuKnowledgeSummary(
  stem: HeavenlyStem,
  elementDistribution: Record<Element, number>,
  tenGods: Record<string, TenGod>
): {
  dayMaster: DayMasterProfile | null
  dominantElements: Array<{ element: Element; profile: ElementProfile }>
  weakElements: Array<{ element: Element; profile: ElementProfile }>
  tenGodProfiles: Array<{ position: string; tenGod: TenGod; profile: TenGodProfile }>
  matchedCombinations: CombinationRule[]
  strengthTags: Partial<SajuTags>
} {
  const total = Object.values(elementDistribution).reduce((a, b) => a + b, 0) || 1

  const dominantElements = (Object.entries(elementDistribution) as [Element, number][])
    .filter(([, count]) => count / total >= 0.28)
    .map(([element]) => ({ element, profile: ELEMENT_DATA[element] }))
    .filter((x): x is { element: Element; profile: ElementProfile } => x.profile != null)

  const weakElements = (Object.entries(elementDistribution) as [Element, number][])
    .filter(([, count]) => count / total < 0.08)
    .map(([element]) => ({ element, profile: ELEMENT_DATA[element] }))
    .filter((x): x is { element: Element; profile: ElementProfile } => x.profile != null)

  const tenGodProfiles = Object.entries(tenGods)
    .map(([position, tenGod]) => {
      const profile = TEN_GOD_DATA[tenGod]
      return profile ? { position, tenGod, profile } : null
    })
    .filter((x): x is { position: string; tenGod: TenGod; profile: TenGodProfile } => x != null)

  const matchedCombinations = getMatchedCombinations(
    dominantElements.map(x => x.element),
    weakElements.map(x => x.element),
    Object.values(tenGods)
  )

  // 일간 career_tags를 strengthTags로 반환
  const dayMaster = DAY_MASTER_DATA[stem] ?? null
  const strengthTags: Partial<SajuTags> = dayMaster?.career_tags ?? {}

  return { dayMaster, dominantElements, weakElements, tenGodProfiles, matchedCombinations, strengthTags }
}
