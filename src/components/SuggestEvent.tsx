// "Suggest a world event" panel. World history only changes through reviewed pull requests, so
// this fills in a GitHub issue (both data files ready to copy) for a maintainer to check and turn
// into a pull request. The person sees exactly what will be posted before anything leaves the
// page, and posting happens on GitHub, not here. See src/lib/suggest.ts.
import { useMemo, useState } from 'react';
import { FIELDS, type Field } from '../types';
import { buildSuggestion, SOURCE_TYPES, type SuggestInput, type SuggestSourceType } from '../lib/suggest';
import { DateField } from './SpacesPanel';

/** `initial` pre-fills the form, e.g. from an event in a family river (see suggestionFromFamily). */
export function SuggestEvent({ onClose, onOpenSpaces, initial }: { onClose: () => void; onOpenSpaces: () => void; initial?: Partial<SuggestInput> }) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [when, setWhen] = useState(initial?.when ?? '');
  const [summary, setSummary] = useState(initial?.summary ?? '');
  const [field, setField] = useState<Field>(initial?.field ?? 'politics');
  const [sourceTitle, setSourceTitle] = useState(initial?.sourceTitle ?? '');
  const [sourceType, setSourceType] = useState<SuggestSourceType>(initial?.sourceType ?? 'book');
  const [sourceUrl, setSourceUrl] = useState(initial?.sourceUrl ?? '');
  const [sourceYear, setSourceYear] = useState(initial?.sourceYear ?? '');
  const [sourceAuthor, setSourceAuthor] = useState(initial?.sourceAuthor ?? '');
  const [why, setWhy] = useState(initial?.why ?? '');
  const [tried, setTried] = useState(false);
  const s = useMemo(
    () => buildSuggestion({ title, when, summary, field, sourceTitle, sourceType, sourceUrl, sourceYear, sourceAuthor, why }),
    [title, when, summary, field, sourceTitle, sourceType, sourceUrl, sourceYear, sourceAuthor, why],
  );

  return (
    <div className="panel spaces-panel" role="dialog" aria-label="Suggest a world event">
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      <div className="kicker">Contribute · world river</div>
      <h3>Suggest a world event</h3>
      <p className="muted small">
        World history is shared, so every change is checked by a person before it goes live. Fill this in and it
        opens a GitHub issue with everything ready. You'll need a free GitHub account to post it. A maintainer checks
        the source and adds it.
      </p>
      {initial && <p className="form-note small">Filled in from your family river. Names of living people have been taken out. Check it reads as a public event, and that the source is one others can find.</p>}
      <p className="muted small">
        Something just for you or your family? <button className="linkish" onClick={onOpenSpaces}>Add it to your own river instead</button>. That stays on this device.
      </p>
      <form
        className="space-form"
        onSubmit={(e) => {
          e.preventDefault();
          setTried(true);
          if (!s.errors.length) window.open(s.issueUrl, '_blank', 'noopener');
        }}
      >
        <label className="field">What happened <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Opening of the Sydney Harbour Bridge" required /></label>
        <DateField label="When" value={when} onChange={setWhen} required />
        <label className="field">In a sentence or two <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={2} placeholder="In your own words, not copied from Wikipedia" /></label>
        <label className="field">Lane
          <select value={field} onChange={(e) => setField(e.target.value as Field)}>
            {FIELDS.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
        <fieldset className="field">
          <legend>Source (needed for every world event)</legend>
          <label className="field">Title <input value={sourceTitle} onChange={(e) => setSourceTitle(e.target.value)} placeholder="Book, paper, record or article" /></label>
          <label className="field">Kind
            <select value={sourceType} onChange={(e) => setSourceType(e.target.value as SuggestSourceType)}>
              {SOURCE_TYPES.map((t) => <option key={t.type} value={t.type}>{t.label}</option>)}
            </select>
          </label>
          <div className="row wrap">
            <label className="field">Year <input value={sourceYear} onChange={(e) => setSourceYear(e.target.value)} inputMode="numeric" placeholder="1998" size={6} /></label>
            <label className="field">Author <input value={sourceAuthor} onChange={(e) => setSourceAuthor(e.target.value)} placeholder="optional" /></label>
          </div>
          <label className="field">Link <input value={sourceUrl} onChange={(e) => setSourceUrl(e.target.value)} type="url" placeholder="https://… (optional)" /></label>
        </fieldset>
        <label className="field">Notes for the reviewer <textarea value={why} onChange={(e) => setWhy(e.target.value)} rows={2} placeholder="optional, e.g. page number, or why the date is uncertain" /></label>
        {tried && s.errors.length > 0 && <ul className="form-error">{s.errors.map((e) => <li key={e}>{e}</li>)}</ul>}
        <button type="submit" className="primary">Open on GitHub to post</button>
      </form>
      <details className="space-section">
        <summary>What will be posted</summary>
        <p className="muted small">Two files: <code>{s.eventFile}</code> and <code>{s.sourceFile}</code>.</p>
        <pre className="suggest-preview">{JSON.stringify(s.event, null, 2)}{'\n\n'}{JSON.stringify(s.source, null, 2)}</pre>
      </details>
    </div>
  );
}
