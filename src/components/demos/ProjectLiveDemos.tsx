import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  BookOpen,
  Check,
  FileText,
  GitBranch,
  GitMerge,
  Layers,
  Pause,
  Play,
  Search,
  Send,
  Sparkles,
  Wifi,
} from 'lucide-react'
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
   1. wiki-agent — Real 3-Pane Desktop App Structure Replica
      Left: Project/Wiki Tree | Center: Claude/Codex + KR Overlay | Right: Spec/Branch/Merge
   ============================================================================ */
const WIKI_APP_STEPS = [
  { id: 0, label: '1. 규칙 훅 주입' },
  { id: 1, label: '2. 브랜치 작업 · 번역' },
  { id: 2, label: '3. 리뷰 승인 · PR 병합' },
] as const

function WikiAgentAppReplica({
  phase,
  onSelectPhase,
}: {
  phase: number
  onSelectPhase: (p: number) => void
}) {
  return (
    <div className="h-full flex flex-col bg-[#0E1117] text-[#E6EDF3] select-none">
      {/* Faithful wiki-agent Top Bar */}
      <div className="px-4 py-2.5 bg-[#161B22] border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-mono font-bold text-white text-sm">wiki-agent</span>
          <div className="hidden sm:flex items-center gap-1 text-[#8B949E]">
            <span className="px-2 py-0.5 rounded bg-white/10 text-white font-medium">대화</span>
            <span className="px-2 py-0.5 rounded">지도</span>
            <span className="px-2 py-0.5 rounded">앱 구조</span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {WIKI_APP_STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectPhase(s.id)}
              className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer border transition-colors ${
                phase === s.id
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-white/[0.04] text-[#8B949E] border-white/10 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Real 3-Pane Desktop Workspace Layout */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-[370px] divide-y md:divide-y-0 md:divide-x divide-white/10">
        {/* Pane 1 (3 cols): Project & Connected Wiki Rules */}
        <div className="md:col-span-3 bg-[#0B0E14] p-3.5 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#8B949E]">연결된 규칙 위키</span>
              <span className="px-1.5 py-0.5 rounded bg-[#1D4ED8]/30 text-[#93C5FD] font-mono text-xs">연결됨</span>
            </div>

            <div className="space-y-1.5 text-xs font-mono">
              {[
                { name: 'craft/git-guards.md', active: phase === 0 },
                { name: 'workflow/spec-loop.md', active: phase === 1 },
                { name: 'decisions/pr-merge.md', active: phase === 2 },
              ].map((file) => (
                <div
                  key={file.name}
                  className={`px-2.5 py-2 rounded-md border flex items-center gap-2 transition-colors duration-200 ${
                    file.active
                      ? 'bg-[#1D4ED8]/25 border-[#3B82F6] text-white font-semibold'
                      : 'bg-white/[0.02] border-transparent text-[#8B949E]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0 text-[#60A5FA]" />
                  <span className="truncate">{file.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 space-y-1.5 text-xs">
            <div className="text-[#8B949E]">작업 대기 · 브랜치</div>
            <div className="px-2.5 py-1.5 rounded bg-white/[0.05] font-mono text-[#E6EDF3] flex items-center gap-1.5">
              <GitBranch className="w-3.5 h-3.5 text-[#34D399]" />
              <span className="truncate">feat/loop-4-spec</span>
            </div>
          </div>
        </div>

        {/* Pane 2 (5 cols): Center Agent Conversation + Live Korean Overlay */}
        <div className="md:col-span-5 p-4 flex flex-col justify-between gap-3 bg-[#0E1117]">
          <div className="flex items-center gap-2 text-xs pb-2 border-b border-white/10">
            <span className="px-2 py-0.5 rounded bg-white/10 text-white font-semibold">Claude Code</span>
            <span className="px-2 py-0.5 rounded bg-white/[0.04] text-[#8B949E]">한국어 번역 ON</span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {phase === 0 && (
                <motion.div
                  key="w-p0"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3"
                >
                  <div className="rounded-lg bg-[#161B22] border border-white/10 p-3 text-xs font-mono text-[#93C5FD]">
                    PreToolUse Hook · 관련 규칙 자동 검색
                  </div>
                  <div className="rounded-lg bg-[#172554]/50 border border-[#3B82F6]/60 p-3.5 space-y-1.5">
                    <div className="text-xs font-mono text-[#60A5FA] font-bold">
                      근거 인용 · craft/git-guards.md:16
                    </div>
                    <p className="text-sm text-white leading-relaxed">
                      세션 시작 시 저장소 규칙을 프롬프트에 자동 주입해, main 직접 푸시 대신 작업 브랜치에서 명세를 실행하도록 안내합니다.
                    </p>
                  </div>
                </motion.div>
              )}

              {phase === 1 && (
                <motion.div
                  key="w-p1"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3"
                >
                  <div className="rounded-lg bg-[#161B22] border border-white/10 p-3 space-y-1">
                    <div className="text-xs font-mono text-[#8B949E]">원문 실행 로그 (English)</div>
                    <div className="font-mono text-xs text-[#CBD5E1]">
                      Created worktree feat/loop-4-spec · Running pytest checks...
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#172554]/50 border border-[#3B82F6]/60 p-3.5 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#93C5FD]">실시간 한국어 번역 오버레이</span>
                      <span className="text-[#34D399] font-mono">동기화 중</span>
                    </div>
                    <p className="text-sm text-white leading-relaxed">
                      격리된 브랜치에서 작업 명세를 실행하고 있습니다. 완료 조건 7개 항목을 서버에서 자동 검사 중입니다.
                    </p>
                  </div>
                </motion.div>
              )}

              {phase === 2 && (
                <motion.div
                  key="w-p2"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.22 }}
                  className="space-y-3"
                >
                  <div className="rounded-lg bg-[#064E3B]/45 border border-[#34D399]/50 p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-bold text-[#34D399]">
                      <span className="inline-flex items-center gap-1.5">
                        <GitMerge className="w-4 h-4" /> PR #15 리뷰 승인 · 병합 완료
                      </span>
                      <span className="font-mono">7 / 7 통과</span>
                    </div>
                    <p className="text-sm text-white leading-relaxed">
                      승인된 커밋만 main에 병합하고, 이번 작업에서 확정된 설계 결정을 위키 문서에 자동으로 남겼습니다.
                    </p>
                  </div>
                  <div className="rounded-md bg-white/[0.04] border border-white/10 px-3 py-2 text-xs font-mono text-[#93C5FD]">
                    + decisions/pr-merge.md 자동 갱신됨
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="rounded-md bg-[#161B22] border border-white/10 px-3 py-2 flex items-center justify-between text-xs text-[#8B949E]">
            <span>질문이나 작업 지시를 입력하세요...</span>
            <span className="px-2 py-0.5 rounded bg-[#2563EB] text-white font-semibold">전송</span>
          </div>
        </div>

        {/* Pane 3 (4 cols): Right Task Spec, Checks & Review Panel */}
        <div className="md:col-span-4 bg-[#0B0E14] p-4 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs pb-2 border-b border-white/10">
              <span className="font-bold text-white">작업 명세 · 리뷰</span>
              <span className="font-mono text-[#93C5FD]">PR #15</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { label: '1. 위키 규칙 컨텍스트 주입', done: phase >= 0 },
                { label: '2. 격리 브랜치 코드 수정', done: phase >= 1 },
                { label: '3. 서버 자동 검사 (7/7)', done: phase >= 1 },
                { label: '4. 리뷰 승인 및 main 병합', done: phase >= 2 },
              ].map((row) => (
                <div
                  key={row.label}
                  className={`px-3 py-2 rounded-md border flex items-center gap-2 transition-colors ${
                    row.done
                      ? 'bg-white/[0.05] border-white/15 text-white'
                      : 'bg-transparent border-white/[0.06] text-[#6E7681]'
                  }`}
                >
                  <Check
                    className={`w-3.5 h-3.5 shrink-0 ${row.done ? 'text-[#34D399]' : 'text-[#484F58]'}`}
                    strokeWidth={2.5}
                  />
                  <span>{row.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs">
            <span className="text-[#8B949E]">코드 레벨 권한 통제</span>
            <span className="font-mono font-semibold text-[#34D399]">활성</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   2. ai-generation — Real Tauri Desktop GPU Studio Structure Replica
      Left: Prompt + Model + MagCache Profile | Right: Live 30-Step Canvas Generation
   ============================================================================ */
function AiGenerationAppReplica({ running }: { running: boolean }) {
  const [step, setStep] = useState(18)

  useEffect(() => {
    if (!running) return
    setStep(1)
    const timer = window.setInterval(() => {
      setStep((prev) => (prev >= 36 ? 1 : prev + 1))
    }, 150)
    return () => window.clearInterval(timer)
  }, [running])

  const clampedStep = Math.min(30, step)
  const isDone = step >= 30
  const isCachedStep = clampedStep >= 7 && clampedStep <= 26 && clampedStep % 3 !== 1
  const progress = clampedStep / 30
  const sec = (progress * 19.5).toFixed(1)

  const bars = Array.from({ length: 30 }, (_, i) => {
    const s = i + 1
    const cached = s >= 7 && s <= 26 && s % 3 !== 1
    return { s, cached }
  })

  return (
    <div className="h-full flex flex-col bg-[#0E1117] text-[#E6EDF3] select-none">
      {/* Studio Top Bar */}
      <div className="px-4 py-2.5 bg-[#161B22] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="font-mono font-bold text-white text-sm">ai-generation · Studio</span>
          <span className="px-2 py-0.5 rounded bg-[#1D4ED8]/30 text-[#93C5FD] font-mono">
            PyTorch · Diffusers
          </span>
        </div>
        <span className="font-mono text-[#8B949E]">RTX 3080 10GB · 1024×1024</span>
      </div>

      {/* 2-Pane Real Studio Workspace */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-[370px] divide-y md:divide-y-0 md:divide-x divide-white/10">
        {/* Left Control Sidebar (5 cols) */}
        <div className="md:col-span-5 bg-[#0B0E14] p-4 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-[#8B949E]">프롬프트 · 태그 입력</div>
              <div className="rounded-lg bg-[#161B22] border border-white/10 p-3 font-mono text-xs text-[#E6EDF3] leading-relaxed">
                coastal train station at golden hour, architectural light, crisp clouds, detailed platform
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-md bg-[#161B22] border border-white/10 px-3 py-2">
                <div className="text-[#8B949E] text-xs">해상도 · 스텝</div>
                <div className="font-mono font-semibold text-white mt-0.5">1024² · 30 Steps</div>
              </div>
              <div className="rounded-md bg-[#161B22] border border-white/10 px-3 py-2">
                <div className="text-[#8B949E] text-xs">고정 시드</div>
                <div className="font-mono font-semibold text-white mt-0.5">seed: 42081</div>
              </div>
            </div>

            {/* MagCache Speed Profile Toggle */}
            <div className="rounded-lg bg-[#172554]/50 border border-[#3B82F6]/60 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#60A5FA]" /> MagCache 속도 프로필
                </span>
                <span className="px-2 py-0.5 rounded bg-[#2563EB] text-white font-mono text-xs font-bold">
                  ON
                </span>
              </div>
              <div className="grid grid-cols-2 gap-1.5 text-xs font-mono">
                <div className="rounded bg-[#0B0E14]/80 px-2 py-1 text-[#93C5FD]">Cond 슬롯 격리</div>
                <div className="rounded bg-[#0B0E14]/80 px-2 py-1 text-[#CBD5E1]">Uncond 슬롯 격리</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-center text-sm font-bold text-white flex items-center justify-center gap-2">
            <span>{isDone ? '생성 완료 (19.5초)' : `디퓨전 생성 중 · Step ${clampedStep}/30`}</span>
          </div>
        </div>

        {/* Right Live Generation Canvas + 30-Step Pipeline Strip (7 cols) */}
        <div className="md:col-span-7 p-4 flex flex-col justify-between gap-4 bg-[#0E1117]">
          {/* Simulated Denoising Architectural Scene Canvas */}
          <div className="relative flex-1 min-h-[210px] rounded-xl overflow-hidden border border-white/10 bg-[#0B0E14] flex items-center justify-center">
            <svg
              viewBox="0 0 560 240"
              preserveAspectRatio="xMidYMid slice"
              className="w-full h-full block scale-[1.06]"
              style={{
                filter: `blur(${Math.max(0, (1 - progress) * 8)}px)`,
                transition: 'filter 140ms linear',
              }}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="studio-sky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1E3A8A" />
                  <stop offset="55%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.85" />
                </linearGradient>
                <linearGradient id="studio-sea" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0F172A" />
                  <stop offset="50%" stopColor="#1D4ED8" />
                  <stop offset="100%" stopColor="#0F172A" />
                </linearGradient>
              </defs>
              <rect width="560" height="156" fill="url(#studio-sky)" />
              <circle cx="420" cy="96" r="28" fill="#FEF3C7" opacity="0.92" />
              <rect y="156" width="560" height="84" fill="url(#studio-sea)" />
              {/* Coastal station silhouette */}
              <rect x="0" y="168" width="560" height="72" fill="#111827" />
              <rect x="44" y="106" width="210" height="12" rx="3" fill="#E2E8F0" />
              <rect x="76" y="118" width="8" height="54" fill="#94A3B8" />
              <rect x="210" y="118" width="8" height="54" fill="#94A3B8" />
              <rect x="292" y="136" width="160" height="32" rx="5" fill="#F8FAFC" />
              <rect x="306" y="144" width="28" height="14" rx="2" fill="#1E3A8A" />
              <rect x="344" y="144" width="28" height="14" rx="2" fill="#1E3A8A" />
              <rect x="382" y="144" width="28" height="14" rx="2" fill="#1E3A8A" />
              <rect x="420" y="144" width="22" height="14" rx="2" fill="#F59E0B" />
              <line x1="0" y1="184" x2="560" y2="184" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="16 10" />
            </svg>

            {/* Live Overlay Step Pill */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 text-xs font-mono">
              <span className="px-2.5 py-1 rounded-md bg-black/70 border border-white/15 text-white">
                {isDone
                  ? '렌더 완료 · 구도 유지'
                  : isCachedStep
                    ? `Step ${clampedStep}/30 · MagCache 잔차 재사용`
                    : `Step ${clampedStep}/30 · 전체 디퓨전 연산`}
              </span>
              <span className="px-2.5 py-1 rounded-md bg-black/70 border border-white/15 text-[#93C5FD] font-bold">
                {sec}s
              </span>
            </div>
          </div>

          {/* 30-Step Engine Strip */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-[#8B949E]">
              <span>30스텝 엔진 파이프라인 (초기 구도 → 중간 캐시 재사용 → 마감)</span>
              <span className="font-mono text-[#93C5FD]">{clampedStep} / 30</span>
            </div>
            <div className="grid grid-cols-[repeat(30,minmax(0,1fr))] gap-1 items-end h-10 p-1.5 rounded-lg bg-[#0B0E14] border border-white/10">
              {bars.map(({ s, cached }) => (
                <div
                  key={s}
                  style={{ height: cached ? '58%' : '100%' }}
                  className={`rounded-[2px] transition-colors duration-100 ${
                    s <= clampedStep
                      ? cached
                        ? 'bg-[#3B82F6]'
                        : 'bg-[#E2E8F0]'
                      : 'bg-white/[0.07]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   3. video-translate-overlay-2 (v0.1.17) — Real Workbench Replica
      Left: Video Player + Synced KR Subtitle | Right: [강의 요약 / 설명 / 기록] Tutor Panel
   ============================================================================ */
const VTO_APP_STEPS = [
  { id: 0, label: '1. 자막 동기화' },
  { id: 1, label: '2. 자막 클릭 · AI 그림 설명' },
  { id: 2, label: '3. 강의 요약 · 폰 동기화' },
] as const

function VideoTranslateAppReplica({
  running,
  phase,
  onSelectPhase,
}: {
  running: boolean
  phase: number
  onSelectPhase: (p: number) => void
}) {
  return (
    <div className="h-full flex flex-col bg-[#0E1117] text-[#E6EDF3] select-none">
      {/* Faithful v0.1.17 Top Navigation Bar */}
      <div className="px-4 py-2.5 bg-[#161B22] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-[#2563EB] text-white font-bold">영상</span>
          <span className="px-2 py-1 text-[#8B949E]">보관함</span>
          <span className="hidden sm:inline font-mono text-[#8B949E] ml-2">
            youtube.com/watch?v=vision-transformer
          </span>
        </div>
        <div className="flex items-center gap-1">
          {VTO_APP_STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectPhase(s.id)}
              className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer border transition-colors ${
                phase === s.id
                  ? 'bg-[#2563EB] text-white border-[#3B82F6]'
                  : 'bg-white/[0.04] text-[#8B949E] border-white/10 hover:text-white'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Real 2-Pane Learning Workbench (Left Video Player | Right AI Tutor & Summary) */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-[370px] divide-y md:divide-y-0 md:divide-x divide-white/10">
        {/* Left Video Player + Live Subtitle Overlay (7 cols) */}
        <div className="md:col-span-7 bg-[#090C11] p-4 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between text-xs">
            <span className="px-2.5 py-1 rounded-full bg-white/[0.08] text-[#E6EDF3] font-medium">
              {phase === 0 ? '재생 중 · 온디바이스 whisper.cpp 자막' : phase === 1 ? '자막 클릭 · 일시정지됨' : '시청 완료 · 자막 저장됨'}
            </span>
            <span className="font-mono text-[#34D399]">v0.1.17</span>
          </div>

          {/* Lecture Video Frame with Interactive Subtitle Bar */}
          <div className="flex-1 rounded-lg bg-gradient-to-br from-[#131926] via-[#0D1119] to-[#090B10] border border-white/10 p-4 flex flex-col justify-between min-h-[220px]">
            <div className="flex items-center justify-between text-xs text-[#8B949E] font-mono">
              <span>Lecture: Vision Transformer Architecture</span>
              <span>12:44 / 52:10</span>
            </div>

            {/* Subtle slide visual inside video */}
            <div className="my-auto flex items-center justify-center gap-3 py-3 opacity-85">
              {['Patch 1', 'Patch 2', 'Patch 3'].map((p) => (
                <div
                  key={p}
                  className="px-3 py-2 rounded border border-white/15 bg-white/[0.04] font-mono text-xs text-[#CBD5E1]"
                >
                  {p}
                </div>
              ))}
              <span className="text-[#60A5FA] font-mono text-sm">→</span>
              <div className="px-3 py-2 rounded border border-[#3B82F6]/60 bg-[#1D4ED8]/25 font-mono text-xs text-white font-semibold">
                Encoder
              </div>
            </div>

            {/* Synchronized Korean Subtitle Overlay */}
            <div className="rounded-lg bg-black/80 border border-white/15 px-4 py-3 text-center space-y-1">
              <div className="text-sm sm:text-[15px] font-medium text-white leading-snug">
                이미지를 패치로 나눌 때{' '}
                <span
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    phase === 1
                      ? 'bg-[#2563EB] text-white font-bold ring-2 ring-[#93C5FD]'
                      : 'bg-white/10 text-[#93C5FD]'
                  }`}
                >
                  CLS 토큰과 위치 인코딩
                </span>
                을 더해 순서를 알려 줍니다.
              </div>
              <div className="text-xs text-[#8B949E]">
                {phase === 1 ? '형태소 분석으로 조사 분리 → 우측 설명 패널 열림' : '이해가 안 되는 자막을 클릭·더블탭하면 바로 설명합니다'}
              </div>
            </div>
          </div>

          {/* Progress scrub bar */}
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <motion.div
              animate={{ width: phase === 0 ? '38%' : phase === 1 ? '38%' : '100%' }}
              transition={{ duration: 0.5 }}
              className="h-full bg-[#3B82F6]"
            />
          </div>
        </div>

        {/* Right Learning Panel: [강의 요약 | 설명 | 기록] (5 cols) */}
        <div className="md:col-span-5 bg-[#0E1117] p-4 flex flex-col justify-between gap-3">
          <div className="grid grid-cols-3 gap-1 p-1 rounded-lg bg-[#161B22] border border-white/10 text-xs text-center font-semibold">
            <div className={`py-1 rounded ${phase === 2 ? 'bg-[#2563EB] text-white' : 'text-[#8B949E]'}`}>
              강의 요약
            </div>
            <div className={`py-1 rounded ${phase === 1 ? 'bg-[#2563EB] text-white' : 'text-[#8B949E]'}`}>
              설명
            </div>
            <div className={`py-1 rounded ${phase === 0 ? 'bg-white/10 text-white' : 'text-[#8B949E]'}`}>
              용어표
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              {phase === 0 && (
                <motion.div
                  key="vto-app-0"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="text-sm font-bold text-white">강연 전체 용어표 · 오인식 교정</div>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-md bg-[#161B22] border border-white/10 px-3 py-2 flex items-center justify-between">
                      <span className="text-[#8B949E] line-through">realu</span>
                      <span className="font-mono font-bold text-[#93C5FD]">→ ReLU</span>
                    </div>
                    <div className="rounded-md bg-[#161B22] border border-white/10 px-3 py-2 flex items-center justify-between">
                      <span className="text-[#8B949E] line-through">beef float 16</span>
                      <span className="font-mono font-bold text-[#93C5FD]">→ bfloat16</span>
                    </div>
                    <div className="rounded-md bg-[#161B22] border border-white/10 px-3 py-2 flex items-center justify-between">
                      <span className="text-[#CBD5E1]">온디바이스 STT</span>
                      <span className="font-mono font-bold text-[#34D399]">Vulkan GPU</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {phase === 1 && (
                <motion.div
                  key="vto-app-1"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">CLS 토큰과 위치 인코딩</span>
                    <span className="text-xs font-mono text-[#34D399]">SVG 시각화</span>
                  </div>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    세 조각의 밝기가 모두 5일 때 순서 번호 0, 1, 2를 더하면 각각 5, 6, 7이 되어 위치를 구분합니다.
                  </p>
                  <div className="grid grid-cols-3 gap-2 text-center font-mono text-xs">
                    {[
                      ['패치 5', '+ 위치 0', '토큰 5'],
                      ['패치 5', '+ 위치 1', '토큰 6'],
                      ['패치 5', '+ 위치 2', '토큰 7'],
                    ].map(([a, b, c], i) => (
                      <motion.div
                        key={c}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2, delay: i * 0.06 }}
                        className="space-y-1"
                      >
                        <div className="rounded bg-[#161B22] border border-[#3B82F6]/40 py-1 text-[#E6EDF3]">{a}</div>
                        <div className="text-xs text-[#8B949E]">{b} ↓</div>
                        <div className="rounded bg-[#422006]/60 border border-[#F59E0B]/60 py-1 font-bold text-[#FCD34D]">
                          {c}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {phase === 2 && (
                <motion.div
                  key="vto-app-2"
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-3"
                >
                  <div className="rounded-lg bg-[#161B22] border border-white/10 p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#93C5FD]">한 줄 요약 · 난이도 입문</span>
                      <span className="font-mono text-[#34D399]">약 7원</span>
                    </div>
                    <p className="text-xs text-[#E6EDF3] leading-relaxed">
                      패치 분할·위치 인코딩·CLS 토큰으로 이미지를 어텐션 구조에 입력하는 핵심 원리를 정리합니다.
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#172554]/50 border border-[#3B82F6]/50 px-3 py-2.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-white">
                      <motion.span
                        animate={running ? { opacity: [0.4, 1, 0.4] } : undefined}
                        transition={{ duration: 1.4, repeat: Infinity }}
                      >
                        <Wifi className="w-4 h-4 text-[#60A5FA]" />
                      </motion.span>
                      PC ↔ Android 직접 동기화
                    </span>
                    <span className="font-mono text-[#34D399]">A 등급 추천 ✓</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-[#8B949E]">
            <span>이어서 묻기 · SQLite 영구 저장</span>
            <span className="font-mono text-[#93C5FD]">재열람 0원</span>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   4. 입찰메이트 (rfg_rag) — Real React+Vite RFP Q&A App Replica
      Left: 98 Public RFP Document Viewer & Matched Clauses | Right: Chat & Cited Answer
   ============================================================================ */
const RFG_APP_STEPS = [
  { id: 0, label: '1. 질문 다듬기' },
  { id: 1, label: '2. 98건 RFP 탐색' },
  { id: 2, label: '3. 출처 인용 답변' },
] as const

function RfgRagAppReplica({
  phase,
  onSelectPhase,
}: {
  phase: number
  onSelectPhase: (p: number) => void
}) {
  return (
    <div className="h-full flex flex-col bg-[#FFFFFF] text-[#111318] select-none">
      {/* Crisp Browser App Top Bar (React + Vite) */}
      <div className="px-4 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2.5">
          <span className="font-bold text-sm text-[#1D4ED8]">입찰메이트</span>
          <span className="text-[#64748B]">공공기관 RFP 98건 질의응답</span>
        </div>
        <div className="flex items-center gap-1">
          {RFG_APP_STEPS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => onSelectPhase(s.id)}
              className={`px-2.5 py-1 rounded text-xs font-semibold cursor-pointer border transition-colors ${
                phase === s.id
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-[#475569] border-[#CBD5E1] hover:text-[#111318]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Real 2-Pane RFP Document + Cited Chat Layout */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-[370px] divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
        {/* Left: RFP Document Corpus & Highlighted Evidence Clauses (5 cols) */}
        <div className="md:col-span-5 bg-[#F8FAFC] p-4 flex flex-col justify-between gap-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#111318] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#1D4ED8]" /> 색인 문서 98건 (PDF·HWP·OCR)
              </span>
              <span className="font-mono text-[#1D4ED8] font-semibold">발주기관 필터</span>
            </div>

            <div className="space-y-2 text-xs">
              {[
                { doc: '한국정보화진흥원_제안요청서.hwp', clause: '제4장 · 입찰 참가 자격 (p.14)', hit: phase >= 1 },
                { doc: '한국정보화진흥원_제안요청서.hwp', clause: '별표2 · 기술 80 / 가격 20 배점표 (p.18)', hit: phase >= 1 },
                { doc: '조달청_표준제안안내.pdf', clause: '공동수급체 구성 및 제출 서류', hit: false },
              ].map((item, i) => (
                <div
                  key={item.clause}
                  className={`rounded-lg p-3 border transition-colors duration-200 ${
                    item.hit
                      ? 'bg-[#EFF4FF] border-[#93C5FD] text-[#111318]'
                      : 'bg-white border-[#E2E8F0] text-[#64748B]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-xs">
                    <span className="truncate font-semibold flex items-center gap-1">
                      <FileText className="w-3 h-3 text-[#1D4ED8]" /> {item.doc}
                    </span>
                    {item.hit && <span className="text-[#1D4ED8] font-bold shrink-0">[{i + 1}]</span>}
                  </div>
                  <div className="mt-1 font-medium text-[#334155]">{item.clause}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B] font-mono">
            <span>Kiwi BM25 + KURE-v1 RRF</span>
            <span className="text-[#1D4ED8] font-bold">Top-10</span>
          </div>
        </div>

        {/* Right: Chat Query Rewrite + Cited Structured Answer (7 cols) */}
        <div className="md:col-span-7 p-4 flex flex-col justify-between gap-3 bg-white">
          <div className="space-y-3">
            {/* User Question Bubble */}
            <div className="ml-auto max-w-[90%] rounded-xl bg-[#111318] text-white px-4 py-2.5 text-sm font-medium">
              한국정보화진흥원 사업의 참가 자격과 기술·가격 배점 비율을 알려줘
            </div>

            {/* Step 1: Query Rewrite Strip */}
            <div className="rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] px-3.5 py-2 text-xs flex items-center gap-2 text-[#475569]">
              <Search className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
              <span className="truncate">
                <strong className="text-[#111318]">검색 질의 정제:</strong> 발주기관=한국정보화진흥원 · 참가 자격 · 평가 배점
              </span>
            </div>

            {/* Step 2-3: Streaming Cited Answer */}
            <AnimatePresence mode="wait">
              {phase < 2 ? (
                <motion.div
                  key="rfg-searching"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2.5"
                >
                  <div className="text-xs font-semibold text-[#1D4ED8]">
                    {phase === 0 ? '대화 맥락을 반영해 질문을 다듬는 중...' : 'RFP 98건 중 발주기관 조항 2건 추출 완료'}
                  </div>
                  <div className="h-2.5 w-4/5 rounded bg-[#E2E8F0]" />
                  <div className="h-2.5 w-3/5 rounded bg-[#E2E8F0]" />
                </motion.div>
              ) : (
                <motion.div
                  key="rfg-answer"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24 }}
                  className="rounded-xl bg-[#EFF4FF]/60 border border-[#BFDBFE] p-4 space-y-2.5 text-sm text-[#1E293B]"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#1D4ED8]">근거 기반 답변</span>
                    <span className="font-mono text-[#0F766E] font-bold">출처 2건 인용</span>
                  </div>
                  <ul className="p-0 list-none space-y-1.5 text-sm leading-relaxed">
                    <li>
                      • <strong>참가 자격:</strong> 소프트웨어사업자(컴퓨터관련서비스) 신고 확인서 보유 및 공동수급 가능{' '}
                      <span className="font-mono text-xs font-bold text-[#1D4ED8]">[1]</span>
                    </li>
                    <li>
                      • <strong>평가 배점:</strong> 기술능력평가 <strong>80점</strong> + 입찰가격평가 <strong>20점</strong> 합산{' '}
                      <span className="font-mono text-xs font-bold text-[#1D4ED8]">[2]</span>
                    </li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="rounded-lg border border-[#CBD5E1] px-3.5 py-2 flex items-center justify-between text-xs text-[#64748B]">
            <span>후속 질문을 입력하세요 (이전 대화 최대 10개 참고)...</span>
            <Send className="w-3.5 h-3.5 text-[#1D4ED8]" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================================
   Unified Full-Bleed Animated App Showcase Container (ZERO Box-in-Box Shrinkage!)
   Supports optional drop-in <video autoPlay loop muted playsInline> via project.videoSrc
   ============================================================================ */
export function ProjectLiveDemo({ project, compact = false }: LiveDemoProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { running, paused, setPaused } = useAutoPlayInView(containerRef, reduced)
  const [phase, setPhase] = useState(0)

  const isPhaseBased = project.slug !== 'ai-generation'

  useEffect(() => {
    setPhase(0)
  }, [project.slug])

  useEffect(() => {
    if (!running || !isPhaseBased || project.videoSrc) return
    const timer = window.setInterval(() => {
      setPhase((prev) => (prev + 1) % 3)
    }, 3400)
    return () => window.clearInterval(timer)
  }, [running, isPhaseBased, project.videoSrc])

  function handleSelectPhase(next: number) {
    setPaused(true)
    setPhase(next)
  }

  return (
    <div
      ref={containerRef}
      className={`rounded-xl overflow-hidden border border-[var(--color-line-strong)] shadow-[0_14px_40px_rgba(17,19,24,0.08)] flex flex-col ${
        project.slug === 'rfg-rag' ? 'bg-white' : 'bg-[#0E1117]'
      } ${compact ? 'min-h-[380px]' : 'min-h-[430px] xl:min-h-[460px]'}`}
    >
      {/* Content viewport — Full-bleed recreated real app UI */}
      <div className="flex-1 flex flex-col">
        {project.videoSrc ? (
          <video
            src={project.videoSrc}
            autoPlay={!reduced}
            loop
            muted
            playsInline
            controls={Boolean(reduced)}
            className="w-full h-full object-cover block"
          />
        ) : (
          <div className="flex-1 flex flex-col">
            {project.slug === 'wiki-agent' && (
              <WikiAgentAppReplica phase={phase} onSelectPhase={handleSelectPhase} />
            )}
            {project.slug === 'ai-generation' && <AiGenerationAppReplica running={running} />}
            {project.slug === 'video-translate-overlay-2' && (
              <VideoTranslateAppReplica running={running} phase={phase} onSelectPhase={handleSelectPhase} />
            )}
            {project.slug === 'rfg-rag' && (
              <RfgRagAppReplica phase={phase} onSelectPhase={handleSelectPhase} />
            )}
          </div>
        )}
      </div>

      {/* Slim unobtrusive bottom playback control bar */}
      {!project.videoSrc && !reduced && (
        <div
          className={`px-4 py-2 border-t flex items-center justify-between gap-3 text-xs ${
            project.slug === 'rfg-rag'
              ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
              : 'bg-[#0B0E14] border-white/10 text-[#8B949E]'
          }`}
        >
          <span>실제 앱 화면 구조를 인터랙티브 애니메이션으로 재현</span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? '재생' : '일시정지'}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-medium cursor-pointer border-0 transition-colors ${
              project.slug === 'rfg-rag'
                ? 'bg-[#E2E8F0] text-[#111318] hover:bg-[#CBD5E1]'
                : 'bg-white/10 text-[#E6EDF3] hover:bg-white/15'
            }`}
          >
            {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
            <span>{paused ? '재생' : '일시정지'}</span>
          </button>
        </div>
      )}
    </div>
  )
}

export type { ProjectSlug }
