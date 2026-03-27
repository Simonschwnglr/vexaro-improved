import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Physiotherapie Sonnenschein – Ihr Weg zur Schmerzfreiheit',
  description: 'Individuelle physiotherapeutische Behandlung für mehr Lebensqualität in Minden. Manuelle Therapie, Krankengymnastik und Sportphysiotherapie.',
}

export default function PhysiotherapieSonnenscheinPage() {
  return (
    <div className="min-h-screen bg-white font-sans" style={{ color: '#1f2937' }}>

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span style={{ color: '#0d9488' }} className="text-lg font-bold tracking-tight">
            Physiotherapie Sonnenschein
          </span>
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex gap-8 text-sm font-medium text-gray-600">
              <li><a href="#behandlungen" className="hover:text-teal-600 transition-colors">Behandlungen</a></li>
              <li><a href="#ueber-uns" className="hover:text-teal-600 transition-colors">Über uns</a></li>
              <li><a href="#faq" className="hover:text-teal-600 transition-colors">FAQ</a></li>
              <li><a href="#kontakt" className="hover:text-teal-600 transition-colors">Kontakt</a></li>
            </ul>
            <a
              href="#kontakt"
              style={{ backgroundColor: '#0d9488' }}
              className="px-5 py-2 text-sm font-medium text-white rounded hover:opacity-90 transition-opacity"
            >
              Termin buchen
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        style={{ background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf9 60%, #ccfbf1 100%)' }}
        className="py-28 px-6"
      >
        <div className="max-w-4xl mx-auto">
          <p style={{ color: '#0d9488' }} className="text-sm font-semibold uppercase tracking-widest mb-4">
            Physiotherapie in Minden
          </p>
          <h1 style={{ color: '#1f2937' }} className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Ihr Weg zur<br />Schmerzfreiheit
          </h1>
          <p className="text-lg text-gray-500 mb-10 max-w-2xl leading-relaxed">
            Individuelle physiotherapeutische Behandlung für mehr Lebensqualität — in Minden.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#kontakt"
              style={{ backgroundColor: '#0d9488' }}
              className="inline-block px-8 py-3 text-white font-medium rounded hover:opacity-90 transition-opacity"
            >
              Termin anfragen
            </a>
            <a
              href="#behandlungen"
              style={{ color: '#0d9488', borderColor: '#0d9488' }}
              className="inline-block px-8 py-3 border font-medium rounded hover:bg-teal-50 transition-colors"
            >
              Behandlungen entdecken
            </a>
          </div>
        </div>
      </section>

      {/* Behandlungen */}
      <section id="behandlungen" style={{ backgroundColor: '#f0fdf9' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ color: '#1f2937' }} className="text-3xl md:text-4xl font-bold text-center mb-3">
            Unsere Behandlungen
          </h2>
          <p className="text-center text-gray-500 mb-12">
            Ganzheitliche Therapie für Körper und Wohlbefinden
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                initial: 'M',
                title: 'Manuelle Therapie',
                desc: 'Gezielte Mobilisierung von Gelenken und Weichteilen zur Schmerzlinderung und Verbesserung der Beweglichkeit.',
              },
              {
                initial: 'K',
                title: 'Krankengymnastik',
                desc: 'Individuell angepasste Übungsprogramme zur Stärkung, Dehnung und Koordination des Bewegungsapparats.',
              },
              {
                initial: 'S',
                title: 'Sportphysiotherapie',
                desc: 'Prävention und Rehabilitation von Sportverletzungen — für einen schnellen und sicheren Wiedereinstieg.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 rounded-lg shadow-sm text-center">
                <div
                  style={{ backgroundColor: '#0d9488' }}
                  className="w-16 h-16 rounded-full mx-auto mb-5 flex items-center justify-center"
                >
                  <span className="text-white text-2xl font-bold">{item.initial}</span>
                </div>
                <h3 style={{ color: '#1f2937' }} className="text-lg font-bold mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prozess */}
      <section id="ueber-uns" className="bg-white py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 style={{ color: '#1f2937' }} className="text-3xl md:text-4xl font-bold text-center mb-3">
            So läuft Ihre Behandlung ab
          </h2>
          <p className="text-center text-gray-500 mb-14">
            Transparent, strukturiert und auf Sie abgestimmt
          </p>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Erstgespräch', desc: 'Wir hören Ihnen zu und erfassen Ihre Beschwerden und Ziele.' },
              { step: '2', title: 'Diagnose', desc: 'Befunderhebung durch unsere erfahrenen Therapeuten.' },
              { step: '3', title: 'Behandlungsplan', desc: 'Gemeinsam erstellen wir einen individuellen Therapieplan.' },
              { step: '4', title: 'Therapie', desc: 'Gezielte Behandlung mit regelmäßiger Verlaufskontrolle.' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div
                  style={{ backgroundColor: '#0d9488' }}
                  className="w-12 h-12 rounded-full mx-auto mb-4 flex items-center justify-center"
                >
                  <span className="text-white text-lg font-bold">{item.step}</span>
                </div>
                <h3 style={{ color: '#1f2937' }} className="font-bold mb-2">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="kontakt" style={{ backgroundColor: '#0d9488' }} className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bereit anzufangen?
          </h2>
          <p className="text-teal-100 mb-8 text-lg">
            Nehmen Sie Kontakt auf — wir melden uns schnellstmöglich bei Ihnen.
          </p>
          <a
            href="tel:+4952112345678"
            style={{ backgroundColor: '#ffffff', color: '#0d9488' }}
            className="inline-block px-10 py-3 font-semibold rounded hover:bg-teal-50 transition-colors"
          >
            Jetzt Termin anfragen
          </a>
          <div className="mt-8 text-teal-100 text-sm space-y-1">
            <p>+49 521 12345678</p>
            <p>Musterstraße 7 · 32423 Minden</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: '#1f2937' }} className="py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span style={{ color: '#0d9488' }} className="font-bold">
            Physiotherapie Sonnenschein
          </span>
          <div className="text-gray-400 text-sm text-center md:text-right space-y-1">
            <p>Musterstraße 7 · 32423 Minden</p>
            <p>Tel: +49 521 12345678 · info@physio-sonnenschein.de</p>
            <p className="mt-2">&copy; 2026 Physiotherapie Sonnenschein</p>
          </div>
        </div>
      </footer>

    </div>
  )
}
