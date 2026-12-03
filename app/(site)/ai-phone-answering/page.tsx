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
  TRANSFER_NOTE,
  type Agent,
  type Card,
  type CompareRow,
  type Faq,
  type Step,
} from '@/components/sections/Sections';
import { PHONE_DISPLAY, TRIAL_START_COPY } from '@/lib/booking';
import { SOLUTIONS } from '@/lib/solutions';

const PAGE = SOLUTIONS[3];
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
  { from: 'customer', text: 'Hi, can I get my carpets cleaned this week? It’s a three-bedroom.' },
  { from: 'agent', text: 'Yes. I have Thursday at 9:00 a.m. or Friday at noon. Which is better?' },
  { from: 'customer', text: 'Friday at noon.' },
  { from: 'agent', text: 'You’re booked for Friday at noon. Can I get the address?' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'phone',
    title: 'The phone rings while you’re working',
    body: 'You can stop the job to answer, or let it ring. Either way, someone loses.',
  },
  {
    icon: 'voicemail',
    title: 'Voicemail is where calls go to wait',
    body: 'Callers often hang up instead of leaving a message, and the ones who do expect a callback soon.',
  },
  {
    icon: 'x',
    title: 'Phone trees frustrate callers',
    body: '“Press 1 for…” menus don’t answer questions or book appointments. They just add steps.',
  },
];

const STEPS: Step[] = [
  {
    icon: 'phone',
    plan: 'Voice Agent',
    title: 'Forward your line',
    body: 'Calls forward from your existing number. Your number doesn’t change.',
  },
  {
    icon: 'chat',
    plan: 'Voice Agent',
    title: 'Answer and understand',
    body: 'The Voice Agent greets callers in your business name and works out what they need.',
  },
  {
    icon: 'calendar',
    plan: 'Voice Agent',
    title: 'Book or route',
    body: 'Books appointments on your calendar, or sends urgent calls to you under your rules.',
  },
  {
    icon: 'text',
    plan: 'Voice Agent',
    title: 'Summarize',
    body: 'Texts you a short summary after every call, with the caller’s details and what happened.',
  },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'new-customer',
    tab: 'New customer booking',
    channel: 'Voice Agent',
    time: '12:20 p.m.',
    place: 'Fresh Start Carpet Care',
    lines: [
      { from: 'customer', text: 'Hi, can I get my carpets cleaned this week? It’s a three-bedroom.' },
      { from: 'agent', text: 'Yes. I have Thursday at 9:00 a.m. or Friday at noon. Which is better?' },
      { from: 'customer', text: 'Friday at noon. It’s 77 Maple Court.' },
      { from: 'agent', text: 'You’re booked for Friday at noon at 77 Maple Court. See you then.' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Job booked',
      title: 'Friday 12:00 p.m. · Three-bedroom carpet cleaning',
      text: 'The appointment lands on your calendar with the address and job details.',
    },
  },
  {
    id: 'existing-customer',
    tab: 'Existing customer question',
    channel: 'Voice Agent',
    time: '5:50 p.m.',
    place: 'Main line',
    lines: [
      { from: 'customer', text: 'You cleaned our carpets last month. Is it safe to use a spot cleaner on them?' },
      { from: 'agent', text: 'Yes. A mild, carpet-safe spot cleaner is fine. Blot instead of scrubbing, and test a small hidden area first.' },
      { from: 'customer', text: 'Great, that’s all I needed.' },
      { from: 'agent', text: 'Glad to help. Call any time if anything else comes up.' },
    ],
    outcome: {
      icon: 'check',
      tone: 'info',
      label: 'Answered from your policies',
      title: 'Aftercare question',
      text: 'Answered from the care instructions you give us, with no callback needed.',
    },
  },
  {
    id: 'transfer',
    tab: 'Needs a person',
    channel: 'Voice Agent',
    time: '2:35 p.m.',
    place: 'Main line',
    lines: [
      { from: 'customer', text: 'I want to talk to the owner about a quote for our whole office building.' },
      { from: 'agent', text: 'Of course. Commercial quotes go to the owner. Let me connect you now.' },
    ],
    outcome: {
      icon: 'phone',
      tone: 'info',
      label: 'Transferred',
      title: 'Commercial quote · routed to the owner',
      text: TRANSFER_NOTE,
    },
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'AI phone answering on the number your customers already call.',
    points: [
      'Answers after hours in your business name',
      'Books appointments on your calendar',
      'Routes calls that need a person to your team',
      'Texts you a summary after every call',
      'Works with your existing business number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'The same answers and booking for people who visit your website instead of calling.',
    points: [
      'Answers hours, pricing, and service questions',
      'Collects the details your team needs',
      'Offers open times and books one',
      'Adds the booking to your calendar',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Answers nights, weekends and holidays', voicemail: false, hire: false, us: true },
  { row: 'Keeps your existing number', voicemail: true, hire: true, us: true },
  { row: 'Books appointments during the call', voicemail: false, hire: true, us: true },
  { row: 'Transfers calls that need a person', voicemail: false, hire: true, us: true },
  { row: 'Text summary after every call', voicemail: false, hire: false, us: true },
  { row: 'Monthly cost', voicemail: 'Free', hire: 'Salary, taxes, and benefits', us: 'From $397' },
];

const FAQS: Faq[] = [
  {
    q: 'Will customers still reach a real person during business hours?',
    a: 'Yes. During your business hours, calls ring your team the way they do now. The Voice Agent answers after you close, on weekends and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'How does AI phone answering work?',
    a: `You forward your business line to the Voice Agent. It answers in your business name, works out what the caller needs, answers questions from the information you give it, books appointments on your calendar, and passes calls that need a person to your team. You get a text summary after every call. ${TRANSFER_NOTE}`,
  },
  {
    q: 'Do I need a new phone number or new phone system?',
    a: 'No. The Voice Agent works with your existing business number. Calls forward from your current line, so customers keep calling the number they already know.',
  },
  {
    q: 'How long does setup take?',
    a: 'Most clients go live within 48 hours. Custom setups can take longer. You review and approve sample conversations before anything goes live.',
  },
  {
    q: 'What can’t it do?',
    a: `It doesn’t make judgment calls that belong to you or answer questions you haven’t covered. When a call needs a person, it takes the details for your team. ${TRANSFER_NOTE}`,
  },
  {
    q: 'Can I hear it before I sign up?',
    a: `Yes. Call our Voice Agent demo line at ${PHONE_DISPLAY} and ask it anything, or book a demo for a full walkthrough.`,
  },
  TRIAL_FAQ,
];

export default function AiPhoneAnsweringPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title="AI phone answering"
        accent="on the number you already have."
        lede="Your team takes calls during business hours. After you close, the Voice Agent answers your business line, books appointments on your calendar, and passes calls that need a person to your on-call contact. Keep your number. Most clients go live within 48 hours."
        points={['No setup fee', 'Keep your business number', 'Month to month']}
        location="pa_hero"
        visual={
          <>
            <CallCard
              channel="Voice Agent"
              name="Fresh Start Carpet Care"
              meta="Voice Agent · 12:20 p.m."
              lines={HERO_CALL}
              customerLabel="Caller"
              label="Example AI phone answering call"
              caption="The Voice Agent answers a carpet cleaning call and books a Friday appointment."
            />
            <FloatCard position="top" tone="green" icon="calendar" label="Job booked" text="Fri 12:00 p.m. · Carpet cleaning" />
            <FloatCard position="bottom" tone="blue" icon="text" label="Summary sent" text="Text summary after the call" />
          </>
        }
      />

      <WorksWith />

      <Problem title="Every unanswered call is a customer deciding whether to try someone else." problems={PROBLEMS} />

      <Guide kicker="How it works" title="How AI phone answering works on your business line">
        <p>
          AI phone answering means software, not a person, picks up your business calls. Modern voice
          agents speak naturally, understand what callers ask in their own words, and do real work
          during the call: answering questions, booking appointments, and routing calls that need you.
          Here’s how the Front Desk Assistant’s Voice Agent fits into the phone line you already have.
        </p>

        <h3>It works on your existing number</h3>
        <p>
          You don’t need a new number or a new phone system. Calls forward from your current business
          line to the Voice Agent, and we confirm the forwarding setup with you during onboarding.
          Customers keep dialing the number on your trucks, your website, and your Google listing.
        </p>

        <h3>What happens on a call, step by step</h3>
        <ol>
          <li>
            <strong>Greeting:</strong> the Voice Agent answers in your business name, with no
            phone tree to press through.
          </li>
          <li>
            <strong>Understanding:</strong> the caller explains what they need in their own words, and
            the agent asks follow-up questions, like the address, the problem, or a preferred time.
          </li>
          <li>
            <strong>Answering:</strong> questions about hours, prices, service area, and policies are
            answered from the information you provided.
          </li>
          <li>
            <strong>Booking or routing:</strong> routine requests are booked on your Google or Outlook
            calendar. Urgent calls go to you or your on-call person under your rules. {TRANSFER_NOTE}
          </li>
          <li>
            <strong>Summary:</strong> you get a text after the call with who called, what they needed,
            and what happened.
          </li>
        </ol>

        <h3>Setup within 48 hours</h3>
        <p>
          On an onboarding call, we learn your services, prices, hours, service area, and how you want
          urgent calls and handoffs handled. We build your Voice Agent and send you sample
          conversations to review. Once you approve them, you turn on call forwarding. Most clients go
          live within 48 hours, and custom setups can take a little longer.
        </p>

        <h3>What it can and can’t do</h3>
        <p>AI phone answering is good at the calls that follow a pattern:</p>
        <ul>
          <li>Booking new appointments and rescheduling existing ones</li>
          <li>Answering the same questions you hear every day</li>
          <li>Collecting new customer details accurately, every time</li>
          <li>Sorting urgent calls from routine ones under your rules</li>
        </ul>
        <p>
          It isn’t built to replace your judgment. It won’t negotiate a price, diagnose a problem it
          has no information about, or answer questions you haven’t covered. In those cases it does
          what a good front desk person would: takes the details and passes them on to your
          team.
        </p>

        <h3>How it compares with voicemail and phone trees</h3>
        <p>
          Voicemail asks the caller to do the work: leave a message, wait, and hope for a callback.
          Phone trees ask them to press buttons before anyone helps. Both are built to hold a call, not
          to handle it, and many callers simply hang up and try the next business.
        </p>
        <p>
          AI phone answering handles the call instead of holding it. The caller talks normally, gets an
          answer or a booked time, and hangs up with the problem solved. You get the same result you
          would from a great front desk person, without paying for one to sit by the phone all day.
        </p>

        <h3>During business hours, too</h3>
        <p>
          Plenty of missed calls happen while the office is open: during lunch, while you’re with a
          customer, or while you’re already on another call. If your phone system supports it, we can
          set up forwarding so the Voice Agent answers the calls your team doesn’t pick up. We confirm
          what your line supports during onboarding.
        </p>

        <h3>Hear it for yourself</h3>
        <p>
          The quickest way to judge AI phone answering is to call it. Our own Voice Agent answers the
          demo line at {PHONE_DISPLAY}. Ask it about our plans, try to book a demo, or ask for a
          person and see what happens. When you start the free trial, we build the same experience
          around your business, and you approve it before any customer hears it.
        </p>
      </Guide>

      <HowItWorks
        title="From hello to a booked appointment."
        text="Any plan with the Voice Agent answers, books, routes, and summarizes. Front Desk adds the Chat Agent, plus reminders, missed-call text-back, and review requests."
        steps={STEPS}
      />

      <Examples
        title="Three calls the Voice Agent handles for you."
        text="Everyday calls to a small business. Pick one to see how the Voice Agent handles it, and where each one ends up."
      >
        <ScenarioTabs scenarios={SCENARIOS} customerLabel="Caller" />
      </Examples>

      <Agents tinted title="One Front Desk Assistant. Phone and website covered." agents={AGENTS} />

      <Pricing locationPrefix="pa_" />

      <Compare title="After-hours calls answered, on the number you already have." rows={COMPARE} />

      <Team location="pa_team" />

      <FaqSection title="Questions about AI phone answering." faqs={FAQS} />

      <Closing
        location="pa_closing"
        title="Turn on AI phone answering for 30 days."
        text={`Most clients go live within 48 hours. You approve sample conversations before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
