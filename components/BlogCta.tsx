'use client';

import BookingLink from '@/components/BookingLink';
import Icon from '@/components/Icon';
import { track } from '@/lib/analytics';
import { blogCtaEvent } from '@/lib/blogCta';
import type { BookingFlow } from '@/lib/booking';
import site from '@/components/Site.module.css';
import s from './BlogCta.module.css';

const COPY = {
  workflow: {
    title: 'Want this running without anyone remembering to do it?',
    body: 'The Front Desk Assistant answers your calls and website chats 24/7, books the job on your calendar, and handles the follow-up: reminders, missed-call text-back, and review requests.',
  },
  broad: {
    title: 'Answer every call. Book more of the work you already earn.',
    body: 'The Front Desk Assistant is a Voice Agent and Chat Agent that answer your phone and website 24/7, book appointments on your calendar, and send urgent calls to you.',
  },
} as const;

export default function BlogCta({
  variant,
  slug,
}: {
  variant: 'workflow' | 'broad';
  slug: string;
}) {
  const onClick = (flow: BookingFlow) => () => {
    const { event, params } = blogCtaEvent(flow, slug, variant);
    track(event, params);
  };
  const copy = COPY[variant];

  return (
    <aside className={s.box} aria-labelledby="blog-cta-title">
      <h2 id="blog-cta-title" className={s.title}>
        {copy.title}
      </h2>
      <p className={s.body}>{copy.body}</p>
      <div className={s.actions}>
        <BookingLink flow="trial" location="blog_cta" className={site.btnAccent} onClick={onClick('trial')}>
          Start your free trial
          <Icon name="arrow" size={18} />
        </BookingLink>
        <BookingLink flow="demo" location="blog_cta" className={site.btnGlass} onClick={onClick('demo')}>
          Book a demo
        </BookingLink>
      </div>
      <p className={s.fine}>
        No card is needed to book. You add a payment card during onboarding.{' '}
        <a href="/terms#free-trial">Trial terms</a>
      </p>
    </aside>
  );
}
