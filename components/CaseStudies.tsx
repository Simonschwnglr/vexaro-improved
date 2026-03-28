"use client";

import { ExternalLink, ArrowRight, CheckCircle2 } from "lucide-react";

interface CaseStudy {
  id: number;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  results: string[];
  technologies: string[];
  duration: string;
  package: string;
  image: string;
  link: string;
}

const caseStudies: CaseStudy[] = [
  {
    id: 1,
    title: "Von null auf 50% mehr Anfragen",
    client: "JE Media",
    industry: "Videografie",
    challenge: "Alte Website war veraltet, langsam und mobil nicht nutzbar. Potenzielle Kunden stiegen ab.",
    solution: "Komplette Neuentwicklung mit Next.js, Performance-Optimierung und modernem Design.",
    results: [
      "50% mehr Kontaktanfragen",
      "Ladezeit unter 1 Sekunde",
      "100% Mobile-Optimierung",
      "Bessere Google-Rankings"
    ],
    technologies: ["Next.js", "Framer Motion", "Tailwind CSS"],
    duration: "3 Wochen",
    package: "Pro",
    image: "/portfolio/je-media.png",
    link: "https://jemediastudios.de"
  },
  {
    id: 2,
    title: "Erster Online-Auftritt für traditionellen Betrieb",
    client: "Schmidt Gebäudereinigung",
    industry: "Gebäudereinigung",
    challenge: "Keine Website vorhanden. Kunden fanden das Unternehmen nicht online.",
    solution: "Starter-Website mit Kontaktformular, Google Maps und SEO-Grundoptimierung.",
    results: [
      "Erste Online-Präsenz",
      "5-10 Anfragen pro Monat",
      "Bessere Auffindbarkeit",
      "Professioneller Eindruck"
    ],
    technologies: ["Next.js", "Tailwind CSS"],
    duration: "2 Wochen",
    package: "Starter",
    image: "/portfolio/schmidt-reinigung.png",
    link: "#"
  }
];

export default function CaseStudies() {
  return (
    <section className="section-padding bg-surface/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">
            Erfolgsgeschichten
          </span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Case Studies
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Echte Ergebnisse für echte Kunden. So sieht erfolgreiches Webdesign aus.
          </p>
        </div>

        <div className="space-y-16">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-8 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="relative rounded-2xl overflow-hidden border border-border bg-surface">
                  <div className="flex items-center gap-1.5 px-3 py-2 bg-black/60">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/70"></span>
                    <div className="flex-1 mx-2 h-4 bg-white/10 rounded-full"></div>
                  </div>
                  <div className="aspect-video bg-surface relative">
                    <div className="absolute inset-0 flex items-center justify-center text-text-muted">
                      <span className="text-sm">{study.client} Website Preview</span>
                    </div>
                  </div>
                </div>
                {/* Package Badge */}
                <div className="absolute -bottom-4 -right-4 bg-accent text-white text-sm font-bold px-4 py-2 rounded-full">
                  {study.package} Paket
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-accent text-sm font-medium">{study.industry}</span>
                  <span className="text-text-muted">•</span>
                  <span className="text-text-muted text-sm">{study.duration}</span>
                </div>

                <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
                  {study.title}
                </h3>

                <div className="space-y-4 mb-6">
                  <div>
                    <h4 className="text-white font-semibold mb-1">Die Herausforderung</h4>
                    <p className="text-text-secondary">{study.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Unsere Lösung</h4>
                    <p className="text-text-secondary">{study.solution}</p>
                  </div>
                </div>

                {/* Results */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Ergebnisse</h4>
                  <ul className="space-y-2">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-center gap-2 text-text-secondary">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {study.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium text-accent bg-accent-muted px-2.5 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={study.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  Website ansehen
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <p className="text-text-secondary mb-4">
            Bereit für Ihre eigene Erfolgsgeschichte?
          </p>
          <a
            href="#kontakt"
            className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-8 py-4 rounded-full transition-colors"
          >
            Kostenlos beraten lassen
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
