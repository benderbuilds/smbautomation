import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import {
  Agents,
  Closing,
  Compare,
  FaqSection,
  FloatCard,
  Hero,
  HowItWorks,
  JsonLd,
  Pricing,
  Problem,
  Team,
  WorksWith,
  faqSchema,
  type Agent,
  type Card,
  type CompareRow,
  type Faq,
  type Step,
} from '@/components/sections/Sections';
import { PHONE_DISPLAY, TRIAL_START_COPY } from '@/lib/booking';
import s from '@/components/Site.module.css';

export const metadata: Metadata = {
  title: { absolute: 'AI Phone Answering and Website Chat for Small Businesses | SMB Automation' },
  description:
    'An after-hours answering service and website chat for small businesses. The Voice Agent answers when you close, the Chat Agent books website leads 24/7, and your team keeps the phones during business hours. Plans from $397/month. 30-day free trial, no credit card required.',
  alternates: { canonical: 'https://smbautomation.io' },
  openGraph: {
    title: 'After-hours calls answered. Website leads booked. | SMB Automation',
    description:
      'An AI Voice Agent for after-hours calls and a Chat Agent that books website leads around the clock. Your team still answers during business hours. 30-day free trial, no setup fee.',
    url: 'https://smbautomation.io',
    siteName: 'SMB Automation',
    type: 'website',
  },
};

/* ---------- Content ---------- */

const CHAT = [
  { from: 'visitor', text: 'We had hail last night. Can someone look at our roof?' },
  { from: 'agent', text: 'Sorry to hear that. We can schedule an inspection. What ZIP code is the property in?' },
  { from: 'visitor', text: '52240. Friday works best.' },
  { from: 'agent', text: 'I have Friday at 10:00 a.m. or 2:30 p.m. Which works for you?' },
  { from: 'visitor', text: 'Let’s do 10. Thank you!' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'voicemail',
    title: 'Voicemail loses the job',
    body: 'A caller who reaches voicemail can try the next shop before you get back to them.',
  },
  {
    icon: 'clock',
    title: 'The callback comes too late',
    body: 'You call back after the job wraps. By then they’ve already booked someone who picked up.',
  },
  {
    icon: 'user',
    title: 'Your team covers 40 hours',
    body: 'Your office answers during business hours. Calls keep coming the other 128 hours a week.',
  },
];

const STEPS: Step[] = [
  { icon: 'phone', plan: 'All plans', title: 'Answer', body: 'Choose after-hours phone answering or 24/7 website chat with Answer ($397/month). Front Desk ($797/month) includes both.' },
  { icon: 'calendar', plan: 'All plans', title: 'Book', body: 'Collects the job details and books an open time on your calendar.' },
  { icon: 'bell', plan: 'Front Desk', title: 'Remind', body: 'Texts customers before their appointment so fewer people forget.' },
  { icon: 'star', plan: 'Front Desk', title: 'Ask for a review', body: 'Invites customers to leave an honest Google review after the job.' },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Your after-hours answering service. Your team takes calls during business hours, and the Voice Agent answers once you close.',
    points: [
      'Answers nights, weekends and holidays in your business name',
      'Books the job on your calendar',
      'Routes urgent calls straight to you',
      'Texts you a summary after every call',
      'Works with your existing number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'Captures leads on your website automatically and books them, day or night.',
    points: [
      'Answers visitor questions instantly, 24/7',
      'Asks for the details your team needs',
      'Offers open times and books one',
      'Adds the booking to your calendar',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Answers calls nights and weekends', voicemail: false, hire: false, us: 'Voice Agent' },
  { row: 'Captures website leads 24/7', voicemail: false, hire: false, us: 'Chat Agent' },
  { row: 'Books the job on your calendar', voicemail: false, hire: true, us: true },
  { row: 'Texts you a summary of each call', voicemail: false, hire: 'Sometimes', us: true },
  { row: 'Monthly cost', voicemail: 'Free', hire: 'Salary, taxes, and benefits', us: 'From $397' },
];

const FAQS: Faq[] = [
  {
    q: 'How does the free trial work?',
    a: `${TRIAL_START_COPY} No credit card required to start. Monthly billing begins after the 30 days unless you cancel.`,
  },
  {
    q: 'Will customers still reach a real person during business hours?',
    a: 'Yes. During your business hours, calls ring your team the way they do now. The Voice Agent answers after you close, on weekends and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'Can I keep my current business phone number?',
    a: 'Yes. The Voice Agent works with your existing business number, so customers keep calling the number they already know.',
  },
  {
    q: 'How fast can we go live?',
    a: 'Most clients go live within 48 hours. Custom setups can take longer. You review and approve sample conversations before anything goes live.',
  },
  {
    q: 'What happens with an urgent call?',
    a: 'The Voice Agent can route urgent calls straight to you, and it texts you a summary after every call so nothing slips through.',
  },
  {
    q: 'Is there a contract or setup fee?',
    a: 'No setup fee and no long-term contract. Plans are billed month to month after the free trial.',
  },
  {
    q: 'Can I try the Front Desk Assistant before I sign up?',
    a: `Yes. The chat bubble in the corner of this page is our own Chat Agent, and calling ${PHONE_DISPLAY} reaches our Voice Agent. Ask either one anything, or book a demo for a full walkthrough.`,
  },
];

const offerSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Front Desk Assistant',
  serviceType: 'AI phone answering and website chat',
  provider: { '@type': 'Organization', name: 'SMB Automation', url: 'https://smbautomation.io' },
  areaServed: { '@type': 'Country', name: 'United States' },
  offers: [
    { '@type': 'Offer', name: 'Answer', price: '397', priceCurrency: 'USD', description: 'Voice Agent or Chat Agent, billed monthly' },
    { '@type': 'Offer', name: 'Front Desk', price: '797', priceCurrency: 'USD', description: 'Voice and Chat Agent, billed monthly' },
  ],
};

const orgSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'SMB Automation',
  url: 'https://smbautomation.io',
  description: 'AI phone answering and website chat for small businesses. The Voice Agent answers after-hours calls and the Chat Agent books website leads 24/7.',
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={offerSchema} />
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title="After-hours calls answered."
        accent="Website leads booked."
        lede="Your team answers during business hours. After you close, the Voice Agent answers in your business name and books the job. The Chat Agent captures and books website visitors around the clock."
        points={['No setup fee', 'Keep your business number', 'Month to month']}
        location="home_hero"
        visual={
          <>
            <figure className={s.chat} aria-label="Example website chat for a roofing company">
              <div className={s.chatTop}>
                <span className={s.chatAvatar} aria-hidden="true">
                  <Icon name="chat" size={18} />
                </span>
                <span className={s.chatWho}>
                  <span className={s.chatName}>Hawkeye Roofing</span>
                  <span className={s.chatStatus}>
                    <span className={s.liveDot} aria-hidden="true" />
                    Chat Agent · online
                  </span>
                </span>
                <span className={s.chatTag}>Example</span>
              </div>
              <ol className={s.chatBody}>
                {CHAT.map((msg) => (
                  <li key={msg.text} className={msg.from === 'visitor' ? s.visitor : s.agent}>
                    <span className="sr-only">{msg.from === 'visitor' ? 'Visitor: ' : 'Chat Agent: '}</span>
                    {msg.text}
                  </li>
                ))}
              </ol>
              <figcaption className="sr-only">
                The Chat Agent books a roof inspection for Friday at 10:00 a.m. and adds it to the
                team’s calendar.
              </figcaption>
            </figure>
            <FloatCard position="top" tone="blue" icon="phone" label="Call answered · 9:42 p.m." text="Urgent leak, routed to owner" />
            <FloatCard position="bottom" tone="green" icon="calendar" label="Booked on your calendar" text="Roof inspection · Fri 10:00 a.m." />
          </>
        }
      />

      <WorksWith />

      <Problem title="Your team covers business hours. Who answers the other 128?" hireLabel="Your team" problems={PROBLEMS} />

      <HowItWorks
        anchors
        title="From the first ring to the five-star review."
        text="Every plan answers and books while you’re closed. Front Desk adds the follow-up that brings customers back."
        steps={STEPS}
      />

      <Agents title="Chat on your website. Voice after hours." agents={AGENTS} />

      <Pricing anchors />

      <Compare title="Covers the hours your team can’t." rows={COMPARE} />

      <Team location="home_team" />

      <FaqSection anchors title="Questions owners ask first." faqs={FAQS} />

      <Closing
        anchors
        location="home_closing"
        title="Try the Front Desk Assistant free for 30 days."
        text={`Most clients go live within 48 hours. You approve the sample conversations before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
