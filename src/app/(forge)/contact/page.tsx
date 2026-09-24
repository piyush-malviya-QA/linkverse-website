import Link from 'next/link';
import type { Metadata } from 'next';
import { ContactForm } from '@/components/forge/contact-form';
import { Wordmark } from '@/components/forge/forge-home';
import { parseApp, parseCategory, parseSource } from '@/utils/forms/options';

export const metadata: Metadata = {
  title: 'Get in touch — GeassForge',
  description: 'Request a feature for LinkVerse or Paisa, share an idea for a small tool, or tell us what went wrong.',
};

// Linked from the apps as /contact?app=linkverse&type=feature&from=app.
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const category = parseCategory(params.type);
  const app = parseApp(params.app);
  const source = parseSource(params.from);

  return (
    <div className="forge">
      <div className="forge-grain" aria-hidden="true" />
      <header className="forge-header">
        <div className="forge-shell forge-header-inner">
          <Link href="/" aria-label="GeassForge home">
            <Wordmark />
          </Link>
          <nav className="forge-nav" aria-label="Primary">
            <Link href="/linkverse">LinkVerse</Link>
            <Link href="/paisa">Paisa</Link>
          </nav>
          <Link className="forge-pill" href="/">
            Studio home
          </Link>
        </div>
      </header>
      <main>
        <section className="contact contact--page">
          <div className="contact-glow" aria-hidden="true" />
          <div className="forge-shell contact-inner">
            <p className="eyebrow eyebrow--center">
              <span className="eyebrow-line" /> Get in touch <span className="eyebrow-line" />
            </p>
            <h1 className="contact-title">
              Tell us what to <em>forge</em> next.
            </h1>
            <p className="contact-lede">
              Ask for a feature, share an idea, or tell us what went wrong. Every message is read by a person.
            </p>
            <ContactForm
              defaultCategory={category}
              defaultApp={app}
              source={source ? `contact-${source}` : 'contact-page'}
            />
          </div>
        </section>
      </main>
    </div>
  );
}
