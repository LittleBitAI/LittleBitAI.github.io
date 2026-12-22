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

  function scrollToShowcase() {
    document.getElementById('live-showcase')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <PageTransition>
      {/* BAND 1: 1920x1080 Above-the-Fold Hero with Live Auto-Playing Product Demo */}
      <section className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-10 xl:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
          {/* Left 5 Columns: Crisp Identity, Short High-Impact Copy & Instant Demo Switcher */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h1 className="text-5xl sm:text-[58px] xl:text-[68px] font-bold leading-[1.06] tracking-[-0.025em] text-[var(--color-ink)]">
                  {PROFILE.name}
                </h1>
                <span className="text-base sm:text-lg font-bold text-[var(--color-cobalt)]">
                  {PROFILE.role}
                </span>
              </div>

              <p className="mt-6 text-2xl sm:text-[28px] xl:text-[32px] font-bold leading-[1.38] tracking-[-0.015em] text-[var(--color-ink)] text-balance">
                {PROFILE.headline}
              </p>

              <p className="mt-4 text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.78] max-w-[44ch] text-pretty">
                {PROFILE.subcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  id="hero-cta"
                  type="button"
                  onClick={scrollToShowcase}
                  className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-6 py-3 text-base font-semibold cursor-pointer border-0"
                >
                  <span>구동 시연 보기</span>
                  <ArrowDown className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                </button>
                <CopyEmailButton variant="outline" />
              </div>
            </div>

            {/* Clean 4-Project Live Stage Selector */}
            <div className="pt-6 border-t border-[var(--color-line)]">
              <div className="flex items-center justify-between text-sm text-[var(--color-ink-muted)] mb-3">
                <span className="font-semibold text-[var(--color-ink-body)]">상단 시연 전환</span>
                <span className="hidden sm:inline font-mono text-[13px]">키보드 1–4</span>
              </div>

              <div
                className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                role="tablist"
                aria-label="상단 자동재생 시연 전환"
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
                      className={`pressable text-left rounded-lg px-4 py-3 cursor-pointer border transition-colors duration-150 ${
                        isActive
                          ? 'bg-[var(--color-cobalt-wash)] border-[var(--color-cobalt)]'
                          : 'bg-white border-[var(--color-line)] hover:border-[var(--color-line-strong)]'
                      }`}
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span
                          className={`font-mono text-xs font-bold tabular-nums ${
                            isActive ? 'text-[var(--color-cobalt)]' : 'text-[var(--color-ink-muted)]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-[15px] truncate ${
                            isActive ? 'font-bold text-[var(--color-ink)]' : 'font-semibold text-[var(--color-ink-body)]'
                          }`}
                        >
                          {project.shortName}
                        </span>
                      </div>
                      <div className="text-xs text-[var(--color-ink-muted)] mt-0.5 pl-6 truncate">
                        {project.category}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right 7 Columns: Live 60fps Auto-Playing Product Demo */}
          <div className="lg:col-span-7 space-y-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeProject.slug}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
              >
                <ProjectLiveDemo project={activeProject} />
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <span className="text-[15px] font-medium text-[var(--color-ink-body)]">
                <strong className="text-[var(--color-ink)] font-bold">{activeProject.title}</strong> — {activeProject.subtitle}
              </span>
              <Link
                to={`/projects/${activeProject.slug}`}
                className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-cobalt)] hover:underline no-underline shrink-0"
              >
                <span>케이스 스터디 보기</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: Codeit-Inspired Full-Wide Story Showcase Band (Warm Stone Contrast Surface) */}
      <section
        id="live-showcase"
        className="scroll-mt-20 bg-[var(--color-paper-muted)] border-t border-b border-[var(--color-line)] py-16 xl:py-24"
      >
        <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 space-y-12 xl:space-y-16">
          <div className="max-w-[740px] space-y-3">
            <h2 className="text-3xl sm:text-4xl xl:text-[42px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--color-ink)]">
              글보다 먼저, 실제 구동 과정을 확인하세요
            </h2>
            <p className="text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.75]">
              4개 핵심 AI 프로젝트의 핵심 동작과 검증 결과를 자동재생 시연으로 정리했습니다.
            </p>
          </div>

          {/* Vertical Story Timeline + Full-Wide Horizontal Split Showcase Cards */}
          <div className="relative xl:pl-12 space-y-8 xl:space-y-10">
            <div
              className="hidden xl:block absolute left-3 top-10 bottom-10 w-[2px] bg-[var(--color-line-strong)]"
              aria-hidden="true"
            />

            {PROJECTS.map((project, idx) => (
              <motion.article
                key={project.slug}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.42, ease: [0.23, 1, 0.32, 1] }}
                className="relative bg-white rounded-2xl border border-[var(--color-line)] shadow-[0_10px_36px_rgba(17,19,24,0.04)] p-6 sm:p-8 xl:p-10"
              >
                {/* Timeline index marker on 1920x1080 desktop */}
                <span
                  aria-hidden="true"
                  className="hidden xl:flex absolute -left-[49px] top-12 w-7 h-7 rounded-full bg-[var(--color-cobalt)] text-white font-mono text-xs font-bold items-center justify-center shadow-xs"
                >
                  {idx + 1}
                </span>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
                  {/* Left 5 Columns: Badge + Bold 2-Line Headline + 3 Crisp Check Bullets */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-7">
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-bold bg-[var(--color-cobalt-wash)] text-[var(--color-cobalt)] border border-[var(--color-cobalt-line)]">
                          PROJECT 0{idx + 1} · {project.category}
                        </span>
                        <span className="font-mono text-sm text-[var(--color-ink-muted)] tabular-nums">
                          {project.period}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <div className="font-mono text-sm font-bold text-[var(--color-ink-muted)]">
                          {project.title}
                        </div>
                        <h3 className="text-2xl xl:text-[28px] font-bold leading-[1.35] tracking-[-0.015em] text-[var(--color-ink)] whitespace-pre-line">
                          {project.storyHeadline}
                        </h3>
                      </div>

                      <ul className="p-0 list-none space-y-3">
                        {project.storyBullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-base xl:text-[17px] text-[var(--color-ink-body)] leading-[1.65]"
                          >
                            <Check
                              className="w-5 h-5 text-[var(--color-cobalt)] shrink-0 mt-1"
                              strokeWidth={2.4}
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-5 py-2.5 text-[15px] font-semibold no-underline"
                      >
                        <span>상세 케이스 스터디</span>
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

                  {/* Right 7 Columns: Auto-Playing Live Demo + Instant Real Screenshot Toggle */}
                  <div className="lg:col-span-7">
                    <ProjectLiveDemo project={project} />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 3: Clean Editorial Bridge to Engineering & About */}
      <section className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 xl:gap-16">
          <Link
            to="/engineering"
            className="group border-t-2 border-[var(--color-ink)] pt-6 flex items-start justify-between gap-6 no-underline"
          >
            <div className="space-y-2">
              <div className="text-2xl font-bold text-[var(--color-ink)] group-hover:text-[var(--color-cobalt)] transition-colors">
                엔지니어링 문제 해결 기록
              </div>
              <p className="text-base text-[var(--color-ink-body)] leading-[1.75]">
                가드레일 오탐 추적, 추론 품질 기준 고정, 4단계 분리 평가 및 팀 프로젝트 기록을 확인합니다.
              </p>
            </div>
            <ArrowRight className="arrow-nudge w-6 h-6 text-[var(--color-cobalt)] shrink-0 mt-1" strokeWidth={2.2} />
          </Link>

          <Link
            to="/about"
            className="group border-t-2 border-[var(--color-ink)] pt-6 flex items-start justify-between gap-6 no-underline"
          >
            <div className="space-y-2">
              <div className="text-2xl font-bold text-[var(--color-ink)] group-hover:text-[var(--color-cobalt)] transition-colors">
                소개 · 주요 기술 스택 · 연락
              </div>
              <p className="text-base text-[var(--color-ink-body)] leading-[1.75]">
                엔지니어링 방향, 집중 수료 이력, 기술 스택과 바로 복사할 수 있는 이메일 연락처를 확인합니다.
              </p>
            </div>
            <ArrowRight className="arrow-nudge w-6 h-6 text-[var(--color-cobalt)] shrink-0 mt-1" strokeWidth={2.2} />
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
