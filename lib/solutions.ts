/* Keyword landing pages. Feeds the footer Solutions column, the sitemap, and each
   page's own metadata, so titles and descriptions stay unique in one place. */

export type Solution = { href: string; label: string; title: string; description: string };

export const SOLUTIONS: Solution[] = [
  {
    href: '/after-hours-answering-service',
    label: 'After-Hours Answering',
    title: 'After-Hours Answering Service, 24/7 | SMB Automation',
    description:
      'An after-hours answering service that picks up nights, weekends, and holidays, books jobs on your calendar, and sends emergencies to your on-call team.',
  },
  {
    href: '/ai-receptionist-for-small-business',
    label: 'AI Receptionist',
    title: 'AI Receptionist for Small Business | SMB Automation',
    description:
      'An AI receptionist for small business that answers calls and website chats 24/7, books appointments, and hands off to your team. 30-day free trial.',
  },
  {
    href: '/ai-answering-service',
    label: 'AI Answering Service',
    title: 'AI Answering Service for Small Business | SMB Automation',
    description:
      'An AI answering service for small business on a flat monthly plan instead of per-minute billing. Answers calls 24/7 and books jobs. No credit card required.',
  },
  {
    href: '/ai-phone-answering',
    label: 'AI Phone Answering',
    title: 'AI Phone Answering on Your Business Number | SMB Automation',
    description:
      'AI phone answering on your existing business number. Answers every call, books appointments, and transfers to a person when needed. Most go live in 48 hours.',
  },
];
