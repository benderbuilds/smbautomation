import Icon from '@/components/Icon';
import ind from '@/components/industry/Industry.module.css';

/* The example conversation card in a landing page hero, with the same markup and
   styles as the industry pages' hero cards. */

export type CallLine = { from: 'customer' | 'agent'; text: string };

export default function CallCard({
  channel,
  name,
  meta,
  lines,
  customerLabel,
  label,
  caption,
}: {
  channel: 'Voice Agent' | 'Chat Agent';
  name: string;
  meta: string;
  lines: readonly CallLine[];
  customerLabel: string;
  /** Accessible name for the figure. */
  label: string;
  /** Screen-reader summary of what happens in the conversation. */
  caption: string;
}) {
  return (
    <figure className={ind.callCard} aria-label={label}>
      <div className={ind.callTop}>
        <span className={ind.callAvatar} aria-hidden="true">
          <Icon name={channel === 'Voice Agent' ? 'phone' : 'chat'} size={18} />
        </span>
        <span className={ind.callWho}>
          <span className={ind.callName}>{name}</span>
          <span className={ind.callMeta}>{meta}</span>
        </span>
        {channel === 'Voice Agent' && (
          <span className={ind.callBars} aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
            <span />
          </span>
        )}
      </div>
      <ol className={ind.lines}>
        {lines.map((line) => (
          <li key={line.text} className={line.from === 'agent' ? ind.lineAgent : ind.lineCustomer}>
            <span className={ind.lineWho}>{line.from === 'agent' ? channel : customerLabel}</span>
            <span className={ind.lineText}>{line.text}</span>
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
