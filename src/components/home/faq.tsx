import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Which browsers and devices does LinkVerse support?',
    a: 'LinkVerse has a browser extension for Chrome and other Chromium browsers (Edge, Brave, Arc), plus native apps for iOS and Android. Everything syncs through a single account.',
  },
  {
    q: 'Is LinkVerse free?',
    a: 'Yes. The Free plan lets you save, organize, search and sync your links across devices. A Pro plan with advanced capabilities is coming soon.',
  },
  {
    q: 'What is dead-link monitoring?',
    a: 'LinkVerse periodically checks your saved links and marks any that have gone dead, moved, or sit behind a login — so you always know which references still work.',
  },
  {
    q: 'How do resurface reminders work?',
    a: 'When you save a link you can schedule it to come back tomorrow, in a week, or in a month. LinkVerse resurfaces it at the right time so you actually revisit what matters.',
  },
  {
    q: 'How is my data kept private?',
    a: 'Your links are stored in your own account and isolated with row-level security, so only you can read them. You can sign out of individual devices or everywhere, and export or delete your data at any time.',
  },
  {
    q: 'Can I bring my existing bookmarks?',
    a: 'Yes — import your bookmarks from Chrome, Firefox or Safari and LinkVerse will fetch previews for them automatically.',
  },
];

export function Faq() {
  return (
    <section className={'mx-auto max-w-3xl px-[32px] mt-28'}>
      <div className={'text-center'}>
        <h2 className={'text-[32px] leading-[38px] md:text-[44px] md:leading-[50px] tracking-[-1px] font-semibold'}>
          Frequently asked questions
        </h2>
      </div>
      <Accordion type={'single'} collapsible={true} className={'mt-10'}>
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`item-${i}`} className={'border-border'}>
            <AccordionTrigger className={'text-left text-[17px]'}>{faq.q}</AccordionTrigger>
            <AccordionContent className={'text-[15px] leading-6 text-muted-foreground'}>{faq.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
