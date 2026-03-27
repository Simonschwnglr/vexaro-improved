import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Impressum — Vexaro Studio',
}

export default function Impressum() {
  return (
    <div className="min-h-screen bg-background text-white">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <Link href="/" className="text-accent text-sm hover:underline flex items-center gap-1 mb-10">
          ← Zurück zur Startseite
        </Link>
        <h1 className="font-display font-bold text-4xl mb-10">Impressum</h1>

        <div className="space-y-8 text-text-secondary leading-relaxed">
          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Angaben gemäß § 5 TMG</h2>
            <p>
              Simon Schwengler<br />
              Vexaro Studio<br />
              Hermann-Löns Straße 25<br />
              32312 Lübbecke
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Kontakt</h2>
            <p>
              E-Mail:{' '}
              <a href="mailto:kontakt@vexaro.design" className="text-accent hover:underline">
                kontakt@vexaro.design
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">
              Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV
            </h2>
            <p>
              Simon Schwengler<br />
              Hermann-Löns Straße 25<br />
              32312 Lübbecke
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-lg mb-3">Haftungsausschluss</h2>
            <p className="text-sm">
              Die Inhalte dieser Webseite wurden mit größter Sorgfalt erstellt. Für die Richtigkeit,
              Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
              Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}
