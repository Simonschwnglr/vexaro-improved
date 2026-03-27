'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper from '@/components/ui/SectionWrapper'
import { PORTFOLIO_PROJEKTE } from '@/lib/constants'

type Projekt = (typeof PORTFOLIO_PROJEKTE)[number]

function PortfolioCard({
  projekt,
  onOpen,
}: {
  projekt: Projekt
  onOpen: (p: Projekt) => void
}) {
  return (
    <motion.div
      className="group relative rounded-2xl overflow-hidden border border-border bg-surface cursor-pointer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      onClick={() => onOpen(projekt)}
    >
      {/* Screenshot preview */}
      <div className="relative h-64 overflow-hidden bg-surface">
        {/* Browser chrome */}
        <div className="flex items-center gap-1.5 px-3 py-2 bg-black/60 relative z-10">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          <div className="flex-1 mx-2 h-4 bg-white/10 rounded-full" />
        </div>
        {/* Screenshot */}
        <Image
          src={`/portfolio/${projekt.id}.png?v=2`}
          alt={projekt.name}
          fill
          className="object-cover object-top"
          sizes="(max-width: 640px) 100vw, 50vw"
        />
        {/* Badge */}
        {projekt.isDemo ? (
          <span className="absolute top-10 right-3 z-10 text-xs font-medium bg-black/60 text-white/70 border border-white/10 px-2.5 py-1 rounded-full">
            Konzeptprojekt
          </span>
        ) : (
          <span className="absolute top-10 right-3 z-10 text-xs font-medium bg-accent/80 text-white border border-accent/30 px-2.5 py-1 rounded-full">
            Echtes Projekt
          </span>
        )}
        {/* Hover overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          className="absolute inset-0 bg-accent/85 flex items-center justify-center z-20"
          transition={{ duration: 0.2 }}
        >
          <span className="text-white font-semibold text-sm">
            Projekt ansehen →
          </span>
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display font-semibold text-white text-lg mb-1 group-hover:text-accent transition-colors">
          {projekt.name}
        </h3>
        <p className="text-text-secondary text-sm mb-3">{projekt.description}</p>
        <div className="flex flex-wrap gap-2">
          {projekt.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-medium text-accent bg-accent-muted px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

function Modal({ projekt, onClose }: { projekt: Projekt; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
        className="bg-surface border border-border rounded-2xl max-w-lg w-full p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors p-1"
          aria-label="Schließen"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Screenshot preview */}
        <div className="relative h-40 rounded-xl overflow-hidden mb-6">
          <Image
            src={`/portfolio/${projekt.id}.png?v=2`}
            alt={projekt.name}
            fill
            className="object-cover object-top"
            sizes="480px"
          />
        </div>

        <h3 className="font-display font-bold text-2xl text-white mb-2">{projekt.name}</h3>
        <p className="text-text-secondary mb-4 leading-relaxed">{projekt.details}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {projekt.tags.map((tag) => (
            <span key={tag} className="text-xs font-medium text-accent bg-accent-muted px-2.5 py-1 rounded-full">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          {projekt.url && (
            <a
              href={projekt.url}
              target={projekt.isDemo ? '_self' : '_blank'}
              rel={projekt.isDemo ? undefined : 'noopener noreferrer'}
              className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-full transition-colors text-sm"
            >
              {projekt.isDemo ? 'Demo ansehen →' : 'Live ansehen ↗'}
            </a>
          )}
          <a
            href="#kontakt"
            onClick={onClose}
            className="inline-flex items-center gap-2 border border-border hover:border-accent/50 text-text-secondary hover:text-white font-semibold px-6 py-3 rounded-full transition-colors text-sm"
          >
            Ähnliches Projekt anfragen →
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Portfolio() {
  const [selectedProjekt, setSelectedProjekt] = useState<Projekt | null>(null)

  return (
    <>
      <SectionWrapper id="portfolio" className="bg-surface/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Unsere Projekte</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
              Webseiten, die überzeugen
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto">
              Echte Projekte und Konzeptarbeiten aus verschiedenen Branchen — klicken Sie auf ein Projekt für Details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
            {PORTFOLIO_PROJEKTE.map((projekt) => (
              <PortfolioCard
                key={projekt.id}
                projekt={projekt}
                onOpen={setSelectedProjekt}
              />
            ))}
          </div>
        </div>
      </SectionWrapper>

      <AnimatePresence>
        {selectedProjekt && (
          <Modal projekt={selectedProjekt} onClose={() => setSelectedProjekt(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
