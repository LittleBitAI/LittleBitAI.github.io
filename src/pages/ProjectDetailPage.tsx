import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useLocation, useParams } from 'react-router-dom'
import {
  AiGenBenchmarkChart,
  RagFunnelChart,
  ScreenshotGallery,
  WikiAblationChart,
} from '../components/charts/InteractiveVisuals'
import { ProjectLiveDemo } from '../components/demos/ProjectLiveDemos'
import { ProjectDiagram } from '../components/diagrams/ProjectDiagrams'
import { PageTransition } from '../components/PageTransition'
import { getProjectBySlug, PROJECTS } from '../data/portfolio'

const SECTIONS = [
  { id: 'architecture', label: '앱 구동과 구조', group: '앱 구조' },
  { id: 'problem', label: '배경과 원본 화면', group: '앱 구조' },
  { id: 'verification', label: '실험 및 정량 검증', group: '검증 · 트러블슈팅' },
  { id: 'troubleshooting', label: '트러블슈팅과 회고', group: '검증 · 트러블슈팅' },
] as const

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const location = useLocation()
  const project = getProjectBySlug(slug)
  const [activeSection, setActiveSection] = useState<string>('architecture')

  useEffect(() => {
    const targetId = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!targetId) return

    let raf2 = 0
    const raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' })
      })
    })
    return () => {
      window.cancelAnimationFrame(raf1)
      if (raf2) window.cancelAnimationFrame(raf2)
    }
  }, [slug, location.state])

  useEffect(() => {
    setActiveSection('architecture')
    const ids = SECTIONS.map((s) => s.id)
    const elements = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting)
        if (visible?.target.id) {
          setActiveSection(visible.target.id)
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0.05 },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [slug])

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug)
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length]

  function jumpTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <PageTransition>
      <article className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-10 xl:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16 items-start">
          {/* Left Sticky Editorial Dossier (Clearly split TOC: 앱 구조 vs 검증 · 트러블슈팅) */}
          <aside className="lg:col-span-4 xl:col-span-3 lg:sticky lg:top-28 space-y-7">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[15px] font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-150 no-underline"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              <span>프로젝트 목록</span>
            </Link>

            <div className="space-y-4">
              <h1 className="text-3xl xl:text-[34px] font-bold tracking-[-0.02em] leading-[1.2] text-[var(--color-ink)]">
                {project.title}
              </h1>
              <p className="text-base font-semibold text-[var(--color-cobalt)] leading-[1.55]">
                {project.subtitle}
              </p>
              <div className="text-sm text-[var(--color-ink-muted)] space-y-1 pt-1">
                <div className="font-mono tabular-nums">{project.period}</div>
                <div>
                  {project.scope} · {project.role}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-5 border-t border-[var(--color-line)]">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-md text-sm font-medium bg-[var(--color-paper-tag)] text-[var(--color-ink-body)]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Two-Part Scrollspy TOC */}
            <nav aria-label="문서 내 목차" className="hidden lg:block pt-5 border-t border-[var(--color-line)] space-y-4">
              {(['앱 구조', '검증 · 트러블슈팅'] as const).map((groupName) => (
                <div key={groupName} className="space-y-1">
                  <div className="px-3.5 text-xs font-bold text-[var(--color-ink-muted)]">
                    {groupName}
                  </div>
                  <ul className="p-0 list-none space-y-1">
                    {SECTIONS.filter((s) => s.group === groupName).map((sec) => {
                      const idx = SECTIONS.findIndex((x) => x.id === sec.id)
                      const active = activeSection === sec.id
                      return (
                        <li key={sec.id}>
                          <button
                            type="button"
                            onClick={() => jumpTo(sec.id)}
                            aria-current={active ? 'location' : undefined}
                            className={`row-hover w-full text-left px-3.5 py-2 rounded-lg text-[15px] bg-transparent border-0 cursor-pointer transition-colors duration-150 flex items-center gap-3 ${
                              active
                                ? 'text-[var(--color-cobalt)] font-bold bg-[var(--color-cobalt-wash)]'
                                : 'text-[var(--color-ink-body)] font-medium hover:text-[var(--color-ink)]'
                            }`}
                          >
                            <span className="font-mono text-xs opacity-70">0{idx + 1}</span>
                            <span>{sec.label}</span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </nav>

            {/* Public External Links */}
            {project.links.length > 0 && (
              <div className="pt-5 border-t border-[var(--color-line)] space-y-2.5">
                {project.links.map((link, idx) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`pressable w-full inline-flex items-center justify-between gap-2 rounded-lg px-4 py-2.5 text-[15px] font-semibold no-underline border ${
                      idx === 0
                        ? 'btn-ink bg-[var(--color-ink)] text-white border-transparent'
                        : 'btn-outline bg-white text-[var(--color-ink)] border-[var(--color-line-strong)]'
                    }`}
                  >
                    <span className="truncate">{link.label}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </aside>

          {/* Right Wide Editorial Reading Canvas */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-20 min-w-0">
            {/* =================================================================
                PART 1 (TOP EMPHASIS): 앱 구동과 구조
                ================================================================= */}
            <section id="architecture" className="scroll-mt-32 space-y-8">
              <div className="flex items-baseline gap-3 pb-4 border-b border-[var(--color-line)]">
                <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">01</span>
                <h2 className="text-2xl xl:text-[30px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                  앱 구동과 시스템 구조
                </h2>
              </div>

              {/* Full-Width Animated Real-App UI Replica (NO nested box shrinkage!) */}
              <ProjectLiveDemo project={project} />

              {/* Interactive Step-Animated System Architecture SVG */}
              <ProjectDiagram slug={project.slug} />

              {/* Core Design Pillars */}
              <div
                className={`grid grid-cols-1 gap-8 pt-2 ${
                  project.approach.length === 3 ? 'xl:grid-cols-3' : 'md:grid-cols-2'
                }`}
              >
                {project.approach.map((item, idx) => (
                  <div key={item.title} className="border-t-2 border-[var(--color-ink)] pt-5 space-y-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">0{idx + 1}</span>
                      <h3 className="text-lg xl:text-[19px] font-bold leading-[1.4] text-[var(--color-ink)]">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-base text-[var(--color-ink-body)] leading-[1.8]">{item.body}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 02. Background & Full-Size Real App Screenshots */}
            <section id="problem" className="scroll-mt-32 space-y-8">
              <div className="flex items-baseline gap-3 pb-4 border-b border-[var(--color-line)]">
                <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">02</span>
                <h2 className="text-2xl xl:text-[30px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                  개발 배경{project.screenshots && project.screenshots.length > 0 ? '과 실제 화면' : ''}
                </h2>
              </div>

              <div className="space-y-5 max-w-[64ch]">
                {project.problem.map((para) => (
                  <p key={para} className="text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.85]">
                    {para}
                  </p>
                ))}
              </div>

              {project.screenshots && project.screenshots.length > 0 && (
                <ScreenshotGallery items={project.screenshots} />
              )}
            </section>

            {/* =================================================================
                PART 2 (CLEARLY SEPARATED LOWER HALF): 실험 검증 & 트러블슈팅
                ================================================================= */}
            <div className="pt-12 border-t-2 border-[var(--color-ink)] space-y-20">
              {/* 03. Contextual Quantitative Verification */}
              <section id="verification" className="scroll-mt-32 space-y-8">
                <div className="flex items-baseline gap-3 pb-4 border-b border-[var(--color-line)]">
                  <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">03</span>
                  <h2 className="text-2xl xl:text-[30px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                    실험 및 정량 검증
                  </h2>
                </div>

                <dl className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[var(--color-line)] border-t border-b border-[var(--color-line)]">
                  {project.verificationHighlights.map((item, idx) => (
                    <div
                      key={item.label}
                      className={`py-6 space-y-2 ${
                        idx === 0 ? 'md:pr-7' : idx === 2 ? 'md:pl-7' : 'md:px-7'
                      }`}
                    >
                      <dt className="text-sm font-semibold text-[var(--color-ink-muted)]">{item.label}</dt>
                      <dd className="font-mono text-2xl xl:text-[28px] font-bold text-[var(--color-cobalt)] tabular-nums">
                        {item.value}
                      </dd>
                      <p className="text-[15px] text-[var(--color-ink-body)] leading-[1.6]">{item.context}</p>
                    </div>
                  ))}
                </dl>

                {project.slug === 'wiki-agent' && <WikiAblationChart />}
                {project.slug === 'ai-generation' && <AiGenBenchmarkChart />}
                {project.slug === 'rfg-rag' && <RagFunnelChart />}

                {project.slug === 'video-translate-overlay-2' && (
                  <div className="editorial-sheet rounded-xl overflow-hidden">
                    <div className="px-6 sm:px-8 py-5 border-b border-[var(--color-line)] flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-lg font-bold text-[var(--color-ink)]">플랫폼별 배포 · 동기화 및 검증 범위</h3>
                      <span className="text-sm text-[var(--color-ink-muted)]">
                        <span className="font-mono font-semibold">v0.1.17</span> 공식 릴리스 기준
                      </span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--color-line)]">
                      <div className="bg-[var(--color-cobalt-wash)] p-6 sm:p-7 space-y-2.5">
                        <div className="text-base font-bold text-[var(--color-ink)]">
                          정식 지원 · Windows (<span className="font-mono text-sm">.exe</span>) / Android (
                          <span className="font-mono text-sm">.apk</span>)
                        </div>
                        <p className="text-base text-[var(--color-ink-body)] leading-[1.8]">
                          기기 내 whisper.cpp(Vulkan GPU · ARM64), 8종 샌드박스 시각화 개념 튜터, 구조화 강의 요약, 서버리스 LAN 암호화 동기화, 그라운딩 후속 강의 추천과 자동 업데이트 알림을 정식 지원합니다.
                        </p>
                      </div>
                      <div className="p-6 sm:p-7 space-y-2.5">
                        <div className="text-base font-bold text-[var(--color-ink)]">
                          실험 버전 · macOS (<span className="font-mono text-sm">.dmg</span>) / iOS (
                          <span className="font-mono text-sm">.ipa</span>)
                        </div>
                        <p className="text-base text-[var(--color-ink-body)] leading-[1.8]">
                          Apple Silicon·Intel 실행과 시뮬레이터 패키지 검사를 마쳤습니다. Google 로그인과 PC↔휴대폰 동기화 미지원, 실기기 iPhone 장시간 번역 미검증 한계는 설치 안내에 따로 적어 두었습니다.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* 04. Scannable 3-Column Troubleshooting */}
              <section id="troubleshooting" className="scroll-mt-32 space-y-10">
                <div className="flex items-baseline gap-3 pb-4 border-b border-[var(--color-line)]">
                  <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">04</span>
                  <h2 className="text-2xl xl:text-[30px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                    트러블슈팅과 배운 점
                  </h2>
                </div>

                <div className="space-y-10">
                  {project.troubleshooting.map((item, idx) => (
                    <div
                      key={item.title}
                      className="editorial-sheet rounded-xl p-7 sm:p-9 space-y-7"
                    >
                      <div className="space-y-4 pb-6 border-b border-[var(--color-line)]">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <span className="font-mono text-sm font-bold text-[var(--color-ink-muted)] shrink-0 whitespace-nowrap">
                            CASE 0{idx + 1}
                          </span>
                          <h3 className="text-xl xl:text-[22px] font-bold leading-[1.4] text-[var(--color-ink)]">
                            {item.title}
                          </h3>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5 text-[15px]">
                          <span className="inline-flex items-center px-3.5 py-1.5 rounded-md font-semibold bg-[var(--color-amber-wash)] text-[var(--color-amber)] border border-[var(--color-amber-line)]">
                            전: {item.before}
                          </span>
                          <span className="inline-flex items-center gap-2">
                            <ArrowRight className="w-4 h-4 text-[var(--color-ink-muted)] shrink-0" strokeWidth={2.2} aria-hidden="true" />
                            <span className="inline-flex items-center px-3.5 py-1.5 rounded-md font-semibold bg-[var(--color-emerald-wash)] text-[var(--color-emerald)] border border-[var(--color-emerald-line)]">
                              후: {item.after}
                            </span>
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-3 gap-7 xl:gap-8">
                        <div className="border-t-2 border-[#D97706] pt-4 space-y-2.5">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-sm font-bold text-[var(--color-amber)]">01</span>
                            <span className="text-base font-bold text-[var(--color-ink)]">발생한 문제</span>
                          </div>
                          <p className="text-base text-[var(--color-ink-body)] leading-[1.8]">
                            {item.symptom}
                          </p>
                        </div>

                        <div className="border-t-2 border-[var(--color-ink)] pt-4 space-y-3">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-sm font-bold text-[var(--color-ink)]">02</span>
                            <span className="text-base font-bold text-[var(--color-ink)]">찾아낸 원인</span>
                          </div>
                          <div className="px-3.5 py-2 rounded-md bg-[var(--color-paper-muted)] border-l-[3px] border-[var(--color-ink)] text-sm font-semibold text-[var(--color-ink)] leading-snug">
                            핵심 단서: {item.keyClue}
                          </div>
                          <p className="text-base text-[var(--color-ink-body)] leading-[1.8]">
                            {item.rootCause}
                          </p>
                        </div>

                        <div className="border-t-2 border-[var(--color-cobalt)] pt-4 space-y-2.5">
                          <div className="flex items-baseline gap-2">
                            <span className="font-mono text-sm font-bold text-[var(--color-cobalt)]">03</span>
                            <span className="text-base font-bold text-[var(--color-ink)]">수정과 검증</span>
                          </div>
                          <p className="text-base font-medium text-[var(--color-ink)] leading-[1.8]">
                            {item.fixAndOutcome}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <blockquote className="border-l-4 border-[var(--color-cobalt)] pl-7 py-2 space-y-2.5 max-w-[64ch]">
                  <p className="text-xl xl:text-[22px] font-semibold leading-[1.68] text-[var(--color-ink)]">
                    “{project.takeaway}”
                  </p>
                  <footer className="text-sm font-semibold text-[var(--color-cobalt)]">
                    {project.title} 회고
                  </footer>
                </blockquote>
              </section>
            </div>

            {/* Clean Prev / Next Switcher */}
            <nav
              aria-label="다른 프로젝트 이동"
              className="pt-10 border-t border-[var(--color-line)] grid grid-cols-1 sm:grid-cols-2 gap-6"
            >
              <Link
                to={`/projects/${prevProject.slug}`}
                className="group flex items-center gap-4 py-4 px-5 rounded-xl border border-[var(--color-line)] bg-white hover:border-[var(--color-cobalt)] transition-colors duration-150 no-underline"
              >
                <ArrowLeft className="w-5 h-5 text-[var(--color-ink-muted)] shrink-0" strokeWidth={2} aria-hidden="true" />
                <div className="min-w-0 space-y-0.5">
                  <div className="text-sm text-[var(--color-ink-muted)]">이전 프로젝트</div>
                  <div className="text-lg font-bold text-[var(--color-ink)] truncate">{prevProject.title}</div>
                </div>
              </Link>

              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-end gap-4 py-4 px-5 rounded-xl border border-[var(--color-line)] bg-white hover:border-[var(--color-cobalt)] transition-colors duration-150 no-underline text-right"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-sm text-[var(--color-ink-muted)]">다음 프로젝트</div>
                  <div className="text-lg font-bold text-[var(--color-ink)] truncate">{nextProject.title}</div>
                </div>
                <ArrowRight className="arrow-nudge w-5 h-5 text-[var(--color-cobalt)] shrink-0" strokeWidth={2} aria-hidden="true" />
              </Link>
            </nav>
          </div>
        </div>
      </article>
    </PageTransition>
  )
}
