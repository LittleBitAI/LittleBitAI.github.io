import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CopyEmailButton } from '../components/CopyEmailButton'
import { PageTransition } from '../components/PageTransition'
import { StagePreview } from '../components/StagePreview'
import { PROFILE, PROJECTS } from '../data/portfolio'

export function HomePage() {
  const [activeIndex, setActiveIndex] = useState(0)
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

  return (
    <PageTransition>
      <div className="flex-1 flex flex-col justify-center">
        {/* Native 1920x1080 Full-Viewport Editorial Split */}
        <section className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-8 xl:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-14 items-center">
            {/* Left 5 Columns: Crisp Editorial Identity, Manifesto & Unboxed 4-Project Index */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-9">
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h1 className="text-5xl sm:text-[56px] xl:text-[68px] font-bold leading-[1.08] tracking-[-0.025em] text-[var(--color-ink)]">
                    {PROFILE.name}
                  </h1>
                  <span className="text-base sm:text-lg font-semibold text-[var(--color-cobalt)]">
                    {PROFILE.role}
                  </span>
                </div>

                <p className="mt-6 text-2xl sm:text-[28px] xl:text-[32px] font-bold leading-[1.42] tracking-[-0.015em] text-[var(--color-ink)] text-balance">
                  {PROFILE.headline}
                </p>

                <p className="mt-5 text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.82] max-w-[46ch] text-pretty">
                  {PROFILE.subcopy}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    id="hero-cta"
                    to="/projects"
                    className="pressable btn-ink inline-flex items-center gap-2 rounded-lg bg-[var(--color-ink)] text-white px-6 py-3 text-base font-semibold no-underline"
                  >
                    <span>프로젝트 전체 보기</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </Link>
                  <CopyEmailButton variant="outline" />
                </div>
              </div>

              {/* Clean Editorial Hairline Index (zero box clutter) */}
              <div className="pt-6 border-t border-[var(--color-line)]">
                <div className="flex items-center justify-between text-sm text-[var(--color-ink-muted)] mb-3">
                  <span className="font-medium">대표 프로젝트 미리보기</span>
                  <span className="hidden sm:inline font-mono text-[13px]">키보드 1–4 전환</span>
                </div>

                <div
                  className="divide-y divide-[var(--color-line)] border-t border-b border-[var(--color-line)]"
                  role="tablist"
                  aria-label="대표 프로젝트 미리보기 전환"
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
                        className={`row-hover relative w-full text-left px-4 py-3.5 cursor-pointer border-0 transition-colors duration-150 flex items-center justify-between gap-4 ${
                          isActive ? 'bg-[var(--color-cobalt-wash)]' : 'bg-transparent'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="home-index-bar"
                            transition={{ type: 'spring', duration: 0.34, bounce: 0 }}
                            className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-[var(--color-cobalt)]"
                            aria-hidden="true"
                          />
                        )}
                        <div className="min-w-0 flex items-baseline gap-4">
                          <span
                            className={`font-mono text-sm tabular-nums shrink-0 ${
                              isActive ? 'text-[var(--color-cobalt)] font-bold' : 'text-[var(--color-ink-muted)]'
                            }`}
                            aria-hidden="true"
                          >
                            0{idx + 1}
                          </span>
                          <div className="min-w-0 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                            <span
                              className={`text-[17px] truncate ${
                                isActive ? 'font-bold text-[var(--color-ink)]' : 'font-semibold text-[var(--color-ink-body)]'
                              }`}
                            >
                              {project.title}
                            </span>
                            <span className="text-sm text-[var(--color-ink-muted)] truncate">
                              {project.category}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`text-sm font-semibold shrink-0 transition-opacity duration-150 ${
                            isActive ? 'opacity-100 text-[var(--color-cobalt)]' : 'opacity-0'
                          }`}
                          aria-hidden="true"
                        >
                          보기 중
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Right 7 Columns: Live 16:10 Widescreen Exhibit Stage */}
            <div className="lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeProject.slug}
                  initial={reduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.26, ease: [0.23, 1, 0.32, 1] }}
                >
                  <StagePreview project={activeProject} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
