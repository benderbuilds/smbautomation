import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SOLUTIONS } from './solutions';

/* Guards the keyword landing pages against claims the product doesn't make and
   against missing social tags (QA review, 2026-11-30). */
const root = path.resolve(__dirname, '..');
const pages = SOLUTIONS.map((s) => ({
  href: s.href,
  src: fs.readFileSync(path.join(root, 'app/(site)', s.href, 'page.tsx'), 'utf8'),
}));

const BANNED = [
  /monthly minimum/i, // only the per-minute / per-call pricing point is allowed
  /hold music/i, // implies unlimited concurrent calls
  /on hold/i,
  /first ring/i,
  /at once/i,
  /likely pay for itself/i,
  /usually covers its own cost/i,
  /cancel any time/i,
  /every call and website chat/i, // the Answer plan is voice OR chat
  /adds the Chat Agent alongside/i,
  // PR #14 owner review: unverified phone capabilities and an incomplete trial disclosure
  /confirming appointments/i,
  /No credit card required to start/i,
  /Every plan answers, (routes|books, routes)/i, // routing and summaries are voice-only
  /Many phone systems can forward/i,
  /We build your Voice Agent and Chat Agent/i,
];

describe('keyword landing page copy', () => {
  for (const { href, src } of pages) {
    it(`${href} avoids unsupported claims`, () => {
      for (const re of BANNED) expect(src, `${href} ${re}`).not.toMatch(re);
    });

    it(`${href} uses the shared trial disclosure`, () => {
      expect(src).toMatch(/TRIAL_FAQ\b/);
    });

    it(`${href} keeps rescheduling (owner confirmed the Voice Agent moves existing bookings)`, () => {
      // Only pages that cover booking in depth need to say it.
      if (href !== '/ai-answering-service') expect(src).toMatch(/resched/i);
    });

    it(`${href} labels voice-only steps`, () => {
      // Urgent routing and call summaries are voice-only in PLANS, so they can't be "All plans".
      expect(src).not.toMatch(/plan: 'All plans',\s+title: '(Route|Summarize|Book or route)/);
    });

    it(`${href} qualifies transfers to the confirmed setup`, () => {
      if (/transfer/i.test(src)) expect(src).toMatch(/TRANSFER_NOTE/);
    });

    it(`${href} has its own social image and Twitter tags`, () => {
      expect(fs.existsSync(path.join(root, 'app/(site)', href, 'opengraph-image.tsx'))).toBe(true);
      expect(src).toMatch(/twitter:\s*\{/);
    });
  }
});

/* The roofer paid-traffic page (app/(landing)/roofers) makes the same product
   claims as the keyword pages, so it gets the same guard. */
describe('roofer landing page copy', () => {
  const src = fs.readFileSync(path.join(root, 'app/(landing)/roofers/page.tsx'), 'utf8');

  it('avoids unsupported claims', () => {
    for (const re of BANNED) expect(src, `/roofers ${re}`).not.toMatch(re);
  });

  it('uses the shared trial disclosure and transfer note', () => {
    expect(src).toMatch(/TRIAL_FAQ\b/);
    if (/transfer/i.test(src)) expect(src).toMatch(/TRANSFER_NOTE/);
  });

  it('labels voice-only steps', () => {
    expect(src).not.toMatch(/plan: 'All plans',\s+title: '(Route|Summarize|Book or route)/);
  });

  it('stays out of search', () => {
    expect(src).toMatch(/index: false/);
  });
});
