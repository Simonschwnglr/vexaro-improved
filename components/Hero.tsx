'use client'

import dynamic from 'next/dynamic'
import { motion } from 'framer-motion'
import { useTypewriter } from '@/hooks/useTypewriter'
import {
  HERO_OVERLINE,
  HERO_HEADLINE_STATIC,
  HERO_TYPEWRITER_WORDS,
  HERO_SUBHEADLINE,
} from '@/lib/constants'

const ParticleBackground = dynamic(
  () => import('@/components/ui/ParticleBackground'),
  { ssr: false }
)

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
}

export default function Hero() {
  const typedText = useTypewriter(HERO_TYPEWRITER_WORDS)

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Radial glow background */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none z-0" />

      <ParticleBackground />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center gap-6"
        >
          {/* Overline */}
          <motion.div variants={itemVariants}>
            <span className="inline-flex items-center gap-2 text-accent text-sm font-semibold tracking-widest uppercase">
              <span className="w-8 h-px bg-accent" />
              {HERO_OVERLINE}
              <span className="w-8 h-px bg-accent" />
            </span>
          </motion.div>

          {/* Headline */}
          <motion.div variants={itemVariants} className="space-y-2">
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight text-white">
              {HERO_HEADLINE_STATIC}
            </h1>
            <div className="font-display font-bold text-5xl md:text-7xl min-h-[1.2em]" style={{ lineHeight: 1.4 }}>
              <span className="text-gradient-accent">{typedText}</span><span className="animate-blink text-accent">|</span>
            </div>
          </motion.div>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed"
          >
            {HERO_SUBHEADLINE}
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-glow-sm hover:shadow-glow-md text-base"
            >
              Angebot anfordern
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 border border-border hover:border-accent/50 text-text-secondary hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base"
            >
              Portfolio ansehen
              <span aria-hidden="true">↓</span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-xs tracking-widest uppercase z-10"
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent"
        />
      </motion.div>
    </section>
  )
}
