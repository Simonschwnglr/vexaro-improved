'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import SectionWrapper from '@/components/ui/SectionWrapper'
import GlowCard from '@/components/ui/GlowCard'
import { EINMAL_PAKETE, ABO_PAKETE } from '@/lib/constants'

function CheckIcon({ included }: { included: boolean }) {
  return included ? (
    <svg className="w-4 h-4 text-accent flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
    </svg>
  ) : (
    <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  )
}

type Tab = 'einmal' | 'abo'

export default function Leistungen() {
  const [activeTab, setActiveTab] = useState<Tab>('einmal')

  return (
    <SectionWrapper id="leistungen" className="bg-background">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">Transparente Preise</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4" style={{ lineHeight: 1.4 }}>
            Das perfekte Paket für Sie
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Keine versteckten Kosten. Einmalzahlung oder monatliches Abo — Sie entscheiden.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-surface rounded-full p-1 border border-border">
            {(['einmal', 'abo'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 ${
                  activeTab === tab ? 'text-white' : 'text-text-secondary hover:text-white'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute inset-0 bg-accent rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">
                  {tab === 'einmal' ? 'Einmalzahlung' : 'Abo / Betreuung'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start"
          >
            {(activeTab === 'einmal' ? EINMAL_PAKETE : ABO_PAKETE).map((paket) => (
              <GlowCard key={paket.id} featured={paket.featured} className={paket.featured ? 'md:-mt-4 md:mb-4' : ''}>
                {paket.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-accent text-white text-xs font-bold px-4 py-1 rounded-full whitespace-nowrap">
                      ⭐ {paket.badge}
                    </span>
                  </div>
                )}
                {!paket.featured && (
                  <span className="text-xs font-semibold text-text-muted tracking-wider uppercase mb-2">
                    {paket.badge}
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="font-display font-bold text-2xl text-white mb-1">{paket.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display font-bold text-4xl text-white">{paket.price}</span>
                  </div>
                  <p className="text-text-muted text-xs mt-1">{paket.priceNote}</p>
                  <p className="text-text-secondary text-sm mt-3">{paket.tagline}</p>
                </div>

                <ul className="space-y-3 flex-1 mb-8">
                  {paket.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckIcon included={f.included} />
                      <span className={`text-sm ${f.included ? 'text-text-secondary' : 'text-text-muted'}`}>
                        {f.text}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#kontakt"
                  className={`w-full text-center py-3 px-6 rounded-full font-semibold text-sm transition-all duration-200 ${
                    paket.featured
                      ? 'bg-accent hover:bg-accent-hover text-white shadow-glow-sm hover:shadow-glow-md'
                      : 'border border-border hover:border-accent/50 text-text-secondary hover:text-white'
                  }`}
                >
                  {paket.cta}
                </a>
              </GlowCard>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footnote */}
        <p className="text-center text-text-muted text-sm mt-10">
          {activeTab === 'abo' ? (
            <>Abo nur in Kombination mit einer Website von Vexaro Studio. Monatlich kündbar.</>
          ) : (
            <>
              Nicht sicher, welches Paket passt?{' '}
              <a href="#kontakt" className="text-accent hover:underline">
                Kostenlos beraten lassen →
              </a>
            </>
          )}
        </p>
      </div>
    </SectionWrapper>
  )
}
