import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageTransition } from '../components/PageTransition'
import { ENGINEERING_WALKTHROUGHS, TEAM_ACTIVITIES } from '../data/portfolio'

export function EngineeringPage() {
  const [activeId, setActiveId] = useState(ENGINEERING_WALKTHROUGHS[0].id)
  const active = ENGINEERING_WALKTHROUGHS.find((w) => w.id === activeId) ?? ENGINEERING_WALKTHROUGHS[0]
  const reduced = useReducedMotion()

  return (
    <PageTransition>
      <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-12 xl:py-16 space-y-20">
        {/* Page Header */}
        <div className="pb-8 border-b border-[var(--color-line)] space-y-4">
          <h1 className="text-4xl xl:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]">
            엔지니어링 방식
          </h1>
          <p className="text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.82] max-w-[60ch]">
            개발과 평가 과정에서 마주친 오류와 병목을 어떻게 추적하고 고쳤는지 정리했습니다. 왼쪽 항목을 누르면 단계별 기록이 열립니다.
          </p>
        </div>

        {/* 1920x1080 Split: Unboxed Editorial Left Index + Crisp White Right Dossier Sheet */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-start">
          <div
            className="lg:col-span-5 divide-y divide-[var(--color-line)] border-t border-b border-[var(--color-line)]"
            role="tablist"
            aria-label="엔지니어링 문제 해결 기록"
          >
            {ENGINEERING_WALKTHROUGHS.map((item, idx) => {
              const isSelected = item.id === active.id
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`row-hover relative w-full text-left px-6 py-6 cursor-pointer border-0 transition-colors duration-150 space-y-2.5 ${
                    isSelected ? 'bg-[var(--color-cobalt-wash)]' : 'bg-transparent'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="eng-active-bar"
                      transition={{ type: 'spring', duration: 0.34, bounce: 0 }}
                      className="absolute left-0 top-2 bottom-2 w-[3.5px] rounded-full bg-[var(--color-cobalt)]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-sm tabular-nums shrink-0 ${
                        isSelected ? 'text-[var(--color-cobalt)] font-bold' : 'text-[var(--color-ink-muted)]'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <h2 className="text-lg xl:text-[20px] font-bold leading-[1.4] text-[var(--color-ink)]">
                      {item.title}
                    </h2>
                  </div>
                  <p className="text-base text-[var(--color-ink-body)] leading-[1.75] pl-8">
                    {item.thesis}
                  </p>
                </button>
              )
            })}
          </div>

          <div className="lg:col-span-7 editorial-sheet rounded-xl p-7 sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={active.id}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
                transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <div className="pb-5 border-b border-[var(--color-line)] flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-2xl xl:text-[26px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                      {active.caseTitle}
                    </h3>
                    <span className="text-sm font-bold text-[var(--color-cobalt)]">실제 해결 과정</span>
                  </div>

                  <ol className="p-0 list-none divide-y divide-[var(--color-line)]">
                    {active.steps.map((step, i) => (
                      <li key={step.stage} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline">
                        <div className="sm:col-span-3 flex items-baseline gap-2.5">
                          <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">0{i + 1}</span>
                          <span className="text-base font-bold text-[var(--color-ink)]">{step.stage}</span>
                        </div>
                        <p className="sm:col-span-9 text-[17px] text-[var(--color-ink-body)] leading-[1.8]">
                          {step.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="pt-6 border-t border-[var(--color-line)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
                  <p className="text-base font-semibold text-[var(--color-ink)] leading-[1.7] max-w-[48ch]">
                    {active.result}
                  </p>
                  {active.relatedSlug ? (
                    <Link
                      to={`/projects/${active.relatedSlug}`}
                      className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-5 py-2.5 text-[15px] font-semibold no-underline shrink-0"
                    >
                      <span>관련 프로젝트 보기</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </Link>
                  ) : active.relatedRepo ? (
                    <a
                      href={active.relatedRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-5 py-2.5 text-[15px] font-semibold no-underline shrink-0"
                    >
                      <span>저장소 확인</span>
                      <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Team & Competition Records (Open Unboxed 2-Column Editorial Spread) */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pb-5 border-b border-[var(--color-line)]">
            <h2 className="text-2xl xl:text-[30px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
              팀 프로젝트 및 대회 기록
            </h2>
            <span className="text-sm text-[var(--color-ink-muted)]">
              후처리 분리 실험과 다중 모델 앙상블 검증
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-14">
            {TEAM_ACTIVITIES.map((act) => (
              <article
                key={act.title}
                className="border-t-2 border-[var(--color-ink)] pt-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-xl xl:text-[22px] font-bold leading-[1.4] text-[var(--color-ink)]">
                      {act.title}
                    </h3>
                    <span className="font-mono text-sm text-[var(--color-ink-muted)] tabular-nums">
                      {act.period}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-[var(--color-ink-muted)]">{act.role}</div>
                  <div className="font-mono text-[15px] font-bold text-[var(--color-cobalt)] tabular-nums">
                    {act.outcome}
                  </div>
                  <p className="text-[17px] text-[var(--color-ink-body)] leading-[1.82] max-w-[58ch]">
                    {act.summary}
                  </p>
                </div>

                <div>
                  <a
                    href={act.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable btn-outline inline-flex items-center gap-1.5 rounded-lg bg-white border border-[var(--color-line-strong)] px-4 py-2 text-[15px] font-semibold text-[var(--color-ink)] no-underline"
                  >
                    <span>GitHub 저장소 열기</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
