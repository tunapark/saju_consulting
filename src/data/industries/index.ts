export interface IndustryData {
  code: string
  name: string
  description: string
  talentKeywords: string[]
  resumeStrategy: string
  cautionPhrases: string[]
}

export const INDUSTRIES: IndustryData[] = [
  {
    code: 'it',
    name: 'IT/테크',
    description: '빠른 실험과 데이터 기반 의사결정이 중심인 산업',
    talentKeywords: ['문제정의', '실험', '데이터 기반', '사용자 경험', '빠른 실행'],
    resumeStrategy: '기술 자체보다 "어떤 문제를 왜 해결했는지"를 중심으로 쓰세요. 성과를 지표로 설명하고, 팀 협업에서 내 역할을 구체적으로 서술하는 게 좋습니다.',
    cautionPhrases: ['단순히 개발을 좋아해서', '코딩을 잘 해서', '최신 기술을 배우고 싶어서'],
  },
  {
    code: 'beauty',
    name: '뷰티',
    description: '브랜드 경험과 소비자 감성이 중요한 산업',
    talentKeywords: ['브랜드 이해', '고객 경험', '트렌드 감각', '콘텐츠 기획', '신뢰'],
    resumeStrategy: '감각적 표현보다 소비자 니즈를 이해하고 브랜드 가치로 연결하는 서사가 필요합니다. 뷰티 카테고리에 대한 이해와 구매 심리를 함께 보여주세요.',
    cautionPhrases: ['화장품을 좋아해서', '뷰티 콘텐츠를 많이 봐서'],
  },
  {
    code: 'food',
    name: '식품/F&B',
    description: '제품 이해도와 시즌성, 구매 맥락이 중요한 산업',
    talentKeywords: ['제품 이해', '시즌 기획', '구매 맥락', '품질 신뢰', '고객 분석'],
    resumeStrategy: '식품에 대한 관심보다 소비자 구매 패턴과 시즌별 전략을 이해하는 모습을 보여주세요. 유통 채널과 물류 흐름에 대한 기본 이해도 도움이 됩니다.',
    cautionPhrases: ['음식을 좋아해서', '요리를 잘 해서'],
  },
  {
    code: 'finance',
    name: '금융',
    description: '신뢰·정확성·규정 준수가 핵심인 산업',
    talentKeywords: ['신뢰', '정확성', '리스크 관리', '규정 이해', '데이터 분석'],
    resumeStrategy: '성실함이나 수치 능력보다 "고객의 리스크를 관리하고 신뢰를 쌓은" 서사가 강력합니다. 책임감 있게 마무리한 경험과 정확성을 보여주는 사례를 활용하세요.',
    cautionPhrases: ['돈을 다루는 일이 좋아서', '안정적인 직장이어서'],
  },
  {
    code: 'retail',
    name: '유통/리테일',
    description: '매출·재고·고객 동선·프로모션이 핵심인 산업',
    talentKeywords: ['운영 효율', '고객 동선', '프로모션 기획', '재고 관리', '데이터 분석'],
    resumeStrategy: '소비자 행동을 관찰하고 실제 매출이나 운영 효율로 연결한 경험을 강조하세요. 숫자와 프로세스 개선을 함께 보여주는 것이 효과적입니다.',
    cautionPhrases: ['쇼핑을 좋아해서', '사람들과 일하고 싶어서'],
  },
  {
    code: 'content',
    name: '콘텐츠/미디어',
    description: '트렌드 포착, 메시지 설계, 반응 분석이 중심인 산업',
    talentKeywords: ['트렌드 감각', '메시지 기획', '반응 분석', '스토리텔링', '채널 이해'],
    resumeStrategy: '콘텐츠를 만든 경험보다 "왜 이 메시지를, 이 형식으로, 이 채널에 만들었는지" 전략적 사고를 보여주세요. 반응과 결과도 함께 서술하면 좋습니다.',
    cautionPhrases: ['글쓰기를 좋아해서', '창의적인 일을 하고 싶어서'],
  },
  {
    code: 'ecommerce_industry',
    name: '이커머스',
    description: '빠른 실행, 데이터 기반 개선, 고객 여정 최적화가 핵심인 산업',
    talentKeywords: ['데이터 기반', '고객 여정', '전환율 최적화', '프로모션 설계', '운영 효율'],
    resumeStrategy: '전환율, 구매율, 객단가 등 이커머스 지표를 이해하고 있다는 것을 보여주세요. 개선 경험을 수치로 표현하고 고객 행동 분석을 연결하면 효과적입니다.',
    cautionPhrases: ['온라인 쇼핑을 자주 해서', '인터넷을 잘 써서'],
  },
  {
    code: 'startup',
    name: '스타트업',
    description: '빠른 성장과 실험, 자율성과 오너십이 중심인 환경',
    talentKeywords: ['오너십', '빠른 실행', '실험 정신', '불확실성 대응', '다기능'],
    resumeStrategy: '규모보다 "내가 이 일을 왜 맡았고 어떻게 끌고 갔는지" 오너십을 보여주세요. 불확실한 상황에서 판단하고 실행한 경험이 핵심입니다.',
    cautionPhrases: ['자유로운 분위기가 좋아서', '야근이 없어서'],
  },
  {
    code: 'consumer_goods',
    name: 'FMCG/소비재',
    description: '브랜드 자산, 소비자 인사이트, 채널 전략이 중요한 산업',
    talentKeywords: ['브랜드 이해', '소비자 인사이트', '채널 전략', '시장 분석', '마케팅 믹스'],
    resumeStrategy: '소비재는 "소비자를 얼마나 깊이 이해하는가"가 핵심입니다. 구매 행동, 채널별 특성, 경쟁 구도를 이해하는 서사를 담으세요.',
    cautionPhrases: ['유명한 브랜드여서', '제품이 마음에 들어서'],
  },
  {
    code: 'healthcare',
    name: '헬스케어/의료',
    description: '신뢰·안전·규정이 핵심이며, 환자·소비자 중심 사고가 중요한 산업',
    talentKeywords: ['신뢰', '안전 의식', '규정 이해', '고객 중심', '전문성'],
    resumeStrategy: '의료나 헬스케어는 전문성과 신뢰를 보여주는 서사가 중요합니다. 규정과 안전에 대한 이해, 고객(환자/소비자) 중심 사고를 구체적인 경험으로 보여주세요.',
    cautionPhrases: ['의료에 관심이 많아서', '사람을 돕고 싶어서'],
  },
]

export const INDUSTRY_MAP = Object.fromEntries(INDUSTRIES.map(i => [i.code, i]))
export const INDUSTRY_NAMES = INDUSTRIES.map(i => i.name)
