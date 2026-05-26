import type { TenGod, Element } from '@/types'
import type { SajuTags } from '@/lib/saju/interpreter'

export interface CombinationCondition {
  ten_gods?: TenGod[]
  dominant_elements?: Element[]
  weak_elements?: Element[]
  absent_ten_gods?: TenGod[]
  description: string
}

export interface CombinationRule {
  id: string
  condition: CombinationCondition
  interpretation_summary: string
  career_tags: Partial<SajuTags>
  work_style_insight: string
  strength_expression: string
  risk_expression: string
  resume_angle: string
  recommended_questions: string[]
  weight: number
}

export const COMBINATION_RULES: CombinationRule[] = [
  {
    id: 'sangkwan_fire',
    condition: {
      ten_gods: ['상관'],
      dominant_elements: ['화'],
      description: '상관 + 화 기운 강함',
    },
    interpretation_summary: '개선 본능과 표현 충동이 결합된 에너지. 더 잘 전달해야겠다, 더 좋게 만들어야겠다는 욕구가 자연스럽게 행동으로 나온다.',
    career_tags: { creativity: 85, innovation: 82, communication: 80, execution: 65, analysis: 58, structure: 42, stability: 33, detail: 52 },
    work_style_insight: '발표 자료, 콘텐츠, 소통 방식을 끊임없이 개선하려는 에너지가 있다. 남들이 당연하게 넘기는 전달 방식에 문제를 제기하고 더 나은 버전을 만들어내는 역할을 자연스럽게 한다. 아이디어를 계속 수정하고 더 나은 방식을 찾으며, 결과물이 완성되어도 더 개선할 수 있다는 생각을 멈추기 어렵다.',
    strength_expression: '전달 방식 개선, 콘텐츠 재구성, 사람들의 반응을 이끌어내는 표현력',
    risk_expression: '완성을 미루고 계속 개선하는 경향, 기존 방식에 대한 잦은 문제 제기로 마찰',
    resume_angle: '전달 방식이나 표현을 바꿔서 더 나은 반응을 이끌어낸 경험',
    recommended_questions: [
      '최근에 누군가에게 무언가를 더 잘 전달하려고 방식을 바꿔본 적이 있나요?',
      '"이렇게 하면 사람들이 더 잘 받아들이겠다"는 생각으로 소개 방식, 문구, 자료 구성을 바꾼 경험이 있나요?',
    ],
    weight: 3,
  },

  {
    id: 'sikshin_earth',
    condition: {
      ten_gods: ['식신'],
      dominant_elements: ['토'],
      description: '식신 + 토 기운 강함',
    },
    interpretation_summary: '꾸준히 만들어내는 생산성 에너지. 화려한 아이디어보다 실제로 만들어지는 결과물에서 만족을 얻으며, 안정적이고 지속 가능한 방식을 선호한다.',
    career_tags: { stability: 80, execution: 72, creativity: 68, detail: 65, structure: 60, communication: 55, analysis: 52, innovation: 48 },
    work_style_insight: '매일 무언가를 만들고 축적하는 방식으로 일한다. 프로젝트가 끝나도 흔적이 남는 결과물을 지향하며, 급하게 만들고 빠르게 버리는 방식보다 쌓이는 방식을 선호한다.',
    strength_expression: '꾸준한 결과물 생산, 지속 가능한 시스템 구축, 교육·멘토링 역할',
    risk_expression: '새로운 시도보다 안정적인 방식을 고수하는 경향, 변화에 소극적',
    resume_angle: '꾸준히 결과물을 만들어낸 경험, 시스템을 만들어 지속 가능하게 한 경험',
    recommended_questions: [
      '꾸준히 무언가를 만들거나 기록해온 경험이 있나요?',
      '한 번 하고 끝나는 게 아니라 반복해서 개선하거나 쌓아온 작업이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'pinin_water',
    condition: {
      ten_gods: ['편인'],
      dominant_elements: ['수'],
      description: '편인 + 수 기운 강함',
    },
    interpretation_summary: '비정형 지식과 깊은 탐구력의 조합. 주류 관점이 아닌 독창적인 방식으로 문제를 이해하며, 남들이 보지 못한 인사이트를 만들어낸다.',
    career_tags: { analysis: 88, innovation: 80, creativity: 78, detail: 65, structure: 55, communication: 45, execution: 40, stability: 38 },
    work_style_insight: '광범위한 자료를 수집하고, 비정형적인 방식으로 연결해 독특한 결론을 도출한다. 리서치 결과가 독창적이며, 남들이 당연하게 여기는 전제를 의심하는 것에서 출발한다.',
    strength_expression: '독창적인 리서치, 비정형 인사이트 도출, 예상치 못한 연결',
    risk_expression: '실행으로 이어지기 어려운 아이디어, 지나치게 깊은 탐구로 방향 분산',
    resume_angle: '독특한 관점에서 분석하거나 연구한 경험, 남들이 생각하지 못한 방식으로 접근한 경험',
    recommended_questions: [
      '남들이 당연하게 여기는 것에 의문을 품고 다르게 접근한 경험이 있나요?',
      '다양한 분야의 지식을 연결해서 새로운 아이디어를 만든 경험이 있나요?',
    ],
    weight: 3,
  },

  {
    id: 'jeonggwan_metal',
    condition: {
      ten_gods: ['정관'],
      dominant_elements: ['금'],
      description: '정관 + 금 기운 강함',
    },
    interpretation_summary: '원칙과 기준이 이중으로 강화된 상태. 책임감과 원칙 준수가 강하며, 높은 품질 기준을 지키는 전문가 이미지를 형성한다.',
    career_tags: { stability: 82, structure: 85, detail: 80, analysis: 72, execution: 65, communication: 55, creativity: 38, innovation: 38 },
    work_style_insight: '기준을 명확히 세우고 그것을 책임감 있게 지킨다. 어떻게 했느냐(과정)와 얼마나 제대로 했느냐(품질)를 모두 중요하게 여긴다. 기준이 없는 환경에서는 먼저 기준을 만들려 한다.',
    strength_expression: '기준 기반 신뢰 형성, 품질 관리, 책임감 있는 실행',
    risk_expression: '유연성 부족, 기준에서 벗어나는 상황에서 강한 불편함',
    resume_angle: '기준을 지키며 신뢰를 쌓은 경험, 품질 기준을 높인 경험',
    recommended_questions: [
      '기준이나 원칙을 지키는 것이 중요했던 상황이 있나요?',
      '결과물의 품질을 높이기 위해 추가로 노력한 경험이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'gekjae_wood_fire',
    condition: {
      ten_gods: ['겁재'],
      dominant_elements: ['목'],
      description: '겁재 + 목/화 기운 강함',
    },
    interpretation_summary: '경쟁적 추진력과 표현 에너지가 결합. 목표를 위해 사람들을 끌어모으고, 이를 설득력 있게 전달하는 능력이 강하다.',
    career_tags: { execution: 82, communication: 75, innovation: 70, creativity: 68, stability: 38, analysis: 48, structure: 52, detail: 40 },
    work_style_insight: '사람들을 자신의 방향으로 끌어당기는 설득력과 추진력이 있다. 경쟁에서 이기기 위해 자원을 동원하고 에너지를 집중하며, 어려운 목표일수록 더 강하게 밀어붙인다.',
    strength_expression: '목표 달성을 위한 팀 동원, 설득력 있는 전달, 경쟁 상황에서의 성과',
    risk_expression: '팀 소진, 과도한 경쟁 분위기 조성, 결과 중심으로 과정 무시',
    resume_angle: '어려운 목표를 달성하기 위해 팀이나 자원을 모은 경험',
    recommended_questions: [
      '목표를 달성하기 위해 사람들을 설득하거나 동원한 경험이 있나요?',
      '경쟁이 치열한 상황에서 끝까지 밀어붙인 경험이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'strong_inseong_weak_siksang',
    condition: {
      ten_gods: ['정인', '편인'],
      absent_ten_gods: ['식신', '상관'],
      description: '인성 강함 + 식상 약함',
    },
    interpretation_summary: '지식 흡수는 강하지만 표현 출력이 약한 패턴. 많이 알고 있지만 그것을 밖으로 내놓는 것이 어려운 상태.',
    career_tags: { analysis: 80, detail: 75, structure: 70, stability: 65, creativity: 45, communication: 40, execution: 42, innovation: 45 },
    work_style_insight: '배우고 이해하는 데는 탁월하지만, 그것을 다른 사람에게 전달하는 단계에서 병목이 생긴다. 리서치와 분석에는 강하지만 발표나 글쓰기로 표현하는 데 에너지가 더 필요하다.',
    strength_expression: '깊이 있는 학습과 분석, 정확한 이해를 바탕으로 한 실행',
    risk_expression: '성과 표현과 자기 PR 어려움, 아이디어를 밖으로 꺼내는 것이 어려움',
    resume_angle: '배운 것을 실제로 적용한 경험, 깊이 이해한 내용을 다른 사람과 나눈 경험',
    recommended_questions: [
      '배운 것을 실제로 적용해서 결과를 만든 경험이 있나요?',
      '복잡한 내용을 이해하기 쉽게 정리하거나 설명한 경험이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'strong_siksang_weak_gwanseong',
    condition: {
      ten_gods: ['식신', '상관'],
      absent_ten_gods: ['편관', '정관'],
      description: '식상 강함 + 관성 약함',
    },
    interpretation_summary: '창의적 생산성은 높지만 구조와 기준에 대한 감이 약한 패턴. 자유롭게 만들고 개선하는 것은 잘 하지만, 조직의 기준과 규칙을 따르는 데 불편함을 느끼는 경향이 있다.',
    career_tags: { creativity: 80, innovation: 78, execution: 65, communication: 62, structure: 38, stability: 33, detail: 50, analysis: 55 },
    work_style_insight: '자율성이 허용될 때 최고의 결과를 내지만, 과도한 규칙이나 권위에서 마찰이 생기기 쉽다. 기존 방식을 당연하게 받아들이지 않고 자신만의 방식을 찾으려 한다.',
    strength_expression: '자유로운 창의적 생산, 개선과 혁신, 독창적인 결과물',
    risk_expression: '조직 구조 내 마찰, 기준 준수 어려움, 규칙적 루틴에서 동기 저하',
    resume_angle: '자율적인 환경에서 창의적으로 결과를 낸 경험',
    recommended_questions: [
      '스스로 방식을 정하고 자유롭게 실행해서 좋은 결과를 낸 경험이 있나요?',
      '기존 방식이 마음에 들지 않아 직접 다른 방법을 시도한 경험이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'strong_jaeseong_weak_gwanseong',
    condition: {
      ten_gods: ['편재', '정재'],
      absent_ten_gods: ['편관', '정관'],
      description: '재성 강함 + 관성 약함',
    },
    interpretation_summary: '실용적 감각은 뛰어나지만 조직 원칙에 얽매이기 싫어하는 패턴. 기회를 발견하고 실행하는 데는 탁월하지만 체계적인 구조 안에서 일하는 것을 답답하게 느끼는 경향이 있다.',
    career_tags: { execution: 78, innovation: 70, creativity: 65, communication: 65, analysis: 55, structure: 40, stability: 40, detail: 42 },
    work_style_insight: '비즈니스 감각과 실행력이 강하지만, 정해진 프로세스나 관료적 환경에서 에너지가 떨어진다. 스스로 판단하고 움직이는 자율적 환경에서 강점이 드러난다.',
    strength_expression: '기회 포착, 실용적 실행, 비즈니스 감각',
    risk_expression: '조직 내 규칙과의 마찰, 체계적 구조에서의 답답함',
    resume_angle: '비즈니스 감각으로 기회를 찾고 실행한 경험',
    recommended_questions: [
      '비즈니스 감각으로 기회를 먼저 발견하고 실행한 경험이 있나요?',
      '정해진 방식보다 자신만의 방법으로 더 나은 결과를 낸 경험이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'sikshin_sangkwan_fire',
    condition: {
      ten_gods: ['식신', '상관'],
      dominant_elements: ['화'],
      description: '식상 + 화 기운 강함 (표현/창작 에너지 복합)',
    },
    interpretation_summary: '아이디어를 만들고 표현하는 에너지가 강하게 결합된 상태. 콘텐츠, 디자인, 마케팅, 기획처럼 창의적 표현이 결과물이 되는 분야에서 두드러진다.',
    career_tags: { creativity: 88, communication: 82, innovation: 78, execution: 65, analysis: 50, structure: 42, stability: 33, detail: 52 },
    work_style_insight: '생각을 구체적인 형태로 만들고, 그것을 사람들에게 효과적으로 전달하는 사이클 전체에서 에너지가 살아난다. 단순히 아이디어를 가지는 것에 그치지 않고 실제 결과물로 만들어야 만족한다.',
    strength_expression: '창의적 결과물 생산, 콘텐츠 제작과 전달, 아이디어의 형태화',
    risk_expression: '완성보다 계속 개선하려는 경향, 운영·관리보다 창작에 집중',
    resume_angle: '창의적 결과물을 만들고 사람들의 반응을 이끌어낸 경험',
    recommended_questions: [
      '아이디어를 실제 형태로 만들고 그것이 반응을 얻은 경험이 있나요?',
      '콘텐츠, 자료, 발표 등을 만들어서 사람들의 반응이 달라진 경험이 있나요?',
    ],
    weight: 3,
  },

  {
    id: 'analysis_research',
    condition: {
      ten_gods: ['편인', '정인'],
      dominant_elements: ['수', '금'],
      description: '인성 + 수/금 기운 강함 (분석·탐구 복합)',
    },
    interpretation_summary: '깊은 탐구력과 분석적 정밀함이 결합된 상태. 남들이 놓치는 패턴을 발견하고 그것을 구조화하는 능력이 강하다.',
    career_tags: { analysis: 90, detail: 82, structure: 75, innovation: 68, creativity: 62, stability: 60, communication: 45, execution: 40 },
    work_style_insight: '정보를 깊이 수집하고, 구조적으로 분석한 후 패턴을 찾아낸다. 리서치와 분석의 깊이가 남달라서 남들이 당연하게 넘어가는 것에서 중요한 인사이트를 발견한다.',
    strength_expression: '깊이 있는 리서치와 분석, 보이지 않는 패턴 발견, 구조적 인사이트 도출',
    risk_expression: '실행보다 분석에 집중하는 경향, 결과물 전달보다 연구 과정에 몰입',
    resume_angle: '깊이 있는 분석이나 리서치를 통해 인사이트를 도출한 경험',
    recommended_questions: [
      '데이터나 정보를 깊이 분석해서 남들이 놓친 것을 발견한 경험이 있나요?',
      '리서치를 통해 방향이나 결론이 달라진 경험이 있나요?',
    ],
    weight: 2,
  },

  {
    id: 'execution_drive',
    condition: {
      ten_gods: ['편관', '겁재'],
      description: '편관 + 겁재 (실행·돌파 에너지 복합)',
    },
    interpretation_summary: '압박 속에서도 밀어붙이는 강한 실행 에너지. 어려운 조건에서 오히려 에너지가 올라가며, 결과를 만들기 위해 자원을 동원하는 능력이 강하다.',
    career_tags: { execution: 90, innovation: 70, structure: 65, communication: 58, stability: 45, analysis: 55, creativity: 52, detail: 45 },
    work_style_insight: '어려울수록 더 강해지는 패턴. 목표가 클수록, 장애물이 많을수록 에너지가 올라간다. 팀을 이끌어 결과를 만드는 역할에서 두드러지며, 포기보다는 돌파를 선택한다.',
    strength_expression: '어려운 조건에서의 성과 창출, 자원 동원과 팀 추진, 압박 상황 돌파',
    risk_expression: '팀 소진, 지나친 압박으로 관계 마찰',
    resume_angle: '어려운 조건에서 자원을 동원해 성과를 낸 경험',
    recommended_questions: [
      '어렵거나 불리한 조건에서 끝까지 밀어붙여 성과를 낸 경험이 있나요?',
      '포기하고 싶은 상황에서 팀과 함께 돌파한 경험이 있나요?',
    ],
    weight: 2,
  },
]
