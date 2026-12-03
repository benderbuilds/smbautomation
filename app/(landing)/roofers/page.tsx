import type { Metadata } from 'next';
import Link from 'next/link';
import BookingLink from '@/components/BookingLink';
import Icon from '@/components/Icon';
import { Logo } from '@/components/Nav';
import ScenarioTabs, { type Scenario } from '@/components/industry/ScenarioTabs';
import {
  Agents,
  Closing,
  Compare,
  Examples,
  FaqSection,
  FloatCard,
  Hero,
  HowItWorks,
  Pricing,
  Problem,
  Team,
  TRANSFER_NOTE,
  TRIAL_FAQ,
  type Agent,
  type Card,
  type CompareRow,
  type Faq,
  type Step,
} from '@/components/sections/Sections';
import { HELLO_EMAIL, PHONE_DISPLAY, PHONE_TEL, TRIAL_START_COPY } from '@/lib/booking';
import nav from '@/components/Nav.module.css';
import ind from '@/components/industry/Industry.module.css';
import s from './roofers.module.css';

/* Paid-traffic page for the roofer Meta campaign. Same sections as the industry
   pages, but no site nav (the landing layout drops it), so the only ways forward
   are the trial, the demo, and the Voice Agent demo line. */

const URL = 'https://smbautomation.io/roofers';

export const metadata: Metadata = {
  title: { absolute: 'AI Receptionist for Roofers | SMB Automation' },
  description:
    'An after-hours answering service for roofers. The Voice Agent answers after you close and books the inspection. Your office keeps the day. Voice Agent from $397/mo.',
  alternates: { canonical: URL },
  // Paid-traffic page: keep it out of search so it doesn't compete with the main site.
  robots: { index: false, follow: false },
  openGraph: {
    title: 'After-hours answering for roofers that books the inspection',
    description:
      'Your office answers during the day. After you close, the Voice Agent answers in your company name and books the inspection. One flat monthly price.',
    url: URL,
    siteName: 'SMB Automation',
    type: 'website',
    images: [{ url: '/assets/roofers/roofer-sunset.jpg', width: 1408, height: 1760 }],
  },
};

/* ---------- Content ---------- */

const HERO_CALL = [
  { from: 'customer', text: 'The hail last night took some shingles off, and now there’s a water stain on the ceiling.' },
  { from: 'agent', text: 'I’m sorry to hear that. Let’s get someone out to look at it. What’s the property address?' },
  { from: 'customer', text: '1820 Maple Ridge Drive.' },
  { from: 'agent', text: 'Thank you. I have Thursday at 9:00 a.m. or 2:00 p.m. for an inspection. Which works better?' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'voicemail',
    title: 'Homeowners don’t leave voicemails',
    body: 'After a storm, a homeowner calls down the list until someone answers. Voicemail sends them to the next roofer.',
  },
  {
    icon: 'phone',
    title: 'Storms don’t keep office hours',
    body: 'Hail hits at 8 p.m. and homeowners start calling that night. By the time your office opens, they’ve booked someone else.',
  },
  {
    icon: 'calendar',
    title: 'Website leads wait until morning',
    body: 'Homeowners fill out your site at night after they spot the damage. A form that sits until 8 a.m. is a lead someone else calls first.',
  },
];

const STEPS: Step[] = [
  {
    icon: 'phone',
    plan: 'All plans',
    title: 'Answer',
    body: 'Your office takes calls during business hours. After you close, the Voice Agent answers. The Chat Agent answers website visitors any time.',
  },
  {
    icon: 'calendar',
    plan: 'All plans',
    title: 'Book the inspection',
    body: 'Gets the address and the roof problem, then books the inspection on your calendar. With the Voice Agent, active leaks go to your on-call contact.',
  },
  {
    icon: 'bell',
    plan: 'Front Desk',
    title: 'Remind',
    body: 'Texts the homeowner before the inspection so they’re home when you pull up.',
  },
  {
    icon: 'star',
    plan: 'Front Desk',
    title: 'Ask for a review',
    body: 'Invites the homeowner to leave a Google review after the job is done.',
  },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'hail',
    tab: 'Storm damage',
    channel: 'Voice Agent',
    time: '7:48 p.m.',
    place: 'Business line',
    lines: [
      { from: 'customer', text: 'We had hail last night. I can see shingles in the yard and there’s a stain on the ceiling.' },
      { from: 'agent', text: 'I’m sorry to hear that. Let’s get an inspection scheduled. What’s the property address?' },
      { from: 'customer', text: '1820 Maple Ridge Drive. Is anything open this week?' },
      { from: 'agent', text: 'Yes. I have Thursday at 9:00 a.m. or 2:00 p.m. Which works better for you?' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Inspection booked',
      title: 'Thursday 9:00 a.m. · 1820 Maple Ridge Dr',
      text: 'The inspection lands on your calendar with the address, the damage, and a callback number.',
    },
  },
  {
    id: 'leak',
    tab: 'Active leak',
    channel: 'Voice Agent',
    time: '10:20 p.m.',
    place: 'Business line',
    lines: [
      { from: 'customer', text: 'Water is dripping through our bedroom ceiling right now.' },
      { from: 'agent', text: 'I’m sorry, let’s get this handled. What’s the address, and what’s the best number to reach you?' },
      { from: 'customer', text: '415 Elm Court. This number is fine.' },
      { from: 'agent', text: 'Thank you. If you can, put a bucket under the drip and move anything valuable out of the way. I’ll send this to our on-call roofer within a few minutes.' },
    ],
    outcome: {
      icon: 'bell',
      tone: 'urgent',
      label: 'Urgent: routed to on-call',
      title: 'Active leak · 415 Elm Ct',
      text: 'Your on-call contact gets the address, the issue, and the callback number by call and text.',
    },
  },
  {
    id: 'insurance',
    tab: 'Insurance question',
    channel: 'Chat Agent',
    time: '9:05 p.m.',
    place: 'Website chat',
    lines: [
      { from: 'customer', text: 'Do you work with insurance claims? My adjuster is coming next week.' },
      { from: 'agent', text: 'Yes. We inspect the roof, document the damage, and can meet your adjuster on site. Would you like to book an inspection before then?' },
      { from: 'customer', text: 'Yes, Monday afternoon if you can.' },
      { from: 'agent', text: 'Monday at 3:00 p.m. is open. Can I get your name, address, and phone number?' },
    ],
    outcome: {
      icon: 'check',
      tone: 'info',
      label: 'Answered from your policies',
      title: 'Insurance claim question · inspection booked',
      text: 'Answered from the details you give us during setup, then booked. It doesn’t give coverage advice.',
    },
  },
  {
    id: 'reschedule',
    tab: 'Reschedule',
    channel: 'Voice Agent',
    time: '6:40 a.m.',
    place: 'Business line',
    lines: [
      { from: 'customer', text: 'I have an inspection Thursday morning, but something came up. Can we move it?' },
      { from: 'agent', text: 'Sure. What’s the name and address on the appointment?' },
      { from: 'customer', text: 'Dana Ruiz, 1820 Maple Ridge Drive.' },
      { from: 'agent', text: 'Thanks, Dana. I found it. I can move it to Friday at 10:00 a.m. or Monday at 9:00 a.m.' },
      { from: 'customer', text: 'Friday works.' },
      { from: 'agent', text: 'Done. You’re set for Friday at 10:00 a.m. at the same address.' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Inspection rescheduled',
      title: 'Moved to Friday 10:00 a.m.',
      text: 'The appointment moves on your calendar. Nobody had to stop work to play phone tag.',
    },
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Your after-hours answering service. Your office answers during the day, and the Voice Agent picks up once you close.',
    points: [
      'Answers nights, weekends, and holidays in your company name',
      'Gets the address, roof problem, and callback number',
      'Books inspections, and moves one after verifying the caller',
      'Routes active leaks to your on-call contact',
      'Texts you a summary after every call',
      'Works with your existing business number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'Captures the homeowners on your website automatically and books the inspection, day or night.',
    points: [
      'Answers service area, warranty, and insurance questions from your policies',
      'Books inspections on your calendar',
      'Collects the address and roof problem before you call',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Answers calls after your office closes', voicemail: false, hire: false, us: 'Voice Agent' },
  { row: 'Captures website leads 24/7', voicemail: false, hire: false, us: 'Chat Agent' },
  { row: 'Sends active leaks to your on-call contact', voicemail: false, hire: 'Office hours only', us: 'Voice Agent' },
  { row: 'Books inspections on your calendar', voicemail: false, hire: true, us: true },
  { row: 'Monthly cost', voicemail: 'Free', hire: 'Salary, taxes, and benefits', us: '$397/mo for voice or chat; $797/mo for both' },
];

const FAQS: Faq[] = [
  {
    q: 'What happens when a homeowner calls at 2 a.m. with a leak?',
    a: 'The Voice Agent answers in your company name and gets the address, the problem, and a callback number. Active leaks go to your on-call contact by call and text. Everything else gets an inspection booked or a text summary for the morning.',
  },
  {
    q: 'Will homeowners still reach a person during business hours?',
    a: 'Yes. During business hours, calls ring your office the way they do now. The Voice Agent answers after you close, on weekends, and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'Can it book inspections on my calendar?',
    a: 'Yes. Both agents can book inspections on a connected Google or Outlook calendar, using the hours and service area you set. The Voice Agent can also move an existing inspection after verifying the caller, when rescheduling is turned on for that calendar.',
  },
  {
    q: 'Can it answer questions about insurance claims?',
    a: 'It answers from the policies you give us, such as whether you work with insurance and meet adjusters. It doesn’t give coverage advice. If a homeowner asks something it can’t answer, it takes their details so you can follow up.',
  },
  {
    q: 'Can it transfer a caller to me?',
    a: `Yes, for the calls you choose, like an adjuster or a current customer. ${TRANSFER_NOTE}`,
  },
  {
    q: 'What does it cost?',
    a: 'The Answer plan is $397 a month for the Voice Agent or the Chat Agent. Front Desk is $797 a month for both, plus inspection reminders, missed-call text-back, and review requests. No setup fee, and you pay month to month.',
  },
  {
    q: 'Do homeowners keep calling my current number?',
    a: 'Yes. The Voice Agent works with your existing business number, so nothing changes on your trucks, yard signs, or Google listing.',
  },
  TRIAL_FAQ,
];

export default function RoofersPage() {
  return (
    <div className="site">
      <header className={nav.header}>
        <Logo />
        <div className={nav.right}>
          <a href={PHONE_TEL} className={nav.phone} aria-label={`Call our Voice Agent demo at ${PHONE_DISPLAY}`}>
            <Icon name="phone" size={16} />
            <span className={nav.phoneText}>
              <span className={nav.phoneLabel}>Voice Agent demo</span>
              {PHONE_DISPLAY}
            </span>
          </a>
          <BookingLink flow="trial" location="roofers_header" className={nav.cta}>
            Start free trial
          </BookingLink>
        </div>
      </header>

      <Hero
        title="After-hours calls answered."
        accent="Inspections booked."
        lede="An after-hours answering service for roofing companies. Your office answers during the day. After you close, the Voice Agent answers in your company name, gets the address and roof problem, and books the inspection. Active leaks go straight to your on-call contact."
        points={['Voice Agent from $397/mo', 'Keep your business number', 'No setup fee']}
        location="roofers_hero"
        visual={
          <>
            <figure className={ind.callCard} aria-label="Example storm-damage call">
              <div className={ind.callTop}>
                <span className={ind.callAvatar} aria-hidden="true">
                  <Icon name="phone" size={18} />
                </span>
                <span className={ind.callWho}>
                  <span className={ind.callName}>Your roofing company</span>
                  <span className={ind.callMeta}>Voice Agent · 7:48 p.m.</span>
                </span>
                <span className={ind.callBars} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </span>
              </div>
              <ol className={ind.lines}>
                {HERO_CALL.map((line) => (
                  <li key={line.text} className={line.from === 'agent' ? ind.lineAgent : ind.lineCustomer}>
                    <span className={ind.lineWho}>{line.from === 'agent' ? 'Voice Agent' : 'Homeowner'}</span>
                    <span className={ind.lineText}>{line.text}</span>
                  </li>
                ))}
              </ol>
              <figcaption className="sr-only">
                The Voice Agent takes a storm-damage call after hours and books an inspection.
              </figcaption>
            </figure>
            <FloatCard position="top" tone="blue" icon="phone" label="Answered · 7:48 p.m." text="Hail damage · ceiling stain" />
            <FloatCard position="bottom" tone="green" icon="calendar" label="Inspection booked" text="Thu 9:00 a.m. · 1820 Maple Ridge Dr" />
          </>
        }
      />

      <Problem title="The storm call goes to the roofer who answers." problems={PROBLEMS} hireLabel="Your office" />

      <HowItWorks
        title="From the storm call to the five-star review."
        text="Every plan answers and books inspections. Leak routing and call summaries come with the Voice Agent. Front Desk adds reminders and review requests."
        steps={STEPS}
      />

      <Examples
        title="Four calls you won’t have to climb down for."
        text="Everyday calls to a roofing company. Pick one to see how the Voice Agent and Chat Agent handle it, and where each one ends up."
      >
        <ScenarioTabs scenarios={SCENARIOS} customerLabel="Homeowner" />
      </Examples>

      <Agents tinted title="Chat on your website. Voice after hours." agents={AGENTS} />

      <Pricing locationPrefix="roofers_" />

      <Compare title="Covers the hours your office can’t." rows={COMPARE} hireLabel="Office manager" />

      <Team location="roofers_team" />

      <FaqSection title="Questions roofers ask first." faqs={FAQS} />

      <Closing
        location="roofers_closing"
        title="Get it answering before storm season."
        text={`Most clients go live within 48 hours. ${TRIAL_START_COPY}`}
      />

      <footer className={s.footer}>
        <span>© {new Date().getFullYear()} SMB Automation · Iowa City, IA</span>
        <nav className={s.footerLinks} aria-label="Legal">
          <a href={`mailto:${HELLO_EMAIL}`}>{HELLO_EMAIL}</a>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </footer>
    </div>
  );
}
