import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageTransition } from '../components/PageTransition'
import { RagPipelineSvgExhibit } from '../components/StagePreview'
import { PROJECTS, type ProjectCaseStudy, type ProjectCategory } from '../data/portfolio'

const CATEGORIES: ('전체' | ProjectCategory)[] = [
  '전체',
  '에이전트 · 자동화',
  '추론 최적화',
  '제품 · 배포',
  'RAG 평가',
]

function ProjectCardVisual({ project }: { project: ProjectCaseStudy }) {
  if (project.slug === 'wiki-agent') {
    return (
      <div className="w-full h-full p-5 sm:p-6 bg-[#14171F] flex items-center justify-center">
        <div className="w-full rounded-lg overflow-hidden shadow-xl border border-white/10 bg-black">
          <img
            src="./images/wiki-app-whole.webp"
            alt="wiki-agent 데스크톱 앱 화면"
            className="card-media w-full h-auto block"
          />
        </div>
      </div>
    )
  }

  if (project.slug === 'video-translate-overlay-2') {
    return (
      <div className="w-full h-full p-5 sm:p-6 bg-[#14171F] flex items-center justify-center gap-4">
        <div className="w-[70%] rounded-lg overflow-hidden shadow-xl border border-white/10 bg-black">
          <img
            src="./images/vto-explain-cls.webp"
            alt="video-translate-overlay-2 Windows AI 개념 튜터 화면"
            className="card-media w-full h-auto block"
          />
        </div>
        <div className="w-[26%] rounded-xl overflow-hidden shadow-xl border border-white/10 bg-black">
          <img
            src="./images/vto-mobile-demo.webp"
            alt="video-translate-overlay-2 Android 인터랙티브 수식 시연 화면"
            className="card-media w-full h-auto block"
          />
        </div>
      </div>
    )
  }

  if (project.slug === 'ai-generation') {
    const bars = Array.from({ length: 24 }, (_, i) => i >= 5 && i <= 19 && i % 3 !== 0)
    return (
      <div className="w-full h-full p-7 bg-white flex flex-col justify-between">
        <div className="flex items-center justify-between text-sm text-[var(--color-ink-muted)]">
          <span className="font-semibold text-[var(--color-ink)]">MagCache 30스텝 개념 도식</span>
          <span className="font-mono font-semibold text-[var(--color-cobalt)]">Diffusers · PyTorch</span>
        </div>
        <div className="grid grid-cols-[repeat(24,minmax(0,1fr))] gap-1.5 items-end h-28 my-auto">
          {bars.map((cached, idx) => (
            <div
              key={idx}
              style={{ height: cached ? '56%' : '100%' }}
              className={`rounded-xs ${cached ? 'bg-[var(--color-cobalt)]' : 'bg-[#CBD5E1]'}`}
            />
          ))}
        </div>
        <div className="text-sm text-[var(--color-ink-body)]">
          조건부 · 비조건부 캐시 슬롯 격리 및 요청별 초기화
        </div>
      </div>
    )
  }

  return <RagPipelineSvgExhibit compact />
}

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
              직접 만들고 같은 조건에서 효과를 확인한 4개 AI 프로젝트입니다. 항목을 열면 시스템 구조, 실험 결과, 오류 수정 기록을 볼 수 있습니다.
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

        {/* Unboxed 1920x1080 2x2 Editorial Grid */}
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
              className="work-entry relative flex flex-col gap-6"
            >
              <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-[var(--color-line)] shadow-[0_6px_24px_rgba(17,19,24,0.05)]">
                <ProjectCardVisual project={project} />
              </div>

              <div className="flex-1 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="work-title text-2xl xl:text-[26px] font-bold tracking-[-0.015em] text-[var(--color-ink)] transition-colors duration-150">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="text-inherit no-underline after:absolute after:inset-0"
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
                  <p className="text-[17px] text-[var(--color-ink-body)] leading-[1.78]">
                    {project.summary}
                  </p>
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

                  <span
                    aria-hidden="true"
                    className="inline-flex items-center gap-1.5 text-[15px] font-bold text-[var(--color-ink)] shrink-0"
                  >
                    <span>자세히 보기</span>
                    <ArrowRight className="arrow-nudge w-4 h-4 text-[var(--color-cobalt)]" strokeWidth={2.2} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
