import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  AI_GEN_METHODS,
  RFG_FUNNEL_STAGES,
  WIKI_ABLATION_DATA,
  type ScreenshotItem,
} from '../../data/portfolio'

export function WikiAblationChart() {
  const [activeId, setActiveId] = useState<string>('combined')
  const active = WIKI_ABLATION_DATA.find((c) => c.id === activeId) ?? WIKI_ABLATION_DATA[3]
  const reduced = useReducedMotion()

  return (
    <div className="editorial-sheet rounded-xl overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[var(--color-line)] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h3 className="text-lg xl:text-xl font-bold text-[var(--color-ink)]">
          검색 방식 4종 동일 질문 비교 (Ablation)
        </h3>
        <span className="text-sm text-[var(--color-ink-muted)]">항목을 눌러 조건별 결과를 확인하세요</span>
      </div>

      <div className="divide-y divide-[var(--color-line)]" role="tablist" aria-label="검색 방식 4종 비교">
        {WIKI_ABLATION_DATA.map((cond) => {
          const isSelected = cond.id === active.id
          const isBest = cond.id === 'combined'
          return (
            <button
              key={cond.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(cond.id)}
              className={`row-hover w-full text-left px-6 sm:px-8 py-5 cursor-pointer border-0 transition-colors duration-150 ${
                isSelected ? 'bg-[var(--color-cobalt-wash)]' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-4 mb-3">
                <span className="text-base font-bold text-[var(--color-ink)]">{cond.label}</span>
                <span
                  className={`text-[15px] font-bold tabular-nums shrink-0 ${
                    cond.evidenceRecall !== null ? 'font-mono' : ''
                  } ${isBest || isSelected ? 'text-[var(--color-cobalt)]' : 'text-[var(--color-ink-body)]'}`}
                >
                  {cond.metricDisplay}
                </span>
              </div>

              {cond.evidenceRecall !== null ? (
                <div className="h-2.5 w-full rounded-full bg-[var(--color-paper-tag)] overflow-hidden">
                  <motion.div
                    initial={reduced ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    style={{
                      width: `${cond.evidenceRecall}%`,
                      transformOrigin: 'left center',
                      backgroundColor: isBest ? '#1D4ED8' : isSelected ? '#3B82F6' : '#94A3B8',
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-3 text-sm text-[var(--color-ink-muted)] pt-0.5">
                  <span className="inline-block w-14 border-t-2 border-dashed border-[var(--color-line-strong)]" aria-hidden="true" />
                  <span>{cond.qualitativeNote}</span>
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className="bg-[var(--color-paper-muted)] border-t border-[var(--color-line)] px-6 sm:px-8 py-5 sm:py-6 min-h-[112px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-2"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-bold text-[var(--color-ink)]">{active.label}</span>
              <span
                className={`text-sm font-bold text-[var(--color-cobalt)] tabular-nums ${
                  active.evidenceRecall !== null ? 'font-mono' : ''
                }`}
              >
                {active.evidenceRecall !== null
                  ? `필요 근거 검색률 ${active.evidenceRecall.toFixed(1)}%`
                  : '결합 전 단독 판정 조건'}
              </span>
            </div>
            <p className="text-base text-[var(--color-ink-body)] leading-[1.78] max-w-[68ch]">{active.insight}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function AiGenBenchmarkChart() {
  const [selectedId, setSelectedId] = useState<string>('magcache')
  const selected = AI_GEN_METHODS.find((m) => m.id === selectedId) ?? AI_GEN_METHODS[3]
  const reduced = useReducedMotion()
  const maxSec = 36

  return (
    <div className="editorial-sheet rounded-xl overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[var(--color-line)] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h3 className="text-lg xl:text-xl font-bold text-[var(--color-ink)]">
          캐시 기법 3종 동일 조건 비교 (RTX 3080 10GB)
        </h3>
        <span className="text-sm text-[var(--color-ink-muted)]">기법을 눌러 동작 방식과 판정 사유를 확인하세요</span>
      </div>

      <div className="divide-y divide-[var(--color-line)]" role="tablist" aria-label="디퓨전 캐시 기법 비교">
        {AI_GEN_METHODS.map((row) => {
          const isSelected = row.id === selected.id
          return (
            <button
              key={row.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(row.id)}
              className={`row-hover w-full text-left px-6 sm:px-8 py-5 cursor-pointer border-0 transition-colors duration-150 ${
                isSelected ? 'bg-[var(--color-cobalt-wash)]' : 'bg-white'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="text-base font-bold text-[var(--color-ink)]">{row.name}</span>
                <div className="flex items-center gap-4 text-[15px] tabular-nums">
                  {row.tagScore !== null && (
                    <span className="font-mono text-sm font-medium text-[var(--color-ink-muted)]">
                      태그 충족 {row.tagScore}
                    </span>
                  )}
                  <span
                    className={`font-bold ${row.latencySec !== null ? 'font-mono' : ''} ${
                      row.selected
                        ? 'text-[var(--color-cobalt)]'
                        : row.latencySec === null
                          ? 'text-[var(--color-amber)]'
                          : 'text-[var(--color-ink-body)]'
                    }`}
                  >
                    {row.latencyDisplay}
                  </span>
                </div>
              </div>

              {row.latencySec !== null ? (
                <div className="h-2.5 w-full rounded-full bg-[var(--color-paper-tag)] overflow-hidden">
                  <motion.div
                    initial={reduced ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                    style={{
                      width: `${(row.latencySec / maxSec) * 100}%`,
                      transformOrigin: 'left center',
                      backgroundColor: row.selected ? '#1D4ED8' : '#94A3B8',
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              ) : (
                <div className="flex items-center gap-3 text-sm font-medium text-[var(--color-amber)] pt-0.5">
                  <span className="inline-block w-14 border-t-2 border-dashed border-[var(--color-amber)]/70" aria-hidden="true" />
                  <span>{row.qualitativeStatus}</span>
                </div>
              )}
            </button>
          )
        })}
      </div>

      <div className="bg-[var(--color-paper-muted)] border-t border-[var(--color-line)] px-6 sm:px-8 py-5 sm:py-6 min-h-[126px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={selected.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-2.5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-bold text-[var(--color-ink)]">{selected.name}</span>
              <span
                className={`text-sm font-semibold ${
                  selected.selected
                    ? 'text-[var(--color-cobalt)]'
                    : selected.id === 'baseline'
                      ? 'text-[var(--color-ink-muted)]'
                      : 'text-[var(--color-amber)]'
                }`}
              >
                {selected.selected
                  ? '채택 · 기본 적용'
                  : selected.id === 'baseline'
                    ? '비교 기준선'
                    : '속도 유사 · 원본 변형으로 미채택'}
              </span>
            </div>
            <p className="text-base text-[var(--color-ink-body)] leading-[1.75] max-w-[68ch]">
              <strong className="text-[var(--color-ink)] font-bold">동작 방식:</strong> {selected.mechanism}
            </p>
            <p className="text-base text-[var(--color-ink-body)] leading-[1.75] max-w-[68ch]">
              <strong className="text-[var(--color-ink)] font-bold">관측 결과:</strong> {selected.visualFidelity}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function RagFunnelChart() {
  const [activeId, setActiveId] = useState<string>('final-accuracy')
  const active = RFG_FUNNEL_STAGES.find((s) => s.id === activeId) ?? RFG_FUNNEL_STAGES[3]
  const reduced = useReducedMotion()

  return (
    <div className="editorial-sheet rounded-xl overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[var(--color-line)] flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
        <h3 className="text-lg xl:text-xl font-bold text-[var(--color-ink)]">
          Test 872문항 4단계 분리 평가 퍼널
        </h3>
        <span className="text-sm text-[var(--color-ink-muted)]">단계를 눌러 구간별 진단을 확인하세요</span>
      </div>

      <div className="divide-y divide-[var(--color-line)]" role="tablist" aria-label="RAG 4단계 평가 퍼널">
        {RFG_FUNNEL_STAGES.map((stage) => {
          const isSelected = stage.id === active.id
          const isFocus = stage.id === 'final-accuracy'
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(stage.id)}
              className={`row-hover w-full text-left px-6 sm:px-8 py-5 cursor-pointer border-0 transition-colors duration-150 ${
                isSelected ? 'bg-[var(--color-cobalt-wash)]' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-base font-bold text-[var(--color-ink)]">{stage.label}</span>
                  <span className="font-mono text-sm text-[var(--color-ink-muted)]">{stage.metric}</span>
                </div>
                <span
                  className={`font-mono text-base font-bold tabular-nums shrink-0 ${
                    isFocus || isSelected ? 'text-[var(--color-cobalt)]' : 'text-[var(--color-ink-body)]'
                  }`}
                >
                  {stage.value.toFixed(1)}%
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[var(--color-paper-tag)] overflow-hidden">
                <motion.div
                  initial={reduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                  style={{
                    width: `${stage.value}%`,
                    transformOrigin: 'left center',
                    backgroundColor: isFocus ? '#1D4ED8' : isSelected ? '#3B82F6' : '#94A3B8',
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </button>
          )
        })}
      </div>

      <div className="bg-[var(--color-paper-muted)] border-t border-[var(--color-line)] px-6 sm:px-8 py-5 sm:py-6 min-h-[126px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 5 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-2"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-base font-bold text-[var(--color-ink)]">
                {active.label}{' '}
                <span className="font-mono font-normal text-sm text-[var(--color-ink-muted)]">({active.metric})</span>
              </span>
              <span className="font-mono text-sm font-bold text-[var(--color-cobalt)] tabular-nums">
                {active.value.toFixed(1)}%
              </span>
            </div>
            <p className="text-base text-[var(--color-ink-body)] max-w-[68ch]">{active.description}</p>
            <p className="text-base font-medium text-[var(--color-ink)] max-w-[68ch]">{active.diagnosis}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

export function ScreenshotGallery({ items }: { items: ScreenshotItem[] }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? '')
  const active = items.find((i) => i.id === activeId) ?? items[0]
  const reduced = useReducedMotion()

  if (!active) return null

  return (
    <div className="editorial-sheet rounded-xl overflow-hidden">
      <div
        className="flex flex-wrap items-center gap-2 px-5 py-3.5 border-b border-[var(--color-line)] bg-[var(--color-paper-muted)]"
        role="tablist"
        aria-label="실제 앱 실행 화면"
      >
        {items.map((item) => {
          const isSelected = item.id === active.id
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveId(item.id)}
              className={`pressable relative px-4 py-1.5 rounded-lg text-[15px] font-medium cursor-pointer border transition-colors duration-150 ${
                isSelected
                  ? 'text-white border-[var(--color-ink)]'
                  : 'text-[var(--color-ink-body)] border-[var(--color-line)] bg-white hover:border-[var(--color-line-strong)]'
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="gallery-active-tab"
                  transition={{ type: 'spring', duration: 0.34, bounce: 0 }}
                  className="absolute inset-0 rounded-[7px] bg-[var(--color-ink)]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          )
        })}
      </div>

      <div className="p-5 sm:p-8 bg-[#14171F] flex items-center justify-center min-h-[300px] sm:min-h-[460px]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active.id}
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.985 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className={active.device === 'phone' ? 'max-w-[290px] w-full' : 'w-full max-w-[980px]'}
          >
            <div className={`overflow-hidden shadow-2xl border border-white/10 bg-black ${active.device === 'phone' ? 'rounded-2xl' : 'rounded-lg'}`}>
              <img src={active.src} alt={active.caption} className="w-full h-auto block" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="px-6 py-4 border-t border-[var(--color-line)] bg-white">
        <p className="text-[15px] text-[var(--color-ink-body)] leading-relaxed">{active.caption}</p>
      </div>
    </div>
  )
}
