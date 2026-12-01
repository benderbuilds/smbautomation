import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/* HighLevel documents live transfer to a human number, but not that the AI gets
   the caller back when that number rings out or hits voicemail (owner, 2026-11-30). */
describe('TRANSFER_NOTE', () => {
  it('promises no automatic fallback after a transfer', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../components/sections/Sections.tsx'), 'utf8');
    const note = src.slice(src.indexOf('export const TRANSFER_NOTE'), src.indexOf(';', src.indexOf('export const TRANSFER_NOTE')));
    expect(note).toMatch(/tested them on your line/);
    expect(note).not.toMatch(/nobody picks up|takes the details|texts them/i);
  });
});
