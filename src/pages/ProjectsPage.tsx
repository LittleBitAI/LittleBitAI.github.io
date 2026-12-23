import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProjectLiveDemo } from '../components/demos/ProjectLiveDemos'
import { PageTransition } from '../components/PageTransition'
import { PROJECTS, type ProjectCategory } from '../data/portfolio'

const CATEGORIES: ('전체' | ProjectCategory)[] = [
  '전체',
  '에이전트 · 자동화',
  '추론 최적화',
  '제품 · 배포',
  'RAG 평가',
]

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'전체' | ProjectCategory>('전체')
  const reduced = useReducedMotion()

  const filtered =
    selectedCategory === '전체'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory)

  return (
    <PageTransition>
      <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-12 xl:py-16 space-y-12">
        {/* Editorial Page Header + Clean Filter Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 pb-8 border-b border-[var(--color-line)]">
          <div className="space-y-4">
            <h1 className="text-4xl xl:text-[48px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--color-ink)]">
              프로젝트
            </h1>
            <p className="text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.8] max-w-[58ch]">
              4개 핵심 AI 앱의 화면 구조와 구동 흐름을 먼저 확인할 수 있습니다. 각 상세 페이지 하단에는 실험 검증과 트러블슈팅 기록을 따로 분리했습니다.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2 self-start lg:self-auto"
            role="tablist"
            aria-label="프로젝트 분야 필터"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`pressable relative px-4 py-2 rounded-lg text-[15px] font-medium cursor-pointer border transition-colors duration-150 ${
                    active
                      ? 'text-white border-[var(--color-ink)]'
                      : 'text-[var(--color-ink-body)] border-[var(--color-line)] bg-white hover:border-[var(--color-line-strong)]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', duration: 0.34, bounce: 0 }}
                      className="absolute inset-0 rounded-[7px] bg-[var(--color-ink)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* 1920x1080 2x2 Live-Demo Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 xl:gap-x-12 gap-y-14 xl:gap-y-16">
          {filtered.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.34,
                delay: reduced ? 0 : idx * 0.04,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="flex flex-col gap-6"
            >
              <ProjectLiveDemo project={project} compact />

              <div className="flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="text-2xl xl:text-[26px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="text-inherit hover:text-[var(--color-cobalt)] transition-colors no-underline"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <span className="font-mono text-sm text-[var(--color-ink-muted)] tabular-nums">
                      {project.period}
                    </span>
                  </div>

                  <p className="text-base font-semibold text-[var(--color-cobalt)] leading-[1.5]">
                    {project.subtitle}
                  </p>

                  <ul className="p-0 list-none space-y-2">
                    {project.storyBullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2 text-base text-[var(--color-ink-body)] leading-[1.65]"
                      >
                        <Check
                          className="w-4 h-4 text-[var(--color-cobalt)] shrink-0 mt-1.5"
                          strokeWidth={2.4}
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--color-line)]">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-md text-sm font-medium bg-[var(--color-paper-tag)] text-[var(--color-ink-body)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="pressable btn-ink inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-ink)] text-white px-4 py-2 text-[15px] font-semibold no-underline"
                    >
                      <span>앱 구조</span>
                      <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/projects/${project.slug}`}
                      state={{ scrollTo: 'troubleshooting' }}
                      className="pressable btn-outline inline-flex items-center gap-1 rounded-lg bg-white border border-[var(--color-line-strong)] text-[var(--color-ink)] px-3.5 py-2 text-[15px] font-semibold no-underline"
                    >
                      <span>트러블슈팅</span>
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
