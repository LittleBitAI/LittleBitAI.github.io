import { motion, useReducedMotion } from 'motion/react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CopyEmailButton } from '../components/CopyEmailButton'
import { PageTransition } from '../components/PageTransition'
import { INTENSIVE_TRAINING, PROFILE, SKILL_GROUPS } from '../data/portfolio'

export function AboutPage() {
  const reduced = useReducedMotion()

  return (
    <PageTransition>
      <div className="max-w-[1680px] w-full mx-auto px-6 sm:px-10 xl:px-16 py-12 xl:py-16">
        {/* Profile & story split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16 items-start">
          {/* Left Portrait + Direct Contact Column */}
          <aside className="lg:col-span-4 xl:col-span-3 space-y-7 lg:sticky lg:top-28">
            <div className="flex sm:flex-col items-center sm:items-start gap-6">
              <div className="w-32 sm:w-48 aspect-[3/4] media-frame rounded-xl overflow-hidden bg-[var(--color-paper-muted)] shrink-0">
                <img
                  src={PROFILE.portraitSrc}
                  alt={`${PROFILE.name} 프로필 사진`}
                  className="w-full h-full object-cover object-top block"
                />
              </div>

              <div className="min-w-0 space-y-2">
                <h1 className="text-3xl xl:text-[36px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                  {PROFILE.name}
                </h1>
                <div className="text-base font-bold text-[var(--color-cobalt)]">{PROFILE.role}</div>
                <div className="text-[15px] text-[var(--color-ink-muted)] leading-[1.65]">{PROFILE.focus}</div>
              </div>
            </div>

            <div className="pt-6 border-t border-[var(--color-line)] space-y-3">
              <CopyEmailButton variant="ink" className="w-full" />
              <a
                href={PROFILE.primaryGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable btn-outline w-full inline-flex items-center justify-center gap-2 rounded-lg bg-white border border-[var(--color-line-strong)] px-4 py-3 text-[15px] font-semibold text-[var(--color-ink)] no-underline"
              >
                <span className="font-mono text-sm">github.com/{PROFILE.primaryGithubHandle}</span>
                <ArrowUpRight className="w-4 h-4 text-[var(--color-ink-muted)]" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </aside>

          {/* Right Wide Editorial Story + Practical Training + Open Technical Stack */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-16">
            <div className="space-y-6">
              <h2 className="text-3xl xl:text-[40px] font-bold leading-[1.28] tracking-[-0.02em] text-[var(--color-ink)] text-balance">
                직접 만들고 확인한 시스템만 남깁니다.
              </h2>
              <div className="space-y-5 text-[17px] xl:text-[18px] text-[var(--color-ink-body)] leading-[1.86] max-w-[60ch]">
                <p>
                  AI 기능이 실제로 쓸 만하려면 모델 출력 뒤의 검색, 후처리, 배포 환경까지 같이 맞물려야 합니다. 코딩 에이전트 워크스페이스(wiki-agent)와 외국어 강의 자막 번역 앱, 로컬 GPU 이미지 생성 도구처럼 매일 쓰는 도구를 직접 만들면서 이 과정을 익혔습니다.
                </p>
                <p>
                  문제가 생기면 프롬프트부터 건드리지 않습니다. 번역에서 영어가 남았을 때는 시나리오 30건으로 빈도를 재서 후처리 가드레일 규칙의 오탐을 찾아냈습니다. 이미지 생성 속도를 줄일 때도 같은 시드 16회 실측으로 원본 구도가 유지되는 기법만 골라 넣었습니다.
                </p>
                <p>
                  에이전트 자동화, 추론 최적화, RAG 평가처럼 들쭉날쭉한 AI 동작을 측정 가능한 시스템으로 만드는 일에 관심이 큽니다. 코드와 실험 기록은 GitHub에 공개해 두었습니다.
                </p>
              </div>
            </div>

            {/* Practical intensive AI training milestone */}
            <div className="rounded-xl bg-[var(--color-paper-muted)] border border-[var(--color-line)] p-7 sm:p-8 space-y-4 max-w-[78ch]">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-xl font-bold leading-[1.4] text-[var(--color-ink)]">
                  {INTENSIVE_TRAINING.program}
                </h3>
                <span className="font-mono text-sm font-medium text-[var(--color-ink-muted)] tabular-nums">
                  {INTENSIVE_TRAINING.period}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-sm">
                <span className="rounded-md bg-[var(--color-cobalt-wash)] border border-[var(--color-cobalt-line)] px-3 py-1 font-bold text-[var(--color-cobalt)]">
                  {INTENSIVE_TRAINING.authority}
                </span>
                <span className="font-medium text-[var(--color-ink-body)]">{INTENSIVE_TRAINING.intensity}</span>
              </div>
              <p className="text-base text-[var(--color-ink-body)] leading-[1.8]">
                {INTENSIVE_TRAINING.projectNote}
              </p>
              <div className="pt-1">
                <Link
                  to={`/projects/${INTENSIVE_TRAINING.projectSlug}`}
                  className="inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-cobalt)] hover:underline no-underline"
                >
                  <span>입찰메이트 평가 체계 케이스 스터디 보기</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Open Unboxed Technical Stack (Zero empty card boxes!) */}
            <div className="space-y-8">
              <h3 className="text-2xl xl:text-[28px] font-bold tracking-[-0.015em] text-[var(--color-ink)]">
                주요 기술 스택
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
                {SKILL_GROUPS.map((group, idx) => (
                  <motion.div
                    key={group.category}
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.3,
                      delay: reduced ? 0 : idx * 0.04,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="border-t-2 border-[var(--color-ink)] pt-5 space-y-4"
                  >
                    <h4 className="text-lg font-bold text-[var(--color-ink)]">{group.category}</h4>
                    <div className="flex flex-wrap gap-x-2.5 gap-y-3">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3.5 py-1.5 rounded-md text-[15px] font-medium bg-[var(--color-paper-tag)] text-[var(--color-ink-body)]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  )
}
