// A verified business's map (src/lib/business.ts, docs/BUSINESSES.md).
//
// Opened from its founding bubble on the business line: a small mind map with five bubbles
// (founding story, what they do, reviews, still operating?, credentials). Reviews opens a map of
// its own whose bubbles are links to verified review sites only. Opened from an event on the
// business's own river: that event, with its link and mind map while links are active.
//
// Every view says plainly that this is the business's own story, run by the business, and that
// the public record (fines, court cases…) stays on the main river.
import { useMemo, useState } from 'react';
import type { Business, BusinessLink } from '../types';
import {
  buildClaimReport,
  foundingBubbles,
  KIND_LABEL,
  linksActive,
  newVerificationCode,
  SELF_TOLD,
  todayIso,
  verifiedLine,
  type FoundingBubble,
} from '../lib/business';
import { formatShort } from '../lib/dates';

interface Props {
  business: Business;
  /** An event on its own river (its id as on the river, "biz_…"), or nothing for the founding map. */
  eventId?: string;
  onClose: () => void;
  /** Open the business's own river (only its events). Missing when it's already open. */
  onOpenRiver?: () => void;
}

/** Links open in a new tab, and are marked as the business's own so nobody mistakes them for sources. */
function LinkList({ links, tag }: { links: BusinessLink[]; tag?: string }) {
  if (!links.length) return null;
  return (
    <ul className="biz-links">
      {links.map((l) => (
        <li key={l.url}>
          <a href={l.url} target="_blank" rel="noopener noreferrer nofollow">{l.label} ↗</a>
          {tag && <small className="biz-tag">{tag}</small>}
        </li>
      ))}
    </ul>
  );
}

/** A centre bubble with up to five bubbles round it. Tapping one shows it below. */
function MiniMap<T extends { key: string; title: string }>({ centre, bubbles, picked, onPick }: { centre: string; bubbles: T[]; picked: string | null; onPick: (k: string) => void }) {
  const n = bubbles.length;
  return (
    <div className="biz-map" role="group" aria-label={`${centre}: ${n} ideas`}>
      <svg className="biz-map-lines" viewBox="-100 -100 200 200" aria-hidden>
        {bubbles.map((b, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return <line key={b.key} x1={0} y1={0} x2={Math.cos(a) * 72} y2={Math.sin(a) * 72} />;
        })}
      </svg>
      <div className="biz-map-centre">{centre}</div>
      {bubbles.map((b, i) => {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        return (
          <button
            key={b.key}
            className={`biz-bubble${picked === b.key ? ' on' : ''}`}
            style={{ left: `${50 + Math.cos(a) * 36}%`, top: `${50 + Math.sin(a) * 36}%` }}
            onClick={() => onPick(b.key)}
            aria-pressed={picked === b.key}
          >
            {b.title}
          </button>
        );
      })}
    </div>
  );
}

/** "This business is mine": someone else listed it. Proved with a new code on the real website. */
function ClaimReport({ business }: { business: Business }) {
  const [role, setRole] = useState('');
  const [what, setWhat] = useState('');
  const [tried, setTried] = useState(false);
  const code = useMemo(() => newVerificationCode(), []);
  const r = buildClaimReport({ businessId: business.id, businessName: business.name, role, what, code }, business.domain);
  return (
    <details className="space-section">
      <summary>This business is mine: report it</summary>
      <p className="muted small">
        If someone else has listed your business, tell us here. The listing is frozen while a maintainer checks. You prove it's yours the
        same way every business does: put this code on your business's own website.
      </p>
      <p className="biz-code">Your code: <code>{code}</code></p>
      <form className="space-form" onSubmit={(e) => { e.preventDefault(); setTried(true); if (!r.errors.length) window.open(r.issueUrl, '_blank', 'noopener'); }}>
        <label className="field">Your role <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. owner, director, manager" /></label>
        <label className="field">What's wrong with this listing <textarea value={what} onChange={(e) => setWhat(e.target.value)} rows={2} placeholder="e.g. we didn't make it; the website is not ours" /></label>
        {tried && r.errors.length > 0 && <ul className="form-error">{r.errors.map((x) => <li key={x}>{x}</li>)}</ul>}
        <p className="muted small">The report is a public GitHub issue: don't include personal phone numbers or emails.</p>
        <button type="submit">Open on GitHub to report</button>
      </form>
    </details>
  );
}

export function BusinessPanel({ business: b, eventId, onClose, onOpenRiver }: Props) {
  const today = todayIso();
  const active = linksActive(b, today);
  const bubbles = useMemo(() => foundingBubbles(b), [b]);
  const [picked, setPicked] = useState<string | null>(null);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const own = eventId && eventId !== `biz_${b.id}` ? b.events.find((e) => `biz_${e.id}` === eventId) : undefined;
  const pick = bubbles.find((x) => x.key === picked);
  const reviews = bubbles.find((x) => x.key === 'reviews')!;

  const detail = (x: FoundingBubble) => (
    <div className="biz-detail">
      <h4>{x.title}</h4>
      <p>{x.text}</p>
      {x.key === 'reviews' ? (
        reviews.links.length > 0 && <button className="primary" onClick={() => setReviewsOpen(true)}>Open the reviews map ({reviews.links.length})</button>
      ) : (
        <LinkList links={x.links} tag={x.key === 'credentials' ? 'official register' : undefined} />
      )}
    </div>
  );

  return (
    <div className="panel spaces-panel business-panel" role="dialog" aria-label={`${b.name}${own ? `: ${own.title}` : ''}`}>
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      <div className="kicker">Business river · {KIND_LABEL[b.kind]}{b.demo ? ' · demo' : ''}</div>
      <h3>{b.name}</h3>
      <details className="biz-verified">
        <summary>{b.demo ? 'Demo listing' : '✓ Verified business'}</summary>
        <p className="muted small">{verifiedLine(b)}</p>
        <p className="muted small">Every business on EverRiver is checked against its government register and proves it controls its own website.</p>
      </details>
      <p className="biz-banner" role="note">{SELF_TOLD}</p>

      {own ? (
        <>
          <p className="muted small">{formatShort(own.date)}</p>
          <h4>{own.title}</h4>
          <p>{own.summary}</p>
          {active && own.link && <LinkList links={[{ label: 'More from the business', url: own.link }]} tag="business link" />}
          {active && own.ideas && own.ideas.length > 0 && (
            <>
              <MiniMap centre={own.title} bubbles={own.ideas.map((x, i) => ({ key: String(i), title: x.title }))} picked={picked} onPick={setPicked} />
              {picked !== null && own.ideas[Number(picked)] && (
                <div className="biz-detail">
                  <h4>{own.ideas[Number(picked)].title}</h4>
                  <p>{own.ideas[Number(picked)].text}</p>
                  {own.ideas[Number(picked)].link && <LinkList links={[{ label: 'Link', url: own.ideas[Number(picked)].link! }]} tag="business link" />}
                </div>
              )}
            </>
          )}
        </>
      ) : reviewsOpen ? (
        <>
          <button className="linkish" onClick={() => setReviewsOpen(false)}>← Back to {b.name}'s map</button>
          <MiniMap
            centre="Reviews"
            bubbles={reviews.links.slice(0, 5).map((l) => ({ key: l.url, title: l.label }))}
            picked={null}
            onPick={(url) => window.open(url, '_blank', 'noopener,noreferrer')}
          />
          <p className="muted small">Each bubble opens the business's page on a verified review site. EverRiver doesn't host reviews, and the business can't edit them there.</p>
          <LinkList links={reviews.links} tag="review site" />
        </>
      ) : (
        <>
          <p className="muted small">Founded {formatShort(b.founded)}{b.place ? ` · ${b.place}` : ''}</p>
          <MiniMap centre={`Founded ${formatShort(b.founded)}`} bubbles={bubbles} picked={picked} onPick={(k) => setPicked(k === picked ? null : k)} />
          {pick ? detail(pick) : <p className="muted small">Tap a bubble.</p>}
          {active && b.website && <LinkList links={[{ label: `Visit ${b.domain}`, url: b.website }]} tag="business link" />}
        </>
      )}

      {onOpenRiver && (
        <button className="primary biz-river" onClick={onOpenRiver}>
          🏢 Open {b.name}'s own river{b.events.length ? ` (${b.events.length} event${b.events.length === 1 ? '' : 's'})` : ''}
        </button>
      )}
      <ClaimReport business={b} />
    </div>
  );
}
