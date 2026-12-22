import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Check, Pause, Play, ShieldCheck, Wifi } from 'lucide-react'
import type { ProjectCaseStudy, ProjectSlug } from '../../data/portfolio'

interface LiveDemoProps {
  project: ProjectCaseStudy
  compact?: boolean
}

function useAutoPlayInView(ref: React.RefObject<HTMLDivElement | null>, reduced: boolean | null) {
  const [inView, setInView] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.2 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [ref])

  const running = inView && !paused && !reduced
  return { running, paused, setPaused }
}

/* ============================================================================
   1. wiki-agent — Hook Intercept -> Jev Rerank -> Translation Guardrail
   ============================================================================ */
const WIKI_PHASES = [
  { id: 0, label: '01 규칙 훅 주입' },
  { id: 1, label: '02 Jev 근거 판정' },
  { id: 2, label: '03 번역 가드레일' },
] as const

function WikiAgentLiveDemo({ running, phase, onSelectPhase }: { running: boolean; phase: number; onSelectPhase: (p: number) => void }) {
  const candidates =
    phase === 1
      ? [
          { id: 'graph', title: 'craft/destructive-git-guards.md', tag: '그래프 확장 · Jev 0.97', score: '1위 승격', hot: true },
          { id: 'base1', title: 'workflow/branch-merge-policy.md', tag: 'BM25 + 임베딩', score: '0.88', hot: false },
          { id: 'base2', title: 'notes/review-checklist.md', tag: 'BM25 + 임베딩', score: '0.74', hot: false },
        ]
      : [
          { id: 'base1', title: 'workflow/branch-merge-policy.md', tag: 'BM25 + 임베딩', score: '0.88', hot: false },
          { id: 'base2', title: 'notes/review-checklist.md', tag: 'BM25 + 임베딩', score: '0.74', hot: false },
          { id: 'graph', title: 'craft/destructive-git-guards.md', tag: '연결 위키 후보', score: '순위 밖', hot: false },
        ]

  return (
    <div className="h-full flex flex-col justify-between bg-[#11151E] text-[#F1F5F9] p-5 sm:p-6 select-none">
      {/* Top app chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold text-white">wiki-agent</span>
          <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-[#93C5FD] font-mono">
            {running ? 'LIVE' : 'PAUSED'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {WIKI_PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPhase(p.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer border transition-colors ${
                phase === p.id
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-white/[0.04] text-[#94A3B8] border-white/10 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main animated stage */}
      <div className="flex-1 flex flex-col justify-center py-5">
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="wiki-0"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="rounded-lg bg-[#0B0E14] border border-white/10 p-4 font-mono text-sm">
                <div className="text-[#94A3B8] text-xs mb-1.5">Claude / Codex PreToolUse Hook</div>
                <div className="text-[#E2E8F0]">$ git push --force origin feat/loop-4</div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18, duration: 0.3 }}
                className="rounded-lg bg-[#172554]/60 border border-[#3B82F6]/50 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#93C5FD]">HOOK INJECTED · LINE 16</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#34D399]">
                    <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> 자동 주입 완료
                  </span>
                </div>
                <div className="text-[15px] font-semibold text-white">
                  craft/destructive-git-guards.md:16
                </div>
                <div className="text-sm text-[#CBD5E1]">
                  원격 강제 푸시 차단 · 별도 브랜치 서버 검사와 리뷰 승인 커밋만 병합
                </div>
              </motion.div>

              <div className="grid grid-cols-3 gap-2.5 text-xs">
                {['세션 시작 규칙 로드', '도구 실행 전 차단', '결정 이력 위키 기록'].map((step, i) => (
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + i * 0.1 }}
                    className="rounded-md bg-white/[0.05] border border-white/10 px-3 py-2 flex items-center gap-1.5 text-[#E2E8F0]"
                  >
                    <Check className="w-3.5 h-3.5 text-[#34D399] shrink-0" strokeWidth={2.5} />
                    <span className="truncate">{step}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {phase === 1 && (
            <motion.div
              key="wiki-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-semibold text-[#CBD5E1]">
                  Jev 판단 게이트 · 연결 문서 재순위화
                </span>
                <span className="font-mono text-sm font-bold text-[#34D399]">
                  근거 검색률 89.6% → 100%
                </span>
              </div>

              <div className="space-y-2.5">
                {candidates.map((c, idx) => (
                  <motion.div
                    key={c.id}
                    layout
                    transition={{ type: 'spring', duration: 0.45, bounce: 0 }}
                    className={`rounded-lg px-4 py-3 border flex items-center justify-between gap-3 ${
                      c.hot
                        ? 'bg-[#172554]/70 border-[#3B82F6]'
                        : 'bg-white/[0.04] border-white/10'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs text-[#93C5FD]">#{idx + 1}</span>
                        <span className="font-mono text-sm font-semibold text-white truncate">{c.title}</span>
                      </div>
                      <div className="text-xs text-[#94A3B8] mt-0.5">{c.tag}</div>
                    </div>
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-1 rounded shrink-0 ${
                        c.hot ? 'bg-[#34D399]/20 text-[#34D399]' : 'bg-white/10 text-[#CBD5E1]'
                      }`}
                    >
                      {c.score}
                    </span>
                  </motion.div>
                ))}
              </div>

              <div className="flex items-center justify-between text-xs text-[#94A3B8] pt-1">
                <span>Jev 실패 시 기존 검색 즉시 폴백</span>
                <span className="font-mono font-semibold text-[#93C5FD]">최종 해결률 68% → 85%</span>
              </div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="wiki-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-3.5"
            >
              <div className="rounded-lg bg-[#0B0E14] border border-white/10 p-3.5">
                <div className="text-xs font-mono text-[#94A3B8] mb-1">Agent English Output</div>
                <div className="font-mono text-sm text-[#CBD5E1]">
                  “Proposal saves <span className="text-[#93C5FD] font-bold">486M</span> tokens across verified review branches.”
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.14 }}
                  className="rounded-lg bg-[#064E3B]/40 border border-[#34D399]/40 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="font-mono text-[#E2E8F0]">486M ↔ 4억 8,600만</span>
                  <span className="font-bold text-[#34D399]">동치 통과 ✓</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.26 }}
                  className="rounded-lg bg-[#064E3B]/40 border border-[#34D399]/40 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                >
                  <span className="font-mono text-[#E2E8F0]">“제안” 속 “안”</span>
                  <span className="font-bold text-[#34D399]">오탐 예외 ✓</span>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34 }}
                className="rounded-lg bg-[#172554]/60 border border-[#3B82F6]/50 p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#93C5FD]">한국어 번역 오버레이 출력</span>
                  <span className="font-mono font-bold text-[#34D399]">영어 잔류 16/30 → 실앱 0/424</span>
                </div>
                <div className="text-[15px] font-medium text-white">
                  “이 제안은 검증된 리뷰 브랜치에서 4억 8,600만 토큰을 절감합니다.”
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom caption */}
      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8]">
        <span>규칙 훅 주입 · Jev 근거 판정 · 번역 가드레일 구동 시연</span>
        <span className="font-mono">0{phase + 1} / 03</span>
      </div>
    </div>
  )
}

/* ============================================================================
   2. ai-generation — Real-Time 30-Step MagCache vs Baseline Race
   ============================================================================ */
function AiGenerationLiveDemo({ running }: { running: boolean }) {
  // Virtual elapsed seconds from 0 to 36 (wraps smoothly after brief hold)
  const [elapsed, setElapsed] = useState(19.5)

  useEffect(() => {
    if (!running) return
    setElapsed(0)
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= 38.5) return 0
        return Number((prev + 0.65).toFixed(2))
      })
    }, 110)
    return () => window.clearInterval(timer)
  }, [running])

  const baseSec = Math.min(elapsed, 34.9)
  const magSec = Math.min(elapsed, 19.5)
  const baseStepsDone = Math.min(30, Math.floor((baseSec / 34.9) * 30))
  const magStepsDone = Math.min(30, Math.floor((magSec / 19.5) * 30))
  const magFinished = elapsed >= 19.5
  const isResetting = elapsed < 1.3

  const steps = Array.from({ length: 30 }, (_, i) => {
    const s = i + 1
    const cached = s >= 7 && s <= 26 && s % 3 !== 1
    return { s, cached }
  })

  return (
    <div className="h-full flex flex-col justify-between bg-[#11151E] text-[#F1F5F9] p-5 sm:p-6 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold text-white">ai-generation · Step Race</span>
          <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-[#93C5FD] font-mono">
            RTX 3080 10GB
          </span>
        </div>
        <span className="font-mono text-xs text-[#94A3B8]">1024×1024 · 30 Steps · Fixed Seed</span>
      </div>

      <div className="flex-1 flex flex-col justify-center gap-5 py-4">
        {/* Track 1: Baseline */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-[#CBD5E1]">기준 (캐시 미적용 · 30스텝 전체 연산)</span>
            <span className="font-mono font-bold tabular-nums text-[#94A3B8]">
              {baseSec.toFixed(1)}초 / 34.9초
            </span>
          </div>
          <div className="grid grid-cols-[repeat(30,minmax(0,1fr))] gap-1 items-end h-11 p-1.5 rounded-lg bg-[#0B0E14] border border-white/10">
            {steps.map(({ s }) => {
              const done = s <= baseStepsDone
              return (
                <div
                  key={`b-${s}`}
                  className={`h-full rounded-[2px] transition-colors duration-100 ${
                    done ? 'bg-[#64748B]' : 'bg-white/[0.06]'
                  }`}
                />
              )
            })}
          </div>
        </div>

        {/* Track 2: MagCache */}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white">MagCache (최종 채택)</span>
              {magFinished && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#064E3B]/70 text-[#34D399] border border-[#34D399]/40"
                >
                  완료 -44.1% · 태그 92.5
                </motion.span>
              )}
            </div>
            <span className="font-mono font-bold tabular-nums text-[#60A5FA]">
              {magSec.toFixed(1)}초 / 19.5초
            </span>
          </div>
          <div className="grid grid-cols-[repeat(30,minmax(0,1fr))] gap-1 items-end h-12 p-1.5 rounded-lg bg-[#0B0E14] border border-[#3B82F6]/40">
            {steps.map(({ s, cached }) => {
              const done = s <= magStepsDone
              return (
                <div
                  key={`m-${s}`}
                  style={{ height: cached ? '60%' : '100%' }}
                  className={`rounded-[2px] transition-colors duration-100 ${
                    done
                      ? cached
                        ? 'bg-[#3B82F6]'
                        : 'bg-[#E2E8F0]'
                      : 'bg-white/[0.06]'
                  }`}
                />
              )
            })}
          </div>
        </div>

        {/* Live CFG Cache Isolation Monitor */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-[#93C5FD]">Conditional 슬롯</div>
              <div className="text-xs text-[#94A3B8]">프롬프트 경로 독립 보관</div>
            </div>
            <span className="font-mono text-xs font-bold text-[#34D399]">
              {isResetting ? 'RESET ✓' : 'ISOLATED'}
            </span>
          </div>
          <div className="rounded-lg bg-white/[0.04] border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-white">Unconditional 슬롯</div>
              <div className="text-xs text-[#94A3B8]">생성 시작마다 초기화</div>
            </div>
            <span className="font-mono text-xs font-bold text-[#34D399]">
              {isResetting ? 'RESET ✓' : 'ISOLATED'}
            </span>
          </div>
        </div>
      </div>

      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
        <span>FirstBlockCache · TaylorSeer는 구도 변형으로 제외 · 16회 실측 중앙값</span>
        <span className="font-mono text-[#60A5FA]">34.9s → 19.5s</span>
      </div>
    </div>
  )
}

/* ============================================================================
   3. video-translate-overlay-2 (v0.1.17) — Dual-Device 4-Stage Learning Demo
   ============================================================================ */
const VTO_PHASES = [
  { id: 0, label: '01 용어 교정 STT' },
  { id: 1, label: '02 8종 시각화 튜터' },
  { id: 2, label: '03 LAN 동기화 · 추천' },
] as const

function VideoTranslateLiveDemo({ running, phase, onSelectPhase }: { running: boolean; phase: number; onSelectPhase: (p: number) => void }) {
  return (
    <div className="h-full flex flex-col justify-between bg-[#11151E] text-[#F1F5F9] p-5 sm:p-6 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold text-white">video-translate-overlay-2</span>
          <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-[#93C5FD] font-mono">
            v0.1.17 · {running ? 'LIVE' : 'PAUSED'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {VTO_PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPhase(p.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer border transition-colors ${
                phase === p.id
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-white/[0.04] text-[#94A3B8] border-white/10 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center py-5">
        <AnimatePresence mode="wait">
          {phase === 0 && (
            <motion.div
              key="vto-0"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-4"
            >
              <div className="rounded-lg bg-[#0B0E14] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#93C5FD]">ON-DEVICE whisper.cpp (Vulkan GPU)</span>
                  <span className="font-mono text-[#34D399]">23분 강연 74초 · 오디오 전송 없음</span>
                </div>
                {/* Animated audio waveform */}
                <div className="flex items-center gap-1 h-9">
                  {[35, 62, 85, 48, 92, 70, 40, 88, 65, 50, 95, 72, 44, 78, 60, 84, 52, 68, 42, 74, 58, 90, 62, 46].map(
                    (h, idx) => (
                      <motion.span
                        key={idx}
                        animate={running ? { scaleY: [0.45, 1, 0.55] } : { scaleY: 0.8 }}
                        transition={{ duration: 1.1, repeat: Infinity, delay: idx * 0.04, ease: 'easeInOut' }}
                        style={{ height: `${h}%` }}
                        className="flex-1 rounded-full bg-[#3B82F6]/80"
                      />
                    ),
                  )}
                </div>
              </div>

              <div className="rounded-lg bg-[#172554]/55 border border-[#3B82F6]/50 p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#93C5FD]">강연 전체 용어표 · STT 오인식 문맥 교정</span>
                  <span className="font-mono font-bold text-[#34D399]">1시간 300~400원</span>
                </div>
                <div className="text-[15px] leading-relaxed text-white">
                  “활성화 함수{' '}
                  <span className="line-through text-[#94A3B8] text-xs mr-1">realu</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#2563EB] font-mono font-bold text-white">ReLU</span>
                  와{' '}
                  <span className="line-through text-[#94A3B8] text-xs mr-1">beef float 16</span>
                  <span className="px-1.5 py-0.5 rounded bg-[#2563EB] font-mono font-bold text-white">bfloat16</span>
                  {' '}정밀도로 학습 속도를 높입니다.”
                </div>
              </div>
            </motion.div>
          )}

          {phase === 1 && (
            <motion.div
              key="vto-1"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch"
            >
              {/* Desktop Tutor SVG Panel */}
              <div className="sm:col-span-7 rounded-lg bg-[#0B0E14] border border-white/10 p-4 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-white">자막 탭 · 형태소 조사 분리</span>
                  <span className="inline-flex items-center gap-1 text-[#34D399] font-mono">
                    <ShieldCheck className="w-3.5 h-3.5" /> 격리 샌드박스
                  </span>
                </div>
                <div className="text-xs text-[#CBD5E1] flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-[#2563EB] text-white font-semibold">위치 인코딩</span>
                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[#94A3B8] line-through">은</span>
                  <span className="text-[#94A3B8]">→ 8종 중 SVG 구조도 선택</span>
                </div>
                <div className="grid grid-cols-3 gap-2 pt-1 text-center font-mono text-xs">
                  {[
                    ['패치 5', '위치 0', '토큰 5'],
                    ['패치 5', '위치 1', '토큰 6'],
                    ['패치 5', '위치 2', '토큰 7'],
                  ].map(([p, pos, tok], idx) => (
                    <motion.div
                      key={tok}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22, delay: 0.06 * idx }}
                      className="space-y-1"
                    >
                      <div className="rounded bg-[#1E293B] border border-[#3B82F6]/40 py-1 text-[#E2E8F0]">{p}</div>
                      <div className="text-[#94A3B8] text-[10px]">+ {pos} ↓</div>
                      <div className="rounded bg-[#422006]/60 border border-[#F59E0B]/60 py-1 font-bold text-[#FCD34D]">
                        {tok}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mobile Galaxy KaTeX Interactive Demo */}
              <div className="sm:col-span-5 rounded-xl bg-[#0B0E14] border border-[#3B82F6]/45 p-3.5 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#93C5FD]">Galaxy 수식 시연</span>
                  <span className="font-mono text-[#34D399]">1.6원</span>
                </div>
                <div className="my-2">
                  <div className="font-mono text-xs text-white mb-1.5">xₙ₊₁ = xₙ − η·2xₙ</div>
                  <svg viewBox="0 0 180 62" className="w-full h-14 block">
                    <path d="M 10 14 Q 90 72 170 14" fill="none" stroke="#3B82F6" strokeWidth="2.5" />
                    <motion.circle
                      r="5"
                      fill="#FCD34D"
                      animate={running ? { cx: [34, 62, 86], cy: [29, 41, 44] } : { cx: 86, cy: 44 }}
                      transition={{ duration: 2.2, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                    />
                  </svg>
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8]">
                  <span>한 걸음 클릭 시연</span>
                  <span className="text-[#93C5FD]">재열람 0원</span>
                </div>
              </div>
            </motion.div>
          )}

          {phase === 2 && (
            <motion.div
              key="vto-2"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="space-y-3.5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
                <div className="sm:col-span-5 rounded-lg bg-[#0B0E14] border border-white/10 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">Windows PC</span>
                    <span className="font-mono text-[#34D399]">요약 약 7원</span>
                  </div>
                  <div className="text-xs text-[#CBD5E1]">자막 · 6항목 요약 · 보던 위치</div>
                  <div className="text-[11px] font-mono text-[#94A3B8]">Keystore 개인키 제외 ✓</div>
                </div>

                <div className="sm:col-span-1 flex flex-col items-center justify-center gap-1 text-[#60A5FA]">
                  <motion.div
                    animate={running ? { x: [-4, 4, -4] } : undefined}
                    transition={{ duration: 1.2, repeat: Infinity }}
                  >
                    <Wifi className="w-5 h-5" />
                  </motion.div>
                  <span className="font-mono text-[10px] text-[#93C5FD] whitespace-nowrap">LAN 암호화</span>
                </div>

                <div className="sm:col-span-5 rounded-lg bg-[#172554]/60 border border-[#3B82F6]/50 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white">Android 휴대폰</span>
                    <span className="font-mono text-[#34D399]">서버 없음 ✓</span>
                  </div>
                  <div className="text-xs text-[#E2E8F0]">출퇴근길 오프라인 복습 즉시 재생</div>
                  <div className="text-[11px] font-mono text-[#93C5FD]">Google 계정 소유자 확인 전용</div>
                </div>
              </div>

              <div className="rounded-lg bg-white/[0.04] border border-white/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-sm">
                  <span className="px-2 py-0.5 rounded bg-[#422006]/80 border border-[#F59E0B]/60 font-mono text-xs font-bold text-[#FCD34D]">
                    A 등급
                  </span>
                  <span className="font-semibold text-white">그라운딩 후속 강의 추천 · YouTube 5분+ 검증</span>
                </div>
                <span className="font-mono text-xs text-[#94A3B8]">근거 인용 · 연사 출처 포함</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8]">
        <span>Windows(.exe) · Android(.apk) 정식 배포 · 4단계 AI 학습 흐름</span>
        <span className="font-mono">0{phase + 1} / 03</span>
      </div>
    </div>
  )
}

/* ============================================================================
   4. 입찰메이트 (rfg_rag) — AskDoc-Style Live 4-Stage RFP Evaluation Demo
   ============================================================================ */
const RFG_PHASES = [
  { id: 0, label: '01 하이브리드 탐색' },
  { id: 1, label: '02 근거 전달 · 인용' },
  { id: 2, label: '03 872건 진단 · 재개' },
] as const

function RfgRagLiveDemo({ running, phase, onSelectPhase }: { running: boolean; phase: number; onSelectPhase: (p: number) => void }) {
  const gauges = [
    { label: 'Doc Recall@10', val: 99.4, show: phase >= 0 },
    { label: 'Chunk Recall@10', val: 93.7, show: phase >= 0 },
    { label: 'Evidence Coverage', val: 91.5, show: phase >= 1 },
    { label: 'Final Accuracy (872건)', val: 83.7, show: phase >= 2 },
  ]

  return (
    <div className="h-full flex flex-col justify-between bg-[#11151E] text-[#F1F5F9] p-5 sm:p-6 select-none">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-sm font-bold text-white">입찰메이트 · rfg_rag</span>
          <span className="text-xs px-2 py-0.5 rounded bg-white/10 text-[#93C5FD] font-mono">
            RFP 98건 · {running ? 'LIVE' : 'PAUSED'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          {RFG_PHASES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectPhase(p.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold cursor-pointer border transition-colors ${
                phase === p.id
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-white/[0.04] text-[#94A3B8] border-white/10 hover:text-white'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center py-4">
        {/* Left: Live 4-Stage Evaluation Gauges */}
        <div className="sm:col-span-5 space-y-3">
          {gauges.map((g) => (
            <div key={g.label} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-[#CBD5E1]">{g.label}</span>
                <span className={g.show ? 'text-[#60A5FA] font-bold' : 'text-[#475569]'}>
                  {g.show ? `${g.val}%` : '--'}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: g.show ? `${g.val}%` : '0%' }}
                  transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
                  className="h-full rounded-full bg-[#3B82F6]"
                />
              </div>
            </div>
          ))}
          <div className="pt-1 text-xs font-mono text-[#94A3B8]">
            p50 5.0초 · $0.72 / 1,000건
          </div>
        </div>

        {/* Right: Live RFP Citation & Diagnostic Sheet */}
        <div className="sm:col-span-7 rounded-lg bg-[#0B0E14] border border-white/10 p-4 min-h-[195px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {phase === 0 && (
              <motion.div
                key="rfg-0"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                <div className="text-xs font-mono text-[#93C5FD]">Kiwi BM25 + KURE-v1 RRF</div>
                <div className="text-sm font-semibold text-white">
                  “다중 조항 지원 자격 및 기술 평가 배점 기준은?”
                </div>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="rounded bg-white/[0.05] px-3 py-1.5 flex justify-between text-[#E2E8F0]">
                    <span>RFP_042.hwp · 제4장 참가 자격</span>
                    <span className="text-[#34D399]">일치 ✓</span>
                  </div>
                  <div className="rounded bg-white/[0.05] px-3 py-1.5 flex justify-between text-[#E2E8F0]">
                    <span>RFP_042.hwp · 별표2 기술 배점표</span>
                    <span className="text-[#34D399]">일치 ✓</span>
                  </div>
                </div>
              </motion.div>
            )}

            {phase === 1 && (
              <motion.div
                key="rfg-1"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#93C5FD]">RAGAS · Langfuse 채점</span>
                  <span className="text-[#34D399]">Faithfulness 76.9%</span>
                </div>
                <div className="text-sm text-[#E2E8F0] leading-relaxed">
                  소프트웨어사업자 신고 확인서 및 공동수급 요건을 충족해야 하며, 기술 평가 80점·가격 20점으로 산정합니다.
                </div>
                <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                  <span className="px-2 py-0.5 rounded bg-[#172554] text-[#93C5FD]">[근거 1 · p.14]</span>
                  <span className="px-2 py-0.5 rounded bg-[#172554] text-[#93C5FD]">[근거 2 · p.18]</span>
                </div>
              </motion.div>
            )}

            {phase === 2 && (
              <motion.div
                key="rfg-2"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#FCD34D] font-bold">오답 · 지연 병목 특정</span>
                  <span className="text-[#34D399]">Resume 캐시 ✓</span>
                </div>
                <div className="text-sm text-white font-semibold">
                  다중 근거 종합 질문 오답 집중 · 2회 호출 지연 확인
                </div>
                <div className="text-xs text-[#CBD5E1] leading-relaxed">
                  중단 시 완료된 문항을 재사용해 872건 반복 채점 비용 손실을 차단하고 분석 보고서 PDF 4종을 공개했습니다.
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#94A3B8]">
        <span>공공기관 RFP 98건 · 4단계 분리 평가 및 오답 진단 시연</span>
        <span className="font-mono">0{phase + 1} / 03</span>
      </div>
    </div>
  )
}

/* ============================================================================
   Unified Auto-Playing Showcase Container (Live Demo + Drop-in <video> + Real Shot Toggle)
   ============================================================================ */
export function ProjectLiveDemo({ project, compact = false }: LiveDemoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { running, paused, setPaused } = useAutoPlayInView(containerRef, reduced)
  const [phase, setPhase] = useState(0)
  const [mode, setMode] = useState<'live' | 'real'>('live')

  const hasRealShot = Boolean(project.screenshots && project.screenshots.length > 0)
  const isPhaseBased = project.slug !== 'ai-generation'

  useEffect(() => {
    setPhase(0)
    setMode('live')
  }, [project.slug])

  useEffect(() => {
    if (!running || mode !== 'live' || !isPhaseBased || project.videoSrc) return
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev + 1) % 3)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [running, mode, isPhaseBased, project.videoSrc])

  function handleSelectPhase(next: number) {
    setPaused(true)
    setPhase(next)
  }

  return (
    <div
      ref={containerRef}
      className={`rounded-xl overflow-hidden border border-[var(--color-line-strong)] bg-[#11151E] shadow-[0_14px_42px_rgba(17,19,24,0.08)] flex flex-col ${
        compact ? 'min-h-[340px]' : 'min-h-[420px] xl:min-h-[450px]'
      }`}
    >
      {/* Top interactive mode bar (supports drop-in MP4/WebM video + live simulation + real screenshot) */}
      <div className="px-4 py-2.5 bg-[#0B0E14] border-b border-white/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('live')}
            className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer border-0 transition-colors ${
              mode === 'live' ? 'bg-white text-[#111318]' : 'bg-transparent text-[#94A3B8] hover:text-white'
            }`}
          >
            {project.videoSrc ? '구동 영상' : '자동재생 시연'}
          </button>
          {hasRealShot && (
            <button
              type="button"
              onClick={() => setMode('real')}
              className={`px-3 py-1 rounded-md text-xs font-semibold cursor-pointer border-0 transition-colors ${
                mode === 'real' ? 'bg-white text-[#111318]' : 'bg-transparent text-[#94A3B8] hover:text-white'
              }`}
            >
              실제 앱 화면
            </button>
          )}
        </div>

        {mode === 'live' && !project.videoSrc && !reduced && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? '시연 재생' : '시연 일시정지'}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.07] hover:bg-white/[0.12] text-xs font-medium text-[#CBD5E1] cursor-pointer border-0 transition-colors"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{paused ? '재생' : '일시정지'}</span>
          </button>
        )}
      </div>

      {/* Content viewport */}
      <div className="flex-1 flex flex-col">
        {mode === 'live' && project.videoSrc ? (
          <video
            src={project.videoSrc}
            autoPlay={!reduced}
            loop
            muted
            playsInline
            controls={Boolean(reduced)}
            className="w-full h-full object-cover block"
          />
        ) : mode === 'real' && project.screenshots?.[0] ? (
          <div className="flex-1 p-5 bg-[#0B0E14] flex flex-col items-center justify-center gap-3">
            <img
              src={project.screenshots[0].src}
              alt={project.screenshots[0].caption}
              className="w-full max-h-[360px] object-contain rounded-lg border border-white/10"
            />
            <p className="text-xs text-[#94A3B8] text-center">{project.screenshots[0].caption}</p>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            {project.slug === 'wiki-agent' && (
              <WikiAgentLiveDemo running={running} phase={phase} onSelectPhase={handleSelectPhase} />
            )}
            {project.slug === 'ai-generation' && <AiGenerationLiveDemo running={running} />}
            {project.slug === 'video-translate-overlay-2' && (
              <VideoTranslateLiveDemo running={running} phase={phase} onSelectPhase={handleSelectPhase} />
            )}
            {project.slug === 'rfg-rag' && (
              <RfgRagLiveDemo running={running} phase={phase} onSelectPhase={handleSelectPhase} />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export type { ProjectSlug }
