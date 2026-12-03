import type { Metadata } from 'next';
import Icon from '@/components/Icon';
import ScenarioTabs, { type Scenario } from '@/components/industry/ScenarioTabs';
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
import ind from '@/components/industry/Industry.module.css';

const URL = 'https://smbautomation.io/industries/property-management';

export const metadata: Metadata = {
  title: { absolute: 'Property Management Answering Service & AI Receptionist | SMB Automation' },
  description:
    'An after-hours property management answering service and AI receptionist. Sorts emergencies from routine requests, routes them to on-call, and books showings. Flat monthly price.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'The property management answering service that knows what can’t wait',
    description:
      'The Voice Agent answers resident, prospect, and vendor calls after your office closes, sends real emergencies to your on-call team under your rules, and books showings. One flat monthly price.',
    url: URL,
    siteName: 'SMB Automation',
    type: 'website',
  },
};

/* ---------- Content ---------- */

const HERO_CALL = [
  { from: 'customer', text: 'There’s water coming out from under my kitchen sink and it won’t stop.' },
  { from: 'agent', text: 'I’m sorry, let’s get this handled. Which building and unit are you in?' },
  { from: 'customer', text: 'Building B, unit 204.' },
  { from: 'agent', text: 'Thank you. If you can, turn the valve under the sink to the right. I’ll send your request to the on-call maintenance team within a few minutes.' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'clock',
    title: 'Emergencies don’t wait for 9 a.m.',
    body: 'A leak at midnight becomes drywall, flooring, and an insurance claim by morning if nobody picks up.',
  },
  {
    icon: 'building',
    title: 'Leasing leads shop at night',
    body: 'Prospects browse listings after work. The first property that answers usually gets the showing.',
  },
  {
    icon: 'chat',
    title: 'The same ten questions, every day',
    body: 'Rent portal, guest parking, pet policy, move-out steps. Your team answers them on repeat.',
  },
];

const STEPS: Step[] = [
  {
    icon: 'phone',
    plan: 'All plans',
    title: 'Answer',
    body: 'Choose after-hours phone answering or 24/7 website chat with Answer ($397/month). Front Desk ($797/month) includes both.',
  },
  {
    icon: 'calendar',
    plan: 'All plans',
    title: 'Route and book',
    body: 'Books showings on your leasing calendar. With the Voice Agent, emergency calls go to your on-call contact.',
  },
  {
    icon: 'bell',
    plan: 'Front Desk',
    title: 'Remind',
    body: 'Texts prospects before their showing so fewer people forget to come.',
  },
  {
    icon: 'star',
    plan: 'Front Desk',
    title: 'Ask for a review',
    body: 'Invites residents to leave a Google review after a move-in or a finished repair.',
  },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'leak',
    tab: 'Emergency maintenance',
    channel: 'Voice Agent',
    time: '11:12 p.m.',
    place: 'Ridgeview Apartments',
    lines: [
      { from: 'customer', text: 'There’s water coming out from under my kitchen sink and it won’t stop.' },
      { from: 'agent', text: 'I’m sorry, let’s get this handled. Which building and unit are you in?' },
      { from: 'customer', text: 'Building B, unit 204. It’s pooling on the floor.' },
      { from: 'agent', text: 'Thank you. If you can, turn the valve under the sink to the right to shut off the water. I’ll send your request to the on-call maintenance team within a few minutes.' },
    ],
    outcome: {
      icon: 'bell',
      tone: 'urgent',
      label: 'Urgent: routed to on-call',
      title: 'Active leak · Building B, unit 204',
      text: 'The on-call contact gets the unit, issue, and callback number by call and text.',
    },
  },
  {
    id: 'showing',
    tab: 'Leasing inquiry',
    channel: 'Chat Agent',
    time: '9:40 p.m.',
    place: 'Website chat · Maple Court',
    lines: [
      { from: 'customer', text: 'Do you have any 2 bedrooms open for March? I have a dog.' },
      { from: 'agent', text: 'Yes. We have a 2 bedroom available March 1. Dogs under 50 lbs are welcome with a pet deposit. Would you like to tour it?' },
      { from: 'customer', text: 'Yes, Saturday morning if possible.' },
      { from: 'agent', text: 'Saturday at 11:00 a.m. is open. Can I get your name and phone number to confirm?' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Showing booked',
      title: 'Saturday 11:00 a.m. · 2 bedroom, Maple Court',
      text: 'The showing lands on your leasing calendar with the prospect’s contact info and pet details.',
    },
  },
  {
    id: 'dishwasher',
    tab: 'Routine repair',
    channel: 'Voice Agent',
    time: '8:05 p.m.',
    place: 'Oak Street Townhomes',
    lines: [
      { from: 'customer', text: 'My dishwasher isn’t draining. It’s not an emergency, I just want it looked at.' },
      { from: 'agent', text: 'Got it. What’s your address and unit number?' },
      { from: 'customer', text: '1418 Oak Street, unit 3. Mornings are best for me.' },
      { from: 'agent', text: 'Thanks. I’ve passed this to maintenance with your note about mornings. The office will follow up tomorrow to schedule it.' },
    ],
    outcome: {
      icon: 'text',
      tone: 'info',
      label: 'Logged for the morning',
      title: 'Dishwasher not draining · 1418 Oak St, unit 3',
      text: 'No overnight page. Your office gets a text summary to schedule during business hours.',
    },
  },
  {
    id: 'question',
    tab: 'Resident question',
    channel: 'Chat Agent',
    time: '6:30 p.m.',
    place: 'Website chat · Ridgeview Apartments',
    lines: [
      { from: 'customer', text: 'Where do my guests park this weekend?' },
      { from: 'agent', text: 'Guests can park in any spot marked Visitor along the north lot for up to 48 hours. No permit is needed.' },
      { from: 'customer', text: 'Perfect, and how do I pay rent online?' },
      { from: 'agent', text: 'You can pay through the resident portal. Here’s the link to sign in.' },
    ],
    outcome: {
      icon: 'check',
      tone: 'info',
      label: 'Answered from your policies',
      title: 'Parking and rent portal questions',
      text: 'Answered on the spot from the policies you give us. No staff time needed.',
    },
  },
  {
    id: 'vendor',
    tab: 'Owner or vendor call',
    channel: 'Voice Agent',
    time: '7:15 a.m.',
    place: 'Main office line, before opening',
    lines: [
      { from: 'customer', text: 'Hi, this is Mike from Precision Plumbing about an invoice for the Elm Street job.' },
      { from: 'agent', text: 'Thanks, Mike. Our office opens at 8. I’ll send your invoice question to accounting so they can call you back first thing.' },
    ],
    outcome: {
      icon: 'phone',
      tone: 'info',
      label: 'Sent to accounting',
      title: 'Vendor invoice · details sent to accounting',
      text: 'Owner and vendor calls go to the people you choose, not the leasing line.',
    },
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Answers your office line after hours for residents, prospects, owners, and vendors. Your staff keeps the day.',
    points: [
      'Answers after hours in your company name',
      'Collects the unit, issue, and callback number',
      'Routes emergencies to your on-call contact',
      'Texts your office a summary after every call',
      'Works with your existing office number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'Turns the renters browsing your listings tonight into booked showings.',
    points: [
      'Answers availability, pricing, and pet questions',
      'Books showings on your leasing calendar',
      'Answers parking, portal, and move-out questions',
      'Takes maintenance requests from residents',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Answers maintenance calls after hours', voicemail: false, hire: true, us: true },
  { row: 'Sorts emergency calls from routine requests by your rules', voicemail: false, hire: 'Depends on the script', us: 'Voice Agent' },
  { row: 'Books showings on your leasing calendar', voicemail: false, hire: 'Varies by service', us: true },
  { row: 'Answers leasing questions on your website', voicemail: false, hire: 'Varies by service', us: 'Chat Agent' },
  { row: 'Cost in a busy month', voicemail: 'Free', hire: 'Often rises with every minute', us: 'Same flat price' },
  { row: 'Monthly cost', voicemail: 'Free', hire: 'Per minute or per call', us: '$397/mo for voice or chat; $797/mo for both' },
];

const FAQS: Faq[] = [
  {
    q: 'Will customers still reach a real person during business hours?',
    a: 'Yes. During your business hours, calls ring your team the way they do now. The Voice Agent answers after you close, on weekends and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'Is an answering service worth it for property managers?',
    a: 'If your after-hours calls go to voicemail or a manager’s cell phone, usually yes. A leak that waits until morning turns into drywall and flooring repairs, and a prospect who reaches voicemail often tours somewhere else. The question is which kind of service: one that takes messages, or one that sorts the calls and acts on them.',
  },
  {
    q: 'How is this different from a traditional property management answering service?',
    a: 'Many answering services take a message or follow a script, and bill per minute or per call. The Front Desk Assistant collects the unit, issue, and callback number, sends real emergencies to your on-call contact under the rules you set, holds routine requests for the morning, and books showings on your calendar. It costs the same flat monthly price in a quiet month or a freeze.',
  },
  {
    q: 'What happens to maintenance calls after hours?',
    a: 'The Voice Agent answers in your company name and collects the unit, the issue, and a callback number. Emergencies go to your on-call contact by call and text. Routine requests are logged, and your office gets a text summary to schedule them during business hours.',
  },
  {
    q: 'Does this replace our on-call maintenance team?',
    a: 'No. The Front Desk Assistant answers the call, collects the details, and routes real emergencies to your on-call contact. Your team still does the repair. They just stop fielding every call to find the urgent ones.',
  },
  {
    q: 'Who decides what counts as an emergency?',
    a: 'You do. Before launch we set your routing rules together: which issues reach the on-call contact, which wait for the morning, and who handles owner and vendor calls. You approve them before anything goes live.',
  },
  {
    q: 'Can it answer leasing questions about availability and pricing?',
    a: 'Yes, from the listing details and policies you provide during setup. It books showings on your calendar so prospects can pick a time without waiting for a callback.',
  },
  {
    q: 'We manage several properties. Can each one be handled differently?',
    a: 'Yes. Each property can have its own details, policies, and on-call contact. The Multi-Location plan adds separate call flows per location for larger portfolios.',
  },
  {
    q: 'Can residents keep calling our current office number?',
    a: 'Yes. The Voice Agent works with your existing business number, so nothing changes for residents or prospects.',
  },
  TRIAL_FAQ,
];

export default function PropertyManagementPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title="Property management answering service"
        accent="that knows what can’t wait."
        lede="Your office answers during business hours. After you close, the Voice Agent answers resident, prospect, and vendor calls in your company name. Real emergencies go straight to your on-call team, routine requests wait for the morning, and showings land on your leasing calendar."
        points={['One flat monthly price', 'Keep your office number', 'No setup fee']}
        location="pm_hero"
        visual={
          <>
            <figure className={ind.callCard} aria-label="Example after-hours maintenance call">
              <div className={ind.callTop}>
                <span className={ind.callAvatar} aria-hidden="true">
                  <Icon name="phone" size={18} />
                </span>
                <span className={ind.callWho}>
                  <span className={ind.callName}>Ridgeview Apartments</span>
                  <span className={ind.callMeta}>Voice Agent · 11:12 p.m.</span>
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
                    <span className={ind.lineWho}>{line.from === 'agent' ? 'Voice Agent' : 'Resident'}</span>
                    <span className={ind.lineText}>{line.text}</span>
                  </li>
                ))}
              </ol>
              <figcaption className="sr-only">
                The Voice Agent collects the unit and alerts the on-call team about an active leak.
              </figcaption>
            </figure>
            <FloatCard position="top" tone="red" icon="bell" label="Urgent · routed to on-call" text="Active leak · Bldg B, #204" />
            <FloatCard position="bottom" tone="green" icon="calendar" label="Showing booked" text="Sat 11:00 a.m. · 2 bed, Maple Ct" />
          </>
        }
      />

      <WorksWith />

      <Problem
        title="Your office line rings 168 hours a week. Who answers at midnight?"
        problems={PROBLEMS}
        hireLabel="Office staff"
      />

      <Guide kicker="Buyer’s guide" title="Choosing a property management answering service">
        <p>
          A property management answering service covers your office line when your team can’t: nights,
          weekends, holidays, and the hour after a storm when every resident calls at once. What separates
          one service from another is what happens after the call is answered.
        </p>

        <h3>Taking messages vs. sorting the calls</h3>
        <p>
          Many answering services take a message or follow a fixed script, then pass everything along.
          That still leaves your on-call tech sorting through the night’s calls to find the urgent one, or
          getting woken up for a running toilet. The Front Desk Assistant works from routing rules you
          approve before launch: which issues reach the on-call contact right away, which wait for the
          morning, and who handles owner and vendor calls.
        </p>

        <h3>How answering services are usually priced</h3>
        <p>
          Many services bill per minute or per call. For property managers, that means the bill goes up
          exactly when things go wrong: a freeze, a heat wave, or a building-wide outage. The Front Desk
          Assistant is one flat monthly price, so a busy month costs the same as a quiet one.
        </p>

        <h3>When a staffed service is the better fit</h3>
        <p>
          If your owners or residents expect a live person on every call, a staffed answering service is
          the right choice. If your staff covers the day and what you need is every after-hours call answered,
          emergencies routed, and showings booked for a predictable price, an AI receptionist covers
          more for less.
        </p>

        <h3>Questions to ask any service</h3>
        <ol>
          <li>
            <strong>How does it decide what’s an emergency?</strong> You should set the rules, not a
            generic script.
          </li>
          <li>
            <strong>What does a busy month cost?</strong> Ask about storm season, not just a typical week.
          </li>
          <li>
            <strong>Can each property have its own details and on-call contact?</strong> Portfolios rarely
            share one set of rules.
          </li>
          <li>
            <strong>Do residents keep calling your current number?</strong> Changing numbers creates more
            calls, not fewer.
          </li>
          <li>
            <strong>What does your team actually receive?</strong> Look for the unit, the issue, and a
            callback number, not just a name.
          </li>
        </ol>
      </Guide>

      <HowItWorks
        title="From the midnight leak to the signed lease."
        text="Every plan answers and books. Emergency-call routing comes with the Voice Agent. Front Desk adds the reminders and review requests that keep units full."
        steps={STEPS}
      />

      <Examples
        title="Five calls your team won’t have to take this week."
        text="Everyday situations from a property management office. Pick one to see how the Voice Agent and Chat Agent handle it, and where each one ends up."
      >
        <ScenarioTabs scenarios={SCENARIOS} customerLabel="Caller" />
      </Examples>

      <Agents tinted title="One Front Desk Assistant for your whole portfolio." agents={AGENTS} />

      <Pricing locationPrefix="pm_" />

      <Compare
        title="An answering service that sorts the calls, not just takes them."
        rows={COMPARE}
        hireLabel="Answering service"
      />

      <Team location="pm_team" />

      <FaqSection title="Questions property managers ask first." faqs={FAQS} />

      <Closing
        location="pm_closing"
        title="Try it with your own properties for 30 days."
        text={`Most clients go live within 48 hours. You approve the routing rules before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
