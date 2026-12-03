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
import { TRIAL_START_COPY } from '@/lib/booking';
import ind from '@/components/industry/Industry.module.css';

const URL = 'https://smbautomation.io/industries/home-services';

export const metadata: Metadata = {
  title: { absolute: 'AI Receptionist for Home Services | SMB Automation' },
  description:
    'An after-hours answering service and website chat for HVAC, plumbing, and electrical companies. Books jobs on your calendar and sends emergencies to your on-call tech. 30-day free trial.',
  alternates: { canonical: URL },
  openGraph: {
    title: 'The furnace quit at 2 AM. We picked up. | SMB Automation',
    description:
      'After-hours answering for home service companies: a Voice Agent for calls after you close and a Chat Agent for website leads 24/7. Books service calls and routes emergencies under your rules.',
    url: URL,
    siteName: 'SMB Automation',
    type: 'website',
  },
};

/* ---------- Content ---------- */

const HERO_CALL = [
  { from: 'customer', text: 'Our furnace stopped and it’s 8 degrees out. We have a newborn at home.' },
  { from: 'agent', text: 'I’m sorry, we’ll get someone to you. What’s the address?' },
  { from: 'customer', text: '2210 Linden Drive. The thermostat says 58 inside.' },
  { from: 'agent', text: 'Thank you. I’ll send your request to the on-call technician within a few minutes.' },
] as const;

const PROBLEMS: Card[] = [
  {
    icon: 'voicemail',
    title: 'Voicemail sends them to the next company',
    body: 'A homeowner with no heat doesn’t leave a message. They call the next name on Google until someone answers.',
  },
  {
    icon: 'user',
    title: 'Website leads wait until morning',
    body: 'A homeowner fills out your form at 9 p.m. If nobody replies until the office opens, they’ve already called someone else.',
  },
  {
    icon: 'clock',
    title: 'Emergencies don’t keep business hours',
    body: 'Burst pipes, dead furnaces, and tripped panels happen at night and on weekends, when the office is closed.',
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
    title: 'Book and route',
    body: 'Both agents book service calls and estimates. With the Voice Agent, urgent calls go to your on-call tech.',
  },
  {
    icon: 'bell',
    plan: 'Front Desk',
    title: 'Remind',
    body: 'Texts customers before the appointment so the tech isn’t knocking on an empty house.',
  },
  {
    icon: 'star',
    plan: 'Front Desk',
    title: 'Ask for a review',
    body: 'Invites customers to leave an honest Google review once the job is done.',
  },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'no-heat',
    tab: 'No heat emergency',
    channel: 'Voice Agent',
    time: '2:04 a.m.',
    place: 'Cedar Valley HVAC',
    lines: [
      { from: 'customer', text: 'Our furnace stopped and it’s 8 degrees out. We have a newborn at home.' },
      { from: 'agent', text: 'I’m sorry, we’ll get someone to you. What’s the address, and is the furnace making any noise or showing a light?' },
      { from: 'customer', text: '2210 Linden Drive. No noise, and there’s a blinking red light.' },
      { from: 'agent', text: 'Thank you. I’ll send your request to the on-call technician within a few minutes, with your address and the blinking light.' },
    ],
    outcome: {
      icon: 'bell',
      tone: 'urgent',
      label: 'Urgent: routed to on-call',
      title: 'No heat, infant in home · 2210 Linden Dr',
      text: 'The on-call tech gets the address, symptoms, and callback number by call and text.',
    },
  },
  {
    id: 'estimate',
    tab: 'Estimate request',
    channel: 'Chat Agent',
    time: '9:15 p.m.',
    place: 'Website chat · Riverside Plumbing',
    lines: [
      { from: 'customer', text: 'Our water heater is 15 years old and leaking a little. Can someone quote a replacement?' },
      { from: 'agent', text: 'Yes. A technician can look at it and give you options. Is it gas or electric, and is the leak getting worse?' },
      { from: 'customer', text: 'Gas. It’s just a small puddle. Thursday afternoon would work.' },
      { from: 'agent', text: 'Thursday at 1:00 p.m. is open. Can I get your name, address, and phone number to confirm?' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Estimate booked',
      title: 'Thursday 1:00 p.m. · Gas water heater replacement',
      text: 'The visit lands on your calendar with the customer’s details and notes on the leak.',
    },
  },
  {
    id: 'service-call',
    tab: 'Service call',
    channel: 'Voice Agent',
    time: '8:25 p.m.',
    place: 'Main line, office closed',
    lines: [
      { from: 'customer', text: 'Half the outlets in my kitchen stopped working. I already checked the breaker.' },
      { from: 'agent', text: 'Thanks for checking that. Do you smell anything burning or see any scorch marks?' },
      { from: 'customer', text: 'No, nothing like that. They just don’t work.' },
      { from: 'agent', text: 'Okay. I can get an electrician out tomorrow between 8 and 10 a.m. Does that work?' },
    ],
    outcome: {
      icon: 'calendar',
      tone: 'booked',
      label: 'Job booked',
      title: 'Tomorrow 8 to 10 a.m. · Kitchen outlets out',
      text: 'Booked overnight and waiting on the calendar when your office opens.',
    },
  },
  {
    id: 'question',
    tab: 'Customer question',
    channel: 'Chat Agent',
    time: '7:20 p.m.',
    place: 'Website chat · Cedar Valley HVAC',
    lines: [
      { from: 'customer', text: 'Do you service North Liberty? And do you charge for estimates?' },
      { from: 'agent', text: 'Yes, North Liberty is in our service area. Estimates for new equipment are free. Repair visits have a standard trip charge, which the technician applies to the repair if you go ahead.' },
      { from: 'customer', text: 'Good to know, thanks.' },
      { from: 'agent', text: 'You’re welcome. If you’d like, I can book a visit for you now.' },
    ],
    outcome: {
      icon: 'check',
      tone: 'info',
      label: 'Answered from your policies',
      title: 'Service area and estimate questions',
      text: 'Answered on the spot from the pricing and service area details you give us.',
    },
  },
  {
    id: 'reschedule',
    tab: 'Reschedule',
    channel: 'Voice Agent',
    time: '6:55 a.m.',
    place: 'Main line, before the office opens',
    lines: [
      { from: 'customer', text: 'I have a tune-up at 9 today but something came up at work. Can I move it?' },
      { from: 'agent', text: 'Of course. I have Friday at 9:00 a.m. or Monday at 1:00 p.m. Which is better?' },
      { from: 'customer', text: 'Friday at 9.' },
      { from: 'agent', text: 'Done. You’re set for Friday at 9:00 a.m., and you’ll get a reminder text the day before.' },
    ],
    outcome: {
      icon: 'text',
      tone: 'info',
      label: 'Rescheduled',
      title: 'Tune-up moved to Friday 9:00 a.m.',
      text: 'Your calendar updates and your office gets a text summary, so the 9 a.m. slot opens up for someone else.',
    },
  },
];

const AGENTS: Agent[] = [
  {
    icon: 'phone',
    name: 'Voice Agent',
    lead: 'Answers your business line after the office closes: nights, weekends, and holidays.',
    points: [
      'Answers after hours in your company name',
      'Books service calls and estimates on your calendar',
      'Routes emergencies to your on-call tech',
      'Texts you a summary after every call',
      'Works with your existing business number',
    ],
  },
  {
    icon: 'chat',
    name: 'Chat Agent',
    lead: 'Turns homeowners browsing your website at night into booked jobs.',
    points: [
      'Answers service area, pricing, and warranty questions',
      'Asks for the details your techs need',
      'Offers open times and books one',
      'Adds the booking to your calendar',
      'Installs with one snippet on your site',
    ],
  },
];

const COMPARE: CompareRow[] = [
  { row: 'Answers nights, weekends, and holidays', voicemail: false, hire: false, us: true },
  { row: 'Sends emergencies to your on-call tech', voicemail: false, hire: 'Office hours only', us: true },
  { row: 'Books the job on your calendar', voicemail: false, hire: true, us: true },
  { row: 'Answers website visitors too', voicemail: false, hire: 'Sometimes', us: 'Chat Agent' },
  { row: 'Monthly cost', voicemail: 'Free', hire: 'Salary, taxes, and benefits', us: 'From $397' },
];

const FAQS: Faq[] = [
  {
    q: 'Will customers still reach a real person during business hours?',
    a: 'Yes. During your business hours, calls ring your team the way they do now. The Voice Agent answers after you close, on weekends and on holidays. We set your hours with you during setup.',
  },
  {
    q: 'Does this replace our dispatcher or office manager?',
    a: 'No. Your office keeps answering during business hours. The Front Desk Assistant takes the after-hours calls and the website chats, books the simple ones, and hands off anything that needs a person. Your office starts the day with jobs booked instead of voicemails to return.',
  },
  {
    q: 'Who decides what counts as an emergency?',
    a: 'You do. Before launch we set your rules together: what goes straight to the on-call tech (no heat, active leaks, burning smells), what gets booked for the next opening, and what waits for the office. You approve them before anything goes live.',
  },
  {
    q: 'Can it quote prices?',
    a: 'It shares the prices and policies you give it, such as trip charges, free estimates, or maintenance plan pricing. For jobs that need a technician to look first, it books the estimate instead of guessing.',
  },
  {
    q: 'Does it work with our scheduling software?',
    a: 'It books on Google Calendar or Outlook Calendar on every plan. The Multi-Location plan adds CRM and API integrations, so we can connect the tools you already use.',
  },
  {
    q: 'Can customers keep calling our current number?',
    a: 'Yes. The Voice Agent works with your existing business number, so nothing changes for your customers.',
  },
  {
    q: 'How does the free trial work?',
    a: `${TRIAL_START_COPY} No credit card required to start. Monthly billing begins after the 30 days unless you cancel.`,
  },
];

export default function HomeServicesPage() {
  return (
    <>
      <JsonLd data={faqSchema(FAQS)} />

      <Hero
        title={<>The furnace quit at 2&nbsp;AM.</>}
        accent="We picked up."
        lede="Your office answers during business hours. After you close, the Voice Agent answers for your HVAC, plumbing, or electrical company, and the Chat Agent books website leads around the clock. Jobs land on your calendar. Emergencies reach your on-call tech."
        points={['No setup fee', 'Keep your business number', 'Month to month']}
        location="hs_hero"
        visual={
          <>
            <figure className={ind.callCard} aria-label="Example after-hours no-heat call">
              <div className={ind.callTop}>
                <span className={ind.callAvatar} aria-hidden="true">
                  <Icon name="phone" size={18} />
                </span>
                <span className={ind.callWho}>
                  <span className={ind.callName}>Cedar Valley HVAC</span>
                  <span className={ind.callMeta}>Voice Agent · 2:04 a.m.</span>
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
                The Voice Agent collects the address and alerts the on-call technician about a furnace outage.
              </figcaption>
            </figure>
            <FloatCard position="top" tone="red" icon="bell" label="Urgent · routed to on-call" text="No heat · 2210 Linden Dr" />
            <FloatCard position="bottom" tone="green" icon="calendar" label="Estimate booked" text="Thu 1:00 p.m. · Water heater" />
          </>
        }
      />

      <WorksWith />

      <Problem
        title="Your office covers business hours. Who answers the other 128?"
        problems={PROBLEMS}
      />

      <HowItWorks
        title="From the first ring to the five-star review."
        text="Every plan answers and books. With the Voice Agent, urgent calls go to your on-call tech. Front Desk adds the reminders and review requests that keep your schedule full."
        steps={STEPS}
      />

      <Examples
        title="Five calls your crew won’t have to stop for this week."
        text="Everyday situations from heating, plumbing, and electrical companies. Pick one to see how the Voice Agent and Chat Agent handle it, and where each one ends up."
      >
        <ScenarioTabs scenarios={SCENARIOS} customerLabel="Caller" />
      </Examples>

      <Agents tinted title="Chat on your website. Voice after hours." agents={AGENTS} />

      <Pricing locationPrefix="hs_" />

      <Compare title="More coverage than a hire. More than voicemail ever will." rows={COMPARE} />

      <Team location="hs_team" />

      <FaqSection title="Questions contractors ask first." faqs={FAQS} />

      <Closing
        location="hs_closing"
        title="Try it on your own phone line for 30 days."
        text={`Most clients go live within 48 hours. You approve the call rules before launch. ${TRIAL_START_COPY}`}
      />
    </>
  );
}
