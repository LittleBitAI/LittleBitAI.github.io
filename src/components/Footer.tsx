import { PROFILE } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-line)] safe-bottom">
      <div className="max-w-[1680px] mx-auto px-6 sm:px-10 xl:px-16 py-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--color-ink-muted)]">
        <span className="font-medium text-[var(--color-ink)]">{PROFILE.name}</span>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-150 no-underline"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.primaryGithubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors duration-150 no-underline"
          >
            github.com/{PROFILE.primaryGithubHandle}
          </a>
        </div>
      </div>
    </footer>
  )
}
