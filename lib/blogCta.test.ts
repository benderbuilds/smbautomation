import { describe, expect, it } from 'vitest';
import { blogCtaEvent } from './blogCta';

describe('blogCtaEvent', () => {
  it('keeps the legacy blog_cta_click event for demo clicks only', () => {
    expect(blogCtaEvent('demo', 'speed-to-lead', 'broad')).toEqual({
      event: 'blog_cta_click',
      params: { article_slug: 'speed-to-lead', variant: 'broad' },
    });
  });

  it('tracks trial clicks as a separate event', () => {
    expect(blogCtaEvent('trial', 'speed-to-lead', 'workflow')).toEqual({
      event: 'blog_trial_click',
      params: { article_slug: 'speed-to-lead', variant: 'workflow' },
    });
  });
});
