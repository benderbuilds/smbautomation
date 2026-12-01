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
];

describe('keyword landing page copy', () => {
  for (const { href, src } of pages) {
    it(`${href} avoids unsupported claims`, () => {
      for (const re of BANNED) expect(src, `${href} ${re}`).not.toMatch(re);
    });

    it(`${href} has its own social image and Twitter tags`, () => {
      expect(fs.existsSync(path.join(root, 'app/(site)', href, 'opengraph-image.tsx'))).toBe(true);
      expect(src).toMatch(/twitter:\s*\{/);
    });
  }
});
