import type { SajuChart, Element, CareerTypeCode, TenGod } from '@/types'
import { CAREER_TYPES } from '@/data/saju/career-types'
import { DAY_MASTER_DATA } from '@/data/saju/day-masters'
import { ELEMENT_DATA } from '@/data/saju/elements'
import { TEN_GOD_DATA } from '@/data/saju/ten-gods'
import { COMBINATION_RULES, type CombinationRule } from '@/data/saju/combination-rules'

export interface SajuTags {
  analysis: number
  execution: number
  creativity: number
  stability: number
  communication: number
  structure: number
  detail: number
  innovation: number
}

export interface EvidenceItem {
  sajuFactor: string
  careerTranslation: string
  workBehavior: string
}

// ---- 태그 계산 ----

function blendTags(a: Partial<SajuTags>, b: Partial<SajuTags>, weightA = 1, weightB = 1): SajuTags {
  const keys: (keyof SajuTags)[] = ['analysis', 'execution', 'creativity', 'stability', 'communication', 'structure', 'detail', 'innovation']
  const result = {} as SajuTags
  for (const k of keys) {
    result[k] = ((a[k] ?? 50) * weightA + (b[k] ?? 50) * weightB) / (weightA + weightB)
  }
  return result
}

export function extractTags(chart: SajuChart): SajuTags {
  const dayMasterEntry = DAY_MASTER_DATA[chart.dayMaster]
  const dayTags = dayMasterEntry?.career_tags ?? {}

  const elementTags = calcElementTags(chart.elementDistribution)
  const tenGodTags = calcTenGodTags(chart.tenGods)

  let merged = blendTags(dayTags, elementTags, 4, 3)
  merged = blendTags(merged, tenGodTags, 7, 3)

  const keys = Object.keys(merged) as (keyof SajuTags)[]
  for (const k of keys) {
    merged[k] = Math.min(100, Math.max(0, Math.round(merged[k])))
  }
  return merged
}

function calcElementTags(dist: Record<Element, number>): Partial<SajuTags> {
  const total = Object.values(dist).reduce((a, b) => a + b, 0) || 1
  const pct = (e: Element) => (dist[e] / total) * 100

  return {
    creativity: pct('화') * 1.2 + pct('목') * 0.8,
    structure: pct('금') * 1.2 + pct('토') * 0.6,
    analysis: pct('수') * 1.3 + pct('금') * 0.7,
    stability: pct('토') * 1.4 + pct('금') * 0.6,
    execution: pct('목') * 1.1 + pct('화') * 0.9,
    communication: pct('화') * 1.0 + pct('목') * 0.8 + pct('수') * 0.6,
    detail: pct('금') * 1.3 + pct('수') * 0.7,
    innovation: pct('목') * 1.0 + pct('화') * 0.8 + pct('수') * 0.5,
  }
}

function calcTenGodTags(tenGods: Record<string, string>): Partial<SajuTags> {
  const tags: Partial<SajuTags> = {}
  for (const god of Object.values(tenGods)) {
    const entry = TEN_GOD_DATA[god as TenGod]
    if (!entry) continue
    for (const [k, v] of Object.entries(entry.career_tags)) {
      const key = k as keyof SajuTags
      tags[key] = ((tags[key] ?? 50) + v) / 2
    }
  }
  return tags
}

// ---- 커리어 타입 매칭 ----

export function matchCareerType(tags: SajuTags): { primary: CareerTypeCode; secondary: CareerTypeCode } {
  const scores = CAREER_TYPES.map(ct => {
    let score = 0
    for (const [k, weight] of Object.entries(ct.tagWeights)) {
      score += (tags[k as keyof SajuTags] ?? 50) * (weight as number)
    }
    return { code: ct.code as CareerTypeCode, score }
  })

  scores.sort((a, b) => b.score - a.score)
  return { primary: scores[0].code, secondary: scores[1].code }
}

// ---- 오행 강/약 분류 ----

function classifyElements(dist: Record<Element, number>): { dominant: Element[]; weak: Element[] } {
  const total = Object.values(dist).reduce((a, b) => a + b, 0) || 1
  const dominant: Element[] = []
  const weak: Element[] = []

  for (const [elem, count] of Object.entries(dist) as [Element, number][]) {
    const pct = count / total
    if (pct >= 0.28) dominant.push(elem)
    else if (pct < 0.08) weak.push(elem)
  }
  return { dominant, weak }
}

// ---- 조합 규칙 매칭 ----

function matchCombinations(
  chart: SajuChart,
  dominantElements: Element[],
  weakElements: Element[]
): CombinationRule[] {
  const tenGods = Object.values(chart.tenGods) as TenGod[]

  return COMBINATION_RULES
    .filter(rule => {
      const c = rule.condition
      const hasTenGods = !c.ten_gods || c.ten_gods.some(g => tenGods.includes(g))
      const hasDominant = !c.dominant_elements || c.dominant_elements.some(e => dominantElements.includes(e))
      const hasWeak = !c.weak_elements || c.weak_elements.some(e => weakElements.includes(e))
      const lacksAbsent = !c.absent_ten_gods || !c.absent_ten_gods.every(g => tenGods.includes(g))
      return hasTenGods && hasDominant && hasWeak && lacksAbsent
    })
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 3)
}

// ---- 근거 아이템 빌딩 ----

function buildEvidenceItems(
  chart: SajuChart,
  dominantElements: Element[],
  weakElements: Element[],
  matchedCombinations: CombinationRule[]
): EvidenceItem[] {
  const items: EvidenceItem[] = []

  // 일간 근거
  const dm = DAY_MASTER_DATA[chart.dayMaster]
  if (dm) {
    items.push({
      sajuFactor: dm.nature_metaphor,
      careerTranslation: dm.motivation_pattern,
      workBehavior: dm.work_style,
    })
  }

  // 강한 오행 근거 (최대 1개)
  for (const elem of dominantElements.slice(0, 1)) {
    const ed = ELEMENT_DATA[elem]
    if (ed?.dominant) {
      items.push({
        sajuFactor: `${elem} 기운이 강한 성향`,
        careerTranslation: ed.dominant.career_meaning,
        workBehavior: ed.dominant.work_behavior,
      })
    }
  }

  // 핵심 십성 근거 (최대 2개, 임팩트 높은 순)
  const impactfulGods: TenGod[] = ['상관', '편인', '식신', '편관', '겁재', '편재', '정관', '정재', '비견', '정인']
  const presentGods = impactfulGods.filter(g =>
    Object.values(chart.tenGods).includes(g)
  )
  for (const god of presentGods.slice(0, 2)) {
    const tg = TEN_GOD_DATA[god]
    if (tg) {
      items.push({
        sajuFactor: `${god} 성향`,
        careerTranslation: tg.core_drive,
        workBehavior: tg.work_style,
      })
    }
  }

  // 조합 근거 (최대 1개)
  for (const rule of matchedCombinations.slice(0, 1)) {
    items.push({
      sajuFactor: rule.condition.description,
      careerTranslation: rule.interpretation_summary,
      workBehavior: rule.work_style_insight,
    })
  }

  return items.slice(0, 5)
}

// ---- 자소서 소재 힌트 수집 ----

function collectResumeMaterialHints(
  chart: SajuChart,
  dominantElements: Element[],
  matchedCombinations: CombinationRule[]
): string[] {
  const hints: string[] = []

  const dm = DAY_MASTER_DATA[chart.dayMaster]
  if (dm) hints.push(...dm.resume_material_hints)

  for (const elem of dominantElements.slice(0, 2)) {
    const ed = ELEMENT_DATA[elem]
    if (ed?.dominant?.resume_angles) hints.push(...ed.dominant.resume_angles)
  }

  const presentGods = (Object.values(chart.tenGods) as TenGod[]).slice(0, 3)
  for (const god of presentGods) {
    const tg = TEN_GOD_DATA[god]
    if (tg) hints.push(...tg.resume_material_hints.slice(0, 1))
  }

  for (const rule of matchedCombinations) {
    hints.push(rule.resume_angle)
  }

  return [...new Set(hints)].slice(0, 8)
}

// ---- 코칭 질문 수집 ----

function collectCoachingQuestions(
  chart: SajuChart,
  matchedCombinations: CombinationRule[]
): string[] {
  const questions: string[] = []

  const dm = DAY_MASTER_DATA[chart.dayMaster]
  if (dm) questions.push(...dm.coaching_questions.slice(0, 2))

  const presentGods = (Object.values(chart.tenGods) as TenGod[]).slice(0, 2)
  for (const god of presentGods) {
    const tg = TEN_GOD_DATA[god]
    if (tg) questions.push(tg.coaching_questions[0])
  }

  for (const rule of matchedCombinations) {
    questions.push(...rule.recommended_questions.slice(0, 1))
  }

  return [...new Set(questions.filter(Boolean))].slice(0, 6)
}

// ---- 사주 요약 데이터 생성 (LLM 프롬프트 입력용) ----

export interface SajuSummaryForPrompt {
  dayMaster: string
  dayMasterDescription: string
  dayMasterWorkStyle: string
  dayMasterResumeHints: string[]
  dominantElements: string[]
  weakElements: string[]
  tenGodSummary: string[]
  careerTypeName: string
  careerTypeTags: SajuTags
  evidenceItems: EvidenceItem[]
  resumeMaterialHints: string[]
  coachingQuestions: string[]
  matchedCombinations: Array<{ description: string; insight: string; resumeAngle: string }>
}

export function buildSajuSummary(chart: SajuChart, tags: SajuTags, primaryTypeCode: CareerTypeCode): SajuSummaryForPrompt {
  const careerType = CAREER_TYPES.find(ct => ct.code === primaryTypeCode)!
  const dayMasterEntry = DAY_MASTER_DATA[chart.dayMaster]
  const { dominant: dominantElems, weak: weakElems } = classifyElements(chart.elementDistribution)
  const matchedCombinations = matchCombinations(chart, dominantElems, weakElems)

  const total = Object.values(chart.elementDistribution).reduce((a, b) => a + b, 0) || 1
  const sortedElements = (Object.entries(chart.elementDistribution) as [Element, number][])
    .sort((a, b) => b[1] - a[1])

  const dominantElements = sortedElements
    .filter(([, v]) => v / total >= 0.28)
    .map(([e]) => {
      const data = ELEMENT_DATA[e]
      return `${e}(${data?.dominant?.career_meaning ?? ''})`
    })

  const weakElements = sortedElements
    .filter(([, v]) => v / total < 0.08)
    .map(([e]) => {
      const data = ELEMENT_DATA[e]
      return `${e} 부족(${data?.weak?.career_meaning ?? ''})`
    })

  const tenGodSummary = Object.entries(chart.tenGods).map(([pos, god]) => {
    const data = TEN_GOD_DATA[god as TenGod]
    return `${pos}:${god}(${data?.core_drive ?? ''})`
  })

  const evidenceItems = buildEvidenceItems(chart, dominantElems, weakElems, matchedCombinations)
  const resumeMaterialHints = collectResumeMaterialHints(chart, dominantElems, matchedCombinations)
  const coachingQuestions = collectCoachingQuestions(chart, matchedCombinations)

  return {
    dayMaster: chart.dayMaster,
    dayMasterDescription: dayMasterEntry?.base_summary ?? '',
    dayMasterWorkStyle: dayMasterEntry?.work_style ?? '',
    dayMasterResumeHints: dayMasterEntry?.resume_material_hints ?? [],
    dominantElements,
    weakElements,
    tenGodSummary,
    careerTypeName: careerType.name,
    careerTypeTags: tags,
    evidenceItems,
    resumeMaterialHints,
    coachingQuestions,
    matchedCombinations: matchedCombinations.map(r => ({
      description: r.condition.description,
      insight: r.work_style_insight,
      resumeAngle: r.resume_angle,
    })),
  }
}
