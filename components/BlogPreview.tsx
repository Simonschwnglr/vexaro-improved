"use client";

import { ArrowRight, Clock, Tag } from "lucide-react";

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Webdesign für Handwerker: Was wirklich wichtig ist",
    excerpt: "Als Handwerker brauchen Sie keine überladene Website. Erfahren Sie, welche 5 Elemente Ihre Website wirklich erfolgreich machen.",
    category: "Handwerker",
    readTime: "5 Min",
    slug: "webdesign-fuer-handwerker"
  },
  {
    id: 2,
    title: "Wie viel kostet eine Website wirklich?",
    excerpt: "Die Preisspanne reicht von 500€ bis 50.000€. Wir zeigen Ihnen, worauf es ankommt und wie Sie das beste Preis-Leistungs-Verhältnis bekommen.",
    category: "Preise",
    readTime: "7 Min",
    slug: "website-kosten-2026"
  },
  {
    id: 3,
    title: "Warum Ihr Handwerksbetrieb eine Website braucht",
    excerpt: "60% der Kunden suchen online nach Handwerkern. Ohne Website verpassen Sie Aufträge. So ändern Sie das.",
    category: "Marketing",
    readTime: "4 Min",
    slug: "handwerker-website-brauchen"
  }
];

export default function BlogPreview() {
  return (
    <section className="section-padding bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">
              Blog
            </span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
              Tipps & Insights
            </h2>
            <p className="text-text-secondary text-lg max-w-xl">
              Praktisches Wissen für kleine Unternehmen. Ohne Fachchinesisch.
            </p>
          </div>
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-accent hover:text-white transition-colors mt-4 md:mt-0"
          >
            Alle Artikel ansehen
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="group bg-surface border border-border rounded-2xl overflow-hidden hover:border-accent/30 transition-colors"
            >
              <a href={`/blog/${post.slug}`} className="block p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-xs font-medium text-accent bg-accent-muted px-2.5 py-1 rounded-full">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1 text-text-muted text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    {post.readTime}
                  </span>
                </div>

                {/* Content */}
                <h3 className="font-display font-semibold text-white text-lg mb-3 group-hover:text-accent transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-text-secondary text-sm line-clamp-3 mb-4">
                  {post.excerpt}
                </p>

                {/* CTA */}
                <span className="inline-flex items-center gap-1 text-accent text-sm font-medium">
                  Weiterlesen
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>
            </article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <div className="mt-16 bg-gradient-to-r from-accent/10 to-accent/5 border border-accent/20 rounded-2xl p-8 md:p-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="font-display font-bold text-2xl md:text-3xl text-white mb-4">
              Webdesign-Tipps direkt in Ihr Postfach
            </h3>
            <p className="text-text-secondary mb-6">
              Jeden Monat praktische Tipps für kleine Unternehmen. Kein Spam, nur Wert.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Ihre E-Mail-Adresse"
                className="flex-1 bg-surface border border-border rounded-full px-5 py-3 text-white placeholder-text-muted text-sm focus:outline-none focus:border-accent/60"
              />
              <button
                type="submit"
                className="bg-accent hover:bg-accent-hover text-white font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
              >
                Abonnieren
              </button>
            </form>
            <p className="text-text-muted text-xs mt-4">
              Jederzeit abbestellbar. Datenschutz wird ernst genommen.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
