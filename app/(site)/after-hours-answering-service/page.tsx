import type { Metadata } from 'next';
import ScenarioTabs, { type Scenario } from '@/components/industry/ScenarioTabs';
import CallCard from '@/components/sections/CallCard';
import {
  Agents,
  Closing,
  Compare,
  Examples,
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

const PAGE = SOLUTIONS[0];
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
  { from: 'customer', text: 'Water is coming through the ceiling from the upstairs bathroom.' },
  { from: 'agent', text: 'I’m sorry, let’s get help moving. Can you shut off the water valve near the toilet?' },
  { from: 'customer', text: 'Done. It’s 418 Birch Street.' },
  { from: 'agent', text: 'Thank you. I’ll send your request to the on-call plumber within a few minutes.' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'voicemail',
    title: 'After-hours voicemail loses the job',
    body: 'Callers who reach voicemail at night often hang up and call the next business that answers.',
  },
  {
    icon: 'clock',
    title: 'Emergencies wait until morning',
    body: 'A real emergency left on voicemail at 11 p.m. may not get heard until the office opens.',
  },
  {
    icon: 'user',
    title: 'Answering it yourself burns you out',
    body: 'Forwarding the business line to your cell means every call, urgent or not, reaches you at dinner or at 3 a.m.',
  },
];

const STEPS: Step[] = [
  {
    icon: 'phone',
    plan: 'All plans',
    title: 'Answer after hours',
    body: 'Choose after-hours phone answering or 24/7 website chat with Answer ($397/month). Front Desk ($797/month) includes both.',
  },
  {
    icon: 'bell',
    plan: 'Voice Agent',
    title: 'Route what’s urgent',
    body: 'Sends true emergencies to your on-call person under the rules you set, with the caller’s details.',
  },
  {
    icon: 'calendar',
    plan: 'All plans',
    title: 'Book the rest',
    body: 'Books routine requests into your next open slot, so the morning starts with a full calendar.',
  },
  {
    icon: 'text',
    plan: 'Voice Agent',
    title: 'Summarize',
    body: 'Texts you a short summary after every call, so you know what came in overnight.',
  },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'overnight-emergency',
    tab: 'Overnight emergency',
    channel: 'Voice Agent',
    time: '1:12 a.m.',
    place: 'Northside Plumbing',
    lines: [
      { from: 'customer', text: 'Water is coming through the ceiling from the upstairs bathroom.' },
      { from: 'agent', text: 'I’m sorry, let’s get help moving. Can you shut off the water valve near the toilet?' },
      { from: 'customer', text: 'Done. It’s 418 Birch Street.' },
      { from: 'agent', text: 'Thank you. I’ll send your request to the on-call plumber within a few minutes, with your address and what you’re seeing.' },
    ],
    outcome: {
      icon: 'bell',
      tone: 'urgent',
      label: 'Urgent: routed to on-call',
      title: 'Active leak through ceiling · 418 Birch St',
      text: 'The on-call plumber gets the address, the problem, and the callback number by call and text.',
    },
  },
  {
    id: 'weekend-booking',
    tab: 'Weekend booking',
    channel: 'Chat Agent',
    time: 'Saturday, 4:30 p.m.',
    place: 'Website chat · Lakeside Family Dental',
    lines: [
      { from: 'customer', text: 'Do you have anything next week for a cleaning? New patient.' },
      { from: 'agent', text: 'Welcome! I have Tuesday at 8:00 a.m. or Thursday at 3:30 p.m. Which works better?' },
      { from: 'customer', text: 'Thursday at 3:30.' },
      { from: 'agent', text: 'Great. Can I get your name, phone number, and email to confirm the appointment?' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Appointment booked',
      title: 'Thursday 3:30 p.m. · New patient cleaning',
      text: 'Booked on Saturday afternoon, while the office was closed for the weekend.',
    },
  },
  {
    id: 'holiday-question',
    tab: 'Holiday question',
    channel: 'Voice Agent',
    time: 'Thanksgiving, 10:05 a.m.',
    place: 'Main line, office closed',
    lines: [
      { from: 'customer', text: 'Are you open Friday? My dog needs his vaccines before we board him.' },
      { from: 'agent', text: 'We’re closed today and open Friday from 8 to noon. I can book a vaccine visit Friday at 9:00 a.m. Does that work?' },
      { from: 'customer', text: 'Perfect, thanks.' },
      { from: 'agent', text: 'You’re set for Friday at 9:00 a.m. See you then.' },
    ],
    outcome: {
      icon: 'check',
      tone: 'info',
      label: 'Answered and booked',
      title: 'Holiday hours · Friday 9:00 a.m. vaccine visit',
      text: 'Holiday hours come from the schedule you give us, so callers get the right answer on the day.',
    },
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Answers your business line after you close, every night of the year.',
    points: [
      'Answers nights, weekends and holidays in your business name',
      'Routes emergencies to your on-call person',
      'Books routine calls on your calendar',
      'Texts you a summary after every call',
      'Works with your existing business number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'Answers the people browsing your website at night, when they have time to look.',
    points: [
      'Answers hours, pricing, and service area questions',
      'Asks for the details your team needs',
      'Offers open times and books one',
      'Adds the booking to your calendar',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Answers nights, weekends, and holidays', voicemail: false, hire: true, us: true },
  { row: 'Sends emergencies to your on-call person', voicemail: false, hire: true, us: true },
  { row: 'Books the job on your calendar', voicemail: false, hire: 'Varies', us: true },
  { row: 'Answers website chats too', voicemail: false, hire: 'Varies', us: 'Chat Agent' },
  { row: 'How you pay', voicemail: 'Free', hire: 'Often per minute or per call', us: 'Flat monthly, from $397' },
];

const FAQS: Faq[] = [
  {
    q: 'What is an after-hours answering service?',
    a: 'It answers your business calls when your office is closed: nights, weekends, and holidays. It takes the caller’s details, books what it can, and sends true emergencies to whoever is on call. The Front Desk Assistant does this with a Voice Agent for calls and a Chat Agent for your website.',
  },
  {
    q: 'Can it answer only after hours and leave daytime calls to us?',
    a: 'Yes, and that’s how we set it up. During business hours, calls ring your team the way they do now. After you close, the Voice Agent answers. We set your hours with you during setup.',
  },
  {
    q: 'Who decides what counts as an emergency?',
    a: 'You do. Before launch we set your rules together: what goes to your on-call person right away, what gets booked for the next opening, and what waits for the office. You approve them before anything goes live.',
  },
  {
    q: 'How is this different from a traditional answering service?',
    a: 'Many traditional services bill per minute or per call and take messages for you to return. The Front Desk Assistant is a flat monthly plan, answers from the policies you give it, and books appointments on your calendar instead of only taking a message.',
  },
  {
    q: 'Do callers have to call a different number?',
    a: 'No. The Voice Agent works with your existing business number, so customers keep calling the number they already know.',
  },
  TRIAL_FAQ,
];

export default function AfterHoursAnsweringServicePage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title="After-hours answering service"
        accent="that books the job."
        lede="Your team answers during business hours. After you close, the Voice Agent answers on nights, weekends, and holidays, and the Chat Agent books website visitors around the clock (both on the Front Desk plan, either one on Answer). Urgent calls reach your on-call person. Everything else lands on your calendar for the morning."
        points={['No setup fee', 'Keep your business number', 'Month to month']}
        location="ah_hero"
        visual={
          <>
            <CallCard
              channel="Voice Agent"
              name="Northside Plumbing"
              meta="Voice Agent · 1:12 a.m."
              lines={HERO_CALL}
              customerLabel="Caller"
              label="Example after-hours emergency call"
              caption="The Voice Agent helps the caller shut off the water, collects the address, and alerts the on-call plumber."
            />
            <FloatCard position="top" tone="red" icon="bell" label="Urgent · routed to on-call" text="Ceiling leak · 418 Birch St" />
            <FloatCard position="bottom" tone="green" icon="calendar" label="Booked overnight" text="3 appointments for tomorrow" />
          </>
        }
      />

      <WorksWith />

      <Problem title="Your office closes at five. Your phone doesn’t stop ringing." problems={PROBLEMS} />

      <Guide kicker="After-hours guide" title="What a good after-hours answering service does">
        <p>
          An after-hours answering service picks up your business line when the office is closed. The
          basic version takes a message. A good one does three more things: it tells emergencies apart
          from routine calls, it books the routine ones, and it tells you what happened before you’re
          back at your desk.
        </p>

        <h3>Why after-hours calls matter</h3>
        <p>
          The calls that come in after five are often the most valuable ones you get. A burst pipe, a
          broken furnace, a toothache, or a sick pet can’t wait for business hours. People calling at
          night usually have a problem now, and they call until someone picks up. If your line goes to
          voicemail, the next business on the list gets the job.
        </p>
        <p>
          Routine calls matter too. Evenings and weekends are when many customers finally have time to
          book an appointment or ask a question. An answering service that handles those calls turns
          quiet hours into a full calendar for the next day.
        </p>

        <h3>AI or a per-minute call center?</h3>
        <p>
          Traditional after-hours answering services use live operators, and many bill per minute or per
          call. That works, but the bill grows with every call, and operators often take a message for
          you to return in the morning.
        </p>
        <p>
          An AI answering service like the Front Desk Assistant answers from the policies you give it.
          It books appointments on your calendar instead of only taking a message, and it costs the same every month no matter how busy the night gets. On the
          Front Desk plan it also covers your website: the Chat Agent answers visitors who would
          rather type than call.
        </p>

        <h3>Decide what counts as urgent</h3>
        <p>Before launch, we set your call rules together. Most businesses sort calls three ways:</p>
        <ul>
          <li>
            <strong>Send to on-call now:</strong> safety issues and problems that get worse by the hour,
            like active leaks, no heat in winter, or a patient in pain.
          </li>
          <li>
            <strong>Book the next opening:</strong> estimates, routine service, new customers, and
            reschedules.
          </li>
          <li>
            <strong>Leave for the office:</strong> billing questions, vendor calls, and anything you’d
            rather handle yourself.
          </li>
        </ul>
        <p>
          For urgent calls, the Voice Agent collects the address, the problem, and a callback number,
          then sends the request to your on-call person within a few minutes. You approve every rule
          before anything goes live.
        </p>

        <h3>Weekends and holidays</h3>
        <p>
          Holidays are when after-hours coverage is easiest to forget and most likely to be needed.
          Give us your holiday schedule once, and the Voice Agent and Chat Agent tell callers the right
          hours on the day, book them into your first opening after the holiday, and still route true
          emergencies to on-call. Long weekends stop turning into a Tuesday morning full of voicemails
          you can’t return fast enough.
        </p>

        <h3>Questions to ask any after-hours service</h3>
        <ul>
          <li>Does it answer in my business name, or as a generic call center?</li>
          <li>Can it book appointments on my calendar, or does it only take messages?</li>
          <li>Who decides what is urgent, and how fast does on-call hear about it?</li>
          <li>Will I get a summary of every call, or do I have to log in to find out?</li>
          <li>Is the price flat, or does it grow with every minute and every call?</li>
          <li>Can it answer my website chat as well as my phone?</li>
        </ul>

        <h3>What setup looks like</h3>
        <ol>
          <li>Book an onboarding call and tell us your hours, services, prices, and on-call rules.</li>
          <li>We build your agents and send you sample conversations to approve.</li>
          <li>
            You forward your business line after hours. Your number doesn’t change.
          </li>
        </ol>
        <p>
          Most clients go live within 48 hours. After every call, the Voice Agent texts you a summary, so the morning
          starts with a clear list instead of a stack of voicemails.
        </p>
      </Guide>

      <HowItWorks
        title="From the 1 a.m. call to a full calendar."
        text="Every plan answers and books. With the Voice Agent, urgent calls are routed to on-call and you get a text summary after every call. Front Desk includes both agents, plus reminders, missed-call text-back, and review requests."
        steps={STEPS}
      />

      <Examples
        title="Three calls that come in after you close."
        text="Everyday after-hours situations. Pick one to see how the Voice Agent and Chat Agent handle it, and where each one ends up."
      >
        <ScenarioTabs scenarios={SCENARIOS} customerLabel="Caller" />
      </Examples>

      <Agents tinted title="One Front Desk Assistant. Two agents on duty all night." agents={AGENTS} />

      <Pricing locationPrefix="ah_" />

      <Compare
        title="After-hours coverage without the per-minute bill."
        rows={COMPARE}
        hireLabel="Per-minute answering service"
      />

      <Team location="ah_team" />

      <FaqSection title="Questions about after-hours answering." faqs={FAQS} />

      <Closing
        location="ah_closing"
        title="Try it on your after-hours calls for 30 days."
        text={`Most clients go live within 48 hours. You approve the call rules before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
