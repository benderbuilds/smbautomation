/** Formats a post's YYYY-MM-DD date as "November 30, 2026". UTC, so the day never
    shifts with the build machine's time zone. */
export function formatPostDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
