import SectionWrapper from '@/components/ui/SectionWrapper'
import { UEBER_MICH_TEXT, WERTE } from '@/lib/constants'

const ICONS: Record<string, React.ReactNode> = {
  clock: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6l4 2m6-2a10 10 0 11-20 0 10 10 0 0120 0z" />
    </svg>
  ),
  user: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  code: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
    </svg>
  ),
  euro: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0M8 10.5h4m-4 3h4m9-1.5a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
}

export default function UeberMich() {
  return (
    <SectionWrapper id="ueber-mich" className="bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <span className="text-accent text-sm font-semibold tracking-widest uppercase">Der Mensch dahinter</span>
            <h2 className="font-display font-bold text-4xl md:text-5xl text-white mt-3 mb-6">
              Hallo, ich bin Simon.
            </h2>
            <div className="space-y-4">
              {UEBER_MICH_TEXT.map((paragraph, i) => (
                <p key={i} className="text-text-secondary text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <a
                href="#kontakt"
                className="inline-flex items-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold px-7 py-3.5 rounded-full transition-all duration-200 shadow-glow-sm hover:shadow-glow-md"
              >
                Projekt besprechen →
              </a>
            </div>
          </div>

          {/* Right: Values grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WERTE.map((wert) => (
              <div
                key={wert.icon}
                className="bg-surface border border-border rounded-2xl p-6 hover:border-accent/30 transition-colors duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-accent-muted text-accent flex items-center justify-center mb-4">
                  {ICONS[wert.icon]}
                </div>
                <h3 className="font-display font-semibold text-white mb-2">{wert.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{wert.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
