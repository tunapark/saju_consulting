import type { CareerTypeCode } from '@/types'
import type { SajuTags } from '@/lib/saju/interpreter'
import { CAREER_TYPES, CAREER_TYPE_MAP } from '@/data/saju/career-types'

export function getAllCareerTypes() {
  return CAREER_TYPES
}

export function getCareerTypeByCode(code: CareerTypeCode) {
  return CAREER_TYPE_MAP[code] ?? null
}

export function rankCareerTypes(tags: SajuTags): Array<{ code: CareerTypeCode; score: number }> {
  return CAREER_TYPES
    .map(ct => {
      let score = 0
      for (const [k, weight] of Object.entries(ct.tagWeights)) {
        score += (tags[k as keyof SajuTags] ?? 50) * (weight as number)
      }
      return { code: ct.code as CareerTypeCode, score }
    })
    .sort((a, b) => b.score - a.score)
}

export function getTopCareerTypes(
  tags: SajuTags,
  limit = 2
): Array<{ code: CareerTypeCode; score: number; type: (typeof CAREER_TYPES)[number] }> {
  const ranked = rankCareerTypes(tags)
  return ranked.slice(0, limit).map(r => ({
    ...r,
    type: CAREER_TYPE_MAP[r.code],
  }))
}
