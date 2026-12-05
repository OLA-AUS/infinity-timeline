// "List your business": a verified business, charity or not-for-profit adds its founding to the
// business line and gets its own river (src/lib/business.ts, docs/BUSINESSES.md).
//
// Until there's a backend this fills in a GitHub issue, like "Suggest a world event". A maintainer
// checks the registry number and that the proof code is live on the business's own website, then
// adds the listing by pull request. Nothing leaves the page until the person posts on GitHub.
import { useMemo, useState } from 'react';
import type { BusinessKind, BusinessLink } from '../types';
import {
  buildListing,
  COUNTRIES,
  domainOf,
  KIND_LABEL,
  LIMITS,
  newVerificationCode,
  proofDnsName,
  proofDnsValue,
  proofFileUrl,
  REGISTRIES,
  REVIEW_SITES,
  SUB_PRICE,
  SUB_URL,
} from '../lib/business';
import { cleanNumber } from '../../scripts/lib/businessRules.mjs';
import { DateField } from './SpacesPanel';

export function BusinessForm({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [kind, setKind] = useState<BusinessKind>('business');
  const [country, setCountry] = useState('AU');
  const regs = REGISTRIES.filter((r) => r.country === country);
  const [registryType, setRegistryType] = useState('ABN');
  const type = regs.some((r) => r.type === registryType) ? registryType : regs[0]?.type ?? '';
  const [registryNumber, setRegistryNumber] = useState('');
  const [registryName, setRegistryName] = useState('');
  const [website, setWebsite] = useState('');
  const [founded, setFounded] = useState('');
  const [place, setPlace] = useState('');
  const [story, setStory] = useState('');
  const [what, setWhat] = useState('');
  const [credentials, setCredentials] = useState<BusinessLink[]>([{ label: '', url: '' }]);
  const [reviews, setReviews] = useState<string[]>(['']);
  const [charityRegister, setCharityRegister] = useState('');
  const [proofMethod, setProofMethod] = useState<'file' | 'dns'>('file');
  const [notes, setNotes] = useState('');
  const [tried, setTried] = useState(false);
  const code = useMemo(() => newVerificationCode(), []);
  const reg = regs.find((r) => r.type === type);
  const numberOk = reg && registryNumber ? reg.check(registryNumber) : null;
  const domain = domainOf(website);

  const l = useMemo(
    () => buildListing({ name, kind, country, registryType: type, registryNumber, registryName, website, founded, place, story, what, credentials, reviews, charityRegister, proofMethod, code, notes }),
    [name, kind, country, type, registryNumber, registryName, website, founded, place, story, what, credentials, reviews, charityRegister, proofMethod, code, notes],
  );

  return (
    <div className="panel spaces-panel" role="dialog" aria-label="List your business">
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      <div className="kicker">Contribute · business line</div>
      <h3>List your business</h3>
      <p className="muted small">
        Any business, charity or not-for-profit can put its founding on the business line and keep its own river. Every listing is checked
        against its government register, and you prove you run the business by putting a code on its website. Everyone gets the same limits.
      </p>
      <p className="biz-banner" role="note">
        Your own river is run by you: it's your story, and it's labelled that way. It is not the public record. Public events about a
        business (fines, court cases) stay on the main river, and you can't remove them.
      </p>
      <form className="space-form" onSubmit={(e) => { e.preventDefault(); setTried(true); if (!l.errors.length) window.open(l.issueUrl, '_blank', 'noopener'); }}>
        <label className="field">Business name <input value={name} onChange={(e) => setName(e.target.value)} placeholder="The name people know it by" required /></label>
        <label className="field">It is a
          <select value={kind} onChange={(e) => setKind(e.target.value as BusinessKind)}>
            {(Object.keys(KIND_LABEL) as BusinessKind[]).map((k) => <option key={k} value={k}>{KIND_LABEL[k]}</option>)}
          </select>
        </label>
        <fieldset className="field">
          <legend>Government register</legend>
          <div className="row wrap">
            <label className="field">Country
              <select value={country} onChange={(e) => setCountry(e.target.value)}>
                {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select>
            </label>
            <label className="field">Register
              <select value={type} onChange={(e) => setRegistryType(e.target.value)}>
                {regs.map((r) => <option key={r.type} value={r.type}>{r.type}</option>)}
              </select>
            </label>
          </div>
          <label className="field">{reg?.label ?? 'Number'}
            <input value={registryNumber} onChange={(e) => setRegistryNumber(e.target.value)} inputMode={type === 'CRN' ? 'text' : 'numeric'} placeholder={type === 'ABN' ? '51 824 753 556' : ''} aria-invalid={numberOk === false} />
          </label>
          {numberOk === true && <small className="ok-note">✓ The check digit is right. A maintainer still confirms it on the register{reg ? ` (${reg.lookup(cleanNumber(registryNumber))})` : ''}.</small>}
          {numberOk === false && <small className="form-error">That isn't a valid {reg?.label}. Check the digits.</small>}
          <label className="field">Name on the register <input value={registryName} onChange={(e) => setRegistryName(e.target.value)} placeholder="Exactly as the register shows it" /></label>
          {kind === 'charity' && country === 'AU' && (
            <label className="field">ACNC register page <input value={charityRegister} onChange={(e) => setCharityRegister(e.target.value)} type="url" placeholder="https://www.acnc.gov.au/charity/…" /></label>
          )}
        </fieldset>
        <label className="field">Business website <input value={website} onChange={(e) => setWebsite(e.target.value)} type="url" placeholder="https://yourbusiness.com.au" /></label>
        <DateField label="Founded" value={founded} onChange={setFounded} required />
        <label className="field">Where <input value={place} onChange={(e) => setPlace(e.target.value)} placeholder="e.g. Brisbane, Queensland (optional)" /></label>

        <fieldset className="field">
          <legend>Your founding mind map (free for everyone)</legend>
          <label className="field">Founding story <textarea value={story} onChange={(e) => setStory(e.target.value)} rows={3} maxLength={LIMITS.story} placeholder="How and why it started" /></label>
          <label className="field">What it is and does <textarea value={what} onChange={(e) => setWhat(e.target.value)} rows={2} maxLength={LIMITS.what} /></label>
          <p className="muted small">Reviews: links to your page on a verified review site only ({REVIEW_SITES.map((s) => s.name).join(', ')}).</p>
          {reviews.map((r, i) => (
            <label className="field" key={i}>Review site link {i + 1}
              <input value={r} onChange={(e) => setReviews(reviews.map((x, j) => (j === i ? e.target.value : x)))} type="url" placeholder="https://www.trustpilot.com/review/…" />
            </label>
          ))}
          {reviews.length < LIMITS.reviews && <button type="button" className="linkish" onClick={() => setReviews([...reviews, ''])}>＋ Another review site</button>}
          <p className="muted small">Credentials: licences, memberships or awards, each linked to the official register or awarding body. Your government registration is added for you.</p>
          {credentials.map((c, i) => (
            <div className="row wrap" key={i}>
              <label className="field">Name <input value={c.label} onChange={(e) => setCredentials(credentials.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))} placeholder="e.g. Electrical contractor licence" /></label>
              <label className="field">Link <input value={c.url} onChange={(e) => setCredentials(credentials.map((x, j) => (j === i ? { ...x, url: e.target.value } : x)))} type="url" placeholder="https://…" /></label>
            </div>
          ))}
          {credentials.length < LIMITS.credentials && <button type="button" className="linkish" onClick={() => setCredentials([...credentials, { label: '', url: '' }])}>＋ Another credential</button>}
          <p className="muted small">"Still operating?" is filled in and kept up to date by the maintainers.</p>
        </fieldset>

        <fieldset className="field">
          <legend>Prove you run the business</legend>
          <p className="biz-code">Your code: <code>{code}</code></p>
          <label className="radio"><input type="radio" checked={proofMethod === 'file'} onChange={() => setProofMethod('file')} /> Put a file on the website</label>
          <label className="radio"><input type="radio" checked={proofMethod === 'dns'} onChange={() => setProofMethod('dns')} /> Add a DNS record</label>
          {proofMethod === 'file' ? (
            <p className="muted small">Make a plain text file at <code>{proofFileUrl(domain || 'yourbusiness.com.au')}</code> containing just the code above. Your web designer can do it in a minute.</p>
          ) : (
            <p className="muted small">Add a TXT record on <code>{proofDnsName(domain || 'yourbusiness.com.au')}</code> with the value <code>{proofDnsValue(code)}</code>.</p>
          )}
          <p className="muted small">Keep it there until your listing is approved.</p>
        </fieldset>

        <p className="muted small">
          {kind === 'business'
            ? <>Links on your founding event and your own events, and mind maps on your events, are {SUB_PRICE} once you're approved{SUB_URL ? '' : ' (payments open soon)'}. Reviews and credentials are always free.</>
            : <>Charities and not-for-profits get links and event mind maps free.</>}
        </p>
        <label className="field">Notes for the reviewer <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} placeholder="optional" /></label>
        {tried && l.errors.length > 0 && <ul className="form-error">{l.errors.map((x) => <li key={x}>{x}</li>)}</ul>}
        <p className="muted small">This opens a public GitHub issue (you'll need a free GitHub account). Don't include personal phone numbers or emails.</p>
        <button type="submit" className="primary">Open on GitHub to post</button>
      </form>
      <details className="space-section">
        <summary>What will be posted</summary>
        <p className="muted small">One file: <code>{l.file}</code>.</p>
        <pre className="suggest-preview">{JSON.stringify(l.business, null, 2)}</pre>
      </details>
    </div>
  );
}
