import type { BookingFlow } from './booking';

/* Blog CTA analytics. blog_cta_click has always meant a demo click from a post, so
   it stays on the demo button only; trial clicks get their own event so existing
   blog demo reports don't start counting trials. */
export function blogCtaEvent(flow: BookingFlow, slug: string, variant: 'workflow' | 'broad') {
  return {
    event: flow === 'demo' ? 'blog_cta_click' : 'blog_trial_click',
    params: { article_slug: slug, variant },
  };
}
