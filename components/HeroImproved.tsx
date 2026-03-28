"use client";

import { Star, Clock, CheckCircle2 } from "lucide-react";

export default function HeroImproved() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-hero pointer-events-none z-0" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="flex flex-col items-center gap-6">
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-full px-4 py-2">
            <span className="text-accent text-sm font-medium">
              Junges Studio mit frischen Ideen
            </span>
          </div>

          {/* Main Headline */}
          <div className="space-y-2">
            <h1 className="font-display font-bold text-5xl md:text-7xl leading-tight text-white">
              Ihre professionelle
            </h1>
            <div className="font-display font-bold text-5xl md:text-7xl min-h-[1.2em]" style={{ lineHeight: 1.4 }}>
              <span className="text-gradient-accent">Webseite</span>
              <span className="animate-blink text-accent">|</span>
            </div>
          </div>

          {/* Subheadline */}
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
            Wir erstellen moderne, schnelle Webseiten für Handwerker, Berater und Dienstleister - 
            damit Ihre Kunden Sie online finden und Sie sich auf Ihr Geschäft konzentrieren können.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-text-secondary">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Ab 299 € einmalig</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <Clock className="w-5 h-5 text-accent" />
              <span>Fertig in 2-4 Wochen</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary">
              <Star className="w-5 h-5 text-accent" />
              <span>Persönliche Betreuung</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <a
              href="#kontakt"
              className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 shadow-glow-sm hover:shadow-glow-md text-base"
            >
              Kostenloses Angebot
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 border border-border hover:border-accent/50 text-text-secondary hover:text-white font-semibold px-8 py-4 rounded-full transition-all duration-200 text-base"
            >
              Projekt ansehen
              <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Qualitätsmerkmale */}
          <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-border/50 mt-8">
            <div className="flex items-center gap-2 text-text-secondary text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Individuelles Design</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Next.js & moderne Tech</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Direkter Kontakt</span>
            </div>
            <div className="flex items-center gap-2 text-text-secondary text-sm">
              <CheckCircle2 className="w-5 h-5 text-accent" />
              <span>Transparente Preise</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted text-xs tracking-widest uppercase z-10">
        <span>Mehr erfahren</span>
        <div className="w-px h-8 bg-gradient-to-b from-text-muted to-transparent"></div>
      </div>
    </section>
  );
}
