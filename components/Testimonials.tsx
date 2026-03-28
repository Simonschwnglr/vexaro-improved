"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star, MessageSquare } from "lucide-react";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  // Platzhalter - echte Testimonials einfügen sobald verfügbar
  const placeholder = {
    id: 1,
    name: "Ihr Name hier",
    role: "Kunde",
    company: "Ihr Unternehmen",
    content: "Hier erscheint bald Ihre Bewertung. Werden Sie einer unserer ersten Kunden und profitieren Sie von besonderen Konditionen.",
    rating: 5,
    project: "Starter / Pro / Premium"
  };

  return (
    <section className="section-padding bg-surface/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Kundenstimmen
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Was Kunden sagen
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto">
            Echte Feedback von zufriedenen Kunden. Werden Sie Teil unserer Erfolgsgeschichten.
          </p>
        </div>

        {/* Platzhalter Card */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-surface border border-border rounded-2xl p-8 md:p-12 relative">
            <div className="absolute -top-6 left-8">
              <div className="w-12 h-12 bg-accent/30 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-accent" />
              </div>
            </div>

            <div className="pt-4 text-center">
              <p className="text-text-secondary text-lg mb-6">
                Noch keine Bewertungen vorhanden.
              </p>
              <p className="text-text-muted mb-8">
                Wir sind ein junges Studio und freuen uns über Ihr Vertrauen. 
                Als einer unserer ersten Kunden profitieren Sie von besonderen Konditionen.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#kontakt"
                  className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  Jetzt Angebot anfordern
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Realistische Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-border">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">3</div>
            <div className="text-text-secondary text-sm">Projekte abgeschlossen</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">100%</div>
            <div className="text-text-secondary text-sm">Termintreue</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">1</div>
            <div className="text-text-secondary text-sm">Zufriedener Kunde</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">0€</div>
            <div className="text-text-secondary text-sm">Versteckte Kosten</div>
          </div>
        </div>
      </div>
    </section>
  );
}
