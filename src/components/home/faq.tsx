import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Which browsers and devices does LinkVerse support?',
    a: 'LinkVerse has a browser extension for Chrome and other Chromium browsers (Edge, Brave, Arc), native apps for iOS and Android, and a web library you can open in any browser. Everything syncs through a single account.',
  },
  {
    q: 'Do I need an account?',
    a: 'No. You can skip sign-up and use every app feature on your device. Create an account whenever you want sync — everything you already saved moves into it automatically.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Links are saved on your device first, so saving never waits for the network. They sync as soon as you are back online.',
  },
  {
    q: 'Is LinkVerse free?',
    a: 'Yes. The Free plan lets you save, organize, search and sync your links across devices. A Pro plan with advanced capabilities is coming soon.',
  },
  {
    q: 'What happens if I save the same link twice?',
    a: 'LinkVerse recognises it — even if one copy has tracking parameters or came through a short link — and tells you it is already saved. If two devices save the same page, the copies are merged into one.',
  },
  {
    q: 'What is dead-link monitoring?',
    a: 'About once a day LinkVerse checks links it has not looked at in a week. Pages that are truly gone are marked dead and you get a single alert. Login walls, bot blocks and temporary server errors are never reported as dead.',
  },
  {
    q: 'How do resurface reminders work?',
    a: 'When you save a link, choose Tomorrow, 1 week or 1 month. The reminder arrives at 9 am; snooze it and it comes back on a spaced schedule (1, 3, 7, 14, 30, 60, 90 days) until you mark it done or skip it.',
  },
  {
    q: 'How is my data kept private?',
    a: 'Your links are stored in your own account and isolated with row-level security, so only you can read them. Tracking parameters are stripped from links, crash reports are anonymous and optional, and you can sign out other devices and export your data at any time.',
  },
  {
    q: 'Can I bring my existing bookmarks?',
    a: 'Yes — import a bookmarks HTML export from Chrome, Firefox, Safari, Brave, Pocket, Raindrop or Instapaper. Original save dates, tags and archive state are kept, and previews are fetched automatically.',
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
      <p className={'mt-8 text-center text-sm text-muted-foreground'}>
        More detail in{' '}
        <Link className={'text-foreground underline underline-offset-4'} href={'/linkverse/how-it-works'}>
          How it works
        </Link>{' '}
        and{' '}
        <Link className={'text-foreground underline underline-offset-4'} href={'/linkverse/security'}>
          Security &amp; privacy
        </Link>
        .
      </p>
    </section>
  );
}
