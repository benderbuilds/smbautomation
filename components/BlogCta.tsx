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
    body: 'The Chat Agent books website leads 24/7 and the Voice Agent answers your calls after hours. Jobs land on your calendar, and the follow-up runs itself: reminders, missed-call text-back, and review requests.',
  },
  broad: {
    title: 'Answer after-hours calls. Book more of the work you already earn.',
    body: 'The Front Desk Assistant is a Chat Agent that captures website leads 24/7 and a Voice Agent that answers your phone after hours. Both book on your calendar, and urgent calls go to you.',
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
        30-day free trial. No credit card required.{' '}
        <a href="/terms#free-trial">Trial terms</a>
      </p>
    </aside>
  );
}
