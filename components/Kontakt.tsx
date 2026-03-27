'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionWrapper from '@/components/ui/SectionWrapper'
import { EINMALZAHLUNG_OPTIONEN, ABO_OPTIONEN, KONTAKT_EMAIL } from '@/lib/constants'

type FormData = {
  name: string
  email: string
  telefon: string
  paket: string
  abo: string
  nachricht: string
}

const INITIAL: FormData = { name: '', email: '', telefon: '', paket: '', abo: '', nachricht: '' }

const EINMALZAHLUNG_MIT_ABO = ['Starter (299 €)', 'Pro (599 €)', 'Premium (999 €)']

function InputField({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-text-secondary">
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

const inputClass =
  'w-full bg-surface border border-border rounded-xl px-4 py-3 text-white placeholder-text-muted text-sm focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-colors duration-200'

export default function Kontakt() {
  const [form, setForm] = useState<FormData>(INITIAL)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const set = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((prev) => {
      const updated = { ...prev, [field]: e.target.value }
      if (field === 'paket' && !EINMALZAHLUNG_MIT_ABO.includes(e.target.value)) {
        updated.abo = ''
      }
      return updated
    })

  const showAbo = EINMALZAHLUNG_MIT_ABO.includes(form.paket)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      if (res.ok) {
        setIsSuccess(true)
        setForm(INITIAL)
      } else {
        throw new Error()
      }
    } catch {
      setError('Nachricht konnte nicht gesendet werden.')
      window.location.href = `mailto:${KONTAKT_EMAIL}?subject=Anfrage%20Vexaro%20Studio&body=${encodeURIComponent(form.nachricht)}`
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <SectionWrapper id="kontakt" className="bg-surface/30">
      <div className="max-w-2xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="text-accent text-sm font-semibold tracking-widest uppercase">Jetzt starten</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-4">
            Bereit für Ihre neue Webseite?
          </h2>
          <p className="text-text-secondary text-lg">
            Schreiben Sie mir — ich melde mich innerhalb von 24 Stunden.
          </p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-8">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-accent-muted text-accent flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-2xl text-white mb-3">Nachricht erhalten!</h3>
                <p className="text-text-secondary">
                  Vielen Dank! Ich melde mich innerhalb von 24 Stunden bei Ihnen. Bis bald!
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField label="Name" required>
                    <input
                      type="text"
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Max Mustermann"
                      required
                      className={inputClass}
                    />
                  </InputField>
                  <InputField label="E-Mail" required>
                    <input
                      type="email"
                      value={form.email}
                      onChange={set('email')}
                      placeholder="max@muster.de"
                      required
                      className={inputClass}
                    />
                  </InputField>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <InputField label="Telefon">
                    <input
                      type="tel"
                      value={form.telefon}
                      onChange={set('telefon')}
                      placeholder="+49 123 456789 (optional)"
                      className={inputClass}
                    />
                  </InputField>
                  <InputField label="Paket">
                    <select value={form.paket} onChange={set('paket')} className={inputClass}>
                      <option value="">Paket wählen...</option>
                      {EINMALZAHLUNG_OPTIONEN.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </InputField>
                </div>

                <AnimatePresence>
                  {showAbo && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <InputField label="Abo / Betreuung (optional)">
                        <select value={form.abo} onChange={set('abo')} className={inputClass}>
                          <option value="">Kein Abo gewünscht</option>
                          {ABO_OPTIONEN.map((p) => (
                            <option key={p} value={p}>{p}</option>
                          ))}
                        </select>
                      </InputField>
                    </motion.div>
                  )}
                </AnimatePresence>

                <InputField label="Nachricht" required>
                  <textarea
                    value={form.nachricht}
                    onChange={set('nachricht')}
                    placeholder="Erzählen Sie mir von Ihrem Unternehmen und Ihren Wünschen..."
                    required
                    rows={5}
                    className={`${inputClass} resize-none`}
                  />
                </InputField>

                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-accent hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-full transition-all duration-200 shadow-glow-sm hover:shadow-glow-md flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                      </svg>
                      Wird gesendet...
                    </>
                  ) : (
                    <>Nachricht senden →</>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        <div className="text-center mt-6 space-y-1">
          <p className="text-text-muted text-sm">
            Oder direkt per E-Mail:{' '}
            <a href={`mailto:${KONTAKT_EMAIL}`} className="text-accent hover:underline">
              {KONTAKT_EMAIL}
            </a>
          </p>
          <p className="text-text-muted text-xs">
            Antwortzeit: &lt; 24 Stunden · Mo–Fr 9–18 Uhr
          </p>
        </div>
      </div>
    </SectionWrapper>
  )
}
