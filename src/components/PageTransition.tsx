import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

interface PageTransitionProps {
  children: ReactNode
}

export function PageTransition({ children }: PageTransitionProps) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y: 8 }}
      animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 0 } : { opacity: 0, y: -5 }}
      transition={{
        duration: reduced ? 0.12 : 0.22,
        ease: [0.23, 1, 0.32, 1],
      }}
      className="flex-1 flex flex-col"
    >
      {children}
    </motion.div>
  )
}
