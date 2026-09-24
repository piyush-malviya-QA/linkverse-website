import Link from 'next/link';
import Image from 'next/image';
import { CSSProperties } from 'react';
import {
  ArrowUpRight,
  Link2,
  BellRing,
  HeartPulse,
  RefreshCw,
  Mail,
  MessageSquareText,
  WifiOff,
  Fingerprint,
  IndianRupee,
} from 'lucide-react';
import { SUPPORT_EMAIL } from '@/constants/links';
import { EmberField } from '@/components/forge/ember-field';
import { RevealObserver, TiltCard } from '@/components/forge/motion';

const HEADLINE = [
  { text: 'Small' },
  { text: 'tools,' },
  { text: 'forged', em: true },
  { text: 'to' },
  { text: 'last.' },
];

const TICKER = [
  'Forged in small batches',
  'Built to outlast the tab',
  'Private by default',
  'No dark patterns',
  'Every platform, one account',
  'Shipped with care',
];

const PRINCIPLES = [
  {
    n: '01',
    title: 'Small & sharp',
    body: 'Each tool does one job and does it beautifully. No feature sprawl, no dashboards you never asked for.',
  },
  {
    n: '02',
    title: 'Built to last',
    body: 'We design for the tenth year of use, not the first demo. Your data stays exportable and your workflow stays yours.',
  },
  {
    n: '03',
    title: 'Quietly private',
    body: 'Your data is isolated to your account, never sold, and deletable any time. Trust is a feature we ship first.',
  },
];

const PROCESS = [
  { step: 'Sketch', note: 'Find a real, recurring annoyance.' },
  { step: 'Forge', note: 'Build the smallest thing that removes it.' },
  { step: 'Temper', note: 'Use it daily until the rough edges are gone.' },
  { step: 'Ship', note: 'Release it everywhere you already work.' },
];

const LINKVERSE_FEATURES = [
  { icon: HeartPulse, label: 'Dead-link monitoring' },
  { icon: BellRing, label: 'Resurface reminders' },
  { icon: RefreshCw, label: 'Cross-device sync with Pro' },
];

const PAISA_FEATURES = [
  { icon: MessageSquareText, label: 'Bank SMS logged automatically' },
  { icon: WifiOff, label: 'No internet permission, ever' },
  { icon: Fingerprint, label: 'Encrypted, behind your fingerprint' },
];

function Sigil({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <linearGradient id="sigil-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd9a0" />
          <stop offset="55%" stopColor="#ff6a1f" />
          <stop offset="100%" stopColor="#ff6a1f" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <g className="sigil-ring sigil-ring--outer">
        <circle cx="200" cy="200" r="190" fill="none" stroke="url(#sigil-stroke)" strokeWidth="1" />
        {Array.from({ length: 72 }).map((_, i) => (
          <line
            key={i}
            x1="200"
            y1="12"
            x2="200"
            y2={i % 6 === 0 ? 30 : 20}
            stroke="#f3ece2"
            strokeOpacity={i % 6 === 0 ? 0.55 : 0.18}
            strokeWidth="1"
            transform={`rotate(${i * 5} 200 200)`}
          />
        ))}
      </g>
      <g className="sigil-ring sigil-ring--mid">
        <circle cx="200" cy="200" r="140" fill="none" stroke="#f3ece2" strokeOpacity="0.14" strokeDasharray="2 10" />
        <path d="M200 60 L321 270 L79 270 Z" fill="none" stroke="url(#sigil-stroke)" strokeWidth="1.2" />
      </g>
      <g className="sigil-ring sigil-ring--inner">
        <path d="M200 340 L79 130 L321 130 Z" fill="none" stroke="#f3ece2" strokeOpacity="0.28" strokeWidth="1" />
        <circle cx="200" cy="200" r="70" fill="none" stroke="#ff6a1f" strokeOpacity="0.35" />
      </g>
      <g className="sigil-core">
        <path d="M200 162 L238 200 L200 238 L162 200 Z" fill="#ff6a1f" />
        <path d="M200 176 L224 200 L200 224 L176 200 Z" fill="#ffd9a0" />
      </g>
    </svg>
  );
}

function Wordmark() {
  return (
    <span className="forge-wordmark">
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d="M12 2 L22 12 L12 22 L2 12 Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 7 L17 12 L12 17 L7 12 Z" fill="#ff6a1f" />
      </svg>
      GeassForge
    </span>
  );
}

function OrbitVisual({
  nodes,
  icon,
  core,
  variant,
}: {
  nodes: string[];
  icon: typeof Link2;
  core: string;
  variant?: 'emerald';
}) {
  const Icon = icon;
  return (
    <div className={`orbit${variant ? ` orbit--${variant}` : ''}`} aria-hidden="true">
      <div className="orbit-ring orbit-ring--a" />
      <div className="orbit-ring orbit-ring--b" />
      <div className="orbit-track">
        {nodes.map((label, i) => (
          <span key={label} className="orbit-node" style={{ '--i': i, '--n': nodes.length } as CSSProperties}>
            <span className="orbit-chip">
              <Icon size={11} />
              {label}
            </span>
          </span>
        ))}
      </div>
      <div className="orbit-core">
        <Image src={core} alt="" width={72} height={72} />
      </div>
    </div>
  );
}

export function ForgeHome() {
  return (
    <div className="forge">
      <RevealObserver />
      <div className="forge-grain" aria-hidden="true" />
      <div className="forge-progress" aria-hidden="true" />

      <header className="forge-header">
        <div className="forge-shell forge-header-inner">
          <Link href="/" aria-label="GeassForge home">
            <Wordmark />
          </Link>
          <nav className="forge-nav" aria-label="Primary">
            <a href="#products">Products</a>
            <a href="#principles">Principles</a>
            <a href="#process">Process</a>
          </nav>
          <a className="forge-pill" href="#contact">
            <span className="forge-pill-dot" />
            Get in touch
          </a>
        </div>
      </header>

      <main>
        {/* ——— Hero ——— */}
        <section className="hero">
          <EmberField />
          <div className="hero-glow" aria-hidden="true" />
          <Sigil className="hero-sigil" />
          <div className="forge-shell hero-inner">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" /> An independent software studio
            </p>
            <h1 className="hero-title">
              {HEADLINE.map((w, i) => (
                <span key={i} className="hero-word-mask">
                  <span className={`hero-word${w.em ? ' hero-word--em' : ''}`} style={{ '--d': i } as CSSProperties}>
                    {w.text}
                  </span>
                </span>
              ))}
            </h1>
            <div className="hero-foot">
              <p className="hero-lede">
                GeassForge builds focused, durable tools for people who live on the internet — tempered through daily
                use, and made to outlast the open tab.
              </p>
              <div className="hero-actions">
                <a href="#products" className="btn btn--ember">
                  See what we&apos;ve forged
                  <ArrowUpRight size={18} />
                </a>
                <Link href="/linkverse" className="btn btn--ghost">
                  Open LinkVerse
                </Link>
                <Link href="/paisa" className="btn btn--ghost">
                  Meet Paisa
                </Link>
              </div>
            </div>
          </div>
          <a href="#products" className="hero-scroll" aria-label="Scroll to products">
            <span />
          </a>
        </section>

        {/* ——— Ticker ——— */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker-track">
            {[0, 1].map((dup) => (
              <div className="ticker-group" key={dup}>
                {TICKER.map((t) => (
                  <span key={t} className="ticker-item">
                    {t}
                    <svg viewBox="0 0 10 10" width="10" height="10">
                      <path d="M5 0 L10 5 L5 10 L0 5 Z" fill="#ff6a1f" />
                    </svg>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* ——— Products ——— */}
        <section id="products" className="section forge-shell">
          <div className="section-head" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" /> The Anvil
            </p>
            <h2 className="section-title">
              What&apos;s come out of <em>the fire</em>
            </h2>
          </div>

          <div className="products">
            <TiltCard className="product product--live">
              <Link href="/linkverse" className="product-link">
                <div className="product-copy">
                  <div className="product-meta">
                    <span className="tag tag--live">
                      <span className="tag-dot" /> Live
                    </span>
                    <span className="product-index">№ 01</span>
                  </div>
                  <h3 className="product-name">LinkVerse</h3>
                  <p className="product-tagline">
                    Your personal universe of saved links — organized, searchable, and always alive.
                  </p>
                  <ul className="product-features">
                    {LINKVERSE_FEATURES.map(({ icon: Icon, label }) => (
                      <li key={label}>
                        <Icon size={16} />
                        {label}
                      </li>
                    ))}
                  </ul>
                  <p className="product-platforms">Chrome extension · Android (testing) · iOS coming later</p>
                  <span className="product-cta">
                    Explore LinkVerse <ArrowUpRight size={18} />
                  </span>
                </div>
                <OrbitVisual
                  nodes={['article', 'video', 'docs', 'thread', 'recipe', 'paper']}
                  icon={Link2}
                  core="/linkverse-icon.png"
                />
              </Link>
            </TiltCard>

            <TiltCard className="product product--live">
              <Link href="/paisa" className="product-link product-link--emerald">
                <div className="product-copy">
                  <div className="product-meta">
                    <span className="tag tag--live">
                      <span className="tag-dot" /> Early access
                    </span>
                    <span className="product-index">№ 02</span>
                  </div>
                  <h3 className="product-name">Paisa</h3>
                  <p className="product-tagline">
                    Your bank SMS, turned into a private money tracker. Balances, card bills and spending — without
                    typing a single transaction.
                  </p>
                  <ul className="product-features">
                    {PAISA_FEATURES.map(({ icon: Icon, label }) => (
                      <li key={label}>
                        <Icon size={16} />
                        {label}
                      </li>
                    ))}
                  </ul>
                  <p className="product-platforms">Android · Offline · Encrypted</p>
                  <span className="product-cta">
                    Explore Paisa <ArrowUpRight size={18} />
                  </span>
                </div>
                <OrbitVisual
                  nodes={['UPI', 'HDFC', 'SBI', 'ICICI', 'Kotak', 'Axis', 'card bill', 'FASTag']}
                  icon={IndianRupee}
                  core="/paisa-icon.svg"
                  variant="emerald"
                />
              </Link>
            </TiltCard>

            <div className="product product--wip product--wide" data-reveal>
              <div className="product-meta">
                <span className="tag tag--wip">In the forge</span>
                <span className="product-index">№ 03</span>
              </div>
              <div className="wip-glyph" aria-hidden="true">
                <span>?</span>
              </div>
              <h3 className="product-name product-name--sm">Untitled</h3>
              <p className="product-tagline">
                Still glowing on the anvil. We&apos;ll share it once it&apos;s been tempered.
              </p>
              <div className="temper" aria-hidden="true">
                <div className="temper-bar" />
              </div>
              <p className="temper-label">Tempering…</p>
            </div>
          </div>
        </section>

        {/* ——— Principles ——— */}
        <section id="principles" className="section forge-shell">
          <div className="section-head" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" /> Principles
            </p>
            <h2 className="section-title">
              Three rules we <em>hammer</em> into everything
            </h2>
          </div>
          <ol className="principles">
            {PRINCIPLES.map((p, i) => (
              <li key={p.n} className="principle" data-reveal style={{ '--rd': i } as CSSProperties}>
                <span className="principle-n">{p.n}</span>
                <h3 className="principle-title">{p.title}</h3>
                <p className="principle-body">{p.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ——— Process ——— */}
        <section id="process" className="section forge-shell">
          <div className="section-head" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" /> Process
            </p>
            <h2 className="section-title">
              From spark to <em>shipped</em>
            </h2>
          </div>
          <div className="process" data-reveal>
            <div className="process-line" aria-hidden="true">
              <div className="process-line-fill" />
            </div>
            <ol className="process-steps">
              {PROCESS.map((s, i) => (
                <li key={s.step} className="process-step" style={{ '--rd': i } as CSSProperties}>
                  <span className="process-dot" />
                  <span className="process-n">0{i + 1}</span>
                  <h3 className="process-title">{s.step}</h3>
                  <p className="process-note">{s.note}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ——— Contact ——— */}
        <section id="contact" className="contact">
          <div className="contact-glow" aria-hidden="true" />
          <div className="forge-shell contact-inner" data-reveal>
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow-line" /> Say hello <span className="eyebrow-line" />
            </p>
            <h2 className="contact-title">
              Got an idea worth <em>forging?</em>
            </h2>
            <p className="contact-lede">Feedback, partnerships, or a problem you wish a small tool would solve.</p>
            <a className="btn btn--ember btn--lg" href={`mailto:${SUPPORT_EMAIL}`}>
              <Mail size={18} />
              {SUPPORT_EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer className="forge-footer">
        <div className="forge-shell">
          <div className="footer-row">
            <Wordmark />
            <nav className="footer-links" aria-label="Footer">
              <Link href="/linkverse">LinkVerse</Link>
              <Link href="/paisa">Paisa</Link>
              <Link href="/linkverse/privacy">Privacy</Link>
              <Link href="/linkverse/terms">Terms</Link>
              <a href={`mailto:${SUPPORT_EMAIL}`}>Contact</a>
            </nav>
          </div>
          <p className="footer-giant" aria-hidden="true">
            GeassForge
          </p>
          <p className="footer-copy">© {new Date().getFullYear()} GeassForge. Hammered out with care.</p>
        </div>
      </footer>
    </div>
  );
}
