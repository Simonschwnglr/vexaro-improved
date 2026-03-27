'use client'

import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface GlowCardProps {
  children: React.ReactNode
  className?: string
  featured?: boolean
}

export default function GlowCard({ children, className, featured = false }: GlowCardProps) {
  return (
    <motion.div
      initial={{
        boxShadow: featured
          ? '0 0 30px rgba(108, 99, 255, 0.2), 0 4px 24px rgba(0,0,0,0.4)'
          : '0 4px 24px rgba(0,0,0,0.4)',
        borderColor: featured ? 'rgba(108, 99, 255, 0.4)' : 'rgba(255,255,255,0.08)',
      }}
      whileHover={{
        boxShadow: '0 0 50px rgba(108, 99, 255, 0.4), 0 8px 48px rgba(0,0,0,0.6)',
        borderColor: 'rgba(108, 99, 255, 0.6)',
        y: -6,
      }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={clsx(
        'rounded-2xl border bg-surface p-8 flex flex-col',
        featured && 'bg-gradient-card relative',
        className
      )}
      style={{ borderWidth: 1, borderStyle: 'solid' }}
    >
      {children}
    </motion.div>
  )
}
