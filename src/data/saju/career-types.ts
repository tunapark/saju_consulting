import type { CareerTypeCode } from '@/types'
import type { SajuTags } from '@/lib/saju/interpreter'

interface CareerType {
  code: CareerTypeCode
  name: string
  emoji: string
  oneLiner: string
  description: string
  tagWeights: Partial<SajuTags>
  coreStrengths: string[]
  coreWeaknesses: string[]
  fitEnvironments: string[]
  unfitEnvironments: string[]
  recommendedJobs: string[]
  resumeNarrativeTemplate: string
  interviewKeywords: string[]
}

export const CAREER_TYPES: CareerType[] = [
  {
    code: 'CT01',
    name: '전략 설계형',
    emoji: '🗺️',
    oneLiner: '복잡한 상황을 구조화하고 판을 짜는 타입',
    description: '흩어진 정보와 문제를 하나의 구조로 정리하는 데 강점이 있습니다. 방향이 불분명한 상황에서 먼저 그림을 그리고, 실행 가능한 계획으로 만드는 역할을 자연스럽게 맡습니다.',
    tagWeights: { structure: 2.0, analysis: 1.5, execution: 1.0, innovation: 1.0, detail: 0.8, creativity: 0.8, communication: 0.7, stability: 0.7 },
    coreStrengths: ['문제 구조화', '우선순위 설정', '계획 수립', '논리적 사고'],
    coreWeaknesses: ['세부 실행 관리 약함', '감성적 소통 어려움', '완성 이전에 다음 구조 설계로 넘어가는 경향'],
    fitEnvironments: ['목표와 방향이 불분명한 조직', '전략적 판단이 필요한 역할', '복잡한 문제를 다루는 환경'],
    unfitEnvironments: ['반복 처리만 요구되는 업무', '감성적 설득이 핵심인 역할'],
    recommendedJobs: ['전략기획', '서비스기획', 'PM', '컨설팅', '사업기획'],
    resumeNarrativeTemplate: '저는 복잡한 상황을 구조화하고, 흩어진 과제를 실행 가능한 계획으로 만드는 사람입니다.',
    interviewKeywords: ['문제 구조화', '우선순위', '전략 수립', '실행 계획'],
  },
  {
    code: 'CT02',
    name: '감각 기획형',
    emoji: '✨',
    oneLiner: '트렌드를 읽고 메시지로 변환하는 타입',
    description: '사람들이 어디에 반응하는지 빠르게 감지하고, 그것을 콘텐츠나 기획으로 만드는 데 강점이 있습니다. 감각과 분석을 동시에 활용해 설득력 있는 결과물을 만들어냅니다.',
    tagWeights: { creativity: 2.0, communication: 1.5, innovation: 1.0, detail: 1.0, analysis: 0.8, execution: 0.8, structure: 0.7, stability: 0.5 },
    coreStrengths: ['트렌드 감지', '콘셉트화', '메시지 기획', '소비자 반응 파악'],
    coreWeaknesses: ['성과 수치화 약함', '장기 지속보다 새로운 것에 집중', '체계적 관리 어려움'],
    fitEnvironments: ['브랜드·콘텐츠·마케팅 업무', '새로운 기획이 필요한 환경', '소비자와 가까운 역할'],
    unfitEnvironments: ['반복 운영 위주의 업무', '감각보다 수치만 강조되는 환경'],
    recommendedJobs: ['브랜드마케팅', '콘텐츠마케팅', 'MD', '서비스기획', 'UX기획'],
    resumeNarrativeTemplate: '저는 사람들의 반응을 관찰하고, 그 안에서 메시지의 방향을 찾아내는 기획자입니다.',
    interviewKeywords: ['트렌드 해석', '콘텐츠 기획', '소비자 감각', '메시지 구조화'],
  },
  {
    code: 'CT03',
    name: '실행 돌파형',
    emoji: '⚡',
    oneLiner: '빠르게 움직이고 결과를 만들어내는 타입',
    description: '불완전한 조건에서도 먼저 시작하고, 중간에 수정하면서 끝까지 끌고 가는 추진력이 강점입니다. 압박 상황에서 오히려 에너지가 올라가는 타입입니다.',
    tagWeights: { execution: 2.0, innovation: 1.2, communication: 1.0, creativity: 0.8, structure: 0.8, analysis: 0.7, stability: 0.7, detail: 0.6 },
    coreStrengths: ['추진력', '빠른 실행', '압박 대응', '목표 달성'],
    coreWeaknesses: ['충분한 검토 없이 실행', '완성도보다 속도 우선', '지속적 관리 어려움'],
    fitEnvironments: ['결과와 속도가 중요한 환경', '도전적인 목표가 있는 조직', '실행력이 중요한 역할'],
    unfitEnvironments: ['완벽한 준비를 요구하는 환경', '느리고 신중한 의사결정 조직'],
    recommendedJobs: ['영업', '퍼포먼스마케팅', '이커머스운영', '사업개발', '프로젝트매니저'],
    resumeNarrativeTemplate: '저는 불완전한 조건에서도 먼저 시작하고, 실행하면서 개선하는 사람입니다.',
    interviewKeywords: ['추진력', '빠른 실행', '목표 달성', '변화 대응'],
  },
  {
    code: 'CT04',
    name: '안정 운영형',
    emoji: '⚙️',
    oneLiner: '시스템을 유지하고 실수를 줄이는 데 강한 타입',
    description: '복잡한 운영을 안정적으로 유지하고, 실수 없이 정확하게 처리하는 역할에서 강점이 드러납니다. 신뢰할 수 있는 베이스를 만드는 사람입니다.',
    tagWeights: { stability: 2.0, structure: 1.5, detail: 1.2, analysis: 0.8, execution: 0.8, communication: 0.7, creativity: 0.5, innovation: 0.5 },
    coreStrengths: ['운영 안정성', '정확성', '프로세스 관리', '신뢰성'],
    coreWeaknesses: ['변화 대응 느림', '새로운 시도에 소극적', '창의적 발상 약함'],
    fitEnvironments: ['명확한 프로세스가 있는 환경', '정확성이 중요한 업무', '안정적인 운영이 핵심인 역할'],
    unfitEnvironments: ['빠른 변화와 실험이 많은 환경', '모호한 기준으로 일하는 조직'],
    recommendedJobs: ['HR운영', '재무/회계', '이커머스운영', 'CS기획', '공급망관리'],
    resumeNarrativeTemplate: '저는 복잡한 운영을 정확하고 안정적으로 유지하며, 팀이 안심하고 실행할 수 있는 기반을 만드는 사람입니다.',
    interviewKeywords: ['안정성', '정확성', '운영 관리', '프로세스'],
  },
  {
    code: 'CT05',
    name: '분석 축적형',
    emoji: '🔍',
    oneLiner: '데이터를 모으고 깊게 파고드는 타입',
    description: '남들이 그냥 넘기는 문제를 오래 관찰하고, 데이터를 쌓아 깊은 인사이트를 만드는 데 강점이 있습니다. 표면이 아니라 원인을 찾는 사람입니다.',
    tagWeights: { analysis: 2.0, detail: 1.5, structure: 1.0, innovation: 0.8, stability: 0.8, creativity: 0.7, execution: 0.7, communication: 0.6 },
    coreStrengths: ['데이터 분석', '관찰력', '깊이 있는 리서치', '원인 파악'],
    coreWeaknesses: ['실행 개시 느림', '결과 도출에 과도한 시간 투자', '자기 표현 약함'],
    fitEnvironments: ['데이터 기반 의사결정 환경', '깊이 있는 분석이 가능한 조직', '리서치가 중요한 역할'],
    unfitEnvironments: ['빠른 판단이 요구되는 환경', '직관과 감각이 우선인 업무'],
    recommendedJobs: ['데이터분석', '시장조사', '서비스기획', '전략기획', 'UX리서처'],
    resumeNarrativeTemplate: '저는 문제의 표면보다 원인을 찾고, 데이터로 뒷받침된 인사이트를 만드는 사람입니다.',
    interviewKeywords: ['데이터 분석', '원인 파악', '리서치', '인사이트 도출'],
  },
  {
    code: 'CT06',
    name: '관계 확장형',
    emoji: '🤝',
    oneLiner: '사람과 기회를 연결하는 타입',
    description: '관계를 만들고 유지하는 데 에너지를 쏟으며, 사람을 통해 기회를 발견하고 실현하는 역할에서 강점이 드러납니다. 설득과 협력이 자연스러운 타입입니다.',
    tagWeights: { communication: 2.0, innovation: 1.0, execution: 1.0, creativity: 0.8, analysis: 0.7, structure: 0.7, stability: 0.7, detail: 0.6 },
    coreStrengths: ['설득력', '네트워킹', '협력 관계 구축', '기회 발굴'],
    coreWeaknesses: ['혼자 깊이 파고드는 작업 약함', '데이터보다 관계에 의존', '일관성 유지 어려움'],
    fitEnvironments: ['대외 활동이 많은 역할', '협력이 중요한 환경', '관계 기반 비즈니스'],
    unfitEnvironments: ['고독한 분석 위주의 업무', '경쟁이 과도한 환경'],
    recommendedJobs: ['영업', '파트너십', '인사', 'PR', 'B2B마케팅'],
    resumeNarrativeTemplate: '저는 사람 사이의 접점을 찾고, 협력을 통해 기회를 실현하는 사람입니다.',
    interviewKeywords: ['협력', '네트워킹', '관계 구축', '설득력'],
  },
  {
    code: 'CT07',
    name: '개선 혁신형',
    emoji: '🔄',
    oneLiner: '새로운 방식을 시도하고 개선하는 데 강한 타입',
    description: '"더 나은 방법이 있을 것"이라는 사고로 기존 방식을 의심하고 개선안을 만드는 데 강점이 있습니다. 현상 유지보다 변화를 만드는 역할에서 에너지가 올라갑니다.',
    tagWeights: { innovation: 2.0, creativity: 1.5, analysis: 1.0, execution: 1.0, structure: 0.7, communication: 0.7, stability: 0.5, detail: 0.7 },
    coreStrengths: ['문제제기', '개선 설계', '실험 정신', '최적화'],
    coreWeaknesses: ['현상 유지 업무에서 동기 저하', '개선 과정에서 마찰 발생', '완료보다 개선에 집중'],
    fitEnvironments: ['기존 방식을 개선할 수 있는 환경', '실험과 시도가 허용되는 조직', '변화가 필요한 단계의 서비스'],
    unfitEnvironments: ['변화 없이 운영만 하는 환경', '현상 유지가 핵심인 역할'],
    recommendedJobs: ['서비스기획', 'PM', '그로스해킹', '프로세스개선', '데이터분석'],
    resumeNarrativeTemplate: '저는 "지금보다 더 잘할 수 있다"는 질문에서 시작해 더 나은 방식을 만드는 사람입니다.',
    interviewKeywords: ['개선', '실험', '혁신', '최적화'],
  },
  {
    code: 'CT08',
    name: '완성도 장인형',
    emoji: '💎',
    oneLiner: '품질과 디테일로 차이를 만드는 타입',
    description: '결과물의 완성도에 대한 기준이 높으며, 놓치기 쉬운 디테일까지 챙기는 능력이 강점입니다. 감각적 판단과 정교한 작업이 결합되는 분야에서 빛납니다.',
    tagWeights: { detail: 2.0, creativity: 1.3, structure: 1.0, stability: 1.0, analysis: 0.8, execution: 0.7, innovation: 0.7, communication: 0.6 },
    coreStrengths: ['완성도', '디테일 관리', '품질 기준', '정교한 실행'],
    coreWeaknesses: ['완벽주의로 인한 속도 저하', '넓게 보기 어려움', '기준에 대한 고집'],
    fitEnvironments: ['품질이 핵심인 업무', '정교함이 요구되는 결과물', '높은 기준을 요구하는 조직'],
    unfitEnvironments: ['빠른 속도와 대충 완성이 우선인 환경', '기준보다 속도가 중요한 역할'],
    recommendedJobs: ['UX/UI디자인', '콘텐츠편집', '브랜드디자인', '품질관리', '프로덕트디자인'],
    resumeNarrativeTemplate: '저는 디테일이 결과의 차이를 만든다고 믿으며, 놓치기 쉬운 부분까지 챙기는 완성도로 기여하는 사람입니다.',
    interviewKeywords: ['완성도', '디테일', '품질 기준', '정교한 실행'],
  },
]

export const CAREER_TYPE_MAP = Object.fromEntries(
  CAREER_TYPES.map(ct => [ct.code, ct])
) as Record<CareerTypeCode, CareerType>
