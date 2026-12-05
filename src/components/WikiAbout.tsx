// "About" for an item imported from Wikidata (or a landmark event entered from its Wikipedia article): links to its Wikipedia article and Wikidata entry,
// and, when asked, Wikipedia's opening paragraph fetched live (credited, under Wikipedia's
// CC BY-SA licence). The short description already shown above it is Wikidata's (CC0).
// Only public world data is looked up here, never anything from a personal space.
import { useState } from 'react';
import type { EventProvenance } from '../types';

interface Intro {
  extract: string;
  title: string;
}

/** "https://en.wikipedia.org/wiki/Battle_of_Hastings" → "Battle_of_Hastings". */
export const wikiTitle = (url: string) => /\/wiki\/([^?#]+)/.exec(url)?.[1];

export function WikiAbout({ provenance }: { provenance?: EventProvenance }) {
  const [intro, setIntro] = useState<Intro | null>(null);
  const [state, setState] = useState<'idle' | 'loading' | 'failed'>('idle');
  if (!provenance || (provenance.importedFrom !== 'wikidata' && !provenance.wikipedia)) return null;
  const title = provenance.wikipedia ? wikiTitle(provenance.wikipedia) : undefined;

  const load = async () => {
    if (!title) return;
    setState('loading');
    try {
      const res = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${title}`, { headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      const j = (await res.json()) as { extract?: string; title?: string };
      if (!j.extract) throw new Error('no extract');
      setIntro({ extract: j.extract, title: j.title ?? decodeURIComponent(title).replace(/_/g, ' ') });
      setState('idle');
    } catch {
      setState('failed');
    }
  };

  return (
    <div className="wiki-about">
      {intro ? (
        <blockquote>
          <p>{intro.extract}</p>
          <small className="muted">
            From Wikipedia, “<a href={provenance.wikipedia} target="_blank" rel="noopener">{intro.title}</a>”, under{' '}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Wikipedia is a starting point, not a source: check what it cites.
          </small>
        </blockquote>
      ) : (
        title && (
          <button className="linkish" onClick={() => void load()} disabled={state === 'loading'}>
            {state === 'loading' ? 'Loading…' : state === 'failed' ? 'Couldn’t load it, try again' : 'Show Wikipedia’s introduction'}
          </button>
        )
      )}
      <div className="row wrap wiki-links">
        {provenance.wikipedia && <a href={provenance.wikipedia} target="_blank" rel="noopener">Read more on Wikipedia ↗</a>}
        {provenance.qid && <a href={`https://www.wikidata.org/wiki/${provenance.qid}`} target="_blank" rel="noopener">Wikidata {provenance.qid} ↗</a>}
      </div>
    </div>
  );
}
