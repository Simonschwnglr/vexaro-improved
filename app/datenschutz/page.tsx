import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Datenschutzerklärung — Vexaro Studio',
}

export default function Datenschutz() {
  return (
    <div className="min-h-screen bg-background text-white">
      <div className="max-w-2xl mx-auto px-6 py-24">
        <Link href="/" className="text-accent text-sm hover:underline flex items-center gap-1 mb-10">
          ← Zurück zur Startseite
        </Link>
        <h1 className="font-display font-bold text-4xl mb-10">Datenschutzerklärung</h1>

        <div className="space-y-8 text-text-secondary leading-relaxed text-sm">
          <section>
            <h2 className="text-white font-semibold text-base mb-3">1. Verantwortlicher</h2>
            <p>
              Simon Schwengler, Vexaro Studio<br />
              E-Mail:{' '}
              <a href="mailto:kontakt@vexaro.design" className="text-accent hover:underline">
                kontakt@vexaro.design
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-3">2. Erhobene Daten</h2>
            <p>
              Beim Besuch dieser Website werden folgende Daten verarbeitet:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1 ml-2">
              <li>Server-Logfiles (IP-Adresse, Browsertyp, Zugriffszeitpunkt) durch den Hosting-Anbieter Vercel</li>
              <li>Kontaktformular-Daten (Name, E-Mail, Telefon optional, Nachricht) bei Nutzung des Formulars</li>
            </ul>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-3">3. Zweck der Verarbeitung</h2>
            <p>
              Die über das Kontaktformular übermittelten Daten werden ausschließlich zur Bearbeitung
              Ihrer Anfrage verwendet. Eine Weitergabe an Dritte erfolgt nicht.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-3">4. E-Mail-Versand</h2>
            <p>
              Für den Versand von Kontaktformular-E-Mails wird der Dienst{' '}
              <strong className="text-white">Resend</strong> (Resend Inc., USA) genutzt.
              Dabei werden Name, E-Mail-Adresse und Nachrichteninhalt an Resend übermittelt.
              Die Datenschutzerklärung von Resend finden Sie unter{' '}
              <span className="text-text-muted">resend.com/legal/privacy-policy</span>.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-3">5. Ihre Rechte</h2>
            <p>
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der
              Verarbeitung Ihrer personenbezogenen Daten. Wenden Sie sich hierfür per E-Mail an{' '}
              <a href="mailto:kontakt@vexaro.design" className="text-accent hover:underline">
                kontakt@vexaro.design
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-white font-semibold text-base mb-3">6. Hosting</h2>
            <p>
              Diese Website wird auf den Servern von <strong className="text-white">Vercel Inc.</strong>{' '}
              (USA) gehostet. Die Datenschutzerklärung von Vercel ist unter{' '}
              <span className="text-text-muted">vercel.com/legal/privacy-policy</span> abrufbar.
            </p>
          </section>

          <p className="text-text-muted text-xs border-t border-border pt-6">
            Stand: März 2025. Diese Datenschutzerklärung ist ein vereinfachter Entwurf.
            Für eine rechtssichere Fassung empfehlen wir die Nutzung eines Datenschutzgenerators
            (z.B. datenschutz-generator.de) oder die Beratung durch einen Rechtsanwalt.
          </p>
        </div>
      </div>
    </div>
  )
}
