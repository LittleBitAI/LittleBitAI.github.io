import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Check, Copy } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface CopyEmailButtonProps {
  variant?: 'ink' | 'outline' | 'compact'
  className?: string
}

export function CopyEmailButton({ variant = 'outline', className = '' }: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2200)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
    } catch {
      const input = document.createElement('textarea')
      input.value = PROFILE.email
      input.setAttribute('readonly', '')
      input.style.position = 'fixed'
      input.style.opacity = '0'
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
    }
  }

  const styles: Record<NonNullable<CopyEmailButtonProps['variant']>, string> = {
    ink: 'btn-ink bg-[var(--color-ink)] text-white border border-transparent px-5 py-3 text-base font-semibold rounded-lg',
    outline:
      'btn-outline bg-white text-[var(--color-ink)] border border-[var(--color-line-strong)] px-5 py-3 text-base font-medium rounded-lg',
    compact:
      'btn-outline bg-white text-[var(--color-ink-body)] border border-[var(--color-line-strong)] px-4 py-2 text-[15px] font-medium rounded-lg',
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`이메일 주소 ${PROFILE.email} 복사`}
      className={`pressable inline-flex items-center justify-center gap-2 cursor-pointer ${styles[variant]} ${className}`}
    >
      <span className="relative w-4 h-4 inline-flex items-center justify-center shrink-0" aria-hidden="true">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ opacity: 0, scale: 0.35 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.35 }}
              transition={{ type: 'spring', duration: 0.28, bounce: 0 }}
              className="inline-flex items-center justify-center"
            >
              <Check
                className={`w-4 h-4 ${variant === 'ink' ? 'text-[#93C5FD]' : 'text-[var(--color-emerald)]'}`}
                strokeWidth={2.2}
              />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.35 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.35 }}
              transition={{ type: 'spring', duration: 0.28, bounce: 0 }}
              className="inline-flex items-center justify-center"
            >
              <Copy className="w-4 h-4 opacity-75" strokeWidth={1.8} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className={!copied && variant !== 'compact' ? 'font-mono tabular-nums text-[15px]' : ''}>
        {copied ? '복사됨' : variant === 'compact' ? '이메일 복사' : PROFILE.email}
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? `${PROFILE.email} 주소가 클립보드에 복사되었습니다.` : ''}
      </span>
    </button>
  )
}
