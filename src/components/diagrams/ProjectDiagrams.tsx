import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react'
import type { ProjectSlug } from '../../data/portfolio'

interface DiagramProps {
  slug: ProjectSlug
}

interface DiagramStepMeta {
  title: string
  detail: string
}

const DIAGRAM_STEPS: Record<ProjectSlug, DiagramStepMeta[]> = {
  'wiki-agent': [
    { title: '1. 에이전트 훅 진입', detail: '세션 시작·요청 처리·도구 실행 직전에 작업 규칙 검색 훅이 자동으로 끼어듭니다.' },
    { title: '2. 하이브리드 + 그래프 탐색', detail: 'BM25와 임베딩 검색에 연결 문서 그래프 확장을 더해 관련 규칙 후보를 모읍니다.' },
    { title: '3. Jev 판단 게이트', detail: '판단 전용 모델 Jev가 근거 유용성과 추가 탐색 필요성을 확률로 판정해 순위를 끌어올립니다.' },
    { title: '4. 안전 폴백 & 코드 통제', detail: 'Jev 호출 실패 시 기존 검색으로 즉시 폴백하며, 실행 권한과 재시도 한도는 코드가 강제합니다.' },
    { title: '5. 브랜치 병합 · 번역 가드레일', detail: '리뷰 승인 커밋만 병합해 위키에 기록하고, 한국어 오버레이는 단위·부정어 가드레일을 통과합니다.' },
  ],
  'ai-generation': [
    { title: '1. 초기 구도 형성 (전체 연산)', detail: '초반 샘플링 단계(1–6)는 전체 모델 연산으로 구도와 전체 구조를 잡습니다.' },
    { title: '2. 중간 구간 MagCache 생략', detail: '사전 측정한 단계별 변화 비율로 오차 누적을 추정해 변화가 적은 중간 단계를 선별 재사용합니다.' },
    { title: '3. 조건부 · 비조건부 캐시 격리', detail: 'CFG 조건부 경로와 비조건부 경로의 캐시 슬롯을 분리해 상호 잔차 오염을 차단합니다.' },
    { title: '4. 요청별 초기화 & 품질 검증', detail: '새 이미지 생성마다 캐시를 초기화하고, 16회 실측으로 속도 단축과 태그 충족 점수 유지를 확인합니다.' },
  ],
  'video-translate-overlay-2': [
    { title: '1. 온디바이스 STT · 용어표 교정 자막', detail: 'Windows Vulkan GPU·Android 기기 내 whisper.cpp로 음성을 받아쓰고, 글만 Gemini로 보내 오인식 전문용어(ReLU·bfloat16)를 바로잡습니다.' },
    { title: '2. AI 개념 튜터 · 8종 샌드박스 시각화', detail: '형태소 분석으로 조사를 떼고 핵심 용어를 골라, 8종 그림·수식·인터랙티브 시연을 외부 차단 샌드박스에서 스트리밍 렌더링합니다.' },
    { title: '3. 원클릭 요약 · 서버리스 LAN 동기화', detail: '6개 항목 강의 요약(약 7원)을 SQLite에 저장하고, 개인키는 Keystore에 격리한 채 같은 Wi-Fi 기기끼리 직접 암호화 동기화합니다.' },
    { title: '4. 그라운딩 후속 강의 추천', detail: '재생목록 요약을 분석해 Gemini Google Search 그라운딩과 YouTube 공개 페이지 검증으로 A/B 등급·근거 인용문 추천을 만듭니다.' },
  ],
  'rfg-rag': [
    { title: '1. 검수 평가셋 & 하이브리드 검색', detail: '공공 RFP 98건·답변 가능 Test 872문항을 대상으로 Kiwi BM25 + KURE-v1 RRF 검색을 수행합니다.' },
    { title: '2. 문서 · 청크 탐색 채점', detail: '상위 10개 결과의 문서 포함률(99.4%)과 정답 근거 조각 포함률(93.7%)을 분리 측정합니다.' },
    { title: '3. 근거 전달 · 충실성 채점', detail: '답변 모델로의 근거 전달률(91.5%)과 전달 근거 기반 충실성(76.9%)을 별도로 검증합니다.' },
    { title: '4. 최종 정답률 & 중단 재개 캐시', detail: '최종 정답률(83.7%)과 다중 근거 오답 유형을 진단하며, 중단 시 완료 문항을 재사용해 이어 채점합니다.' },
  ],
}

const DIAGRAM_CAPTIONS: Record<ProjectSlug, string> = {
  'wiki-agent': '도식 1. 훅 기반 규칙 주입, 하이브리드+그래프 검색, Jev 판단 게이트와 실패 폴백 구조.',
  'ai-generation':
    '도식 2. 개념 도식(예시 패턴) — 변화량이 적은 중간 샘플링 구간을 MagCache로 생략하고 조건부·비조건부 캐시를 격리하는 구조.',
  'video-translate-overlay-2':
    '도식 3. v0.1.17 4단계 학습 아키텍처 — 온디바이스 STT·용어 교정 자막, 8종 샌드박스 시각화 튜터, 서버리스 LAN 암호화 동기화, 그라운딩 추천.',
  'rfg-rag': '도식 4. 공공 RFP 98건·Test 872문항 기준 4단계 분리 채점과 중단 재개 실행 파이프라인.',
}

function ArrowDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <marker id={`${idPrefix}-muted`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#64748B" />
      </marker>
      <marker id={`${idPrefix}-cobalt`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1D4ED8" />
      </marker>
      <marker id={`${idPrefix}-amber`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
        <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#B45309" />
      </marker>
    </defs>
  )
}

/* IMPORTANT: ONLY opacity on <g>, NEVER fill/stroke (prevents SVG text stroke bleed) */
function groupProps(activeStep: number | null, stepIndex: number) {
  const isDimmed = activeStep !== null && activeStep !== stepIndex
  return {
    opacity: isDimmed ? 0.42 : 1,
    style: { transition: 'opacity 220ms ease' },
  }
}

function boxProps(activeStep: number | null, stepIndex: number, isFocal = false) {
  const isActive = activeStep === stepIndex
  return {
    fill: isActive ? '#EFF4FF' : isFocal ? '#F5F8FF' : '#FFFFFF',
    stroke: isActive ? '#1D4ED8' : isFocal ? '#93C5FD' : '#D5D3CA',
    strokeWidth: isActive ? 2.2 : 1.4,
    style: { transition: 'fill 220ms ease, stroke 220ms ease' },
  }
}

function WikiAgentSchematic({ activeStep }: { activeStep: number | null }) {
  return (
    <svg viewBox="0 0 920 375" className="w-full h-auto block" role="img" aria-label="wiki-agent 시스템 아키텍처">
      <ArrowDefs idPrefix="wiki" />
      <rect x="0" y="0" width="920" height="375" rx="8" fill="#FAFAF8" />

      <g {...groupProps(activeStep, 0)}>
        <rect x="24" y="38" width="176" height="96" rx="10" {...boxProps(activeStep, 0)} />
        <text x="40" y="70" fill="#111318" fontSize="15" fontWeight="700">에이전트 훅 진입</text>
        <text x="40" y="94" fill="#343A46" fontSize="12.5">세션 시작 · 요청 처리</text>
        <text x="40" y="114" fill="#343A46" fontSize="12.5">도구 실행 직전 규칙 주입</text>
      </g>

      <line x1="200" y1="86" x2="236" y2="86" stroke={activeStep === 1 ? '#1D4ED8' : '#64748B'} strokeWidth="1.8" markerEnd={activeStep === 1 ? 'url(#wiki-cobalt)' : 'url(#wiki-muted)'} />

      <g {...groupProps(activeStep, 1)}>
        <rect x="240" y="38" width="194" height="96" rx="10" {...boxProps(activeStep, 1)} />
        <text x="256" y="70" fill="#111318" fontSize="15" fontWeight="700">하이브리드 근거 검색</text>
        <text x="256" y="94" fill="#343A46" fontSize="12.5">BM25 + 임베딩 검색</text>
        <text x="256" y="114" fill="#343A46" fontSize="12.5">연결 위키 그래프 확장</text>
      </g>

      <line x1="434" y1="86" x2="470" y2="86" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#wiki-cobalt)" />

      <g {...groupProps(activeStep, 2)}>
        <rect x="474" y="28" width="208" height="114" rx="10" {...boxProps(activeStep, 2, true)} />
        <text x="490" y="56" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">DECISION GATE</text>
        <text x="490" y="81" fill="#111318" fontSize="15.5" fontWeight="700">Jev 판단 전용 모델</text>
        <text x="490" y="104" fill="#343A46" fontSize="12.5">근거 유용성 · 추가 탐색 판정</text>
        <text x="490" y="125" fill="#1D4ED8" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">89.6% → 100%</text>
      </g>

      <line x1="682" y1="86" x2="718" y2="86" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#wiki-cobalt)" />

      <g {...groupProps(activeStep, 4)}>
        <rect x="722" y="38" width="174" height="96" rx="10" {...boxProps(activeStep, 4)} />
        <text x="738" y="70" fill="#111318" fontSize="15" fontWeight="700">브랜치 실행 · 병합</text>
        <text x="738" y="94" fill="#343A46" fontSize="12.5">서버 재검사 · 리뷰 승인</text>
        <text x="738" y="114" fill="#343A46" fontSize="12.5">결정 이력 위키 자동 기록</text>
      </g>

      <g opacity={activeStep !== null && activeStep !== 3 ? 0.42 : 1} style={{ transition: 'opacity 220ms ease' }}>
        <path
          d="M 578 142 L 578 194 L 337 194 L 337 140"
          fill="none"
          stroke="#B45309"
          strokeWidth={activeStep === 3 ? 2.2 : 1.6}
          strokeDasharray="6 4"
          markerEnd="url(#wiki-amber)"
        />
        <rect x="372" y="178" width="198" height="32" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
        <text x="471" y="199" textAnchor="middle" fill="#92400E" fontSize="12.5" fontWeight="700">
          Jev 실패 시 기존 검색 폴백
        </text>
      </g>

      <line x1="24" y1="240" x2="896" y2="240" stroke="#E4E2DA" strokeWidth="1.2" />

      <g {...groupProps(activeStep, 3)}>
        <rect x="24" y="260" width="424" height="88" rx="10" {...boxProps(activeStep, 3)} />
        <text x="42" y="290" fill="#111318" fontSize="14.5" fontWeight="700">코드 레벨 실행 통제 (Deterministic Guard)</text>
        <text x="42" y="313" fill="#343A46" fontSize="12.5">실행 권한 · 호출 횟수 · 재시도 한도는 모델이 아닌 코드가 강제</text>
        <text x="42" y="334" fill="#1D4ED8" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">
          질문 해결률 68% → 85% · 무근거 주장 &lt; 1%
        </text>
      </g>

      <g {...groupProps(activeStep, 4)}>
        <rect x="470" y="260" width="426" height="88" rx="10" {...boxProps(activeStep, 4)} />
        <text x="488" y="290" fill="#111318" fontSize="14.5" fontWeight="700">한국어 번역 오버레이 · 의미 보존 가드레일</text>
        <text x="488" y="313" fill="#343A46" fontSize="12.5">한국식 단위(486M↔4억 8,600만) · 부정어 오탐 규칙 수정</text>
        <text x="488" y="334" fill="#1D4ED8" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">
          영어 잔류: 16/30 → 0/30 (3회) · 실앱 0/424
        </text>
      </g>
    </svg>
  )
}

function AiGenerationSchematic({ activeStep }: { activeStep: number | null }) {
  const steps = Array.from({ length: 30 }, (_, i) => {
    const step = i + 1
    const isCached = step >= 7 && step <= 26 && step % 3 !== 1
    return { step, isCached }
  })

  return (
    <svg viewBox="0 0 920 375" className="w-full h-auto block" role="img" aria-label="MagCache 30스텝 개념 도식 및 캐시 격리 구조">
      <ArrowDefs idPrefix="aigen" />
      <rect x="0" y="0" width="920" height="375" rx="8" fill="#FAFAF8" />

      <text x="24" y="36" fill="#111318" fontSize="14.5" fontWeight="700">
        30스텝 샘플링 개념 도식 (예시 생략 패턴) — 변화량이 작은 중간 구간을 MagCache로 재사용
      </text>
      <text x="896" y="36" textAnchor="end" fill="#1D4ED8" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">
        실측 34.9s → 19.5s (-44.1%)
      </text>

      <rect x="24" y="54" width="872" height="110" rx="10" fill="#FFFFFF" stroke="#D5D3CA" strokeWidth="1.3" />

      {steps.map((item, idx) => {
        const x = 42 + idx * 28
        const highlightEarly = activeStep === 0 && !item.isCached && item.step <= 6
        const highlightCached = activeStep === 1 && item.isCached
        const dimmed =
          (activeStep === 0 && item.step > 6) ||
          (activeStep === 1 && !item.isCached) ||
          (activeStep !== null && activeStep >= 2)
        const fill = highlightEarly ? '#111318' : item.isCached ? '#1D4ED8' : '#CBD5E1'
        const height = item.isCached ? 36 : 56
        const y = item.isCached ? 92 : 72
        return (
          <g key={item.step} opacity={dimmed ? 0.28 : highlightCached || highlightEarly ? 1 : 0.92} style={{ transition: 'opacity 220ms ease' }}>
            <rect x={x} y={y} width="21" height={height} rx="3.5" fill={fill} />
            {(item.step === 1 || item.step === 7 || item.step === 15 || item.step === 26 || item.step === 30) && (
              <text x={x + 10.5} y={148} textAnchor="middle" fill="#5F6878" fontSize="11.5" fontFamily="JetBrains Mono Variable, monospace">
                {item.step}
              </text>
            )}
          </g>
        )
      })}

      <rect x="42" y="178" width="13" height="13" rx="2.5" fill="#CBD5E1" />
      <text x="62" y="189" fill="#343A46" fontSize="12.5" fontWeight="500">전체 모델 연산 (초기 구도 형성 · 세부 마감 단계)</text>

      <rect x="356" y="178" width="13" height="13" rx="2.5" fill="#1D4ED8" />
      <text x="376" y="189" fill="#1D4ED8" fontSize="12.5" fontWeight="700">
        MagCache 직전 잔차 재사용 (사전 측정 변화 비율 기반 오차 누적 제어)
      </text>

      <line x1="24" y1="214" x2="896" y2="214" stroke="#E4E2DA" strokeWidth="1.2" />

      <g {...groupProps(activeStep, 3)}>
        <rect x="24" y="234" width="204" height="112" rx="10" {...boxProps(activeStep, 3, true)} />
        <text x="42" y="262" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">JOB LIFECYCLE</text>
        <text x="42" y="286" fill="#111318" fontSize="15" fontWeight="700">새 이미지 생성 시작</text>
        <text x="42" y="309" fill="#343A46" fontSize="12.5">요청마다 캐시 상태 초기화</text>
        <text x="42" y="329" fill="#343A46" fontSize="12.5">이전 이미지 잔류 오염 차단</text>
      </g>

      <path d="M 228 268 L 270 268" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#aigen-cobalt)" />
      <path d="M 228 312 L 270 312" stroke="#64748B" strokeWidth="1.6" markerEnd="url(#aigen-muted)" />

      <g {...groupProps(activeStep, 2)}>
        <rect x="274" y="234" width="346" height="50" rx="8" {...boxProps(activeStep, 2)} />
        <text x="292" y="256" fill="#111318" fontSize="14" fontWeight="700">조건부 추론 (Conditional) 전용 캐시</text>
        <text x="292" y="274" fill="#343A46" fontSize="12">프롬프트 반영 경로의 잔차만 독립 저장 · 참조</text>
      </g>

      <g {...groupProps(activeStep, 2)}>
        <rect x="274" y="296" width="346" height="50" rx="8" {...boxProps(activeStep, 2)} />
        <text x="292" y="318" fill="#111318" fontSize="14" fontWeight="700">비조건부 추론 (Unconditional) 전용 캐시</text>
        <text x="292" y="336" fill="#343A46" fontSize="12">CFG 비조건부 경로를 분리해 상호 오염 방지</text>
      </g>

      <path d="M 620 260 L 664 284" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#aigen-cobalt)" />
      <path d="M 620 320 L 664 294" stroke="#64748B" strokeWidth="1.6" markerEnd="url(#aigen-muted)" />

      <g {...groupProps(activeStep, 3)}>
        <rect x="668" y="234" width="228" height="112" rx="10" {...boxProps(activeStep, 3)} />
        <text x="686" y="264" fill="#111318" fontSize="15" fontWeight="700">품질 검증 · 기본 적용</text>
        <text x="686" y="288" fill="#343A46" fontSize="12.5">RTX 3080 10GB · 16회 실측</text>
        <text x="686" y="310" fill="#1D4ED8" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">
          태그 충족 92.4 → 92.5
        </text>
        <text x="686" y="331" fill="#5F6878" fontSize="12">구도·디테일 유지 확인</text>
      </g>
    </svg>
  )
}

function VideoTranslateSchematic({ activeStep }: { activeStep: number | null }) {
  return (
    <svg viewBox="0 0 920 355" className="w-full h-auto block" role="img" aria-label="video-translate-overlay-2 4단계 AI 학습 아키텍처">
      <ArrowDefs idPrefix="vto" />
      <rect x="0" y="0" width="920" height="355" rx="8" fill="#FAFAF8" />

      <g {...groupProps(activeStep, 0)}>
        <rect x="24" y="34" width="194" height="122" rx="10" {...boxProps(activeStep, 0)} />
        <text x="40" y="61" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 1 · PRE-WATCH</text>
        <text x="40" y="85" fill="#111318" fontSize="14.5" fontWeight="700">온디바이스 STT · 번역</text>
        <text x="40" y="108" fill="#343A46" fontSize="12">whisper.cpp (Vulkan / ARM64)</text>
        <text x="40" y="126" fill="#343A46" fontSize="12">용어표 · 오인식(ReLU) 교정</text>
        <text x="40" y="146" fill="#1D4ED8" fontSize="12" fontWeight="700">300~400원/h · 23분 74초</text>
      </g>

      <line x1="218" y1="95" x2="246" y2="95" stroke="#1D4ED8" strokeWidth="1.9" markerEnd="url(#vto-cobalt)" />

      <g {...groupProps(activeStep, 1)}>
        <rect x="250" y="26" width="204" height="138" rx="10" {...boxProps(activeStep, 1, true)} />
        <text x="266" y="54" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 2 · AI TUTOR</text>
        <text x="266" y="79" fill="#111318" fontSize="15" fontWeight="700">8종 샌드박스 시각화</text>
        <text x="266" y="102" fill="#343A46" fontSize="12">형태소 조사 분리 · 문맥 스트리밍</text>
        <text x="266" y="120" fill="#343A46" fontSize="12">SVG·흐름도·표·KaTeX·시연 분기</text>
        <text x="266" y="138" fill="#343A46" fontSize="12">외부 차단 격리 샌드박스 실행</text>
        <text x="266" y="156" fill="#1D4ED8" fontSize="12" fontWeight="700">SQLite 영구 저장 · 재열람 0원</text>
      </g>

      <line x1="454" y1="95" x2="482" y2="95" stroke="#1D4ED8" strokeWidth="1.9" markerEnd="url(#vto-cobalt)" />

      <g {...groupProps(activeStep, 2)}>
        <rect x="486" y="34" width="194" height="122" rx="10" {...boxProps(activeStep, 2)} />
        <text x="502" y="61" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 3 · SUMMARY</text>
        <text x="502" y="85" fill="#111318" fontSize="14.5" fontWeight="700">구조화 요약 · LAN 동기화</text>
        <text x="502" y="108" fill="#343A46" fontSize="12">6개 학습 항목 원클릭 정리</text>
        <text x="502" y="126" fill="#343A46" fontSize="12">중간 서버 없는 직접 암호화 전송</text>
        <text x="502" y="146" fill="#1D4ED8" fontSize="12" fontWeight="700">1시간 약 7원 · 재열람 0원</text>
      </g>

      <line x1="680" y1="95" x2="708" y2="95" stroke="#1D4ED8" strokeWidth="1.9" markerEnd="url(#vto-cobalt)" />

      <g {...groupProps(activeStep, 3)}>
        <rect x="712" y="34" width="184" height="122" rx="10" {...boxProps(activeStep, 3)} />
        <text x="728" y="61" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 4 · NEXT</text>
        <text x="728" y="85" fill="#111318" fontSize="14.5" fontWeight="700">그라운딩 후속 추천</text>
        <text x="728" y="108" fill="#343A46" fontSize="12">Google Search 그라운딩</text>
        <text x="728" y="126" fill="#343A46" fontSize="12">YouTube 5분+ 공개 강연 검증</text>
        <text x="728" y="146" fill="#1D4ED8" fontSize="12" fontWeight="700">A/B 등급 · 근거 인용문 제시</text>
      </g>

      <line x1="24" y1="202" x2="896" y2="202" stroke="#E4E2DA" strokeWidth="1.2" />

      <g {...groupProps(activeStep, 2)}>
        <rect x="24" y="224" width="430" height="106" rx="10" {...boxProps(activeStep, 2)} />
        <text x="42" y="254" fill="#111318" fontSize="14.5" fontWeight="700">보안 경계 분리 (Keystore · 서버리스 LAN)</text>
        <text x="42" y="278" fill="#343A46" fontSize="12.5">Gemini 개인키는 Android Keystore · Windows 자격 증명 관리자에 격리</text>
        <text x="42" y="298" fill="#343A46" fontSize="12.5">Google 로그인은 소유자 확인 전용 · 개인키·쿠키는 동기화 대상에서 제외</text>
        <text x="42" y="318" fill="#1D4ED8" fontSize="12" fontWeight="700">완성 자막 · 요약 · 재생 위치만 로컬 네트워크 직접 암호화 전송</text>
      </g>

      <g opacity={activeStep !== null && activeStep !== 3 ? 0.45 : 1} style={{ transition: 'opacity 220ms ease' }}>
        <rect x="476" y="224" width="420" height="106" rx="10" fill="#FFFFFF" stroke="#D5D3CA" strokeWidth="1.3" />
        <text x="494" y="254" fill="#111318" fontSize="14.5" fontWeight="700">배포 · 자동 업데이트 · 검증 경계 (v0.1.17)</text>
        <text x="494" y="278" fill="#343A46" fontSize="12.5">정식 배포: Windows(.exe) · Android(.apk) + 자동 업데이트 알림</text>
        <text x="494" y="298" fill="#343A46" fontSize="12.5">실험 버전: macOS(.dmg) · iOS(.ipa) — 동기화 미지원 한계 별도 명시</text>
        <text x="494" y="318" fill="#5F6878" fontSize="12" fontWeight="600">SHA256SUMS 릴리스 · 중단 재개 · 199개 자동화 검사 기반</text>
      </g>
    </svg>
  )
}

function RfgRagSchematic({ activeStep }: { activeStep: number | null }) {
  return (
    <svg viewBox="0 0 920 370" className="w-full h-auto block" role="img" aria-label="입찰메이트 4단계 평가 파이프라인">
      <ArrowDefs idPrefix="rfg" />
      <rect x="0" y="0" width="920" height="370" rx="8" fill="#FAFAF8" />

      <g {...groupProps(activeStep, 0)}>
        <rect x="24" y="38" width="186" height="104" rx="10" {...boxProps(activeStep, 0)} />
        <text x="40" y="68" fill="#111318" fontSize="14.5" fontWeight="700">검수 평가 데이터셋</text>
        <text x="40" y="92" fill="#343A46" fontSize="12.5">공공 RFP 98건 (PDF·HWP)</text>
        <text x="40" y="112" fill="#343A46" fontSize="12.5">답변 가능 Test 872문항</text>
        <text x="40" y="131" fill="#5F6878" fontSize="11.5" fontFamily="JetBrains Mono Variable, monospace">생성 방식 3종 비교 확정</text>
      </g>

      <line x1="210" y1="90" x2="242" y2="90" stroke="#64748B" strokeWidth="1.6" markerEnd="url(#rfg-muted)" />

      <g {...groupProps(activeStep, 1)}>
        <rect x="246" y="38" width="194" height="104" rx="10" {...boxProps(activeStep, 1)} />
        <text x="262" y="65" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 1 · RETRIEVAL</text>
        <text x="262" y="88" fill="#111318" fontSize="14.5" fontWeight="700">문서 · 근거 조각 검색</text>
        <text x="262" y="111" fill="#343A46" fontSize="12.5">Doc Recall@10: 99.4%</text>
        <text x="262" y="130" fill="#343A46" fontSize="12.5">Chunk Recall@10: 93.7%</text>
      </g>

      <line x1="440" y1="90" x2="472" y2="90" stroke="#64748B" strokeWidth="1.6" markerEnd="url(#rfg-muted)" />

      <g {...groupProps(activeStep, 2)}>
        <rect x="476" y="38" width="192" height="104" rx="10" {...boxProps(activeStep, 2)} />
        <text x="492" y="65" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 2–3 · CONTEXT</text>
        <text x="492" y="88" fill="#111318" fontSize="14.5" fontWeight="700">근거 전달 · 충실성</text>
        <text x="492" y="111" fill="#343A46" fontSize="12.5">Evidence Coverage: 91.5%</text>
        <text x="492" y="130" fill="#343A46" fontSize="12.5">Faithfulness: 76.9%</text>
      </g>

      <line x1="668" y1="90" x2="700" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#rfg-cobalt)" />

      <g {...groupProps(activeStep, 3)}>
        <rect x="704" y="30" width="192" height="118" rx="10" {...boxProps(activeStep, 3, true)} />
        <text x="720" y="59" fill="#1D4ED8" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">STAGE 4 · DIAGNOSIS</text>
        <text x="720" y="84" fill="#111318" fontSize="15.5" fontWeight="700">최종 정답률 83.7%</text>
        <text x="720" y="108" fill="#343A46" fontSize="12.5">다중 근거 종합 질문에</text>
        <text x="720" y="128" fill="#343A46" fontSize="12.5">오답 집중 원인 특정</text>
      </g>

      <line x1="24" y1="194" x2="896" y2="194" stroke="#E4E2DA" strokeWidth="1.2" />

      <g {...groupProps(activeStep, 3)}>
        <rect x="24" y="218" width="466" height="122" rx="10" {...boxProps(activeStep, 3)} />
        <text x="42" y="250" fill="#111318" fontSize="15" fontWeight="700">중단 재개(Resume) 평가 실행 파이프라인</text>
        <text x="42" y="276" fill="#343A46" fontSize="12.5">872건 대량 채점 중 API 오류나 실행 중단이 발생해도</text>
        <text x="42" y="297" fill="#343A46" fontSize="12.5">완료된 문항 결과를 보관·재사용하고 미완료 문항만 이어서 실행</text>
        <text x="42" y="323" fill="#1D4ED8" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">
          RAGAS · Langfuse 추적 · 평가 보고서 4종 발행
        </text>
      </g>

      <g opacity={activeStep !== null && activeStep !== 3 ? 0.45 : 1} style={{ transition: 'opacity 220ms ease' }}>
        <rect x="514" y="218" width="382" height="122" rx="10" fill="#FFFFFF" stroke="#D5D3CA" strokeWidth="1.3" />
        <text x="532" y="250" fill="#111318" fontSize="15" fontWeight="700">운영 비용 · 응답 지연 실측</text>
        <text x="532" y="278" fill="#1D4ED8" fontSize="13.5" fontWeight="700" fontFamily="JetBrains Mono Variable, monospace">응답 시간: p50 5.0초 · p90 6.9초</text>
        <text x="532" y="301" fill="#343A46" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono Variable, monospace">언어 모델 비용: $0.72 / 1,000건</text>
        <text x="532" y="324" fill="#5F6878" fontSize="12">지연 대부분이 질문 다듬기·답변 2회 호출 구간에서 발생</text>
      </g>
    </svg>
  )
}

export function ProjectDiagram({ slug }: DiagramProps) {
  const reduced = useReducedMotion()
  const steps = DIAGRAM_STEPS[slug]
  const [activeStep, setActiveStep] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    setActiveStep(null)
    setPlaying(false)
  }, [slug])

  useEffect(() => {
    if (!playing || reduced) return
    const timer = window.setTimeout(() => {
      setActiveStep((prev) => {
        if (prev === null) return 0
        if (prev >= steps.length - 1) {
          setPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, 2400)
    return () => window.clearTimeout(timer)
  }, [playing, activeStep, steps.length, reduced])

  function handlePlayPause() {
    if (playing) {
      setPlaying(false)
      return
    }
    if (activeStep === null || activeStep >= steps.length - 1) {
      setActiveStep(0)
    }
    setPlaying(true)
  }

  function handlePrev() {
    setPlaying(false)
    setActiveStep((prev) => (prev === null ? 0 : Math.max(0, prev - 1)))
  }

  function handleNext() {
    setPlaying(false)
    setActiveStep((prev) => (prev === null ? 0 : Math.min(steps.length - 1, prev + 1)))
  }

  function handleReset() {
    setPlaying(false)
    setActiveStep(null)
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLElement>) {
    if (reduced || e.metaKey || e.ctrlKey || e.altKey) return
    const tag = (e.target as HTMLElement | null)?.tagName
    if (tag === 'INPUT' || tag === 'TEXTAREA') return
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    } else if (e.key === 'Home') {
      e.preventDefault()
      setPlaying(false)
      setActiveStep(0)
    } else if (e.key === 'End') {
      e.preventDefault()
      setPlaying(false)
      setActiveStep(steps.length - 1)
    } else if (e.key === 'r' || e.key === 'R') {
      e.preventDefault()
      handleReset()
    }
  }

  return (
    <figure
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="인터랙티브 아키텍처 도식 (좌우 방향키로 단계 이동, R로 초기화)"
      className="editorial-sheet rounded-xl overflow-hidden"
    >
      {/* Interactive step playback controls (hidden cleanly under reduced-motion) */}
      {!reduced && (
        <div className="px-5 sm:px-6 py-4 border-b border-[var(--color-line)] bg-[var(--color-paper-muted)] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePlayPause}
                aria-pressed={playing}
                className="pressable btn-outline inline-flex items-center gap-2 rounded-lg bg-white border border-[var(--color-line-strong)] px-3.5 py-2 text-sm font-semibold text-[var(--color-ink)] cursor-pointer"
              >
                {playing ? (
                  <Pause className="w-4 h-4 text-[var(--color-cobalt)]" strokeWidth={2} aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 text-[var(--color-cobalt)]" strokeWidth={2} aria-hidden="true" />
                )}
                <span>{playing ? '일시정지' : '단계별 흐름 보기'}</span>
              </button>
              <button
                type="button"
                onClick={handlePrev}
                disabled={activeStep === 0}
                aria-label="이전 단계"
                className="pressable btn-outline rounded-lg bg-white border border-[var(--color-line-strong)] p-2 text-[var(--color-ink-body)] disabled:opacity-35 cursor-pointer"
              >
                <SkipBack className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={activeStep === steps.length - 1}
                aria-label="다음 단계"
                className="pressable btn-outline rounded-lg bg-white border border-[var(--color-line-strong)] p-2 text-[var(--color-ink-body)] disabled:opacity-35 cursor-pointer"
              >
                <SkipForward className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
              </button>
              {activeStep !== null && (
                <button
                  type="button"
                  onClick={handleReset}
                  aria-label="전체 보기"
                  className="pressable btn-outline inline-flex items-center gap-1.5 rounded-lg bg-white border border-[var(--color-line-strong)] px-3 py-2 text-sm font-medium text-[var(--color-ink-body)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>전체</span>
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="단계 직접 선택">
              {steps.map((s, idx) => {
                const isSelected = activeStep === idx
                return (
                  <button
                    key={s.title}
                    type="button"
                    onClick={() => {
                      setPlaying(false)
                      setActiveStep(idx)
                    }}
                    aria-pressed={isSelected}
                    className={`pressable font-mono text-sm px-3 py-1 rounded-md border cursor-pointer transition-colors duration-150 ${
                      isSelected
                        ? 'bg-[var(--color-cobalt)] border-[var(--color-cobalt)] text-white font-bold'
                        : 'bg-white border-[var(--color-line)] text-[var(--color-ink-body)] hover:border-[var(--color-line-strong)]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
          </div>

          <div
            role="status"
            aria-live="polite"
            className="min-h-[28px] text-[15px] text-[var(--color-ink-body)] leading-relaxed"
          >
            {activeStep !== null ? (
              <span>
                <strong className="text-[var(--color-cobalt)] font-bold">{steps[activeStep].title}</strong> —{' '}
                {steps[activeStep].detail}
              </span>
            ) : (
              <span>전체 구조 표시 중 · 재생 버튼이나 단계 번호를 눌러 흐름을 따라갈 수 있습니다</span>
            )}
          </div>
        </div>
      )}

      <div className="p-4 sm:p-6 overflow-x-auto bg-[#FAFAF8]">
        <div className="min-w-[680px]">
          {slug === 'wiki-agent' && <WikiAgentSchematic activeStep={activeStep} />}
          {slug === 'ai-generation' && <AiGenerationSchematic activeStep={activeStep} />}
          {slug === 'video-translate-overlay-2' && <VideoTranslateSchematic activeStep={activeStep} />}
          {slug === 'rfg-rag' && <RfgRagSchematic activeStep={activeStep} />}
        </div>
      </div>

      <figcaption className="px-5 sm:px-6 py-3.5 border-t border-[var(--color-line)] bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-[var(--color-ink-muted)] leading-relaxed">
        <span>{DIAGRAM_CAPTIONS[slug]}</span>
        <span className="md:hidden shrink-0">좌우로 스크롤해 전체 도식 보기</span>
      </figcaption>
    </figure>
  )
}
