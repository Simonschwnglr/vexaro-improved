import { NAV_LINKS, KONTAKT_EMAIL } from '@/lib/constants'

function VexaroLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
        <path d="M3 4L11 24L14 18L8 4H3Z" fill="url(#footer-logo-gradient)" />
        <path d="M25 4L17 24L14 18L20 4H25Z" fill="url(#footer-logo-gradient)" />
        <rect x="8.5" y="15" width="11" height="2" rx="1" fill="#0A0A0F" opacity="0.9" />
        <defs>
          <linearGradient id="footer-logo-gradient" x1="3" y1="4" x2="25" y2="24" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6C63FF" />
            <stop offset="100%" stopColor="#9B93FF" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display font-bold text-base tracking-tight">
        <span className="text-white">Vexaro</span>
        <span className="text-text-secondary font-semibold"> Studio</span>
      </span>
    </div>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <VexaroLogo />
            <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
              Webdesign für kleine Unternehmen — professionell, schnell und bezahlbar.
            </p>
            <a
              href={`mailto:${KONTAKT_EMAIL}`}
              className="text-accent text-sm hover:underline block"
            >
              {KONTAKT_EMAIL}
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-text-secondary hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Rechtliches</h4>
            <ul className="space-y-2.5">
              <li>
                <a href="/impressum" className="text-text-secondary hover:text-white transition-colors text-sm">
                  Impressum
                </a>
              </li>
              <li>
                <a href="/datenschutz" className="text-text-secondary hover:text-white transition-colors text-sm">
                  Datenschutz
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-text-muted text-xs">
          <p>© {year} Vexaro Studio · Simon Schwengler · Alle Rechte vorbehalten</p>
          <p>Mit ♥ entwickelt in Deutschland</p>
        </div>
      </div>
    </footer>
  )
}
