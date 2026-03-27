// ─── Navigation ────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Über mich', href: '#ueber-mich' },
  { label: 'Kontakt', href: '#kontakt' },
]

// ─── Hero ───────────────────────────────────────────────────────────────────
export const HERO_OVERLINE = 'Webdesign für kleine Unternehmen'
export const HERO_HEADLINE_STATIC = 'Ihre professionelle'
export const HERO_TYPEWRITER_WORDS = [
  'Webseite ab 299 €.',
  'Online-Präsenz.',
  'moderne Visitenkarte.',
  'Webseite in 2 Wochen.',
]
export const HERO_SUBHEADLINE =
  'Wir erstellen moderne, schnelle Webseiten für Handwerker, Berater und Dienstleister — damit Ihre Kunden Sie online finden und Sie sich auf Ihr Geschäft konzentrieren können.'

// ─── Leistungen ─────────────────────────────────────────────────────────────
export const EINMAL_PAKETE = [
  {
    id: 'starter',
    badge: 'Einsteiger',
    name: 'Starter',
    price: '299 €',
    priceNote: 'einmalig, zzgl. MwSt.',
    tagline: 'Perfekt für den ersten Online-Auftritt',
    featured: false,
    features: [
      { text: '1-seitige Website (Landingpage)', included: true },
      { text: 'Vollständig responsiv (Mobil, Tablet, Desktop)', included: true },
      { text: 'Kontaktformular', included: true },
      { text: 'Google Maps Integration', included: true },
      { text: '1 Korrekturschleife', included: true },
      { text: 'SEO-Optimierung', included: false },
      { text: 'Mehrere Unterseiten', included: false },
      { text: 'Support nach Abgabe', included: false },
    ],
    cta: 'Starter wählen',
  },
  {
    id: 'pro',
    badge: 'Beliebteste Wahl',
    name: 'Pro',
    price: '599 €',
    priceNote: 'einmalig, zzgl. MwSt.',
    tagline: 'Ideal für wachsende Unternehmen',
    featured: true,
    features: [
      { text: 'Bis zu 5 Unterseiten', included: true },
      { text: 'Vollständig responsiv', included: true },
      { text: 'Kontaktformular', included: true },
      { text: 'SEO-Grundoptimierung (Meta-Tags, Ladezeit)', included: true },
      { text: 'Google Analytics Einbindung', included: true },
      { text: '3 Korrekturschleifen', included: true },
      { text: '1 Monat E-Mail-Support nach Abgabe', included: true },
      { text: 'Individuelle Animationen', included: false },
    ],
    cta: 'Pro wählen',
  },
  {
    id: 'premium',
    badge: 'Rundum-Sorglos',
    name: 'Premium',
    price: '999 €',
    priceNote: 'einmalig, zzgl. MwSt.',
    tagline: 'Für maximale Wirkung und Professionalität',
    featured: false,
    features: [
      { text: 'Bis zu 10 Unterseiten', included: true },
      { text: 'Vollständig responsiv', included: true },
      { text: 'Kontaktformular + erweiterte Formulare', included: true },
      { text: 'Vollständige SEO-Optimierung', included: true },
      { text: 'Google Analytics + Search Console', included: true },
      { text: 'Individuelle Animationen & Interaktionen', included: true },
      { text: 'Unbegrenzte Korrekturschleifen', included: true },
      { text: '1 Jahr E-Mail-Support nach Abgabe', included: true },
    ],
    cta: 'Premium wählen',
  },
]

export const ABO_PAKETE = [
  {
    id: 'hosting',
    badge: 'Basis',
    name: 'Hosting',
    price: '19 €',
    priceNote: 'pro Monat, zzgl. MwSt.',
    tagline: 'Ihre Website läuft — sicher und zuverlässig',
    featured: false,
    features: [
      { text: 'Hosting + SSL-Zertifikat', included: true },
      { text: 'Sicherheits-Updates', included: true },
      { text: 'Tägliche Backups', included: true },
      { text: 'Monatliches Reporting', included: true },
      { text: 'Inhaltsänderungen auf Anfrage', included: false },
      { text: 'Bevorzugte Bearbeitung', included: false },
    ],
    reactionszeit: '48h',
    cta: 'Hosting wählen',
  },
  {
    id: 'care',
    badge: 'Empfehlung',
    name: 'Care',
    price: '49 €',
    priceNote: 'pro Monat, zzgl. MwSt.',
    tagline: 'Hosting + aktive Betreuung Ihrer Website',
    featured: true,
    features: [
      { text: 'Hosting + SSL-Zertifikat', included: true },
      { text: 'Sicherheits-Updates', included: true },
      { text: 'Tägliche Backups', included: true },
      { text: 'Bis zu 1h Änderungen pro Monat', included: true },
      { text: 'Bevorzugte Bearbeitung', included: true },
      { text: 'Monatliches Reporting', included: true },
    ],
    reaktionszeit: '24h',
    cta: 'Care wählen',
  },
  {
    id: 'care-plus',
    badge: 'Premium',
    name: 'Care Plus',
    price: '79 €',
    priceNote: 'pro Monat, zzgl. MwSt.',
    tagline: 'Vollständige Rundum-Betreuung Ihrer Website',
    featured: false,
    features: [
      { text: 'Hosting + SSL-Zertifikat', included: true },
      { text: 'Sicherheits-Updates', included: true },
      { text: 'Tägliche Backups', included: true },
      { text: 'Bis zu 3h Änderungen pro Monat', included: true },
      { text: 'Höchste Priorität', included: true },
      { text: 'Monatliches Reporting + Empfehlungen', included: true },
    ],
    reaktionszeit: 'Selber Tag',
    cta: 'Care Plus wählen',
  },
]

// ─── Portfolio ───────────────────────────────────────────────────────────────
export const PORTFOLIO_PROJEKTE = [
  {
    id: 'je-media',
    name: 'JE Media',
    description: 'Cinematische Website für Hochzeits- & Automotive-Videografie',
    tags: ['Next.js', 'Framer Motion', 'Pro'],
    gradient: 'from-yellow-900/60 to-stone-800/60',
    accentColor: '#ca8a04',
    details:
      'Dunkles, cinematisches Design mit interaktivem Video-Vergleichsslider (Hochzeit vs. Automotive), Leistungsübersicht, Prozessdarstellung und direkter WhatsApp-Kontaktanbindung.',
    isDemo: false,
    url: 'https://je-media.vercel.app',
  },
  {
    id: 'friseursalon-bella',
    name: 'Friseursalon Bella',
    description: 'Elegante Landingpage mit Galerie und Terminbuchungs-Formular',
    tags: ['Next.js', 'Tailwind CSS', 'Starter'],
    gradient: 'from-rose-900/50 to-pink-700/30',
    accentColor: '#f43f5e',
    details:
      'Eine moderne, warme Webseite für einen Friseursalon. Fokus auf Bildergalerie, Dienstleistungsübersicht und unkomplizierter Terminanfrage per Formular.',
    isDemo: true,
    url: '/demo/friseursalon-bella',
  },
  {
    id: 'steuerberatung-mueller',
    name: 'Steuerberatung Müller & Partner',
    description: 'Seriöser Webauftritt mit Leistungsübersicht und Kontaktformular',
    tags: ['Next.js', 'TypeScript', 'Pro'],
    gradient: 'from-blue-900/50 to-indigo-700/30',
    accentColor: '#6366f1',
    details:
      'Ein vertrauenswürdiger, professioneller Auftritt für eine Steuerberatungskanzlei. Klare Struktur, ausführliche Leistungsseiten und DSGVO-konformes Kontaktformular.',
    isDemo: true,
    url: '/demo/steuerberatung-mueller',
  },
  {
    id: 'physio-sonnenschein',
    name: 'Physiotherapie Sonnenschein',
    description: 'Warmherzige Webseite mit Behandlungsübersicht und Terminanfrage',
    tags: ['Next.js', 'Tailwind CSS', 'Pro'],
    gradient: 'from-emerald-900/50 to-teal-700/30',
    accentColor: '#10b981',
    details:
      'Eine einladende, beruhigende Webseite für eine Physiotherapiepraxis. Behandlungsleistungen, Teamvorstellung und einfache Online-Terminanfrage.',
    isDemo: true,
    url: '/demo/physio-sonnenschein',
  },
]

// ─── Über mich ───────────────────────────────────────────────────────────────
export const UEBER_MICH_TEXT = [
  'Ich bin Simon — Webentwickler und Gründer von Vexaro Studio. Meine Mission: kleinen Unternehmen einen professionellen Online-Auftritt ermöglichen, ohne das Budget eines Großkonzerns zu benötigen.',
  'Ob Friseur, Steuerberater oder Handwerksbetrieb: Sie verdienen eine Webseite, die Kunden überzeugt und rund um die Uhr für Sie arbeitet. Jedes Projekt bekommt meine volle Aufmerksamkeit — kein Baukasten-System, sondern individuelle Entwicklung.',
]

export const WERTE = [
  {
    icon: 'clock',
    title: 'Pünktliche Lieferung',
    description: 'Ihr Termin ist mein Versprechen. Keine Überraschungen, kein Warten.',
  },
  {
    icon: 'user',
    title: 'Direkter Kontakt',
    description: 'Kein Callcenter, kein Zwischenhändler — Sie erreichen mich direkt.',
  },
  {
    icon: 'code',
    title: 'Individuelle Entwicklung',
    description: 'Kein Baukasten-System. Jede Website wird von Grund auf neu entwickelt.',
  },
  {
    icon: 'euro',
    title: 'Faire Preise',
    description: 'Maximale Qualität für kleines Budget — das ist mein Anspruch.',
  },
]

// ─── Kontakt ─────────────────────────────────────────────────────────────────
export const EINMALZAHLUNG_OPTIONEN = [
  'Starter (299 €)',
  'Pro (599 €)',
  'Premium (999 €)',
  'Noch nicht sicher',
]

export const ABO_OPTIONEN = [
  'Hosting Abo (19 €/m)',
  'Care Abo (49 €/m)',
  'Care Plus Abo (79 €/m)',
]

export const KONTAKT_EMAIL = 'kontakt@vexaro.design'
