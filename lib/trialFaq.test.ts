import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/* The owner's trial terms (2026-11-30): no credit card to start; a payment method
   is collected before billing begins at the 30-day mark. */
const src = fs.readFileSync(path.resolve(__dirname, '../components/sections/Sections.tsx'), 'utf8');
const blogCta = fs.readFileSync(path.resolve(__dirname, '../components/BlogCta.tsx'), 'utf8');

describe('trial disclosure', () => {
  it('says no credit card is required and when payment is collected', () => {
    const faq = src.slice(src.indexOf('export const TRIAL_FAQ'), src.indexOf('export const TRANSFER_NOTE'));
    expect(faq).toContain('No credit card required');
    expect(faq).toMatch(/payment method before/i);
    expect(faq).not.toMatch(/during onboarding/);
  });

  it('the terms page matches', () => {
    const terms = fs.readFileSync(path.resolve(__dirname, '../app/(site)/terms/page.tsx'), 'utf8');
    expect(terms).toContain('No credit card is required to start');
    expect(terms).not.toMatch(/payment card during onboarding/);
  });

  it('blog CTA fine print matches', () => {
    expect(blogCta).toContain('No credit card required');
    expect(blogCta).not.toMatch(/during onboarding/);
  });
});
