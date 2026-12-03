/* Keyword landing pages. Feeds the footer Solutions column, the sitemap, and each
   page's own metadata, so titles and descriptions stay unique in one place. */

export type Solution = { href: string; label: string; title: string; description: string };

export const SOLUTIONS: Solution[] = [
  {
    href: '/after-hours-answering-service',
    label: 'After-Hours Answering',
    title: 'AI After-Hours Answering Service | SMB Automation',
    description:
      'An AI after-hours answering service for nights, weekends, and holidays. Books jobs on your calendar and sends emergencies to on-call. Your staff keeps the day.',
  },
  {
    href: '/ai-receptionist-for-small-business',
    label: 'AI Receptionist',
    title: 'AI Receptionist for Small Business | SMB Automation',
    description:
      'An AI receptionist for small business: a Voice Agent for after-hours calls and a Chat Agent that books website leads 24/7. Your team keeps the day. Free trial.',
  },
  {
    href: '/ai-answering-service',
    label: 'AI Answering Service',
    title: 'AI Answering Service for Small Business | SMB Automation',
    description:
      'An AI answering service on a flat monthly plan instead of per-minute billing. Answers your calls after hours and books jobs. No credit card required to start.',
  },
  {
    href: '/ai-phone-answering',
    label: 'AI Phone Answering',
    title: 'AI Phone Answering on Your Business Number | SMB Automation',
    description:
      'AI phone answering for after-hours calls on your existing business number. Books appointments and sends urgent calls to your team. Most go live in 48 hours.',
  },
];
