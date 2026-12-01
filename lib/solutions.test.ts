import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { SOLUTIONS } from './solutions';
import sitemap from '../app/sitemap';

const root = path.resolve(__dirname, '..');

describe('SOLUTIONS', () => {
  it('every solution has a route', () => {
    for (const s of SOLUTIONS) {
      expect(fs.existsSync(path.join(root, 'app/(site)', s.href, 'page.tsx')), s.href).toBe(true);
    }
  });

  it('titles, descriptions and hrefs are unique', () => {
    for (const key of ['href', 'title', 'description', 'label'] as const) {
      expect(new Set(SOLUTIONS.map((s) => s[key])).size).toBe(SOLUTIONS.length);
    }
  });

  it('descriptions fit search results', () => {
    for (const s of SOLUTIONS) {
      expect(s.description.length, s.href).toBeGreaterThanOrEqual(120);
      expect(s.description.length, s.href).toBeLessThanOrEqual(160);
      expect(s.title.length, s.href).toBeLessThanOrEqual(60);
    }
  });

  it('sitemap lists every solution', () => {
    const urls = sitemap().map((e) => e.url);
    for (const s of SOLUTIONS) expect(urls).toContain(`https://smbautomation.io${s.href}`);
  });
});
