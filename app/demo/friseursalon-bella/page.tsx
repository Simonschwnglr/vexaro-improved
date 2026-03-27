import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Friseursalon Bella – Ihr Haar. Ihr Auftritt.',
  description: 'Friseursalon Bella in Minden – Professionelle Haarschnitte, Styling und Farbe für Damen und Herren.',
}

export default function FriseursalonBellaPage() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* Navigation */}
      <nav style={{ backgroundColor: '#9f1239' }} className="sticky top-0 z-50 shadow-md">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-2xl font-serif italic text-rose-100 tracking-wide">Bella</span>
          <ul className="hidden md:flex gap-8 text-sm font-medium text-rose-200">
            <li><a href="#leistungen" className="hover:text-white transition-colors">Leistungen</a></li>
            <li><a href="#galerie" className="hover:text-white transition-colors">Galerie</a></li>
            <li><a href="#ueber-uns" className="hover:text-white transition-colors">Über uns</a></li>
            <li><a href="#kontakt" className="hover:text-white transition-colors">Kontakt</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{ backgroundColor: '#1a1a1a', minHeight: '90vh' }}
        className="flex items-center justify-center px-6 py-24"
      >
        <div className="text-center max-w-3xl">
          <h1
            style={{ color: '#f5f0eb' }}
            className="text-5xl md:text-7xl font-serif font-light leading-tight mb-6"
          >
            Ihr Haar.<br />Ihr Auftritt.
          </h1>
          <p style={{ color: '#d4a0a0' }} className="text-lg md:text-xl mb-10 leading-relaxed">
            Friseursalon Bella — wo Stil und Persönlichkeit sich begegnen.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#kontakt"
              style={{ backgroundColor: '#c97070' }}
              className="inline-block px-8 py-3 text-white font-medium rounded-sm hover:opacity-90 transition-opacity"
            >
              Termin vereinbaren
            </a>
            <a
              href="#leistungen"
              style={{ borderColor: '#f5f0eb', color: '#f5f0eb' }}
              className="inline-block px-8 py-3 border font-medium rounded-sm hover:bg-white hover:text-gray-900 transition-colors"
            >
              Leistungen entdecken
            </a>
          </div>
        </div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" style={{ backgroundColor: '#f5f0eb' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-2" style={{ color: '#1a1a1a' }}>
            Unsere Leistungen
          </h2>
          <p className="text-center mb-12" style={{ color: '#8b7070' }}>
            Professionelle Pflege und Styling für jeden Anspruch
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Damen',
                desc: 'Schnitt, Föhnen, Styling und Pflege für ein perfektes Ergebnis, das Ihren Alltag begleitet.',
              },
              {
                title: 'Herren',
                desc: 'Präziser Haarschnitt, Bartpflege und klassische Rasur — modern interpretiert.',
              },
              {
                title: 'Styling & Farbe',
                desc: 'Balayage, Colorationen, Strähnchen und Glättung für Ihren individuellen Look.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 shadow-sm rounded-sm text-center">
                <div
                  style={{ backgroundColor: '#d4a0a0' }}
                  className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
                >
                  <span className="text-white text-2xl font-serif italic">{item.title[0]}</span>
                </div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: '#1a1a1a' }}>
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#6b5555' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warum Bella? */}
      <section id="ueber-uns" style={{ backgroundColor: '#1a1a1a' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ color: '#f5f0eb' }} className="text-3xl md:text-4xl font-serif text-center mb-14">
            Warum Bella?
          </h2>
          <div className="grid md:grid-cols-3 gap-10 text-center">
            {[
              {
                label: 'Erfahrung seit 2010',
                desc: 'Über 15 Jahre Leidenschaft für Haare und Schönheit im Herzen von Minden.',
              },
              {
                label: 'Individuelle Beratung',
                desc: 'Jeder Mensch ist einzigartig — wir finden gemeinsam den perfekten Look für Sie.',
              },
              {
                label: 'Premium Produkte',
                desc: 'Wir arbeiten ausschließlich mit hochwertigen Marken für ein optimales Ergebnis.',
              },
            ].map((item) => (
              <div key={item.label}>
                <div style={{ backgroundColor: '#c97070' }} className="w-1 h-8 mx-auto mb-4 rounded-full" />
                <h3 style={{ color: '#d4a0a0' }} className="text-lg font-semibold mb-2">
                  {item.label}
                </h3>
                <p style={{ color: '#a89090' }} className="text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt / CTA */}
      <section id="kontakt" style={{ backgroundColor: '#f5f0eb' }} className="py-20 px-6 text-center">
        <div className="max-w-xl mx-auto">
          <h2 style={{ color: '#1a1a1a' }} className="text-3xl md:text-4xl font-serif mb-4">
            Bereit für Ihren neuen Look?
          </h2>
          <p style={{ color: '#6b5555' }} className="mb-8 text-base leading-relaxed">
            Buchen Sie jetzt Ihren Termin — wir freuen uns auf Sie.
          </p>
          <a
            href="tel:+4952112345678"
            style={{ backgroundColor: '#c97070' }}
            className="inline-block px-10 py-3 text-white font-medium rounded-sm hover:opacity-90 transition-opacity mb-8"
          >
            Jetzt Termin vereinbaren
          </a>
          <div style={{ color: '#8b7070' }} className="text-sm space-y-1">
            <p className="font-medium text-base" style={{ color: '#1a1a1a' }}>+49 521 12345678</p>
            <p>Musterstraße 12, 32423 Minden</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1a1a1a' }} className="py-6 text-center">
        <p style={{ color: '#8b7070' }} className="text-sm">
          &copy; 2026 Friseursalon Bella
        </p>
      </footer>

    </div>
  )
}
