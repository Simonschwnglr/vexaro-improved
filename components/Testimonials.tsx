"use client";

import { useState } from "react";
import { Quote, ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  project: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Jan Eichler",
    role: "Geschäftsführer",
    company: "JE Media",
    content: "Simon hat unsere Website komplett neu gemacht – und das Ergebnis übertrifft alle Erwartungen. Die Seite lädt blitzschnell, sieht professionell aus und wir bekommen deutlich mehr Anfragen. Absolut empfehlenswert!",
    rating: 5,
    project: "Pro Paket"
  },
  {
    id: 2,
    name: "Maria Schmidt",
    role: "Inhaberin",
    company: "Schmidt Gebäudereinigung",
    content: "Endlich eine Agentur, die versteht was Handwerker brauchen. Kein Schnickschnack, sondern eine Website die Kunden bringt. Der Preis ist fair, die Umsetzung top. Gerne wieder!",
    rating: 5,
    project: "Starter Paket"
  },
  {
    id: 3,
    name: "Thomas Weber",
    role: "Steuerberater",
    company: "Weber & Partner",
    content: "Die Zusammenarbeit mit Vexaro war ausgesprochen angenehm. Simon hat unsere Anforderungen perfekt umgesetzt und sogar Verbesserungsvorschläge eingebracht, die wir selbst nicht auf dem Schirm hatten.",
    rating: 5,
    project: "Premium Paket"
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const testimonial = testimonials[current];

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
            Echte Feedback von echten Kunden. Ihr Erfolg ist unser Antrieb.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Main Card */}
          <div className="bg-surface border border-border rounded-2xl p-8 md:p-12 relative">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8">
              <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
                <Quote className="w-6 h-6 text-white" />
              </div>
            </div>

            {/* Rating */}
            <div className="flex gap-1 mb-6 pt-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-5 h-5 ${
                    i < testimonial.rating
                      ? "text-yellow-500 fill-yellow-500"
                      : "text-text-muted"
                  }`}
                />
              ))}
            </div>

            {/* Content */}
            <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-8">
              &ldquo;{testimonial.content}&rdquo;
            </blockquote>

            {/* Author */}
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-white text-lg">
                  {testimonial.name}
                </div>
                <div className="text-text-secondary">
                  {testimonial.role}, {testimonial.company}
                </div>
              </div>
              <span className="text-accent text-sm font-medium bg-accent-muted px-3 py-1 rounded-full">
                {testimonial.project}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="p-3 rounded-full bg-surface border border-border hover:border-accent/50 text-text-secondary hover:text-white transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2.5 h-2.5 rounded-full transition-colors ${
                    i === current ? "bg-accent" : "bg-text-muted/30"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="p-3 rounded-full bg-surface border border-border hover:border-accent/50 text-text-secondary hover:text-white transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 pt-12 border-t border-border">
          <div className="text-center">
            <div className="text-3xl font-bold text-white">50+</div>
            <div className="text-text-secondary text-sm">Zufriedene Kunden</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">100%</div>
            <div className="text-text-secondary text-sm">Termintreue</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white">4.9/5</div>
            <div className="text-text-secondary text-sm">Durchschnittsbewertung</div>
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
