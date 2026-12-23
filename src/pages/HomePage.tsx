import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CopyEmailButton } from '../components/CopyEmailButton'
import { ProjectLiveDemo } from '../components/demos/ProjectLiveDemos'
import { PageTransition } from '../components/PageTransition'
import { PROFILE, PROJECTS } from '../data/portfolio'

export function HomePage() {
  const [activeIndex, setActiveIndex] = useState(2)
  const activeProject = PROJECTS[activeIndex] ?? PROJECTS[0]
  const reduced = useReducedMotion()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA') return
      if (e.key >= '1' && e.key <= '4') {
        setActiveIndex(Number(e.key) - 1)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <PageTransition>
      {/* HERO: 1920x1080 Wide 4:8 Split — Full-Bleed Animated App Structure First */}
      <section className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-10 xl:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-center">
          {/* Left 4 Columns: Identity + Direct Jump to App Structure vs Troubleshooting */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                <h1 className="text-5xl sm:text-[54px] xl:text-[62px] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--color-ink)]">
                  {PROFILE.name}
                </h1>
                <span className="text-base sm:text-lg font-bold text-[var(--color-cobalt)]">
                  {PROFILE.role}
                </span>
              </div>

              <p className="mt-6 text-2xl xl:text-[28px] font-bold leading-[1.4] tracking-[-0.015em] text-[var(--color-ink)] text-balance">
                {PROFILE.headline}
              </p>

              <p className="mt-4 text-base xl:text-[17px] text-[var(--color-ink-body)] leading-[1.78] text-pretty">
                {PROFILE.subcopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  id="hero-cta"
                  type="button"
                  onClick={() => jumpTo('app-showcase')}
                  className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-5 py-3 text-[15px] font-semibold cursor-pointer border-0"
                >
                  <span>앱 구조 먼저 보기</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo('troubleshooting-band')}
                  className="pressable btn-outline inline-flex items-center gap-2 rounded-lg bg-white text-[var(--color-ink)] border border-[var(--color-line-strong)] px-4 py-3 text-[15px] font-semibold cursor-pointer"
                >
                  <span>트러블슈팅 ↓</span>
                </button>
              </div>
            </div>

            {/* 4-App Quick Switcher for the Large Hero Stage */}
            <div className="pt-5 border-t border-[var(--color-line)]">
              <div className="flex items-center justify-between text-sm text-[var(--color-ink-muted)] mb-2.5">
                <span className="font-semibold text-[var(--color-ink-body)]">앱 구동 미리보기 전환</span>
                <span className="hidden sm:inline font-mono text-[13px]">키보드 1–4</span>
              </div>

              <div
                className="grid grid-cols-2 gap-2"
                role="tablist"
                aria-label="상단 앱 구조 미리보기 전환"
              >
                {PROJECTS.map((project, idx) => {
                  const isActive = idx === activeIndex
                  return (
                    <button
                      key={project.slug}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveIndex(idx)}
                      className={`pressable text-left rounded-lg px-3.5 py-2.5 cursor-pointer border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[var(--color-cobalt-wash)] border-[var(--color-cobalt)]'
                          : 'bg-white border-[var(--color-line)] hover:border-[var(--color-line-strong)]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isActive ? 'text-[var(--color-cobalt)]' : 'text-[var(--color-ink-muted)]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-sm truncate ${
                            isActive ? 'font-bold text-[var(--color-ink)]' : 'font-semibold text-[var(--color-ink-body)]'
                          }`}
                        >
                          {project.shortName}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right 8 Columns (~1000px wide at 1920x1080): Full-Bleed Animated Real App Replica */}
          <div className="lg:col-span-8 space-y-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.slug}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              >
                <ProjectLiveDemo project={activeProject} />
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <span className="text-[15px] text-[var(--color-ink-body)]">
                <strong className="text-[var(--color-ink)] font-bold">{activeProject.title}</strong> — {activeProject.subtitle}
              </span>
              <Link
                to={`/projects/${activeProject.slug}`}
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-cobalt)] hover:underline no-underline shrink-0"
              >
                <span>전체 구조 · 트러블슈팅 보기</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PART 1 (PRIMARY FOCUS): 앱 구조와 실제 구동 (Zero Troubleshooting Mix-in)
          ===================================================================== */}
      <section
        id="app-showcase"
        className="scroll-mt-20 bg-[var(--color-paper-muted)] border-t border-b border-[var(--color-line)] py-16 xl:py-24"
      >
        <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 space-y-12 xl:space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="space-y-3 max-w-[760px]">
              <h2 className="text-3xl sm:text-4xl xl:text-[42px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
                PART 1 · 앱 구조와 실제 구동
              </h2>
              <p className="text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.75]">
                작은 캡처 대신 실제 화면 구조를 인터랙티브 애니메이션으로 재현해, 각 앱이 어떻게 작동하는지 먼저 보여 줍니다.
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpTo('troubleshooting-band')}
              className="self-start lg:self-auto inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-cobalt)] bg-transparent border-0 cursor-pointer hover:underline"
            >
              <span>트러블슈팅은 아래에서 따로 보기</span>
              <ArrowDown className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <div className="relative xl:pl-12 space-y-10">
            <div
              className="hidden xl:block absolute left-3 top-12 bottom-12 w-[2px] bg-[var(--color-line-strong)]"
              aria-hidden="true"
            />

            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={reduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                className="relative bg-white rounded-2xl border border-[var(--color-line)] shadow-[0_10px_34px_rgba(17,19,24,0.04)] p-6 sm:p-8 xl:p-9"
              >
                <span
                  aria-hidden="true"
                  className="hidden xl:flex absolute -left-[49px] top-12 w-7 h-7 rounded-full bg-[var(--color-cobalt)] text-white font-mono text-xs font-bold items-center justify-center"
                >
                  {idx + 1}
                </span>

                {/* Wide 4:8 Split so the Animated App Replica is HUGE & Crystal-Clear */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center">
                  <div className="lg:col-span-4 flex flex-col justify-between gap-7">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-bold bg-[var(--color-cobalt-wash)] text-[var(--color-cobalt)] border border-[var(--color-cobalt-line)]">
                          APP 0{idx + 1} · {project.category}
                        </span>
                        <span className="font-mono text-sm text-[var(--color-ink-muted)] tabular-nums">
                          {project.period}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="font-mono text-sm font-bold text-[var(--color-ink-muted)]">
                          {project.title}
                        </div>
                        <h3 className="text-2xl xl:text-[26px] font-bold leading-[1.35] tracking-[-0.015em] text-[var(--color-ink)] whitespace-pre-line">
                          {project.storyHeadline}
                        </h3>
                      </div>

                      <ul className="p-0 list-none space-y-3">
                        {project.storyBullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-base text-[var(--color-ink-body)] leading-[1.65]"
                          >
                            <Check
                              className="w-4 h-4 text-[var(--color-cobalt)] shrink-0 mt-1.5"
                              strokeWidth={2.5}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-4 py-2.5 text-[15px] font-semibold no-underline"
                      >
                        <span>앱 구조 자세히</span>
                        <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                      </Link>
                      {project.links[0] && (
                        <a
                          href={project.links[0].href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="pressable btn-outline inline-flex items-center gap-1.5 rounded-lg bg-white border border-[var(--color-line-strong)] px-4 py-2.5 text-[15px] font-semibold text-[var(--color-ink)] no-underline"
                        >
                          <span>{project.links[0].label}</span>
                          <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-8">
                    <ProjectLiveDemo project={project} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          PART 2 (SEPARATED BELOW): 트러블슈팅과 실험 검증
          ===================================================================== */}
      <section
        id="troubleshooting-band"
        className="scroll-mt-20 bg-[var(--color-paper)] py-16 xl:py-24"
      >
        <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 pb-8 border-b-2 border-[var(--color-ink)]">
            <div className="space-y-3 max-w-[760px]">
              <h2 className="text-3xl sm:text-4xl xl:text-[40px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
                PART 2 · 트러블슈팅과 실험 검증
              </h2>
              <p className="text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.75]">
                위 4개 앱을 만들고 운영하며 부딪힌 오류와 병목을 단계별로 분리해 고친 기록입니다.
              </p>
            </div>

            <Link
              to="/engineering"
              className="self-start lg:self-auto pressable btn-outline inline-flex items-center gap-2 rounded-lg bg-white border border-[var(--color-line-strong)] px-5 py-2.5 text-[15px] font-semibold text-[var(--color-ink)] no-underline shrink-0"
            >
              <span>엔지니어링 방식 · 팀 기록 전체</span>
              <ArrowRight className="w-4 h-4 text-[var(--color-cobalt)]" strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {PROJECTS.map((project) => {
              const primaryFix = project.troubleshooting[0]
              if (!primaryFix) return null
              return (
                <article
                  key={`fix-${project.slug}`}
                  className="editorial-sheet rounded-xl p-7 sm:p-8 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">
                        {project.title}
                      </span>
                      <span className="text-sm text-[var(--color-ink-muted)]">{project.category}</span>
                    </div>

                    <h3 className="text-xl xl:text-[22px] font-bold leading-[1.4] text-[var(--color-ink)]">
                      {primaryFix.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="px-3 py-1 rounded-md font-semibold bg-[var(--color-amber-wash)] text-[var(--color-amber)] border border-[var(--color-amber-line)]">
                        전: {primaryFix.before}
                      </span>
                      <span className="inline-flex items-center gap-2">
                        <ArrowRight className="w-4 h-4 text-[var(--color-ink-muted)] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                        <span className="px-3 py-1 rounded-md font-semibold bg-[var(--color-emerald-wash)] text-[var(--color-emerald)] border border-[var(--color-emerald-line)]">
                          후: {primaryFix.after}
                        </span>
                      </span>
                    </div>

                    <div className="px-3.5 py-2.5 rounded-md bg-[var(--color-paper-muted)] border-l-[3px] border-[var(--color-ink)] text-[15px] font-semibold text-[var(--color-ink)]">
                      핵심 단서: {primaryFix.keyClue}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--color-line)] flex items-center justify-between gap-4">
                    <span className="text-sm text-[var(--color-ink-muted)]">
                      {project.troubleshooting.length > 1
                        ? `총 ${project.troubleshooting.length}건의 트러블슈팅 기록`
                        : '관측 · 원인 · 수정 상세 기록'}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      state={{ scrollTo: 'troubleshooting' }}
                      className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-cobalt)] hover:underline no-underline shrink-0"
                    >
                      <span>트러블슈팅 읽기</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              )
            })}
          </div>

          {/* Direct Contact & About Strip */}
          <div className="pt-10 border-t border-[var(--color-line)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="space-y-1">
              <div className="text-xl font-bold text-[var(--color-ink)]">소개 · 기술 스택 · 연락처</div>
              <p className="text-base text-[var(--color-ink-body)]">
                엔지니어링 소개와 코드잇 집중 이수(1,250시간), 주요 기술 스택을 확인하실 수 있습니다.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <CopyEmailButton variant="outline" />
              <Link
                to="/about"
                className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-5 py-3 text-[15px] font-semibold no-underline"
              >
                <span>소개 페이지</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
