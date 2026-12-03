import type { Metadata } from 'next';
import CallCard from '@/components/sections/CallCard';
import {
  Agents,
  Closing,
  Compare,
  FaqSection,
  FloatCard,
  Guide,
  Hero,
  HowItWorks,
  JsonLd,
  Pricing,
  Problem,
  Team,
  WorksWith,
  faqSchema,
  TRIAL_FAQ,
  type Agent,
  type Card,
  type CompareRow,
  type Faq,
  type Step,
} from '@/components/sections/Sections';
import { TRIAL_START_COPY } from '@/lib/booking';
import { SOLUTIONS } from '@/lib/solutions';

const PAGE = SOLUTIONS[2];
const URL = `https://smbautomation.io${PAGE.href}`;

export const metadata: Metadata = {
  title: { absolute: PAGE.title },
  description: PAGE.description,
  alternates: { canonical: URL },
  openGraph: {
    title: PAGE.title,
    description: PAGE.description,
    url: URL,
    siteName: 'SMB Automation',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: PAGE.title,
    description: PAGE.description,
  },
};

/* ---------- Content ---------- */

const HERO_CALL = [
  { from: 'customer', text: 'How much do you charge to clean out gutters on a two-story house?' },
  { from: 'agent', text: 'Two-story homes start at $225. Gutter guards are extra. Would you like to book a visit?' },
  { from: 'customer', text: 'Sure, sometime next week.' },
  { from: 'agent', text: 'I have Tuesday at 10:00 a.m. or Wednesday at 2:00 p.m. Which works better?' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'clock',
    title: 'Per-minute bills punish busy months',
    body: 'When billing is by the minute or the call, your answering bill goes up exactly when business is good.',
  },
  {
    icon: 'voicemail',
    title: 'A message is not a booking',
    body: 'A service that only takes messages leaves you calling everyone back, and some of them have already booked elsewhere.',
  },
  {
    icon: 'user',
    title: 'Generic answers cost you jobs',
    body: 'Callers want your prices, your hours, and your availability, not “someone will get back to you.”',
  },
];

const STEPS: Step[] = [
  {
    icon: 'phone',
    plan: 'All plans',
    title: 'Answer',
    body: 'Answers your calls after hours and your website chats 24/7, in your business name, for one flat monthly price.',
  },
  {
    icon: 'calendar',
    plan: 'All plans',
    title: 'Answer questions and book',
    body: 'Shares the prices and policies you give it, then books the appointment on your calendar.',
  },
  {
    icon: 'text',
    plan: 'Front Desk',
    title: 'Text back missed calls',
    body: 'Texts callers back when a call is missed, so the conversation keeps going.',
  },
  {
    icon: 'star',
    plan: 'Front Desk',
    title: 'Ask for a review',
    body: 'Invites customers to leave an honest Google review after the job.',
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Answers your phone line with your prices, your hours, and your calendar.',
    points: [
      'Answers after hours in your business name',
      'Books appointments on your calendar',
      'Routes urgent calls to you',
      'Texts you a summary after every call',
      'Works with your existing business number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'Answers your website visitors with the same information, at no extra cost per chat.',
    points: [
      'Answers pricing and service questions',
      'Collects the details your team needs',
      'Offers open times and books one',
      'Adds the booking to your calendar',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Price stays the same in a busy month', voicemail: true, hire: false, us: true },
  { row: 'Answers after hours in your business name', voicemail: false, hire: true, us: true },
  { row: 'Books the job on your calendar', voicemail: false, hire: 'Varies', us: true },
  { row: 'Answers website chats too', voicemail: false, hire: 'Varies', us: 'Chat Agent' },
  { row: 'How you pay', voicemail: 'Free', hire: 'Often per minute or per call', us: 'Flat monthly, from $397' },
];

const FAQS: Faq[] = [
  {
    q: 'Will customers still reach a real person during business hours?',
    a: 'Yes. During your business hours, calls ring your team the way they do now. The Voice Agent answers after you close, on weekends and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'How much does an AI answering service cost?',
    a: 'The Front Desk Assistant starts at $397 a month for the Answer plan (the Voice Agent or the Chat Agent) and $797 a month for Front Desk, which includes both agents, plus reminders, missed-call text-back, and review requests. Both are flat monthly prices with no setup fee.',
  },
  {
    q: 'Is there a per-minute or per-call charge?',
    a: 'No. You pay one monthly price for your plan, whether you get a quiet week or a busy one.',
  },
  {
    q: 'Is an AI answering service a good fit for a small business?',
    a: 'It’s a good fit if you miss calls while you work, get calls after hours, or answer the same questions every day. It’s less useful if you get very few calls and are always at your desk to answer them.',
  },
  {
    q: 'What happens to calls it can’t handle?',
    a: 'It sends urgent calls to you under the rules you set, and for anything outside your policies, it takes the details and passes them to your team instead of guessing.',
  },
  {
    q: 'Is there a contract?',
    a: 'No long-term contract. Plans are billed month to month after the free trial.',
  },
  TRIAL_FAQ,
];

export default function AiAnsweringServicePage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title="An AI answering service"
        accent="with one flat monthly price."
        lede="The Voice Agent answers your calls after hours and the Chat Agent captures website leads 24/7 (both on the Front Desk plan, either one on Answer). It quotes your prices and books the job on your calendar, while your team keeps business hours. No per-minute billing, no setup fee, and no long-term contract."
        points={['From $397 a month', 'No setup fee', 'Month to month']}
        location="as_hero"
        visual={
          <>
            <CallCard
              channel="Voice Agent"
              name="Clearview Gutters"
              meta="Voice Agent · 6:45 p.m."
              lines={HERO_CALL}
              customerLabel="Caller"
              label="Example AI answering service call"
              caption="The Voice Agent quotes the business’s gutter cleaning price and offers two appointment times."
            />
            <FloatCard position="top" tone="blue" icon="check" label="Flat monthly price" text="No per-minute charges" />
            <FloatCard position="bottom" tone="green" icon="calendar" label="Estimate booked" text="Tue 10:00 a.m. · Gutter cleaning" />
          </>
        }
      />

      <WorksWith />

      <Problem title="Paying by the minute to take messages is the expensive way to answer the phone." problems={PROBLEMS} />

      <Guide kicker="Buyer’s guide" title="How to choose an AI answering service for a small business">
        <p>
          An AI answering service picks up your business calls, answers questions from the information
          you give it, and books appointments, without a person on the line. For a small business, the
          value comes down to two things: what it does with each call, and how you pay for it.
        </p>

        <h3>How answering services are usually priced</h3>
        <p>
          Many answering services bill per minute or per call. That model
          made sense when every call needed a live operator. For a small business, it creates two
          problems. First, the bill is hard to predict: a busy month, a storm, or a marketing push can
          raise it quickly. Second, it can make you hesitate to send more calls to the service, which
          defeats the purpose.
        </p>
        <p>
          A flat monthly price works the other way. The Front Desk Assistant costs the same whether it
          answers a quiet week or your busiest season, so you can send it every after-hours call (and, on
          the Front Desk plan, every website chat) without watching a meter.
        </p>

        <h3>What you get for the price</h3>
        <p>
          A cheap service that only takes messages still leaves the work to you. Each message is a
          callback you have to make, and some of those callers will have booked with someone else by
          then. When comparing, look at what happens after the call is answered:
        </p>
        <ul>
          <li>
            <strong>Answer plan ($397 a month):</strong> the Voice Agent for after-hours calls or the
            Chat Agent for 24/7 website leads, with booking on your calendar. With the Voice Agent, you also get urgent-call routing, text
            summaries after every call, and your existing number.
          </li>
          <li>
            <strong>Front Desk plan ($797 a month):</strong> both agents, plus call transcripts and
            recordings, appointment reminders, missed-call text-back, Google review requests, and a
            monthly results report.
          </li>
          <li>
            <strong>Multi-Location (custom):</strong> separate call flows per location, CRM and API
            integrations, and dedicated tuning.
          </li>
        </ul>

        <h3>Looking for a cheap answering service?</h3>
        <p>
          The lowest sticker price isn’t always the lowest cost. A low per-minute rate can still add up
          to a large bill in a busy month, and a service that only takes messages costs you the time
          to call everyone back, plus the jobs that go elsewhere while you’re catching up.
        </p>
        <p>
          The cheaper option for most small businesses is the one that turns the most calls into
          booked work for a price you can predict. That’s why the Front Desk Assistant has no setup
          fee, no per-minute charges, and no long-term contract: you know the cost before the month
          starts, and you can cancel if it isn’t paying off.
        </p>

        <h3>A checklist for choosing a service</h3>
        <ol>
          <li>
            <strong>Is the price flat?</strong> Ask what a busy month costs, not just a typical one.
          </li>
          <li>
            <strong>Are there setup fees or contracts?</strong> You should be able to try it and leave
            if it isn’t working.
          </li>
          <li>
            <strong>Does it book, or only take messages?</strong> Booking on your calendar is where the
            time savings come from.
          </li>
          <li>
            <strong>Does it know your business?</strong> Callers should hear your prices, hours, and
            service area, not a generic script.
          </li>
          <li>
            <strong>Is your website covered?</strong> A chat agent with the same information turns
            visitors into bookings too.
          </li>
          <li>
            <strong>Can you try it first?</strong> A free trial on your own phone line is the only test
            that really counts.
          </li>
        </ol>

        <h3>Working out whether it pays for itself</h3>
        <p>
          Start with what one new customer is worth to you. Then think about how many calls go to
          voicemail in a typical week, especially after hours and while you’re with customers. If the
          service books even a few of those calls a month, it can cover its own cost. The free
          trial lets you check that against your real calls before you pay anything.
        </p>
        <p>
          Setup is done for you. We learn your services, prices, and rules on an onboarding call, send
          sample conversations for you to approve, and most clients go live within 48 hours.
        </p>
      </Guide>

      <HowItWorks
        title="Everything a good answering service does, for one price."
        text="Every plan answers and books. Front Desk includes both agents, plus reminders, missed-call text-back, and review requests."
        steps={STEPS}
      />

      <Agents tinted title="One Front Desk Assistant. Two agents, one monthly price." agents={AGENTS} />

      <Pricing locationPrefix="as_" />

      <Compare
        title="Answering that doesn’t charge by the minute."
        rows={COMPARE}
        hireLabel="Per-minute answering service"
      />

      <Team location="as_team" />

      <FaqSection title="Questions about price and value." faqs={FAQS} />

      <Closing
        location="as_closing"
        title="Try it for 30 days before you pay anything."
        text={`Most clients go live within 48 hours. You approve sample conversations before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
