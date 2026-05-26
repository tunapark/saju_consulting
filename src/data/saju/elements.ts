import type { Element } from '@/types'
import type { SajuTags } from '@/lib/saju/interpreter'

interface ElementLevelProfile {
  career_meaning: string
  work_behavior: string
  strength_patterns: string[]
  risk_patterns: string[]
  resume_angles: string[]
  career_tags: Partial<SajuTags>
}

export interface ElementProfile {
  element: Element
  dominant: ElementLevelProfile
  weak: {
    career_meaning: string
    work_impact: string
    compensation: string
  }
  question_triggers: string[]
}

export const ELEMENT_DATA: Record<Element, ElementProfile> = {
  목: {
    element: '목',
    dominant: {
      career_meaning: '시작과 성장을 주도하는 에너지. 새로운 것을 기획하고 방향을 개척하는 성향.',
      work_behavior: '현재 없는 것을 만들어내는 과정에서 에너지가 살아난다. 이미 정해진 방식보다 자신이 방향을 만들어가는 역할을 선호한다. 시작 단계에서 강점이 드러나며, 방향이 정해지면 강하게 밀어붙이는 힘이 있다. 반복적이고 정해진 틀 안의 업무보다 새 영역을 개척하는 상황에서 에너지가 극대화된다.',
      strength_patterns: [
        '새로운 프로젝트나 서비스를 처음부터 기획하는 역할',
        '방향이 없는 상황에서 먼저 기준이나 구조를 만드는 역할',
        '장기 목표를 세우고 꾸준히 추진하는 역할',
        '새로운 분야를 개척하거나 진출하는 프로젝트',
      ],
      risk_patterns: [
        '마무리보다 시작에 집중하는 경향',
        '이미 완성된 방식을 그대로 이어받아야 하는 역할에서 답답함',
        '고집이 강해 다른 사람의 방향을 받아들이기 어려운 상황',
      ],
      resume_angles: [
        '새로운 것을 처음 시작하거나 방향을 만든 경험',
        '방향이 없던 상황에서 먼저 기준을 잡은 경험',
        '장기 목표를 향해 포기하지 않고 추진한 경험',
      ],
      career_tags: { innovation: 75, execution: 70, structure: 60, creativity: 65, stability: 45, communication: 55, detail: 42, analysis: 52 },
    },
    weak: {
      career_meaning: '주도적으로 방향을 설정하거나 장기 목표를 유지하는 데 어려움이 있을 수 있음.',
      work_impact: '다른 사람의 방향에 따라가는 것은 편하지만, 스스로 방향을 잡고 꾸준히 밀어붙이는 역할에서 어려움을 느낄 수 있다. 시작하는 것보다 주어진 역할을 잘 완수하는 방식을 선호하는 경향이 있다.',
      compensation: '명확한 외부 목표와 기한이 있는 구조화된 환경이 도움이 된다.',
    },
    question_triggers: [
      '새로운 방향이나 기준을 먼저 만든 경험이 있나요?',
      '처음 시도하는 일에서 방향을 잡고 밀어붙인 경험이 있나요?',
    ],
  },

  화: {
    element: '화',
    dominant: {
      career_meaning: '표현하고 전달하는 에너지. 아이디어를 밖으로 내보내고 사람들에게 영향을 주는 성향.',
      work_behavior: '업무 결과를 다른 사람에게 전달하고 반응을 이끌어내는 역할에서 에너지가 살아난다. 콘텐츠, 발표, 소통이 포함된 업무에서 강점이 드러나며, 사람들이 반응할 때 동기가 높아진다. 단순히 결과물을 만드는 것보다 그것이 사람들에게 어떻게 전달되는지를 중요하게 여긴다. 성과가 빠르게 확인되는 환경에서 몰입도가 높아진다.',
      strength_patterns: [
        '발표, 소통, 설득이 포함된 업무',
        '콘텐츠나 메시지를 만들고 전달하는 역할',
        '팀 에너지와 분위기를 끌어올리는 역할',
        '브랜드, 마케팅, 대외 커뮤니케이션 관련 업무',
      ],
      risk_patterns: [
        '장기적인 집중 작업에서 지속성 약함',
        '화가 과다하면 감정 과열, 번아웃, 조급한 판단이 생길 수 있음',
        '반응이 없는 환경에서 동기 저하',
      ],
      resume_angles: [
        '무언가를 다른 사람에게 더 잘 전달하려고 방식을 바꾼 경험',
        '사람들의 반응을 이끌어낸 경험',
        '발표나 소통 방식을 개선해서 결과가 달라진 경험',
      ],
      career_tags: { creativity: 78, communication: 82, execution: 62, innovation: 65, analysis: 42, stability: 38, structure: 48, detail: 38 },
    },
    weak: {
      career_meaning: '아이디어나 성과를 외부에 표현하고 소통하는 데 어려움을 느낄 수 있음.',
      work_impact: '결과물은 있지만 그것을 다른 사람에게 효과적으로 전달하는 데 에너지가 더 필요하다. 발표나 프레젠테이션 상황에서 자신감이 낮게 표현될 수 있다.',
      compensation: '전달 방식을 미리 준비하거나 시각화 도구를 활용하면 보완이 된다. 주목받는 역할보다 깊이 있는 실무·연구직이 더 잘 맞을 수 있다.',
    },
    question_triggers: [
      '발표나 소통 방식을 바꿔서 사람들의 반응이 달라진 경험이 있나요?',
      '내가 전달한 것이 사람들에게 영향을 준 경험이 있나요?',
    ],
  },

  토: {
    element: '토',
    dominant: {
      career_meaning: '안정시키고 유지하는 에너지. 중심을 잡고 책임지는 성향.',
      work_behavior: '조직이나 팀이 흔들릴 때 중심이 되어주는 역할을 자연스럽게 맡는다. 빠른 변화보다 안정적인 운영을 선호하며, 책임감이 강하고 약속을 지키는 신뢰를 쌓는다. 큰 판을 안정적으로 유지하면서 여러 이해관계를 중립적으로 조율하는 방식으로 일한다. 오랜 기간 신뢰를 쌓아가며 결과를 만드는 것을 선호한다.',
      strength_patterns: [
        '팀이나 조직의 안정적 운영을 책임지는 역할',
        '장기적인 신뢰 기반 관계가 중요한 업무',
        '여러 이해관계를 중립적으로 조율하는 역할',
        '복잡한 상황에서 중심을 잡아주는 역할',
      ],
      risk_patterns: [
        '변화와 혁신에 소극적인 경향',
        '토가 과다하면 변화에 둔감해지고 새로운 도전에 저항감이 생길 수 있음',
        '빠른 피벗이나 전략 전환이 어려움',
      ],
      resume_angles: [
        '팀이나 프로젝트가 안정적으로 운영되도록 중심을 잡은 경험',
        '책임지고 끝까지 완수한 경험',
        '신뢰를 바탕으로 장기적 결과를 만든 경험',
      ],
      career_tags: { stability: 85, structure: 68, detail: 60, communication: 55, analysis: 52, execution: 58, creativity: 38, innovation: 35 },
    },
    weak: {
      career_meaning: '장기간 안정적인 운영이나 중심 역할을 유지하는 데 어려움을 느낄 수 있음.',
      work_impact: '빠른 실행이나 변화에는 강하지만 오래 지속되는 안정성 유지가 도전이 될 수 있다. 책임감이 약하거나 금전·시간 관리에서 흔들림이 생기기 쉽다.',
      compensation: '명확한 마감과 체크포인트를 설정하면 도움이 된다. 체계가 명확한 조직 환경에서 일하는 것이 안정성 보완에 효과적이다.',
    },
    question_triggers: [
      '팀이 흔들릴 때 중심을 잡아준 경험이 있나요?',
      '오래 책임지고 완수해야 했던 역할이 있나요?',
    ],
  },

  금: {
    element: '금',
    dominant: {
      career_meaning: '기준을 세우고 정제하는 에너지. 분명하고 명확하게 만드는 성향.',
      work_behavior: '모호한 것을 명확하게 만드는 역할에서 강점이 드러난다. 품질 기준, 프로세스 수립, 의사결정 등 기준을 만들어야 하는 업무에서 두드러진다. 정확성과 완성도를 타협하지 않으며, 감정보다 논리와 원칙을 우선시한다. 기준에 맞지 않는 것에는 단호하게 반응하며, 정확한 판단이 필요한 순간에 강점이 살아난다.',
      strength_patterns: [
        '기준 설정과 품질 관리가 핵심인 업무',
        '논리적 분석과 결단이 필요한 의사결정 상황',
        '프로세스나 구조를 명확하게 정리해야 하는 역할',
        '정확성과 원칙이 중요한 환경',
      ],
      risk_patterns: [
        '금이 과다하면 냉정하고 완벽주의적으로 보여 관계가 어려워질 수 있음',
        '유연성이 약해 예외 상황 처리가 어려움',
        '기준에 대한 고집으로 협력이 힘들어지는 상황',
      ],
      resume_angles: [
        '품질 기준이나 프로세스를 만들거나 개선한 경험',
        '복잡한 것을 명확하게 정리한 경험',
        '원칙에 기반해 어려운 결정을 내린 경험',
      ],
      career_tags: { structure: 85, detail: 80, analysis: 72, execution: 65, stability: 60, innovation: 50, communication: 40, creativity: 40 },
    },
    weak: {
      career_meaning: '기준을 세우거나 결단하는 데 시간이 걸릴 수 있음.',
      work_impact: '의사결정이나 기준 설정이 다른 사람보다 어렵게 느껴질 수 있다. 원칙을 지키는 것이 어렵거나 우유부단하게 보이는 상황이 생길 수 있다.',
      compensation: '외부에서 명확한 기준을 제시해주는 환경에서 일하면 도움이 된다. 원칙과 규칙이 명확한 조직에서 결단력 부족이 보완된다.',
    },
    question_triggers: [
      '기준이나 프로세스를 만들어서 팀에 도움이 된 경험이 있나요?',
      '원칙에 기반해서 결정을 내린 경험이 있나요?',
    ],
  },

  수: {
    element: '수',
    dominant: {
      career_meaning: '탐구하고 감지하는 에너지. 전략적으로 사고하고 보이지 않는 것을 읽는 성향.',
      work_behavior: '표면 아래를 탐색하는 방식으로 일한다. 데이터, 트렌드, 패턴을 읽고 전략적 방향을 잡는 능력이 있다. 충분히 이해하고 난 후에 움직이는 성향이 있어 분석의 깊이가 깊다. 넓은 인적 네트워크를 유연하게 활용하며, 변화하는 환경에 빠르게 적응하는 통찰력이 있다.',
      strength_patterns: [
        '데이터 분석과 인사이트 도출이 필요한 업무',
        '보이지 않는 패턴이나 흐름을 읽는 역할',
        '전략 수립과 방향 설정이 필요한 업무',
        '리서치와 탐구가 핵심인 역할',
      ],
      risk_patterns: [
        '수가 과다하면 방향이 분산되어 하나에 집중하기 어려움',
        '분석 과잉으로 실행이 늦어지는 경향',
        '명확한 경계와 원칙이 필요한 상황에서 흔들릴 수 있음',
      ],
      resume_angles: [
        '데이터나 정보를 분석해 방향을 제시한 경험',
        '남들이 놓친 패턴이나 기회를 발견한 경험',
        '전략적 사고로 방향을 잡은 경험',
      ],
      career_tags: { analysis: 88, detail: 72, innovation: 68, structure: 60, creativity: 62, stability: 52, communication: 48, execution: 40 },
    },
    weak: {
      career_meaning: '전략적 사고나 데이터 기반 판단이 다른 성향보다 어렵게 느껴질 수 있음.',
      work_impact: '직관과 관계 기반의 판단을 더 선호하며, 데이터보다 경험에 의존하는 편이다. 유연한 대처 능력이 부족하거나 하나의 방식을 고수하는 경향이 나타날 수 있다.',
      compensation: '데이터 분석 툴이나 명확한 분석 프레임워크를 활용하면 보완이 가능하다. 정기적으로 다양한 정보를 수집하는 습관이 도움이 된다.',
    },
    question_triggers: [
      '데이터나 리서치를 통해 방향이 달라진 경험이 있나요?',
      '남들이 놓친 패턴이나 문제를 발견한 경험이 있나요?',
    ],
  },
}
