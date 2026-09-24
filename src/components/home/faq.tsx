import Link from 'next/link';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    q: 'Which browsers and devices does LinkVerse support?',
    a: 'LinkVerse has a browser extension for Chrome and other Chromium browsers (Edge, Brave, Arc) and an Android app, which is still in testing — email us to join. An iOS app is planned but not available yet. Pro subscribers also get a web library they can open in any browser.',
  },
  {
    q: 'Do I need an account?',
    a: 'Not on Free. Skip sign-up and use LinkVerse on your device — your links are stored there only. You need an account for Pro, which is what turns on sync.',
  },
  {
    q: 'Does it work offline?',
    a: 'Yes. Links are saved on your device first, so saving never waits for the network. On Pro, they sync as soon as you are back online.',
  },
  {
    q: 'Is LinkVerse free?',
    a: 'Yes. The Free plan lets you save, organize and search your links, and keeps them only on the device you saved them on — they are not stored on our servers and do not sync. Pro adds sync: your links are stored on our servers so they can follow you to every device.',
  },
  {
    q: 'What changes when I upgrade to Pro?',
    a: 'Your links, collections, tags and reminder progress are uploaded to our servers and kept in sync across your devices and the web library. If you stay on Free, nothing you save is sent to our servers.',
  },
  {
    q: 'What happens if I save the same link twice?',
    a: 'LinkVerse recognises it — even if one copy has tracking parameters or came through a short link — and tells you it is already saved. On Pro, if two devices save the same page, the copies are merged into one.',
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
    a: 'On Free, your links stay on your device and are never sent to our servers. On Pro, they are stored in your own account and isolated with row-level security, so only you can read them. Tracking parameters are stripped from links, crash reports are anonymous and optional, and you can export your data at any time.',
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
