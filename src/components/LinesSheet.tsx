// "River lines": choose which world lines the river shows and in what order, and which of your
// own rivers are on it. Opened from the search panel (new controls go there, not on the river).
//
// World lines: a switch each, and ← / → to move them (left and right as drawn on the river).
// Your rivers: the same "show lane" switch as in My rivers. Hidden lines are still searched.
import type { Field } from '../types';
import { FIELD_COLOR, fieldLabel } from '../lib/time';
import { defaultLinesFor, overLimit, visibleLines, type LinePrefs } from '../lib/riverLines';

interface Props {
  prefs: LinePrefs;
  peek: Field[];
  /** Most lines this screen shows (5 on a phone, 7 on a bigger screen). */
  max: number;
  mobile: boolean;
  onToggle: (f: Field) => void;
  onMove: (f: Field, by: -1 | 1) => void;
  onReset: () => void;
  /** Your own rivers (this device only), with the same switch as in My rivers. */
  spaces: { id: string; name: string; color: string; hidden?: boolean }[];
  onToggleSpace: (id: string, show: boolean) => void;
  onClose: () => void;
}

const label = (f: Field) => fieldLabel(f)[0].toUpperCase() + fieldLabel(f).slice(1);

export function LinesSheet({ prefs, peek, max, mobile, onToggle, onMove, onReset, spaces, onToggleSpace, onClose }: Props) {
  const showing = visibleLines(prefs, peek, max).length;
  const on = prefs.order.filter((f) => !prefs.hidden.includes(f)).length;
  const past = overLimit(prefs, max);
  const full = on >= max;
  return (
    <div className="panel spaces-panel lines-sheet" role="dialog" aria-label="River lines">
      <button className="close" onClick={onClose} aria-label="Close">✕</button>
      <div className="kicker">River lines · saved on this device</div>
      <p className="muted small">Choose up to {max} lines {mobile ? 'on a phone' : 'on this screen'} ({mobile ? '7 on a bigger screen' : '5 on a phone'}) and their order (first = furthest left). Your own rivers add one more line, “My rivers” if you have several. Search still finds everything, and opening a result on a hidden line shows it for now.</p>
      <p className="small lines-count" aria-live="polite">{Math.min(on, max)} of {max} lines on{full ? ' · turn one off to switch another on' : ''}</p>
      <ul className="lines-list" aria-label="World lines">
        {prefs.order.map((f, i) => {
          const isOn = !prefs.hidden.includes(f);
          const forNow = !isOn && peek.includes(f);
          return (
            <li key={f} className={(isOn && !past.includes(f)) || forNow ? '' : 'off'}>
              <label className="toggle">
                <input type="checkbox" checked={isOn} disabled={(isOn && showing <= 1) || (!isOn && full)} onChange={() => onToggle(f)} />
                <i style={{ background: FIELD_COLOR[f] }} />{label(f)}{forNow && <small> · shown for now</small>}{past.includes(f) && <small> · on, shows on a bigger screen</small>}
              </label>
              <span className="moves">
                <button onClick={() => onMove(f, -1)} disabled={i === 0} aria-label={`Move ${label(f)} left`}>←</button>
                <button onClick={() => onMove(f, 1)} disabled={i === prefs.order.length - 1} aria-label={`Move ${label(f)} right`}>→</button>
              </span>
            </li>
          );
        })}
      </ul>
      {spaces.length > 0 && (
        <>
          <h4>Your rivers <small className="muted">· private, on this device</small></h4>
          <ul className="lines-list" aria-label="Your rivers">
            {spaces.map((s) => (
              <li key={s.id} className={s.hidden ? 'off' : ''}>
                <label className="toggle">
                  <input type="checkbox" checked={!s.hidden} onChange={(e) => onToggleSpace(s.id, e.target.checked)} />
                  <i style={{ background: s.color }} />{s.name}
                </label>
              </li>
            ))}
          </ul>
        </>
      )}
      <div className="row">
        <button onClick={onReset} disabled={JSON.stringify(prefs) === JSON.stringify(defaultLinesFor(max)) && !peek.length}>Show every line in the standard order</button>
        <button className="primary" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}
