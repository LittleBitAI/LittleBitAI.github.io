import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ProjectCaseStudy } from '../data/portfolio'

interface StagePreviewProps {
  project: ProjectCaseStudy
}

function AiGenerationVisualStage() {
  const reduced = useReducedMotion()
  const steps = Array.from({ length: 30 }, (_, i) => {
    const step = i + 1
    const cached = step >= 7 && step <= 26 && step % 3 !== 1
    return { step, cached }
  })

  return (
    <div className="w-full h-full flex flex-col justify-between p-7 sm:p-10 bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[15px] font-semibold text-[var(--color-ink)]">
          MagCache 30스텝 개념 도식 (예시 생략 패턴)
        </span>
        <span className="font-mono text-sm font-semibold text-[var(--color-cobalt)]">RTX 3080 · Diffusers</span>
      </div>

      <div className="my-auto py-8 space-y-7">
        <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] sm:grid-cols-[repeat(30,minmax(0,1fr))] gap-1.5 items-end h-36 px-1">
          {steps.map((s, idx) => (
            <motion.div
              key={s.step}
              initial={reduced ? false : { scaleY: 0.25, opacity: 0 }}
              animate={{ scaleY: 1, opacity: 1 }}
              transition={{
                duration: 0.4,
                delay: reduced ? 0 : idx * 0.014,
                ease: [0.23, 1, 0.32, 1],
              }}
              style={{
                height: s.cached ? '58%' : '100%',
                transformOrigin: 'bottom',
              }}
              className={`rounded-sm ${s.cached ? 'bg-[var(--color-cobalt)]' : 'bg-[#CBD5E1]'}`}
              title={`Step ${s.step}: ${s.cached ? 'MagCache 재사용' : '전체 연산'}`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[var(--color-line)] border-t border-b border-[var(--color-line)] py-4">
          <div className="pb-3 sm:pb-0 sm:pr-5">
            <div className="text-[15px] font-bold text-[var(--color-cobalt)]">Conditional 전용 캐시 슬롯</div>
            <div className="text-sm text-[var(--color-ink-body)] mt-1">프롬프트 반영 경로의 잔차만 독립 보관</div>
          </div>
          <div className="pt-3 sm:pt-0 sm:pl-5">
            <div className="text-[15px] font-bold text-[var(--color-ink)]">Unconditional 전용 캐시 슬롯</div>
            <div className="text-sm text-[var(--color-ink-body)] mt-1">생성 요청마다 초기화해 이전 오염 차단</div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--color-ink-muted)]">
        <span className="inline-flex items-center gap-2">
          <span className="w-3 h-3 rounded-xs bg-[#CBD5E1]" aria-hidden="true" />
          초기·마감 전체 연산
        </span>
        <span className="inline-flex items-center gap-2 font-medium text-[var(--color-cobalt)]">
          <span className="w-3 h-3 rounded-xs bg-[var(--color-cobalt)]" aria-hidden="true" />
          MagCache 잔차 재사용 구간
        </span>
      </div>
    </div>
  )
}

export function RagPipelineSvgExhibit({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`w-full h-full flex flex-col justify-between bg-white ${compact ? 'p-6' : 'p-7 sm:p-10'}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[15px] font-semibold text-[var(--color-ink)]">
          공공 RFP 98건 · 4단계 분리 평가 파이프라인
        </span>
        <span className="font-mono text-sm font-semibold text-[var(--color-cobalt)]">RAGAS · Langfuse</span>
      </div>

      <svg
        viewBox="0 0 680 250"
        className="w-full h-auto my-auto block"
        role="img"
        aria-label="입찰메이트 4단계 RAG 분리 평가 흐름 도식"
      >
        <defs>
          <marker id="rag-exhibit-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#1D4ED8" />
          </marker>
        </defs>

        <line x1="84" y1="68" x2="588" y2="68" stroke="#93C5FD" strokeWidth="2.5" markerEnd="url(#rag-exhibit-arrow)" />

        {[
          { x: 24, code: '01', title: '문서 · 청크 탐색', sub: 'Kiwi BM25 + KURE-v1', barW: 560, focal: false },
          { x: 192, code: '02', title: '근거 전달 검증', sub: '컨텍스트 도달 정합성', barW: 516, focal: false },
          { x: 360, code: '03', title: '근거 충실성', sub: '근거 기반 발화 채점', barW: 432, focal: false },
          { x: 528, code: '04', title: '정답 · 오답 진단', sub: '다중 근거 병목 특정', barW: 472, focal: true },
        ].map((node, i) => (
          <g key={node.code}>
            <circle
              cx={node.x + 60}
              cy={68}
              r={node.focal ? 10 : 7.5}
              fill={node.focal ? '#1D4ED8' : '#FFFFFF'}
              stroke="#1D4ED8"
              strokeWidth="2.5"
            />
            <text
              x={node.x + 60}
              y={40}
              textAnchor="middle"
              fill="#1D4ED8"
              fontSize="12"
              fontWeight="600"
              fontFamily="JetBrains Mono Variable, monospace"
            >
              STAGE {node.code}
            </text>
            <text
              x={node.x + 60}
              y={104}
              textAnchor="middle"
              fill="#111318"
              fontSize="14.5"
              fontWeight="700"
            >
              {node.title}
            </text>
            <text
              x={node.x + 60}
              y={124}
              textAnchor="middle"
              fill="#5F6878"
              fontSize="12"
            >
              {node.sub}
            </text>

            <rect x={24} y={150 + i * 22} width={632} height="12" rx="4" fill="#ECEAE3" />
            <rect
              x={24}
              y={150 + i * 22}
              width={node.barW}
              height="12"
              rx="4"
              fill={node.focal ? '#1D4ED8' : '#94A3B8'}
            />
          </g>
        ))}
      </svg>

      <div className="text-sm text-[var(--color-ink-muted)]">
        중단 재개(Resume) 채점 캐시 · GitHub 평가 보고서 PDF 4종 공개
      </div>
    </div>
  )
}

export function StagePreview({ project }: StagePreviewProps) {
  const reduced = useReducedMotion()

  return (
    <div className="h-full w-full flex flex-col justify-between overflow-hidden rounded-xl editorial-sheet shadow-[0_10px_36px_rgba(17,19,24,0.06)]">
      {/* Main 16:10 visual stage — real dark software UIs pop naturally on crisp paper */}
      <div className="relative flex-1 sm:min-h-[420px] xl:min-h-[520px] overflow-hidden bg-[#14171F]">
        {project.slug === 'wiki-agent' && (
          <div className="w-full h-full p-5 sm:p-7 flex items-center justify-center bg-[#14171F]">
            <motion.div
              initial={reduced ? false : { scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
              className="w-full rounded-lg overflow-hidden shadow-2xl border border-white/10 bg-black"
            >
              <img
                src="./images/wiki-app-whole.webp"
                alt="wiki-agent 데스크톱 앱 전체 화면"
                className="w-full h-auto block"
              />
            </motion.div>
          </div>
        )}

        {project.slug === 'ai-generation' && <AiGenerationVisualStage />}

        {project.slug === 'video-translate-overlay-2' && (
          <div className="w-full h-full p-5 sm:p-7 flex flex-col sm:flex-row items-center justify-center gap-5 bg-[#14171F]">
            <motion.div
              initial={reduced ? false : { x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.36, ease: [0.23, 1, 0.32, 1] }}
              className="w-full sm:w-[70%] rounded-lg overflow-hidden shadow-2xl border border-white/10 bg-black"
            >
              <img
                src="./images/vto-explain-cls.webp"
                alt="video-translate-overlay-2 Windows AI 개념 튜터 및 구조 SVG 화면"
                className="w-full h-auto block"
              />
            </motion.div>
            <motion.div
              initial={reduced ? false : { x: 10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.38, delay: reduced ? 0 : 0.05, ease: [0.23, 1, 0.32, 1] }}
              className="w-[155px] sm:w-[27%] shrink-0 rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black"
            >
              <img
                src="./images/vto-mobile-demo.webp"
                alt="video-translate-overlay-2 Android 실기기 인터랙티브 수식 시연 화면"
                className="w-full h-auto block"
              />
            </motion.div>
          </div>
        )}

        {project.slug === 'rfg-rag' && <RagPipelineSvgExhibit />}
      </div>

      {/* Bottom stage bar linking directly to case study */}
      <div className="px-6 sm:px-7 py-5 border-t border-[var(--color-line)] bg-[var(--color-paper-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0 space-y-1">
          <div className="text-lg font-bold text-[var(--color-ink)] truncate">{project.title}</div>
          <p className="text-[15px] text-[var(--color-ink-body)] sm:line-clamp-1 leading-relaxed">
            {project.stageLine}
          </p>
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="pressable btn-ink inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-5 py-2.5 text-[15px] font-semibold no-underline shrink-0"
        >
          <span>케이스 스터디 열기</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
