import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Müller & Partner – Steuerberatung in Minden',
  description: 'Kompetente Steuerberatung für Unternehmen und Privatpersonen in Minden und Umgebung. Müller & Partner – Ihr persönlicher Steuerberater.',
}

export default function SteuerberatungMuellerPage() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span style={{ color: '#0f1f3d' }} className="text-xl font-bold tracking-tight">
            Müller &amp; Partner
          </span>
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex gap-8 text-sm font-medium" style={{ color: '#0f1f3d' }}>
              <li><a href="#leistungen" className="hover:opacity-70 transition-opacity">Leistungen</a></li>
              <li><a href="#team" className="hover:opacity-70 transition-opacity">Team</a></li>
              <li><a href="#mandanten" className="hover:opacity-70 transition-opacity">Mandanten</a></li>
              <li><a href="#kontakt" className="hover:opacity-70 transition-opacity">Kontakt</a></li>
            </ul>
            <a
              href="#kontakt"
              style={{ backgroundColor: '#0f1f3d', color: '#ffffff' }}
              className="px-5 py-2 text-sm font-medium rounded hover:opacity-90 transition-opacity"
            >
              Beratungstermin
            </a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ backgroundColor: '#0f1f3d' }} className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <p style={{ color: '#b8972a' }} className="text-sm font-semibold uppercase tracking-widest mb-4">
            Steuerberatung &amp; Wirtschaftsberatung
          </p>
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Ihre Steuern.<br />Unser Fachgebiet.
          </h1>
          <p className="text-lg text-blue-200 mb-10 max-w-2xl leading-relaxed">
            Kompetente Steuerberatung für Unternehmen und Privatpersonen in Minden und Umgebung.
          </p>
          <a
            href="#kontakt"
            style={{ backgroundColor: '#b8972a', color: '#0f1f3d' }}
            className="inline-block px-8 py-3 font-semibold rounded hover:opacity-90 transition-opacity"
          >
            Jetzt Kontakt aufnehmen
          </a>
        </div>
      </section>

      {/* Zahlen-Leiste */}
      <section id="mandanten" className="bg-white py-16 px-6">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          {[
            { number: '25+', label: 'Jahre Erfahrung' },
            { number: '500+', label: 'Mandanten' },
            { number: '98%', label: 'Zufriedenheit' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center">
              <div style={{ backgroundColor: '#b8972a' }} className="w-12 h-1 mb-5 rounded-full" />
              <span style={{ color: '#0f1f3d' }} className="text-4xl font-bold mb-1">
                {item.number}
              </span>
              <span className="text-gray-500 text-sm font-medium">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Leistungen */}
      <section id="leistungen" style={{ backgroundColor: '#f8fafc' }} className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 style={{ color: '#0f1f3d' }} className="text-3xl md:text-4xl font-bold text-center mb-3">
            Unsere Leistungen
          </h2>
          <p className="text-center text-gray-500 mb-12">
            Umfassende Beratung aus einer Hand
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Einkommensteuererklärung',
                desc: 'Wir erstellen Ihre private Steuererklärung schnell, korrekt und optimiert — damit Sie keine Abzüge verpassen.',
              },
              {
                title: 'Unternehmensberatung',
                desc: 'Von der Gründungsberatung bis zur laufenden steuerlichen Optimierung Ihres Unternehmens.',
              },
              {
                title: 'Jahresabschluss',
                desc: 'Professionelle Erstellung von Bilanzen, Gewinn- und Verlustrechnungen sowie Anhängen.',
              },
              {
                title: 'Lohnbuchhaltung',
                desc: 'Zuverlässige monatliche Lohnabrechnung und Meldungen an Finanzamt und Sozialversicherungsträger.',
              },
            ].map((item) => (
              <div key={item.title} className="bg-white p-8 rounded shadow-sm border border-gray-100">
                <div style={{ backgroundColor: '#b8972a' }} className="w-6 h-1 mb-4 rounded-full" />
                <h3 style={{ color: '#0f1f3d' }} className="text-lg font-bold mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontakt-Banner */}
      <section id="kontakt" style={{ backgroundColor: '#0f1f3d' }} className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Ihr persönlicher Steuerberater
          </h2>
          <p className="text-blue-200 mb-8">
            Vereinbaren Sie jetzt ein unverbindliches Erstgespräch.
          </p>
          <a
            href="tel:+4952112345678"
            style={{ backgroundColor: '#b8972a', color: '#0f1f3d' }}
            className="inline-block px-10 py-3 font-semibold rounded hover:opacity-90 transition-opacity"
          >
            Jetzt Termin vereinbaren
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="text-white font-bold">Müller &amp; Partner</span>
          <div className="text-gray-400 text-sm text-center md:text-right space-y-1">
            <p>Musterstraße 5 · 32423 Minden</p>
            <p>Tel: +49 521 98765432 · kontakt@mueller-steuerberatung.de</p>
            <p className="mt-2">&copy; 2026 Müller &amp; Partner Steuerberatungsgesellschaft mbH</p>
          </div>
        </div>
      </footer>

    </div>
  )
}
