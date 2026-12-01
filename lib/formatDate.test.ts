import { describe, expect, it } from 'vitest';
import { formatPostDate } from './formatDate';

describe('formatPostDate', () => {
  it('keeps the calendar day regardless of time zone', () => {
    expect(formatPostDate('2026-11-01')).toBe('November 1, 2026');
  });
});
