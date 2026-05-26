import type {
  HeavenlyStem, EarthlyBranch, Element, TenGod,
  Pillar, SajuChart, UserInput
} from '@/types'

// ---- 기본 매핑 상수 ----

export const HEAVENLY_STEMS: HeavenlyStem[] = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계']

export const EARTHLY_BRANCHES: EarthlyBranch[] = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해']

export const STEM_ELEMENT: Record<HeavenlyStem, Element> = {
  갑: '목', 을: '목', 병: '화', 정: '화', 무: '토',
  기: '토', 경: '금', 신: '금', 임: '수', 계: '수',
}

export const BRANCH_ELEMENT: Record<EarthlyBranch, Element> = {
  자: '수', 축: '토', 인: '목', 묘: '목', 진: '토', 사: '화',
  오: '화', 미: '토', 신: '금', 유: '금', 술: '토', 해: '수',
}

// 천간 음양 (0=양, 1=음) — 갑을병정...순서로 양음양음 반복
const STEM_YIN_YANG = [0, 1, 0, 1, 0, 1, 0, 1, 0, 1] // 0:양 1:음

// ---- Julian Day Number 계산 ----

function getJDN(year: number, month: number, day: number): number {
  const a = Math.floor((14 - month) / 12)
  const y = year + 4800 - a
  const m = month + 12 * a - 3
  return day + Math.floor((153 * m + 2) / 5) + 365 * y +
    Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045
}

// ---- 절기 기반 월 경계 (간이 계산: 절기는 대략 매월 5-8일) ----
// 실제 절기 날짜는 매년 달라지므로 근사값 사용 (오차 1~2일)
const SOLAR_TERM_DAYS: Record<number, number> = {
  1: 6,   // 소한
  2: 4,   // 입춘
  3: 6,   // 경칩
  4: 5,   // 청명
  5: 6,   // 입하
  6: 6,   // 망종
  7: 7,   // 소서
  8: 7,   // 입추
  9: 8,   // 백로
  10: 8,  // 한로
  11: 7,  // 입동
  12: 7,  // 대설
}

// 사주 월주 계산용 절기 월 결정
function getSajuMonth(year: number, month: number, day: number): number {
  const termDay = SOLAR_TERM_DAYS[month] ?? 6
  if (day < termDay) {
    // 절기 이전 → 이전 달의 사주 월
    return month === 1 ? 12 : month - 1
  }
  return month
}

// ---- 연주 계산 ----
// 입춘(2월 4일 전후) 기준으로 연도 경계 결정
function getYearPillar(year: number, month: number, day: number): Pillar {
  let sajuYear = year
  // 입춘 이전이면 전년도로
  if (month < 2 || (month === 2 && day < 4)) {
    sajuYear -= 1
  }
  // 甲子(갑자) 기준: 1984년 = 갑자
  const stemIdx = ((sajuYear - 1984) % 10 + 10) % 10
  const branchIdx = ((sajuYear - 1984) % 12 + 12) % 12
  const stem = HEAVENLY_STEMS[stemIdx]
  const branch = EARTHLY_BRANCHES[branchIdx]
  return { stem, branch, stemElement: STEM_ELEMENT[stem], branchElement: BRANCH_ELEMENT[branch] }
}

// ---- 월주 계산 ----
// 월지: 인(2)=1월, 묘(3)=2월 ... (사주 월은 인월부터 시작)
const MONTH_BRANCH_INDEX = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 0, 1] // 1월→인(idx2) ... 12월→축(idx1)

// 연간(年干)에 따른 인월(1월) 천간 기준
const MONTH_STEM_BASE: Record<number, number> = {
  0: 2,  // 갑→병
  1: 4,  // 을→무
  2: 6,  // 병→경
  3: 8,  // 정→임
  4: 0,  // 무→갑
  5: 2,  // 기→병
  6: 4,  // 경→무
  7: 6,  // 신→경
  8: 8,  // 임→임
  9: 0,  // 계→갑
}

function getMonthPillar(yearStemIdx: number, month: number, day: number, year: number): Pillar {
  const sajuMonth = getSajuMonth(year, month, day)
  const monthIdx = sajuMonth - 1 // 0-11
  const branchIdx = MONTH_BRANCH_INDEX[monthIdx]
  const base = MONTH_STEM_BASE[yearStemIdx]
  const stemIdx = (base + monthIdx) % 10
  const stem = HEAVENLY_STEMS[stemIdx]
  const branch = EARTHLY_BRANCHES[branchIdx]
  return { stem, branch, stemElement: STEM_ELEMENT[stem], branchElement: BRANCH_ELEMENT[branch] }
}

// ---- 일주 계산 ----
// 기준: 2000-01-07 = 甲子日 (JDN=2451551, index=0)
const JDN_JIAZI = 2451551

function getDayPillar(year: number, month: number, day: number): Pillar {
  const jdn = getJDN(year, month, day)
  const idx = ((jdn - JDN_JIAZI) % 60 + 60) % 60
  const stemIdx = idx % 10
  const branchIdx = idx % 12
  const stem = HEAVENLY_STEMS[stemIdx]
  const branch = EARTHLY_BRANCHES[branchIdx]
  return { stem, branch, stemElement: STEM_ELEMENT[stem], branchElement: BRANCH_ELEMENT[branch] }
}

// ---- 시주 계산 ----
// 시지: 자시=23~1시, 축시=1~3시, ... (2시간 간격)
const HOUR_BRANCHES: EarthlyBranch[] = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해']

function getHourBranchIndex(hour: number): number {
  // 자시: 23:00~00:59 → idx 0
  if (hour === 23) return 0
  return Math.floor((hour + 1) / 2)
}

// 일간(日干)에 따른 자시 천간 기준
const HOUR_STEM_BASE: Record<number, number> = {
  0: 0,  // 갑→갑
  1: 2,  // 을→병
  2: 4,  // 병→무
  3: 6,  // 정→경
  4: 8,  // 무→임
  5: 0,  // 기→갑
  6: 2,  // 경→병
  7: 4,  // 신→무
  8: 6,  // 임→경
  9: 8,  // 계→임
}

function getHourPillar(dayStemIdx: number, hour: number): Pillar {
  const branchIdx = getHourBranchIndex(hour)
  const base = HOUR_STEM_BASE[dayStemIdx]
  const stemIdx = (base + branchIdx) % 10
  const stem = HEAVENLY_STEMS[stemIdx]
  const branch = HOUR_BRANCHES[branchIdx]
  return { stem, branch, stemElement: STEM_ELEMENT[stem], branchElement: BRANCH_ELEMENT[branch] }
}

// ---- 십성 계산 ----

const ELEMENT_GENERATES: Record<Element, Element> = {
  목: '화', 화: '토', 토: '금', 금: '수', 수: '목',
}
const ELEMENT_CONTROLS: Record<Element, Element> = {
  목: '토', 화: '금', 토: '수', 금: '목', 수: '화',
}

function getTenGod(dayMasterIdx: number, targetStemIdx: number): TenGod {
  const dayMasterElement = STEM_ELEMENT[HEAVENLY_STEMS[dayMasterIdx]]
  const targetStem = HEAVENLY_STEMS[targetStemIdx]
  const targetElement = STEM_ELEMENT[targetStem]
  const dayYin = STEM_YIN_YANG[dayMasterIdx]
  const targetYin = STEM_YIN_YANG[targetStemIdx]
  const sameYin = dayYin === targetYin

  if (targetElement === dayMasterElement) {
    return sameYin ? '비견' : '겁재'
  }
  if (ELEMENT_GENERATES[dayMasterElement] === targetElement) {
    return sameYin ? '식신' : '상관'
  }
  if (ELEMENT_CONTROLS[targetElement] === dayMasterElement) {
    return sameYin ? '편재' : '정재'
  }
  if (ELEMENT_CONTROLS[dayMasterElement] === targetElement) {
    return sameYin ? '편관' : '정관'
  }
  // targetElement generates dayMasterElement (인성)
  return sameYin ? '편인' : '정인'
}

// ---- 오행 분포 계산 ----

function calcElementDistribution(pillars: (Pillar | null)[]): Record<Element, number> {
  const dist: Record<Element, number> = { 목: 0, 화: 0, 토: 0, 금: 0, 수: 0 }
  for (const p of pillars) {
    if (!p) continue
    dist[p.stemElement]++
    dist[p.branchElement]++
  }
  return dist
}

// ---- 메인 계산 함수 ----

export function calculateSaju(input: UserInput): SajuChart {
  const { birthYear, birthMonth, birthDay, birthHour } = input

  const yearPillar = getYearPillar(birthYear, birthMonth, birthDay)
  const yearStemIdx = HEAVENLY_STEMS.indexOf(yearPillar.stem)
  const monthPillar = getMonthPillar(yearStemIdx, birthMonth, birthDay, birthYear)
  const dayPillar = getDayPillar(birthYear, birthMonth, birthDay)
  const dayStemIdx = HEAVENLY_STEMS.indexOf(dayPillar.stem)
  const hourPillar = birthHour !== null ? getHourPillar(dayStemIdx, birthHour) : null

  const pillars = [yearPillar, monthPillar, dayPillar, hourPillar]
  const elementDistribution = calcElementDistribution(pillars)

  // 십성 계산 (일간 제외 나머지 천간 기준)
  const tenGods: Record<string, TenGod> = {}
  const positions = [
    { key: '연간', stemIdx: yearStemIdx },
    { key: '월간', stemIdx: HEAVENLY_STEMS.indexOf(monthPillar.stem) },
    { key: '시간', stemIdx: hourPillar ? HEAVENLY_STEMS.indexOf(hourPillar.stem) : -1 },
  ]
  for (const pos of positions) {
    if (pos.stemIdx >= 0) {
      tenGods[pos.key] = getTenGod(dayStemIdx, pos.stemIdx)
    }
  }

  return {
    year: yearPillar,
    month: monthPillar,
    day: dayPillar,
    hour: hourPillar,
    dayMaster: dayPillar.stem,
    dayMasterElement: dayPillar.stemElement,
    elementDistribution,
    tenGods,
  }
}
