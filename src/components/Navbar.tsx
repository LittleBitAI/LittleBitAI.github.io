import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { PROFILE } from '../data/portfolio'
import { CopyEmailButton } from './CopyEmailButton'

const NAV_ITEMS = [
  { to: '/', label: '홈', match: (path: string) => path === '/' },
  { to: '/projects', label: '프로젝트', match: (path: string) => path.startsWith('/projects') },
  { to: '/engineering', label: '엔지니어링', match: (path: string) => path === '/engineering' },
  { to: '/about', label: '소개 · 연락', match: (path: string) => path === '/about' },
] as const

export function Navbar() {
  const { pathname } = useLocation()

  return (
    <header className="sticky top-0 z-50 safe-top editorial-header">
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 xl:px-16">
        <div className="h-[76px] flex items-center justify-between gap-6">
          {/* Brand identity (clean text, zero decorative dots) */}
          <Link to="/" className="inline-flex items-baseline gap-3 text-[var(--color-ink)] no-underline shrink-0">
            <span className="text-xl font-bold tracking-[-0.02em]">{PROFILE.name}</span>
            <span className="hidden lg:inline text-[15px] text-[var(--color-ink-muted)]">{PROFILE.role}</span>
          </Link>

          {/* Desktop editorial underline navigation (no nested pills) */}
          <nav aria-label="주요 페이지 탐색" className="hidden md:flex items-center gap-2 lg:gap-4 h-full">
            {NAV_ITEMS.map((item) => {
              const active = item.match(pathname)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`nav-link relative h-full inline-flex items-center px-3 lg:px-4 text-[17px] whitespace-nowrap no-underline transition-colors duration-150 ${
                    active ? 'font-bold text-[var(--color-ink)]' : 'font-medium text-[var(--color-ink-muted)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      transition={{ type: 'spring', duration: 0.36, bounce: 0 }}
                      className="absolute bottom-0 left-2 right-2 h-[2.5px] bg-[var(--color-cobalt)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-3 shrink-0">
            <CopyEmailButton variant="compact" className="hidden sm:inline-flex" />
            <a
              href={PROFILE.primaryGithubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable btn-ink inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-ink)] text-white px-4 py-2 text-[15px] font-semibold no-underline"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mobile page tab strip */}
        <nav
          aria-label="모바일 페이지 탐색"
          className="md:hidden pb-3 grid grid-cols-4 gap-1 border-t border-[var(--color-line)] pt-2"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match(pathname)
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? 'page' : undefined}
                className={`text-center py-2 rounded-lg text-sm no-underline transition-colors duration-150 ${
                  active
                    ? 'bg-[var(--color-cobalt-wash)] text-[var(--color-cobalt)] font-bold'
                    : 'text-[var(--color-ink-muted)] font-medium'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
