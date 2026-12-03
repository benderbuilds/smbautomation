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
  TRANSFER_NOTE,
  type Agent,
  type Card,
  type CompareRow,
  type Faq,
  type Step,
} from '@/components/sections/Sections';
import { TRIAL_START_COPY } from '@/lib/booking';
import { SOLUTIONS } from '@/lib/solutions';

const PAGE = SOLUTIONS[1];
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
  { from: 'customer', text: 'Hi, I need to get my brakes looked at. They’re squeaking.' },
  { from: 'agent', text: 'Thanks for calling Main Street Auto. I can get you in tomorrow at 8:00 a.m. or 1:30 p.m.' },
  { from: 'customer', text: '1:30 works.' },
  { from: 'agent', text: 'You’re booked for 1:30 tomorrow. See you then.' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'user',
    title: 'You are the receptionist',
    body: 'The owner answers the phone between jobs, during appointments, and after dinner. Something always gets dropped.',
  },
  {
    icon: 'voicemail',
    title: 'Missed calls go to the competition',
    body: 'A caller who reaches voicemail often hangs up and calls the next business on the list.',
  },
  {
    icon: 'clock',
    title: 'A hire covers 40 hours',
    body: 'A full-time receptionist covers business hours. Calls and website chats come in all week.',
  },
];

const STEPS: Step[] = [
  {
    icon: 'phone',
    plan: 'All plans',
    title: 'Greet',
    body: 'Answers your website chats 24/7 and your calls after hours, in your business name.',
  },
  {
    icon: 'calendar',
    plan: 'All plans',
    title: 'Book',
    body: 'Answers questions from your policies and books appointments on your calendar.',
  },
  {
    icon: 'bell',
    plan: 'Front Desk',
    title: 'Remind',
    body: 'Texts customers before the appointment so fewer of them forget.',
  },
  {
    icon: 'star',
    plan: 'Front Desk',
    title: 'Ask for a review',
    body: 'Invites customers to leave an honest Google review after the visit.',
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Your after-hours receptionist. Your team answers during the day, and the Voice Agent picks up once you close.',
    points: [
      'Answers calls after hours in your business name',
      'Books appointments on your calendar',
      'Routes urgent calls to you or your team',
      'Texts you a summary after every call',
      'Works with your existing business number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'The receptionist on your website, answering visitors who would rather type.',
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
  { row: 'Answers nights, weekends, and holidays', voicemail: false, hire: false, us: true },
  { row: 'Answers during lunch breaks and busy hours', voicemail: false, hire: false, us: true },
  { row: 'Books appointments on your calendar', voicemail: false, hire: true, us: true },
  { row: 'Answers website visitors too', voicemail: false, hire: 'Sometimes', us: 'Chat Agent' },
  { row: 'Covers sick days and vacations', voicemail: true, hire: false, us: true },
  { row: 'Monthly cost', voicemail: 'Free', hire: 'Salary, taxes, and benefits', us: 'From $397' },
];

const FAQS: Faq[] = [
  {
    q: 'Will customers still reach a real person during business hours?',
    a: 'Yes. During your business hours, calls ring your team the way they do now. The Voice Agent answers after you close, on weekends and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'What is an AI receptionist?',
    a: 'An AI receptionist answers your business calls and website chats, answers common questions from the information you give it, books appointments on your calendar, and hands off anything that needs a person. The Front Desk Assistant does this with a Voice Agent for calls and a Chat Agent for your website.',
  },
  {
    q: 'What happens when a caller wants a person?',
    a: `The Voice Agent answers in your business name and handles the routine requests. When a caller asks for a person, or the call needs one, it takes the details and passes them to your team, under the rules you set. ${TRANSFER_NOTE}`,
  },
  {
    q: 'Should I hire a receptionist or use an AI receptionist?',
    a: 'It depends on the work. A person is the right choice for in-person check-in, complex conversations, and back-office work. An AI receptionist covers the phone and website around the clock, including nights, weekends, and busy hours. Many businesses use both: the AI handles the calls the team can’t get to.',
  },
  {
    q: 'What can it not do?',
    a: 'It doesn’t guess. If a question isn’t covered by your policies, or a caller needs a judgment call, it takes the details and hands off to your team instead of making something up.',
  },
  {
    q: 'Can I keep my current business phone number?',
    a: 'Yes. The Voice Agent works with your existing business number, so customers keep calling the number they already know.',
  },
  TRIAL_FAQ,
];

export default function AiReceptionistPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title="AI receptionist for small business"
        accent="for the hours you’re closed."
        lede="The Chat Agent captures website leads 24/7, and the Voice Agent answers your calls after hours (both on the Front Desk plan, either one on Answer). Both book appointments on your calendar. During business hours, customers still reach your team."
        points={['No setup fee', 'Keep your business number', 'Month to month']}
        location="ar_hero"
        visual={
          <>
            <CallCard
              channel="Voice Agent"
              name="Main Street Auto"
              meta="Voice Agent · 11:40 a.m."
              lines={HERO_CALL}
              customerLabel="Caller"
              label="Example AI receptionist call"
              caption="The Voice Agent answers a call for an auto shop and books a brake inspection."
            />
            <FloatCard position="top" tone="green" icon="calendar" label="Appointment booked" text="Tomorrow 1:30 p.m. · Brakes" />
            <FloatCard position="bottom" tone="blue" icon="text" label="Summary sent" text="Text summary to the owner" />
          </>
        }
      />

      <WorksWith />

      <Problem title="Your business needs a receptionist. Your budget needs a better option." problems={PROBLEMS} />

      <Guide kicker="AI receptionist guide" title="What an AI receptionist does for a small business">
        <p>
          An AI receptionist is software that answers your business phone and website chat the way a
          front desk person would. It greets callers in your business name, answers common questions,
          books appointments, and passes anything that needs a person to your team. Unlike a
          receptionist on payroll, it works every hour of the week.
        </p>

        <h3>What it handles</h3>
        <p>
          Most calls to a small business are the same handful of requests. An AI receptionist is built
          to handle those well:
        </p>
        <ul>
          <li>
            <strong>Booking and rescheduling:</strong> it offers open times, puts the appointment on
            your Google or Outlook calendar, and moves existing appointments when plans change.
          </li>
          <li>
            <strong>Common questions:</strong> hours, location, prices, service area, and policies,
            answered from the information you give it.
          </li>
          <li>
            <strong>New customer details:</strong> name, phone, address, and what they need, collected
            the same way on every call.
          </li>
          <li>
            <strong>Urgent calls:</strong> sent to you or your on-call person under the rules you set.
          </li>
          <li>
            <strong>Website visitors:</strong> the Chat Agent answers the same questions in a chat
            window and books from there (Front Desk plan, or Answer with chat).
          </li>
        </ul>
        <p>
          With the Voice Agent, you get a text summary after every call. On the Front Desk plan, you also get transcripts and
          recordings, so you can see exactly what was said.
        </p>

        <h3>What it hands off</h3>
        <p>
          A good AI receptionist knows its limits. It doesn’t guess at answers you haven’t given it, and
          it doesn’t make judgment calls that belong to you. When a caller needs a person, it takes the
          details and passes them on to your team.
        </p>
        <p>{TRANSFER_NOTE}</p>

        <h3>AI receptionist or a new hire?</h3>
        <p>
          Hiring a receptionist means a salary, payroll taxes, benefits, training, and coverage for sick
          days and vacations, and the role still covers only the hours that person works. For many small
          businesses, the front desk is a part-time job that keeps interrupting a full-time one.
        </p>
        <p>
          An AI receptionist costs a flat monthly fee, starts working within days, and covers nights,
          weekends, and lunch breaks. It isn’t a replacement for every person on your team. A person is
          still the right choice for in-person check-in and complicated conversations. The AI handles
          the steady stream of calls and chats that pull your team away from that work.
        </p>

        <h3>How to tell if you need one</h3>
        <ul>
          <li>You or your team regularly miss calls while working with customers.</li>
          <li>Calls after hours go to voicemail, and some of those callers never call back.</li>
          <li>Your website gets visitors who leave without booking.</li>
          <li>You answer the same five questions on the phone every day.</li>
        </ul>
        <p>
          If two or more of those sound familiar, an AI receptionist can pay for itself in
          bookings you’re missing today.
        </p>

        <h3>What to look for when you compare options</h3>
        <p>
          AI receptionists vary a lot in what they actually do once a call is answered. Before you pick
          one, check these:
        </p>
        <ul>
          <li>
            <strong>Real booking:</strong> it should put appointments on the calendar you already use,
            not send you a message asking you to call the customer back.
          </li>
          <li>
            <strong>Your rules for urgent calls:</strong> you should decide what reaches you right away
            and what waits for business hours.
          </li>
          <li>
            <strong>Phone and website together:</strong> people reach you both ways, so one assistant
            should answer both with the same information.
          </li>
          <li>
            <strong>Your number stays yours:</strong> customers shouldn’t have to learn a new number.
          </li>
          <li>
            <strong>Setup done for you:</strong> a small business shouldn’t need to write scripts or
            build call flows to get started.
          </li>
          <li>
            <strong>Clear pricing:</strong> a flat monthly price is easier to plan around than a bill
            that grows with every minute.
          </li>
        </ul>

        <h3>Getting started</h3>
        <p>
          On your onboarding call, we learn your services, prices, hours, and rules for urgent calls.
          We build the Voice Agent and Chat Agent and send you sample conversations to approve. Most
          clients go live within 48 hours, and you keep your current business number.
        </p>
      </Guide>

      <HowItWorks
        title="Everything a front desk does, after you close."
        text="Every plan answers and books. Front Desk includes both agents, plus reminders, missed-call text-back, and review requests."
        steps={STEPS}
      />

      <Agents tinted title="Chat on your website. Voice after hours." agents={AGENTS} />

      <Pricing locationPrefix="ar_" />

      <Compare title="More coverage than a hire, for less than one." rows={COMPARE} />

      <Team location="ar_team" />

      <FaqSection title="Questions owners ask about AI receptionists." faqs={FAQS} />

      <Closing
        location="ar_closing"
        title="Put an AI receptionist on your phone line for 30 days."
        text={`Most clients go live within 48 hours. You approve sample conversations before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
