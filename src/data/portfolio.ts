export type ProjectSlug =
  | 'wiki-agent'
  | 'ai-generation'
  | 'video-translate-overlay-2'
  | 'rfg-rag'

export type ProjectCategory = '에이전트 · 자동화' | '추론 최적화' | '제품 · 배포' | 'RAG 평가'

export interface ExternalLinkItem {
  label: string
  href: string
  note?: string
}

export interface ScreenshotItem {
  id: string
  label: string
  src: string
  caption: string
  device?: 'desktop' | 'phone' | 'panel'
}

export interface TroubleshootingItem {
  title: string
  before: string
  after: string
  keyClue: string
  symptom: string
  rootCause: string
  fixAndOutcome: string
}

export interface VerificationNote {
  label: string
  value: string
  context: string
}

export interface ProjectCaseStudy {
  slug: ProjectSlug
  title: string
  shortName: string
  category: ProjectCategory
  subtitle: string
  storyHeadline: string
  storyBullets: string[]
  stageLine: string
  period: string
  scope: string
  role: string
  summary: string
  tags: string[]
  videoSrc?: string
  verificationHighlights: VerificationNote[]
  problem: string[]
  approach: { title: string; body: string }[]
  troubleshooting: TroubleshootingItem[]
  takeaway: string
  screenshots?: ScreenshotItem[]
  links: ExternalLinkItem[]
}

export const PROFILE = {
  name: '김민기',
  englishName: 'Minki Kim',
  role: 'AI 엔지니어',
  focus: '에이전트 자동화 · 추론 최적화 · RAG 평가',
  headline: '직접 쓰는 AI 시스템을 만들고, 작동하는 결과로 증명합니다.',
  subcopy:
    '코딩 에이전트, 로컬 GPU 추론 최적화, 온디바이스 강의 학습 앱, RAG 평가 파이프라인까지 직접 설계하고 배포했습니다.',
  email: 'cjday999@gmail.com',
  primaryGithubUrl: 'https://github.com/LittleBitAI',
  primaryGithubHandle: 'LittleBitAI',
  portraitSrc: './images/portrait.jpeg',
} as const

export const EXTERNAL_URLS = {
  littleBitAi: 'https://github.com/LittleBitAI',
  wikiAgentRepo: 'https://github.com/littleeeeebit/wiki-agent',
  wikiAgentOverview: 'https://littleeeeebit.github.io/wiki-agent/overview.html',
  wikiPublicBase: 'https://github.com/LittleBitAI/ai-coding-agent-wiki-public',
  aiGenRepo: 'https://github.com/littleeeeebit/ai-generation',
  aiGenDecisionDoc:
    'https://github.com/littleeeeebit/ai-generation/blob/main/.wiki/decisions/2026-10-29-054-speed-profile-step-cache-fewstep.md',
  aiGenStepCacheCode:
    'https://github.com/littleeeeebit/ai-generation/blob/main/backend/studio/engine/step_cache.py',
  vtoRepo: 'https://github.com/LittleBitAI/video-translate-overlay-2',
  vtoOverview: 'https://littlebitai.github.io/video-translate-overlay-2/',
  vtoReleases: 'https://github.com/LittleBitAI/video-translate-overlay-2/releases/latest',
  rfgRepo: 'https://github.com/LittleBitAI/rfg_rag',
  rfgReport1:
    'https://github.com/LittleBitAI/rfg_rag/blob/main/docs/reports/rfg_rag_%EB%B3%B4%EA%B3%A0%EC%84%9C1_%ED%8F%89%EA%B0%80%EB%B0%A9%EB%B2%95.pdf',
  rfgReport2:
    'https://github.com/LittleBitAI/rfg_rag/blob/main/docs/reports/rfg_rag_%EB%B3%B4%EA%B3%A0%EC%84%9C2_%ED%8F%89%EA%B0%80%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%85%8B.pdf',
  rfgReport3:
    'https://github.com/LittleBitAI/rfg_rag/blob/main/docs/reports/rfg_rag_%EB%B3%B4%EA%B3%A0%EC%84%9C3_dev%EC%99%80_test_set%EC%9C%BC%EB%A1%9C_rag%EB%A5%BC_%ED%8F%89%EA%B0%80%ED%95%9C_%EA%B2%B0%EA%B3%BC.pdf',
  rfgReport4:
    'https://github.com/LittleBitAI/rfg_rag/blob/main/docs/reports/rfg_rag_%EB%B3%B4%EA%B3%A0%EC%84%9C3_%EA%B3%A8%EB%93%A0%EB%8D%B0%EC%9D%B4%ED%84%B0%EC%85%8B_ABC_%EB%B9%84%EA%B5%90_%EB%B3%B4%EA%B3%A0%EC%84%9C.pdf',
  naraShopRepo: 'https://github.com/LittleBitAI/ai-nara-shop',
  pillDetectionRepo: 'https://github.com/LittleBitAI/codeit-beginner-project',
} as const

export interface WikiAblationCondition {
  id: string
  label: string
  evidenceRecall: number | null
  metricDisplay: string
  qualitativeNote?: string
  insight: string
}

export const WIKI_ABLATION_DATA: WikiAblationCondition[] = [
  {
    id: 'baseline',
    label: '기존 하이브리드 검색',
    evidenceRecall: 89.6,
    metricDisplay: '89.6%',
    insight: 'BM25와 임베딩 검색을 제목 단위로 묶어 89.6%를 찾았습니다. 다른 규칙 문서에 걸쳐 있는 근거는 놓쳤습니다.',
  },
  {
    id: 'graph-only',
    label: '기준 + 연결 문서 그래프 확장',
    evidenceRecall: 89.6,
    metricDisplay: '89.6% (변화 없음)',
    insight: '연결 문서를 후보로 끌어왔지만 순위 밖으로 밀려 기준과 결과가 같았습니다. 후보만 넓혀서는 소용이 없었습니다.',
  },
  {
    id: 'jev-only',
    label: '기준 + Jev 판단 모델',
    evidenceRecall: null,
    metricDisplay: '정성 검증 (결합 전 단계)',
    qualitativeNote: '단독 수치 별도 미기재 · 근거 유용성 및 추가 탐색 판정 확인',
    insight: '판단 전용 모델 Jev가 가져온 근거가 쓸 만한지 확률로 가려냈습니다. 그래프 확장과 합쳤을 때 순위를 끌어올리는 역할을 했습니다.',
  },
  {
    id: 'combined',
    label: 'Jev + 그래프 확장 결합 (최종)',
    evidenceRecall: 100.0,
    metricDisplay: '100%',
    insight: '그래프가 끌어온 문서를 Jev가 다시 평가해 상위로 올리면서 필요한 근거를 전부 찾았습니다(89.6% → 100%). 이후 답변 단계 오류까지 손봐 최종 해결률을 68%에서 85%로 끌어올렸습니다.',
  },
]

export interface CacheMethodRow {
  id: string
  name: string
  mechanism: string
  latencySec: number | null
  latencyDisplay: string
  qualitativeStatus?: string
  tagScore: number | null
  visualFidelity: string
  selected?: boolean
}

export const AI_GEN_METHODS: CacheMethodRow[] = [
  {
    id: 'baseline',
    name: '기준 (캐시 미적용)',
    mechanism: '30스텝 전체 연산을 매 단계 빠짐없이 실행',
    latencySec: 34.9,
    latencyDisplay: '34.9초 (16회 중앙값)',
    tagScore: 92.4,
    visualFidelity: 'RTX 3080 10GB · 1024×1024 · 30스텝 · 프롬프트 8개 × 고정 시드 2개 기준',
  },
  {
    id: 'firstblock',
    name: 'FirstBlockCache',
    mechanism: '첫 블록 변화량이 작으면 나머지 블록 연산을 건너뛰고 직전 결과를 재사용',
    latencySec: null,
    latencyDisplay: '고정 입력 4개 비교 · 미채택',
    qualitativeStatus: '속도는 비슷하게 줄었으나 구도와 옷차림이 바뀌어 본실험 제외',
    tagScore: null,
    visualFidelity: '고정 입력 4개 비교에서 속도는 빨라졌지만 원본과 구도·옷차림이 달라져 제외했습니다.',
  },
  {
    id: 'taylorseer',
    name: 'TaylorSeer (lite)',
    mechanism: '이전 출력의 변화 추세로 다음 출력을 근사하고 정해진 간격의 계산을 생략',
    latencySec: null,
    latencyDisplay: '고정 입력 4개 비교 · 미채택',
    qualitativeStatus: '속도는 비슷하게 줄었으나 기준 대비 세부 묘사가 변해 본실험 제외',
    tagScore: null,
    visualFidelity: '고정 입력 4개 비교에서 속도는 빨라졌지만 기준 이미지와 세부 묘사가 달라져 제외했습니다.',
  },
  {
    id: 'magcache',
    name: 'MagCache (최종 선택)',
    mechanism: '미리 재 둔 단계별 변화 비율로 오차 누적을 추정해 변화가 적은 단계만 건너뜀',
    latencySec: 19.5,
    latencyDisplay: '19.5초 (-44.1% 실측)',
    tagScore: 92.5,
    visualFidelity: '원본 구도와 디테일을 지키면서 작업 시간 중앙값을 34.9초에서 19.5초로 줄였고 태그 충족 점수도 92.4에서 92.5로 유지했습니다.',
    selected: true,
  },
]

export interface RagFunnelStage {
  id: string
  label: string
  metric: string
  value: number
  description: string
  diagnosis: string
}

export const RFG_FUNNEL_STAGES: RagFunnelStage[] = [
  {
    id: 'doc-recall',
    label: '문서 검색 포함률',
    metric: 'Doc Recall@10',
    value: 99.4,
    description: '상위 10개 검색 결과에 정답 원문 RFP 문서가 들어온 비율',
    diagnosis: '발주기관 필터링과 하이브리드 검색 덕분에 대상 문서를 찾는 단계에서는 누락이 거의 없었습니다.',
  },
  {
    id: 'chunk-recall',
    label: '근거 조각 포함률',
    metric: 'Chunk Recall@10',
    value: 93.7,
    description: '상위 10개 청크 안에 정답의 직접 근거 조각이 들어온 비율',
    diagnosis: 'Kiwi 형태소 분석 BM25와 KURE-v1 임베딩을 RRF로 합쳐 93.7%를 기록했습니다.',
  },
  {
    id: 'evidence-coverage',
    label: '근거 전달률',
    metric: 'Evidence Coverage',
    value: 91.5,
    description: '검색된 정답 근거가 실제 답변 모델 입력까지 넘어간 비율',
    diagnosis: '상위 조각만 추려 넘겨도 핵심 근거의 91.5%가 답변 단계에 도달했습니다.',
  },
  {
    id: 'final-accuracy',
    label: '최종 정답률',
    metric: 'Final Accuracy · 872건',
    value: 83.7,
    description: '답변 가능한 Test 872문항 가운데 정답으로 채점된 비율',
    diagnosis: '틀린 문항을 모아 보니 여러 조항을 한데 합쳐야 풀리는 질문에 오답이 몰려 있었습니다.',
  },
  {
    id: 'faithfulness',
    label: '근거 충실성',
    metric: 'Faithfulness',
    value: 76.9,
    description: '답변 내용이 넘겨받은 근거 조각만으로 뒷받침되는 비율',
    diagnosis: '정답을 맞히더라도 근거 밖 표현이 섞이는 구간을 분리 채점으로 찾아내 다음 과제로 넘겼습니다.',
  },
]

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: 'wiki-agent',
    title: 'wiki-agent',
    shortName: 'wiki-agent',
    category: '에이전트 · 자동화',
    subtitle: '코딩 에이전트 작업 규칙 자동화 · 근거 검색 · 번역 가드레일',
    storyHeadline: '세션마다 잊던 규칙을 자동 주입하고\n근거 검색과 번역 오류까지 바로잡다',
    storyBullets: [
      '세션 시작·도구 실행 전 작업 규칙 훅 자동 주입 및 브랜치 리뷰 병합',
      '연결 그래프 + Jev 판단 모델 결합으로 근거 검색률 89.6% → 100%, 해결률 68% → 85%',
      '한국식 단위·부정어 가드레일 오탐 수정으로 번역 영어 잔류 16/30 → 실앱 0/424',
    ],
    stageLine: '작업 규칙 훅 주입, Jev 근거 판정, 리뷰·병합, 한국어 번역을 한 화면에 묶은 데스크톱 앱',
    period: '2026.09 – 진행중',
    scope: '개인 프로젝트',
    role: '설계 · 개발 · 평가 · 운영',
    summary:
      '코딩 에이전트가 세션마다 같은 실수를 반복하지 않도록 작업 규칙을 훅으로 넣어 주고, 명세 작성부터 브랜치 실행·리뷰·병합과 한국어 번역까지 한 화면에서 다루는 데스크톱 앱입니다.',
    tags: ['Python', 'TypeScript', 'Claude / Codex Hooks', 'BM25 + Embedding', 'Jev 판단 모델', '평가 자동화'],
    verificationHighlights: [
      { label: '필요 근거 검색률', value: '89.6% → 100%', context: '검색 방식 4종 동일 질문 비교' },
      { label: '최종 질문 해결률', value: '68% → 85%', context: '답변 보류·다중 근거 판정 수정 후' },
      { label: '번역 가드레일 잔류 오류', value: '16/30 → 0/424', context: '시나리오 3회 반복 0건 · 실앱 0/424' },
    ],
    problem: [
      'Claude Code와 Codex를 매일 쓰면서 두 가지 불편이 계속 쌓였습니다. 세션이 끝나면 앞서 바로잡은 규칙을 잊어 문서에 적어 둬도 제때 읽지 못했고, 터미널과 한국어 번역 창을 오가다 폴더가 바뀌면 번역이 끊겼습니다.',
      'BM25와 임베딩 검색을 붙인 뒤에도 검색이 꼭 필요한지, 가져온 근거가 쓸 만한지 가리지 못했습니다. 번역 오버레이에서는 멀쩡한 한국어 문장이 통째로 영어로 되돌아가는 문제도 숨어 있었습니다.',
    ],
    approach: [
      {
        title: '훅 기반 규칙 주입과 브랜치 병합',
        body: '반복 오류와 작업 결정을 위키에 적어 두고 세션 시작·요청 처리·도구 실행 전에 관련 규칙을 자동으로 끼워 넣습니다. 작업 명세는 별도 브랜치에서 돌리고 서버 검사와 리뷰 승인을 통과한 커밋만 병합합니다.',
      },
      {
        title: 'Jev 판단 모델과 코드 통제 분리',
        body: '검색 필요성과 근거 유용성은 판단 전용 모델 Jev가 확률로 판정합니다. 실제 실행 권한·호출 횟수·재시도 한도는 코드가 관리하며 Jev 호출이 실패하면 기존 검색으로 바로 돌아갑니다.',
      },
      {
        title: '근거 검색과 답변 해결 분리 평가',
        body: '기존 검색, 그래프 확장, Jev 추가, 전체 결합 네 조건을 같은 평가셋으로 돌렸습니다. 근거를 잘 찾았는지와 최종 답변이 질문을 풀었는지를 따로 재어 어디가 문제인지 갈라냈습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '번역 가드레일 오탐으로 영어가 남던 오류 해결',
        before: '영어 잔류 16 / 30건',
        after: '0 / 30건 (실앱 0 / 424)',
        keyClue: '"486M → 4억 8,600만" · "제안" 속 "안"',
        symptom: '에이전트의 영어 답변을 한국어로 띄울 때 일부 문단이 번역되지 않고 영어로 그대로 남았습니다.',
        rootCause:
          '실제 답변 15건과 제작 시나리오 15건(총 30건)으로 빈도를 재니 16건에서 재현됐습니다. 번역 모델은 정상이었고, 출력 직전 가드레일이 "486M → 4억 8,600만"을 숫자 변조로, "제안" 속 "안"을 부정어로 오인해 정상 번역을 되돌리고 있었습니다.',
        fixAndOutcome:
          '한국식 단위 동치 처리와 부정어 판별 규칙을 고친 뒤 30개 시나리오를 세 번 새로 돌려 0건을 확인했습니다. 실제 앱 화면 424개 문단에서도 영어 잔류 0건으로 내려왔습니다.',
      },
      {
        title: '근거를 100% 찾고도 질문 해결률이 68%에 머문 원인 수정',
        before: '질문 해결률 68%',
        after: '85% (무근거 주장 < 1%)',
        keyClue: '계산 질문 일괄 보류 · 다중 근거 개별 판정',
        symptom: '그래프 확장과 Jev를 합쳐 필요 근거는 모두 찾았지만 최종 질문 해결률은 68%에 그쳤습니다.',
        rootCause:
          '틀린 문항을 모아 보니 답변 단계에서 계산이 필요한 질문은 답을 통째로 보류했고, 근거 두 개를 합쳐야 나오는 답은 하나씩 따로 판정해 부분 처리하고 있었습니다.',
        fixAndOutcome:
          '계산 보류 조건과 다중 근거 종합 판정을 고친 뒤 다시 평가해 해결률을 85%로 올렸습니다. 근거 없는 주장은 1% 미만으로 유지했습니다.',
      },
    ],
    takeaway:
      '겉으로 고장 나 보이는 곳과 실제로 고쳐야 할 곳이 다를 수 있다는 점을 몸으로 익혔습니다. 문제가 생기면 단계부터 쪼개서 재는 습관이 여기서 자리 잡았습니다.',
    screenshots: [
      {
        id: 'app-whole',
        label: '전체 워크스페이스',
        src: './images/wiki-app-whole.webp',
        caption: '규칙 위키·명세 작성·에이전트 실행·한국어 번역·PR 병합 기록을 한 창에서 다루는 실제 앱 화면',
        device: 'desktop',
      },
      {
        id: 'ask-answer',
        label: '근거 인용 답변',
        src: './images/wiki-ask-answer.webp',
        caption: '저장소 규칙 파일과 줄 번호(craft/destructive-git-guards.md:16)를 근거로 달아 답하는 화면',
        device: 'panel',
      },
      {
        id: 'task-spec',
        label: '명세 · PR 병합',
        src: './images/wiki-task-spec.webp',
        caption: '작업 명세의 완료 조건을 검사한 뒤 승인된 커밋을 병합하고 결정 이력을 남기는 화면',
        device: 'panel',
      },
      {
        id: 'wiki-map',
        label: '규칙 관계 그래프',
        src: './images/wiki-map.webp',
        caption: '작업 규칙 문서 사이의 연결 구조를 시각화한 정책 그래프',
        device: 'panel',
      },
    ],
    links: [
      { label: '소개 사이트', href: EXTERNAL_URLS.wikiAgentOverview, note: 'overview.html' },
      { label: 'GitHub 저장소', href: EXTERNAL_URLS.wikiAgentRepo, note: 'littleeeeebit/wiki-agent' },
      { label: '공개 기반 위키', href: EXTERNAL_URLS.wikiPublicBase, note: 'ai-coding-agent-wiki-public' },
    ],
  },
  {
    slug: 'ai-generation',
    title: 'ai-generation',
    shortName: 'ai-generation',
    category: '추론 최적화',
    subtitle: '로컬 GPU 이미지 생성 파이프라인 추론 속도 최적화',
    storyHeadline: '원본 구도를 그대로 지키면서\n로컬 GPU 생성 시간을 44.1% 줄이다',
    storyBullets: [
      'FirstBlockCache·TaylorSeer·MagCache 3종을 고정 시드로 비교해 구도 유지 기법만 채택',
      'CFG 조건부·비조건부 캐시 슬롯 격리 및 새 생성마다 상태 초기화 훅 구현',
      'RTX 3080 10GB 16회 실측 기준 34.9초 → 19.5초 단축, 태그 충족 92.4 → 92.5 유지',
    ],
    stageLine: '디퓨전 캐시 3종을 동일 시드로 비교해 품질을 지키며 GPU 생성 시간을 44.1% 줄인 앱',
    period: '2026.10 – 진행중',
    scope: '개인 프로젝트',
    role: '설계 · 개발 · 성능 실험',
    summary:
      '로컬 RTX 3080 10GB 환경에서 이미지 생성 병목을 재고 세 가지 디퓨전 캐시 기법을 같은 조건으로 비교했습니다. 출력 품질을 지키면서 생성 시간을 44.1% 줄인 앱입니다.',
    tags: ['Python', 'PyTorch', 'Diffusers', 'GPU 추론 최적화', 'MagCache', '성능 계측'],
    verificationHighlights: [
      { label: '생성 시간 중앙값', value: '34.9초 → 19.5초', context: 'RTX 3080 10GB · 1024×1024 · 30스텝' },
      { label: '추론 시간 단축률', value: '44.1% 감소', context: '프롬프트 8개 × 고정 시드 2개 (16회 실측)' },
      { label: '요청 태그 충족 점수', value: '92.4 → 92.5', context: '캐시 기본 적용 후 출력 품질 유지' },
    ],
    problem: [
      '로컬 GPU에서 1024×1024 이미지를 한 장 뽑는 데 30초 넘게 걸렸습니다. 단계별 실행 시간을 재어 보니 대부분의 시간이 30단계 디퓨전 샘플링 반복 연산에 묶여 있었습니다.',
      '앞뒤 변화가 작은 중간 단계를 건너뛰면 빨라집니다. 다만 그림 구도나 옷차림이 바뀌어 버리면 쓸 수 없습니다. 속도보다 원본 보존 기준을 먼저 정하고 비교해야 했습니다.',
    ],
    approach: [
      {
        title: '캐시 기법 3종 동일 조건 비교',
        body: 'FirstBlockCache, TaylorSeer (lite), MagCache를 고정 입력 4개에서 실행 시간과 기준 이미지 픽셀 차이로 비교했습니다. 셋 다 비슷한 수준으로 빨라졌지만 단계별 변화 비율을 미리 재 두는 MagCache만 원본 구도를 지켰습니다.',
      },
      {
        title: '실제 앱 경로 16회 정량 측정',
        body: '테스트 스크립트만 돌리지 않고 실제 앱 경로에서 프롬프트 8개와 고정 시드 2개를 조합한 16개 작업을 설정별로 실행했습니다. 생성 시간 중앙값과 태그 충족 점수를 함께 확인한 조건에만 캐시를 기본 적용했습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '조건부·비조건부 캐시 분리와 요청별 초기화',
        before: 'CFG 경로 공유 · 요청 간 잔류 위험',
        after: '슬롯 분리 · 19.5초 (-44.1%) 유지',
        keyClue: 'Conditional / Unconditional 슬롯 격리 + 생성 시작 훅 초기화',
        symptom:
          'MagCache를 기존 파이프라인에 그대로 얹으면 CFG의 조건부·비조건부 계산이 같은 캐시를 참조하거나 새 이미지를 만들 때 이전 계산이 섞일 수 있었습니다.',
        rootCause:
          '프롬프트를 반영한 경로와 비조건부 경로가 캐시 슬롯을 공유했고 새 생성 시작 시점에 캐시를 비우는 훅이 빠져 있었습니다.',
        fixAndOutcome:
          '조건부·비조건부 캐시 슬롯을 따로 나누고 이미지 생성마다 상태를 초기화하도록 실행 구조를 고쳤습니다. 연속 생성에서도 품질 흔들림 없이 19.5초 중앙값을 유지했습니다.',
      },
    ],
    takeaway:
      '같은 2배 속도라도 결과물이 변하면 실사용에 넣을 수 없습니다. 최적화에 들어가기 전에 무엇을 지켜야 하는지 비교 방법부터 정해 두는 일이 가장 먼저였습니다.',
    links: [
      { label: 'GitHub 저장소', href: EXTERNAL_URLS.aiGenRepo, note: 'littleeeeebit/ai-generation' },
      { label: '캐시 속도 실험 기록', href: EXTERNAL_URLS.aiGenDecisionDoc, note: 'decision doc' },
      { label: 'MagCache 구현 코드', href: EXTERNAL_URLS.aiGenStepCacheCode, note: 'step_cache.py' },
    ],
  },
  {
    slug: 'video-translate-overlay-2',
    title: 'video-translate-overlay-2',
    shortName: '영상 번역 오버레이',
    category: '제품 · 배포',
    subtitle: '온디바이스 STT · 8종 시각화 AI 튜터 · 서버리스 LAN 동기화 학습 앱',
    storyHeadline: '외국어 강연 자막을 넘어 그림·수식 튜터와\n서버리스 LAN 동기화까지 한 앱에 묶다',
    storyBullets: [
      '기기 내 whisper.cpp(Vulkan·ARM64)와 문맥 용어 교정으로 1시간 번역 300~400원·23분 74초',
      '형태소 조사 분리 + 8종 격리 샌드박스 시각화(SVG·KaTeX·시연) 및 재열람 0원 저장',
      '중간 서버 없는 PC↔폰 LAN 암호화 동기화 · Google Search 그라운딩 후속 강의 추천 (v0.1.17)',
    ],
    stageLine: '기기 내 whisper.cpp 자막, 8종 샌드박스 시각화 튜터, 요약·LAN 동기화·후속 추천을 묶은 Windows·Android 앱',
    period: '2026.11 – 진행중',
    scope: '개인 프로젝트 · v0.1.17 Windows / Android 정식 배포',
    role: '기획 · 개발 · 보안 설계 · 릴리스',
    summary:
      '외국어 기술 강연을 끝까지 이해하려고 만든 Windows·Android 학습 앱(v0.1.17)입니다. 기기 내 whisper.cpp 자막 번역에 그치지 않고 8종 샌드박스 시각화 개념 튜터, 구조화 강의 요약, 서버리스 LAN 암호화 동기화, 그라운딩 후속 강의 추천까지 4단계 흐름으로 묶었습니다.',
    tags: ['Rust', 'whisper.cpp (Vulkan)', 'Gemini · 그라운딩', '8종 샌드박스 시각화', 'LAN 암호화 동기화', 'Windows / Android'],
    verificationHighlights: [
      { label: '번역 · 구조화 요약 비용', value: '300~400원 · 약 7원', context: '1시간 강연 실측 추정 · 저장 기록 재열람 0원' },
      { label: 'PC 음성 인식 (Vulkan GPU)', value: '74초 (23분 강연)', context: 'RTX 3080 large-v3-turbo · 오디오 외부 전송 없음' },
      { label: '정식 릴리스 · 시각화 유형', value: 'v0.1.17 · 8종 자동 선택', context: 'Windows(.exe) · Android(.apk) · 199개 자동화 검사 기반' },
    ],
    problem: [
      '해외 딥러닝·개발 강연을 볼 때 자동 자막은 ReLU나 bfloat16 같은 전문 용어를 자주 틀렸고, 오디오를 통째로 클라우드에 보내면 번역비가 빠르게 불었습니다. 막히는 개념이 나올 때마다 영상을 멈추고 따로 검색하다 보면 강연을 끝까지 보기 어려웠습니다.',
      'PC에서 받아쓰고 출퇴근길 휴대폰으로 복습하려면 자막 생성을 넘어 개념 설명, 강의 요약, 후속 강의 탐색, 중간 서버 없는 기기 간 동기화까지 한 앱 안에서 안전하게 이어져야 했습니다.',
    ],
    approach: [
      {
        title: '온디바이스 STT와 문맥 용어 교정 자막',
        body: 'Windows는 Vulkan GPU 가속 whisper.cpp(large-v3-turbo), Android는 약 60MB 경량 모델로 기기 안에서 음성을 받아씁니다. 글만 gemini-3.1-flash-lite로 보내 강연 전체 용어표를 먼저 맞추고 realu→ReLU, beef float 16→bfloat16 같은 음성 오인식과 군말·음악 구간을 정리합니다.',
      },
      {
        title: '형태소 분리 튜터와 8종 샌드박스 시각화',
        body: '자막을 누르면 한국어 형태소 분석으로 조사·어미를 떼고 핵심 용어만 골라 줍니다. gemini-3.8-flash 실시간 스트리밍과 gemini-decision-2로 구조 SVG·흐름도·비교표·행렬·그래프·인터랙티브 시연 등 8종 시각화를 자동 선택해 외부 접근이 차단된 샌드박스에서 실행합니다.',
      },
      {
        title: '강의 요약 · 서버리스 LAN 동기화 · 그라운딩 추천',
        body: '원클릭 요약(약 7원)으로 6개 학습 항목을 SQLite에 영구 저장합니다. 같은 Wi-Fi의 PC와 휴대폰끼리 중간 서버 없이 암호화 직접 동기화하며, 쌓인 요약은 Gemini Google Search 그라운딩과 YouTube 공개 페이지 검증을 거쳐 A/B 등급·근거 인용문과 함께 후속 강의를 추천합니다.',
      },
    ],
    troubleshooting: [
      {
        title: '음성 오인식 전문용어 교정과 격리 샌드박스 시각화 설계',
        before: 'STT 오인식(realu·beef float 16) · 텍스트 일변도 설명',
        after: '용어표 문맥 교정 · 8종 샌드박스 시각화 (재열람 0원)',
        keyClue: '용어표 선행 생성 · 형태소 조사 분리 · 외부 차단 샌드박스',
        symptom:
          '기술 강연은 전문 용어가 음성 인식 단계에서 잘못 적히기 쉬웠고, 막히는 개념을 긴 줄글로만 풀어 주면 직관적으로 이해하기 어려웠습니다.',
        rootCause:
          '문장마다 따로 번역하면 용어가 흔들리고 오인식이 그대로 남았습니다. 반대로 모델이 만든 인터랙티브 시연을 그대로 실행하면 외부 통신이나 기기 접근 보안 위험이 생깁니다.',
        fixAndOutcome:
          '강연 전체 용어표를 먼저 만들어 문맥으로 오인식을 바로잡고, 8종 시각화·시연은 외부 접근을 차단한 앱 내부 샌드박스에서만 실행되게 격리했습니다. 대화와 단계 위치는 SQLite에 영구 저장해 재열람 비용을 0원으로 만들었습니다.',
      },
      {
        title: '클라우드 서버 없는 LAN 암호화 동기화와 보안·검증 경계 분리',
        before: '서버 운영·개인키 유출 부담 · 플랫폼 검증 경계 모호',
        after: '로컬 직접 암호화 동기화 · Keystore 격리 · v0.1.17 배포',
        keyClue: 'Google 로그인은 소유자 확인 전용 · 개인키·쿠키 동기화 제외',
        symptom:
          'PC에서 번역한 긴 강의를 휴대폰으로 옮기려면 클라우드 서버 비용과 개인 API 키·학습 기록 유출 우려가 생겼고, 미검증 Apple 실험판의 한계도 분명히 나눠야 했습니다.',
        rootCause:
          '개인키나 쿠키까지 동기화 데이터에 섞이면 보안 사고 범위가 커지고, 긴 영상 처리 도중 앱이 꺼졌을 때 중간 상태가 남지 않으면 번역비를 다시 쓰게 됩니다.',
        fixAndOutcome:
          'Google 로그인은 동일 사용자 확인에만 쓰고 완성 자막·요약·재생 위치만 로컬 네트워크에서 직접 암호화 동기화했습니다. Gemini 개인키는 Android Keystore와 Windows 자격 증명 관리자에 격리했으며 중단 재개와 정식·실험판 검증 범위도 릴리스 문서에 분리 명시했습니다.',
      },
    ],
    takeaway:
      '자막 번역으로 시작해 매일 직접 쓰다 보니 개념 시각화, 보안 격리, 서버리스 동기화, 근거 검증 추천까지 실사용 흐름 전체를 설계하는 제품으로 커졌습니다.',
    screenshots: [
      {
        id: 'vto-explain',
        label: 'AI 개념 튜터 · SVG',
        src: './images/vto-explain-cls.webp',
        caption: 'Windows 학습 작업대에서 "CLS 토큰과 위치 인코딩"을 물었을 때 생성된 구조 SVG 그림과 숫자 예시 설명',
        device: 'desktop',
      },
      {
        id: 'vto-mla',
        label: '단계별 구조도',
        src: './images/vto-diagram-mla.webp',
        caption: '멀티 헤드 잠재 어텐션(MLA)의 압축·복원 구조를 단계별로 넘겨 보는 인터랙티브 흐름도 패널',
        device: 'panel',
      },
      {
        id: 'vto-mobile-demo',
        label: '모바일 수식 시연',
        src: './images/vto-mobile-demo.webp',
        caption: '실제 갤럭시 기기에서 경사 하강 수식(KaTeX)과 버튼을 눌러 확인하는 격리 샌드박스 시연 (든 비용 1.6원)',
        device: 'phone',
      },
      {
        id: 'vto-recommend',
        label: '후속 강의 추천',
        src: './images/vto-recommendations.webp',
        caption: '재생목록 강의 요약을 분석해 YouTube 공개 페이지 검증·A/B 등급·근거 인용문과 함께 추천하는 화면',
        device: 'desktop',
      },
      {
        id: 'vto-win',
        label: '보관함 · 동기화',
        src: './images/vto-windows-library.webp',
        caption: 'PC에서 Vulkan GPU로 번역·요약한 강연 보관함 (같은 Wi-Fi의 Android 기기로 중간 서버 없이 암호화 동기화)',
        device: 'desktop',
      },
    ],
    links: [
      { label: '소개 페이지', href: EXTERNAL_URLS.vtoOverview, note: 'v0.1.17 안내·사용법' },
      { label: 'GitHub 저장소', href: EXTERNAL_URLS.vtoRepo, note: 'video-translate-overlay-2' },
      { label: '최신 릴리스 (v0.1.17)', href: EXTERNAL_URLS.vtoReleases, note: '.exe / .apk' },
    ],
  },
  {
    slug: 'rfg-rag',
    title: '입찰메이트 (rfg_rag)',
    shortName: '입찰메이트',
    category: 'RAG 평가',
    subtitle: '공공기관 RFP 98건 질의응답 RAG 4단계 분리 평가',
    storyHeadline: '총점 대신 검색·전달·충실성·정답률을 나눠\n98건 공공 RFP의 핵심 병목을 특정하다',
    storyBullets: [
      'RFP 98건·Test 872문항 기준 탐색(99.4%·93.7%)·전달(91.5%)·충실성(76.9%)·정답률(83.7%) 분리 채점',
      '오답 유형화와 지연 구간 분석으로 다중 근거 종합 오답과 2회 호출 지연(p50 5.0초) 특정',
      '중단 시 완료 문항을 재사용하는 Resume 실행 파이프라인 및 평가 보고서 PDF 4종 공개',
    ],
    stageLine: '검색·근거 전달·충실성·정답률을 나눠 채점해 병목을 찾아낸 RAG 평가 파이프라인',
    period: '2026.10',
    scope: '6인 팀 프로젝트',
    role: '평가 및 검증 담당',
    summary:
      '공공기관 사업 제안요청서(RFP) 98건에서 근거 문서를 붙여 답하는 RAG 시스템의 평가 파트를 맡아, 데이터셋 검수부터 4단계 분리 채점과 오답 분석 보고서 4종까지 작성했습니다.',
    tags: ['Python', 'RAGAS', 'Langfuse', 'Kiwi BM25 + KURE-v1', '4단계 분리 평가', '오답 분석'],
    verificationHighlights: [
      { label: '최종 정답률 (Test)', value: '83.7%', context: '답변 가능 Test 872문항 기준' },
      { label: '근거 탐색 · 전달', value: '93.7% / 91.5%', context: 'Chunk Recall@10 93.7% · Evidence Coverage 91.5%' },
      { label: '응답 지연 · 비용', value: '5.0초 · $0.72', context: 'p50 5.0초 (p90 6.9초) · 1,000건당 모델 비용' },
    ],
    problem: [
      'PDF·HWP·HWPX와 표·OCR 텍스트가 뒤섞인 공공 RFP 98건에서는 총점 하나만 봐서 전처리·검색·근거 전달·생성 중 어디를 고쳐야 할지 알기 어렵습니다.',
      '872문항 이상을 LLM 채점까지 끼워 반복 실행하다 중간에 멈추면 시간과 비용을 처음부터 다시 써야 하는 운영 부담도 컸습니다.',
    ],
    approach: [
      {
        title: '평가 데이터셋 검수와 생성 방식 3종 비교',
        body: 'RFP 98건에서 만든 질문·정답·근거 쌍을 직접 검수하고 골든 데이터셋 생성 방식 3종(A/B/C)을 비교해 기준 평가셋을 확정했습니다.',
      },
      {
        title: '4단계 분리 채점 파이프라인',
        body: '문서·청크 탐색(Doc/Chunk Recall@10), 근거 전달률(Evidence Coverage), 근거 충실성(Faithfulness), 최종 정답률을 따로 채점해 각 파트가 자기 구간 병목을 바로 확인하게 했습니다.',
      },
      {
        title: '중단 재개(Resume) 실행 구조',
        body: '채점 도중 중단돼도 완료한 문항 결과는 그대로 재사용하고 남은 문항만 이어서 돌도록 짜서 반복 실험 비용 손실을 막았습니다.',
      },
    ],
    troubleshooting: [
      {
        title: '다중 근거 종합 질문의 오답 집중과 지연 구간 규명',
        before: '검색 93.7% vs 정답률 83.7% · p50 5.0초',
        after: '다중 근거 병목 · 2회 호출 지연 특정',
        keyClue: '단일 조항이 아닌 다중 근거 종합 오답 집중 · 보고서 4종 공유',
        symptom:
          'Doc Recall@10(99.4%)과 Chunk Recall@10(93.7%)이 높았는데도 최종 정답률(83.7%)과 근거 충실성(76.9%) 사이에 격차가 남았습니다.',
        rootCause:
          '오답을 유형별로 묶어 보니 단일 조항 질문보다 여러 근거를 한데 모아 종합해야 하는 질문에 오답이 몰려 있었습니다. 응답 중앙값 5.0초도 질문 재작성과 답변 생성 2회 호출 구간이 대부분이었습니다.',
        fixAndOutcome:
          '분석 내용을 보고서 4종으로 정리해 팀과 공유했습니다. 임베딩 교체보다 다중 근거 통합 전략과 호출 구조 단축이 다음 우선순위임을 수치로 합의했습니다.',
      },
    ],
    takeaway:
      'RAG 평가는 끝자락에 점수만 매기는 작업에 그치지 않았습니다. 팀 전체가 다음에 고칠 구간을 숫자로 정할 수 있는 기준점이었습니다.',
    links: [
      { label: 'GitHub 저장소', href: EXTERNAL_URLS.rfgRepo, note: 'LittleBitAI/rfg_rag' },
      { label: '보고서 1 · 평가 방법', href: EXTERNAL_URLS.rfgReport1, note: 'PDF' },
      { label: '보고서 2 · 평가 데이터셋', href: EXTERNAL_URLS.rfgReport2, note: 'PDF' },
      { label: '보고서 3 · Dev/Test 결과', href: EXTERNAL_URLS.rfgReport3, note: 'PDF' },
      { label: '보고서 4 · 골든셋 A/B/C 비교', href: EXTERNAL_URLS.rfgReport4, note: 'PDF' },
    ],
  },
]

export interface EngineeringWalkthrough {
  id: string
  title: string
  thesis: string
  caseTitle: string
  steps: { stage: string; detail: string }[]
  result: string
  relatedSlug?: ProjectSlug
  relatedRepo?: string
}

export const ENGINEERING_WALKTHROUGHS: EngineeringWalkthrough[] = [
  {
    id: 'guardrail-debug',
    title: '출력 오류를 시나리오로 재현해 단계별 원인 찾기',
    thesis: '모델을 의심하기 전에 재현 시나리오로 빈도를 재고, 입력·모델·후처리 중 실제로 멈추는 지점을 갈라냅니다.',
    caseTitle: 'wiki-agent 번역 가드레일 오탐 추적',
    steps: [
      { stage: '빈도 측정', detail: '실제 답변 15건과 제작 시나리오 15건(총 30건)을 돌려 16건에서 영어 문단 잔류를 재현' },
      { stage: '단계 분리', detail: '번역 모델 출력은 정상임을 확인하고 화면 출력 직전 의미 보존 가드레일 거부 로그를 분류' },
      { stage: '원인 특정', detail: '"486M → 4억 8,600만" 단위 변환을 숫자 변조로, "제안" 속 "안"을 부정어로 오인해 정상 번역을 되돌림' },
      { stage: '회귀 확인', detail: '검사 규칙 수정 후 30개 시나리오 3회 반복 0건, 실제 앱 424문단에서 영어 잔류 0건 확인' },
    ],
    result: '번역 모델을 교체하지 않고 후처리 가드레일 규칙만 정확히 수정해 문제를 끝냈습니다.',
    relatedSlug: 'wiki-agent',
  },
  {
    id: 'inference-tradeoff',
    title: '속도 최적화 전에 품질 보존 기준부터 고정하기',
    thesis: '새 가속 기법을 붙일 때 같은 시드와 프롬프트로 기준선과 대조해 품질이 무너지지 않는 방식만 채택합니다.',
    caseTitle: 'ai-generation 디퓨전 캐시 3종 비교 · 캐시 격리',
    steps: [
      { stage: '병목 계측', detail: '이미지 생성 파이프라인을 단계별로 재어 30스텝 샘플링 반복 연산이 주 병목임을 확인' },
      { stage: '3기법 대조', detail: 'FirstBlockCache·TaylorSeer·MagCache를 고정 입력 4개에서 시간과 픽셀 차이로 비교' },
      { stage: '상태 격리', detail: '채택한 MagCache에서 CFG 조건부·비조건부 캐시 슬롯을 나누고 새 생성마다 초기화 훅 추가' },
      { stage: '앱 경로 실측', detail: 'RTX 3080 10GB에서 16회 실측해 중앙값 34.9초 → 19.5초(-44.1%)와 태그 충족 92.4 → 92.5 확인' },
    ],
    result: '구도가 변한 두 기법을 걸러내고, 원본을 유지하는 MagCache만 기본 설정으로 올렸습니다.',
    relatedSlug: 'ai-generation',
  },
  {
    id: 'eval-isolation',
    title: '총점 대신 단계별 지표와 변수 통제로 병목 좁히기',
    thesis: '모델 출력 변동과 후처리 변경이 섞이지 않게 입력을 고정했습니다. 검색과 전달, 생성 구간도 각각 따로 채점합니다.',
    caseTitle: '입찰메이트 4단계 RAG 평가 · 나라장터 후처리 분리 검증',
    steps: [
      { stage: '구간 분리', detail: '입찰메이트 Test 872문항에서 문서 탐색(99.4%)·청크(93.7%)·전달(91.5%)·충실성(76.9%)·정답률(83.7%)을 분리 채점' },
      { stage: '오답 유형화', detail: '검색이 정상인데 틀린 문항을 모아 다중 근거 종합 질문이 핵심 병목임을 특정' },
      { stage: '입력 고정', detail: '나라장터 24개 법령 위반 판정 대회에서는 저장해 둔 모델 응답에 후처리만 갈아 끼워 변경 효과를 분리 측정' },
      { stage: '재개·재현', detail: '중단 시 완료 문항을 재사용하는 평가 실행 구조와 항목별 정탐·오탐·미탐 집계로 반복 실험 비용 절감' },
    ],
    result: '프롬프트나 모델을 감으로 바꾸지 않고 수치를 보고 다음 수정 지점을 골랐습니다.',
    relatedSlug: 'rfg-rag',
  },
]

export const TEAM_ACTIVITIES = [
  {
    title: 'ai-nara-shop · 나라장터 입찰공고 법령 위반 판정',
    period: '2026.09',
    role: '4인 팀 대회 · 항목별 오차 분석 · 후처리 실험',
    outcome: '대회 평가 서버 Macro F1 0.2197 → 0.6502 (+0.4305)',
    summary:
      '개발용 공고 200건의 24개 법령 위반 항목별 정탐·오탐·미탐을 집계했습니다. 저장해 둔 모델 응답에 서로 다른 후처리만 적용해 모델 변동과 후처리 효과를 분리 검증했고, 개발 평가와 대회 서버 제출 이력을 따로 관리했습니다.',
    href: EXTERNAL_URLS.naraShopRepo,
  },
  {
    title: 'codeit-beginner-project · 알약 객체 탐지',
    period: '2026.08',
    role: '5인 팀 프로젝트 · 팀장 · 다중 모델 앙상블 통합',
    outcome: 'Kaggle 최고 점수 0.63594 (단독 0.62437 → 3종 융합 0.62645 → 임베딩 보정 0.63594)',
    summary:
      'DINO 기반 탐지기 3종의 바운딩 박스를 WBF로 합친 뒤, 탐지 영역을 잘라 ResNet-18·34·50 특징 벡터의 코사인 유사도 차이로 클래스 신뢰도 점수만 재조정하는 실험 파이프라인 통합을 이끌었습니다.',
    href: EXTERNAL_URLS.pillDetectionRepo,
  },
] as const

export const INTENSIVE_TRAINING = {
  program: '코드잇 · 딥러닝 모델(자연어처리, 컴퓨터비전) 기반 AI 엔지니어 부트캠프',
  authority: '고용노동부 K-Digital Training · 수료 완료',
  period: '2026.05 – 2026.12',
  intensity: '140일 · 총 1,250시간 실무 집중 이수',
  projectNote: '수료 프로젝트로 공공 RFP 98건 RAG 시스템(입찰메이트)의 4단계 평가·검증 파트를 담당했습니다.',
  projectSlug: 'rfg-rag' as ProjectSlug,
} as const

export const SKILL_GROUPS = [
  {
    category: 'LLM · 에이전트',
    items: ['Python', 'LLM API (Claude · Codex · Gemini)', 'BM25 + 임베딩 검색', '에이전트 훅 · 가드레일'],
  },
  {
    category: '평가 · 실험',
    items: ['Pytest', 'RAGAS', 'Langfuse', 'Ablation · 오류 분석'],
  },
  {
    category: '추론 · 비전 · 음성',
    items: ['PyTorch', 'Diffusers', 'MagCache 최적화', 'MMDetection · DINO', 'whisper.cpp'],
  },
  {
    category: '앱 · 웹 개발',
    items: ['TypeScript', 'React · Vite', 'FastAPI', 'Rust (Windows / Android)', 'Git / GitHub'],
  },
] as const

export function getProjectBySlug(slug: string | undefined): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug)
}
