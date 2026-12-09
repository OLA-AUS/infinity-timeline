// The 3D river of time (React Three Fiber).
//
// What's drawn:
//   • Lanes      — one coloured line per field, following the river's meander
//   • Events     — one glowing bubble per event; ringed ones have debates you can dive into.
//                  On desktop, bubbles under the cursor swell up (a magnifier).
//   • Faint dots — events not important enough for the full river (src/lib/importance.ts),
//                  and everything outside an expanded window
//   • Spans      — glowing ranges for uncertain and disputed dates (RiverSpans.tsx)
//   • Entities   — small diamonds where people and organisations were born or founded
//   • Personal lanes — each visible personal space (Family, Work…) gets its own lane on the
//                  river's right bank (src/lib/personal.ts). Its events are ordinary events, so
//                  they cluster, fan out, expand and follow the scale bar like any other.
//
// Time scale (src/lib/timeScale.ts, src/lib/viewStack.ts): the scale bar in the header
// picks Full river · Period · Years · Months · Weeks · Days. Any level other than the full
// river shows a *window* of time stretched evenly along the river. Inside the window the
// river is brighter and wider, with ticks; outside it everything is faded, unlabelled and
// squeezed. Each edge has an end cap with "Continue" (slide the window along by its own
// length) and "Collapse" (go back a step). Scrolling past an edge opens the next block on its
// own (followTarget in src/lib/viewStack.ts, run by App.tsx).
//
// Clicking a bubble selects it (a small menu opens its claim map). Clicking where several
// bubbles overlap dims the scene and fans them out in a ring, in date order clockwise from
// the top, with a floating "Expand these N events" button (just those events, on a river of
// their own) and an "Expand everything in this period" button: that expands exactly their span
// into a period (and periods can be expanded again inside each other).
//
// Every change animates for about half a second with no jumps (src/lib/cameraAnchor.ts).
// The big date in the header always shows the time at the camera.
//
// Travel: scroll, drag, swipe or the arrow keys. + / − step the scale bar.
//
// While a claim map is open, the main river is hidden and the canvas shows a single topic
// river instead (TopicRiver.tsx), with only the events related to the map's subject.
import { Html, Line, Stars } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { createContext, type MutableRefObject, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import type { Dataset, SpaceTag, TimelineEvent } from '../types';
import { FIELDS } from '../types';
import { colorOf, laneX, riverX } from '../lib/time';
import { type LaneLayout, type LaneLine, THREAD_SPACING } from '../lib/laneLayout';
import type { Lifeline } from '../lib/lifelines';
import { useFileUrl } from '../lib/useFileUrl';
import { formatShort, formatYear } from '../lib/dates';
import { resolveAllDates, resolveEventDate, type ResolvedDate } from '../lib/dateDispute';
import { importanceMap, LOD_THRESHOLD } from '../lib/importance';
import { FAN_ROW, fanPositions, fanRadius, overlapping, planKey, planScreen, type RiverPlan, type ScreenItem } from '../lib/cluster';
import { anchorMoments, cameraFrame, cameraTime, dragAxis, easeOut, EXPAND_MS, flingDecay, groundPerPixel, LOCK_MARGIN, lockRange, meander, RIG, sidewaysPerPixel, transitionPose, type CameraPose } from '../lib/cameraAnchor';
import { blendScales, formatAtUnit, makeScale, windowTicks, type ScaleLevel, type TimeScale, type TimeWindow } from '../lib/timeScale';
import { currentWindow, type ViewChange } from '../lib/viewStack';
import { place, spanVisible, UncertaintySpan } from './RiverSpans';
import { slotAlong, VIRTUAL } from '../lib/personRiver';
import { HitArea, MIN_TAP_RADIUS, TAP_SLOP, wasDrag } from './HitArea';
import { nearestWithin } from '../lib/dotPick';
import { TopicScene, type TopicProps } from './TopicRiver';

/**
 * A request to change what the river shows (from App.tsx). `seq` goes up by one each time,
 * so the river animates even when asked for the same thing twice.
 */
export interface ViewRequest {
  change: ViewChange;
  seq: number;
}

interface Props {
  data: Dataset;
  view: ViewRequest;
  level: ScaleLevel;
  targetS: number;
  setTargetS: (s: number | ((s: number) => number)) => void;
  /** The time at the camera, for the big date readout. */
  onCameraTime: (y: number) => void;
  onOpenEvent: (id: string) => void;
  onOpenEntity: (id: string) => void;
  highlightId?: string;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  mobile: boolean;
  showImported: boolean;
  /** "Expand these N events": just those events, on a river of their own. */
  onShowCluster: (eventIds: string[]) => void;
  /** "Expand everything in this period": the whole river between their earliest and latest dates. */
  onExpandCluster: (eventIds: string[]) => void;
  /** Say "N events here" on labels of bubbles drawn on top of each other (on a results river, where every event counts). */
  countOverlaps?: boolean;
  /** End caps: slide the window along (+1 forwards, −1 back), or go back a step. */
  onContinue: (dir: 1 | -1) => void;
  onCollapse: () => void;
  /** + / − keys: one step along the scale bar. */
  onStep: (dir: 1 | -1) => void;
  /** When set, show this topic river instead of the main river (a claim map is open). */
  topic?: TopicProps;
  /** Visible personal spaces, in lane order — each is drawn as its own lane. */
  spaces: SpaceTag[];
  /** Where every lane sits sideways (normal, or focused on one space). See src/lib/laneLayout.ts. */
  lanes: LaneLayout;
  /** In a focused space: each person's lifeline (src/lib/lifelines.ts). */
  lifelines?: Lifeline[];
  /** Slide the camera sideways to this offset (e.g. a personal lane on a phone); null = automatic. */
  sideFocus: number | null;
  /** Tap a lane's floating name: a space id to focus it, or 'world' to go back to the main river. */
  onPickLane?: (key: string) => void;
  /** On a person's river: the side-streams to tap (children, partners, parents). See src/lib/personRiver.ts. */
  branches?: RiverBranch[];
  onBranch?: (b: RiverBranch) => void;
  /** The years the river is locked to (a person's river): travel stops at either end. */
  lockYears?: { start: number; end: number } | null;
  /** Events drawn as dots without a label (a child's birth on a person's river: their branch names them). */
  quietIds?: Set<string>;
  /** Draw date-uncertainty spans as thin faint lines (a person's river), not glowing bands. */
  slimSpans?: boolean;
  /** Where to sit sideways as you travel (family history: down the line from the earliest ancestor), in thread slots by year. */
  sidePath?: { year: number; slot: number }[] | null;
}

/** A tappable side-stream on a person's river, at a moment and a sideways slot (in threads). */
export interface RiverBranch {
  key: string;
  kind: 'child' | 'partner' | 'parents' | 'ancestor' | 'sibling';
  year: number;
  slot: number;
  label: string;
  detail?: string;
  personIds: string[];
  /** Its thread's colour: the tag gets an edge and a dot in it, where it meets the line. */
  color?: string;
}

/**
 * The side-streams of a person's river as labels you can tap: a child's name where their branch
 * fades ("dive in"), a partner's name beside their thread, and "↑ parents" at the start of the life.
 */
function Branches({ scale, branches, onBranch }: { scale: TimeScale; branches: RiverBranch[]; onBranch?: (b: RiverBranch) => void }) {
  return (
    <group>
      {branches.map((b) => (
        <Html key={b.key} position={place(scale, b.year, b.slot * THREAD_SPACING, 0.3)} center={b.kind === 'parents'} distanceFactor={14} zIndexRange={[6, 5]}>
          <button className={`branch-chip ${b.kind}`} style={b.color ? ({ '--c': b.color } as React.CSSProperties) : undefined} onClick={() => onBranch?.(b)} title={b.kind === 'parents' ? 'Up to their parents' : `Open ${b.label}'s river`}>
            {b.kind === 'parents' ? '↑ ' : ''}{b.label}{b.kind === 'child' || b.kind === 'ancestor' || b.kind === 'sibling' ? ' ›' : ''}
            {b.detail && <small>{b.detail}</small>}
          </button>
        </Html>
      ))}
    </group>
  );
}

/** Years that get a big faint label beside the full river. */
const TICKS = [-3000, -2000, -1000, 0, 500, 1000, 1500, 1700, 1800, 1900, 1950, 1980, 2000, 2010, 2020, 2025];
/** How far ahead you can see (matches the fog). Events further away aren't planned. */
const VIEW_DISTANCE = 95;
/** How often (ms) the camera's time is reported to the page while moving. */
const REPORT_MS = 120;
/** Bubbles within this many pixels of the cursor swell up (desktop only). */
const MAGNIFY_RADIUS = 90;

/** The cursor's position over the canvas in pixels (null when it's not over it). Shared, not state. */
type Cursor = MutableRefObject<{ x: number; y: number } | null>;

/** A fanned-out cluster: its events (sorted by date) and where in 3D the ring is centred. */
type FanState = { ids: string[]; at: [number, number, number] } | null;

/**
 * Where an item sits sideways. Normally its field or personal lane; when a space is in focus,
 * its lifeline slot (or a single collapsed line for everything else). Provided by Scene.
 */
const LaneCtx = createContext<LaneLayout['xOf']>(laneX);
const useLaneX = () => useContext(LaneCtx);

/** Is a moment inside the window (or is there no window)? */
const inside = (w: TimeWindow | null, t: number) => !w || (t >= w.start && t < w.end);

type LaneXOf = ReturnType<typeof useLaneX>;
/** Where a faint event dot sits: a little sideways and upward jitter so dots on one date don't stack. */
function faintDotPos(ev: TimelineEvent, best: number, xOf: LaneXOf, scale: TimeScale) {
  const [x, , z] = place(scale, best, xOf(ev), 0);
  return new THREE.Vector3(x + (hash01(ev.id) - 0.5) * 1.2, 0.15 + hash01(ev.id, 7) * 1.1, z);
}
/** Where a faint person/organisation marker sits, just under the river's surface. */
function entityDotPos(en: Dataset['entities'][number], xOf: LaneXOf, scale: TimeScale) {
  const [x, , z] = place(scale, en.founded.best, xOf(en), 0);
  return new THREE.Vector3(x + (hash01(en.id, 3) - 0.5) * 1.2, -0.1 - hash01(en.id, 11) * 0.3, z);
}

/**
 * The water and one coloured line per field lane. Inside a window: a brighter, wider stretch.
 * Outside it: a dark veil over the water and lanes, so the squeezed rest of history fades back.
 */
function Lanes({ scale, layout, onPick }: { scale: TimeScale; layout: LaneLayout; onPick?: (key: string) => void }) {
  const from = scale.sMin - 10;
  const to = scale.sMax + 30;
  const { lanes, water, bright, veils, personalWater } = useMemo(() => {
    const xAt = (s: number) => meander(scale.toYear(s)); // sideways position comes from the year
    const line = (offset: number) => {
      const pts: [number, number, number][] = [];
      for (let s = from; s <= to; s += 2) pts.push([xAt(s) + offset, 0, -s]);
      return pts;
    };
    const lanes = layout.lines.map((l) => ({ ...l, pts: line(l.offset) }));
    // A ribbon of water from `left` to `right` of the river's centre line.
    const ribbon = (s0: number, s1: number, left: number, right: number, y: number, step: number) => {
      const verts: number[] = [];
      const idx: number[] = [];
      let i = 0;
      for (let s = s0; s <= s1 + 1e-6; s += step, i++) {
        const x = xAt(s);
        verts.push(x + left, y, -s, x + right, y, -s);
        if (i > 0) {
          const a = (i - 1) * 2;
          idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
        }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
      g.setIndex(idx);
      return g;
    };
    const w = scale.window;
    const a = w ? scale.toS(w.start) : 0;
    const b = w ? scale.toS(w.end) : 0;
    const far = layout.extent;
    return {
      lanes,
      water: ribbon(from, to, layout.water.left, layout.water.right, -0.4, 1),
      // Personal lanes sit on their own strip of water beside the main river, with a gap.
      personalWater: layout.sideWater ? ribbon(from, to, layout.sideWater.left, layout.sideWater.right, -0.4, 1) : null,
      bright: w ? ribbon(a, b, -far, far, -0.38, 0.5) : null,
      veils: w ? [ribbon(from, a, -far, far, 0.05, 1), ribbon(b, to, -far, far, 0.05, 1)] : [],
    };
  }, [scale, from, to, layout]);
  useEffect(() => () => { water.dispose(); personalWater?.dispose(); bright?.dispose(); veils.forEach((v) => v.dispose()); }, [water, personalWater, bright, veils]);
  return (
    <group>
      <mesh geometry={water}>
        <meshBasicMaterial color={layout.focus ? '#2a2448' : '#123063'} transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      {personalWater && (
        <mesh geometry={personalWater}>
          <meshBasicMaterial color="#2a2448" transparent opacity={0.4} side={THREE.DoubleSide} />
        </mesh>
      )}
      {bright && (
        <mesh geometry={bright}>
          <meshBasicMaterial color="#2f6bff" transparent opacity={0.32} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      )}
      {lanes.map(({ key, color, pts, width, opacity }) => (
        <Line key={key} points={pts} color={color} lineWidth={width} transparent opacity={opacity} />
      ))}
      <LaneNames scale={scale} lines={layout.lines.filter((l) => l.name)} onPick={onPick} />
      {veils.map((v, i) => (
        <mesh key={i} geometry={v} renderOrder={2}>
          <meshBasicMaterial color="#05070f" transparent opacity={0.6} side={THREE.DoubleSide} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * A focused space's people, each a thread from birth to death: partners' threads come together
 * at marriage and part at divorce, children branch off their parents at birth, coloured by family
 * name. Lives with no death date fade out. Points are sampled along the river so the threads
 * follow its bends.
 */
function Lifelines({ scale, lines }: { scale: TimeScale; lines: Lifeline[] }) {
  const drawn = useMemo(
    () =>
      lines.map((l) => {
        const pts: [number, number, number][] = [];
        let dashEnd = 0; // how many of the points are in the dashed part
        for (let i = 1; i < l.points.length; i++) {
          const p = l.points[i - 1];
          const q = l.points[i];
          const s0 = scale.toS(p.year);
          const s1 = scale.toS(q.year);
          const n = Math.max(1, Math.ceil(Math.abs(s1 - s0) / 1.5));
          for (let k = i === 1 ? 0 : 1; k <= n; k++) {
            const year = scale.toYear(s0 + ((s1 - s0) * k) / n);
            const f = q.year === p.year ? 1 : (year - p.year) / (q.year - p.year);
            const slot = p.slot + (q.slot - p.slot) * f;
            pts.push([meander(year) + slot * THREAD_SPACING, 0.05, -scale.toS(year)]);
            if (l.dashedUntil !== undefined && year <= l.dashedUntil) dashEnd = pts.length;
          }
        }
        return { key: l.personId, color: l.color, dashed: pts.slice(0, dashEnd), pts: pts.slice(Math.max(0, dashEnd - 1)), faded: l.openEnded, faint: !!l.faint };
      }),
    [lines, scale],
  );
  return (
    <group>
      {drawn.map((d) => (
        <group key={d.key}>
          {/* A partner's life before the wedding: dashed, from their birth to where they join. */}
          {d.dashed.length > 1 && <Line points={d.dashed} color={d.color} lineWidth={1.8} dashed dashSize={0.35} gapSize={0.3} transparent opacity={0.75} />}
          {d.pts.length > 1 && <Line points={d.pts} color={d.color} lineWidth={d.faint ? 1.4 : 2.4} transparent opacity={d.faint ? 0.25 : d.faded ? 0.45 : 0.9} />}
        </group>
      ))}
    </group>
  );
}

/**
 * Each personal lane's name ("Family"), floating on the lane a little ahead of the camera so
 * it's always in view as you travel. Moved every frame, not re-rendered.
 */
function LaneNames({ scale, lines, onPick }: { scale: TimeScale; lines: LaneLine[]; onPick?: (key: string) => void }) {
  const { camera } = useThree();
  const groups = useRef<(THREE.Group | null)[]>([]);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(() => {
    lines.forEach((ln, i) => {
      // The nearest point ahead on the lane that's on screen (where the river bends, the
      // stretch just ahead of the camera can be off to the side).
      let at: [number, number, number] | null = null;
      for (const ahead of [9, 14, 20, 28, 38, 50]) {
        const s = Math.min(scale.sMax + 20, -camera.position.z + ahead);
        const year = scale.toYear(s);
        at = [meander(year) + ln.offset, 0.15, -s];
        v.set(...at).project(camera);
        if (v.z < 1 && Math.abs(v.x) < 0.8 && Math.abs(v.y) < 0.8) break;
      }
      if (at) groups.current[i]?.position.set(...at);
    });
  });
  return (
    <>
      {lines.map((ln, i) => (
        <group key={ln.key} ref={(g) => { groups.current[i] = g; }}>
          <Html center distanceFactor={16} zIndexRange={[4, 0]} style={{ pointerEvents: onPick ? 'auto' : 'none' }}>
            {onPick ? (
              <button className="lane-name" style={{ borderColor: ln.color, color: ln.color }} onClick={() => onPick(ln.key)} title={ln.key === 'world' ? 'Back to the main river' : `Open ${ln.name}`}>{ln.key === 'world' ? '↩ ' : ''}{ln.name}</button>
            ) : (
              <div className="lane-name" style={{ borderColor: ln.color, color: ln.color }}>{ln.name}</div>
            )}
          </Html>
        </group>
      ))}
    </>
  );
}

/** Drifting specks of light, for a sense of flow. Purely decorative, so they ignore the scale. */
function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = 1500;
  const positions = useMemo(() => {
    const base = makeScale(null);
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s = base.sMin + Math.random() * (base.sMax - base.sMin + 30);
      arr[i * 3] = riverX(s) + (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.3) * 3;
      arr[i * 3 + 2] = -s;
    }
    return arr;
  }, []);
  useFrame((_, dt) => {
    if (ref.current) ref.current.position.z -= dt * 0.6;
    if (ref.current && ref.current.position.z < -20) ref.current.position.z = 0;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#9fd3ff" transparent opacity={0.6} />
    </points>
  );
}

/** Year labels beside the full river, or the window's ticks (years / months / weeks / days) across it. */
function Ticks({ scale }: { scale: TimeScale }) {
  const w = scale.window;
  const at = (year: number) => ({ s: scale.toS(year), x: meander(year) });
  if (!w) {
    return (
      <group>
        {TICKS.map((y) => {
          const { s, x } = at(y);
          return (
            <Html key={y} position={[x - 9, 0, -s]} center distanceFactor={18} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
              <div className="tick">{formatYear(y)}</div>
            </Html>
          );
        })}
      </group>
    );
  }
  return (
    <group>
      {windowTicks(w).map((t) => {
        const { s, x } = at(t.year);
        return (
          <group key={`in-${t.year}`}>
            {/* A line across the river for major ticks; a short notch for minor ones. */}
            <Line
              points={t.major ? [[x - 9, 0.01, -s], [x + 9, 0.01, -s]] : [[x - 9, 0.01, -s], [x - 6.8, 0.01, -s]]}
              color={t.major ? '#7aa2ff' : '#4d5875'}
              lineWidth={t.major ? 1.2 : 1}
              transparent
              opacity={t.major ? 0.45 : 0.8}
            />
            <Html position={[x - 10, 0, -s]} center distanceFactor={14} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
              <div className={`tick small ${t.major ? '' : 'minor'}`}>{t.label}</div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

/**
 * An end cap at each edge of the window: a bright line across the river and a small panel
 * "End of period · Jun 1943" with Continue (slide the window along by its own length) and
 * Collapse (go back a step).
 */
function EndCaps({ scale, mobile, onContinue, onCollapse }: { scale: TimeScale; mobile: boolean; onContinue: (dir: 1 | -1) => void; onCollapse: () => void }) {
  const w = scale.window;
  if (!w) return null;
  const unit = w.tick === 'years' ? 'months' : 'days';
  return (
    <group>
      {([['start', w.start, -1], ['end', w.end, 1]] as const).map(([edge, year, dir]) => {
        const s = scale.toS(year);
        const x = meander(year);
        const when = formatAtUnit(edge === 'end' ? year - 1e-6 : year, unit);
        return (
          <group key={edge}>
            <Line points={[[x - 10.5, 0.03, -s], [x + 10.5, 0.03, -s]]} color="#7aa2ff" lineWidth={3} transparent opacity={0.95} />
            {/* Beside the river on desktop; in the middle of it on phones, where the river is wider than the screen. Fixed size, so it stays readable from afar. */}
            <Html position={[x + (mobile ? 0 : 13.5), 0.4, -s]} center zIndexRange={[8, 7]}>
              <div className={`end-cap ${edge}`} onPointerDown={(e) => e.stopPropagation()}>
                <div className="ec-title">{edge === 'start' ? 'Start of period' : 'End of period'} · <b>{when}</b></div>
                <div className="ec-buttons">
                  <button onClick={() => onContinue(dir)}>{dir < 0 ? '← Continue' : 'Continue →'}</button>
                  <button onClick={onCollapse}>Collapse</button>
                </div>
              </div>
            </Html>
          </group>
        );
      })}
    </group>
  );
}

/**
 * One event as its own bubble. On desktop it swells as the cursor comes near, and shows its
 * label then too. Outside the expanded window it's drawn faded, with no label.
 */
function EventNode({ ev, resolved, scale, onClick, highlighted, selected, showLabel, labelBelow = false, mobile, cursor, together = 1 }: {
  ev: TimelineEvent;
  resolved: ResolvedDate;
  scale: TimeScale;
  onClick: () => void;
  highlighted: boolean;
  selected: boolean;
  showLabel: boolean;
  labelBelow?: boolean; // the planner put the label under the bubble (the space above was taken)
  mobile: boolean;
  cursor: Cursor;
  /** How many bubbles sit on top of each other here (this one included). Over 1, the label says so. */
  together?: number;
}) {
  const [near, setNear] = useState(false);
  const group = useRef<THREE.Group>(null);
  const sphere = useRef<THREE.Mesh>(null);
  const mag = useRef(1);
  const wp = useMemo(() => new THREE.Vector3(), []);
  const debates = ev.topicIds.length;
  const hasMap = debates > 0;
  const imported = ev.provenance?.importedFrom === 'wikidata';
  const radius = hasMap ? 0.5 : imported ? 0.26 : 0.32;
  const xOf = useLaneX();
  const pos = place(scale, resolved.date.best, xOf(ev), 0.6);

  useFrame(({ camera, size, clock }, dt) => {
    // Magnifier: bigger the closer the cursor is (screen distance), eased so it feels smooth.
    let target = 1;
    let d = Infinity;
    const c = cursor.current;
    if (c && !mobile) {
      wp.set(...pos).project(camera);
      d = Math.hypot(((wp.x + 1) / 2) * size.width - c.x, ((1 - wp.y) / 2) * size.height - c.y);
      target = 1 + 0.9 * Math.max(0, 1 - d / MAGNIFY_RADIUS);
    }
    mag.current += (target - mag.current) * Math.min(1, dt * 10);
    group.current?.scale.setScalar(mag.current);
    const isNear = d < 30;
    if (isNear !== near) setNear(isNear);
    // Gentle breathing; bigger when selected or just jumped to.
    if (sphere.current) sphere.current.scale.setScalar((highlighted || selected ? 1.4 : 1) + Math.sin(clock.elapsedTime * 2 + resolved.date.best) * 0.06);
  });

  return (
    <group position={pos}>
      <group ref={group}>
        <mesh ref={sphere}>
          <sphereGeometry args={[radius, 24, 24]} />
          <meshStandardMaterial color={colorOf(ev)} emissive={highlighted || selected ? '#ffe066' : colorOf(ev)} emissiveIntensity={highlighted || selected ? 2 : hasMap ? 1.6 : 0.8} />
        </mesh>
        {hasMap && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.85, 0.03, 8, 48]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.6} />
          </mesh>
        )}
        <HitArea radius={radius * 1.2} minPx={mobile ? MIN_TAP_RADIUS.mobile : MIN_TAP_RADIUS.desktop} onClick={onClick} />
      </group>
      {(showLabel || near || highlighted || selected) && (
        <Html position={[0, (labelBelow && !near && !highlighted && !selected ? -1 : 1) * (radius * mag.current + 0.6), 0]} center distanceFactor={14} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className={`ev-label ${hasMap ? 'has-map' : ''} ${highlighted || selected ? 'highlighted' : ''} ${imported ? 'imported' : ''} ${ev.space ? 'personal' : ''}`} style={ev.space ? { borderColor: ev.space.color } : undefined}>
            {together > 1 && <b className="stack-badge">{together} events here</b>}
            <span>{formatShort(resolved.date)}</span> {ev.title}
            {resolved.disputed && <em className="disputed"> · date disputed</em>}
            {hasMap && <em> · {debates} debate{debates > 1 ? 's' : ''}</em>}
          </div>
        </Html>
      )}
    </group>
  );
}

/** Stable pseudo-random number in [0, 1) from a string, so dots don't jump between renders. */
function hash01(s: string, salt = 0): number {
  let h = 2166136261 ^ salt;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return ((h >>> 0) % 10000) / 10000;
}

/**
 * Small dots, all in one batch (one draw call for hundreds): events not important enough
 * for a bubble at this level, and — darker, with no hover label — everything outside the
 * expanded window. Other events are shrunk to nothing. The small sideways/up offset only
 * stops dots on the same day sitting on top of each other. On phones the dots aren't
 * tappable (far below 44px); choose a finer level and they become proper bubbles.
 */
function FaintDots({ events, faint, outside, resolved, scale, mobile, onSelect }: {
  events: TimelineEvent[];
  faint: Set<string>;
  outside: Set<string>;
  resolved: Map<string, ResolvedDate>;
  scale: TimeScale;
  mobile: boolean;
  onSelect: (id: string) => void;
}) {
  const xOf = useLaneX();
  const ref = useRef<THREE.InstancedMesh>(null);
  const [hover, setHover] = useState<number | null>(null);
  const points = useMemo(
    () =>
      events.map((ev) => faintDotPos(ev, resolved.get(ev.id)!.date.best, xOf, scale)),
    [events, resolved, scale, xOf],
  );

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    const color = new THREE.Color();
    events.forEach((ev, i) => {
      const out = outside.has(ev.id);
      const sc = out ? 0.7 : faint.has(ev.id) ? 1 : 0;
      mesh.setMatrixAt(i, m.makeScale(sc, sc, sc).setPosition(points[i]));
      mesh.setColorAt(i, color.set(colorOf(ev)).multiplyScalar(out ? 0.3 : 1));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere(); // needed so hover finds the instances
  }, [events, points, faint, outside]);

  if (events.length === 0) return null;
  const hoverable = (i: number | null) => i !== null && faint.has(events[i]?.id) && !outside.has(events[i]?.id);
  const hovered = hoverable(hover) ? events[hover!] : undefined;
  return (
    <group>
      <instancedMesh
        key={`${events.length}-${mobile}` /* instance count is fixed at creation; mobile changes hit-testing */}
        ref={ref}
        args={[undefined, undefined, events.length]}
        {...(mobile ? { raycast: () => null } : {})}
        onPointerMove={(e) => { e.stopPropagation(); setHover(e.instanceId ?? null); document.body.style.cursor = hoverable(e.instanceId ?? null) ? 'pointer' : 'auto'; }}
        onPointerOut={() => { setHover(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); if (!wasDrag(e) && e.instanceId !== undefined && hoverable(e.instanceId)) onSelect(events[e.instanceId].id); }}
      >
        {/* 20 triangles: at this size it looks round, and thousands of dots stay cheap to draw */}
        <icosahedronGeometry args={[0.09, 0]} />
        <meshBasicMaterial transparent opacity={0.45} />
      </instancedMesh>
      {hovered && (
        <Html position={points[hover!].toArray()} center distanceFactor={10} zIndexRange={[6, 0]} style={{ pointerEvents: 'none' }}>
          <div className="ev-label imported">
            <span>{formatShort(resolved.get(hovered.id)!.date)}</span> {hovered.title}
          </div>
        </Html>
      )}
    </group>
  );
}

/** A person or organisation, at the date they were born or founded. Faded outside the window. */
function EntityNode({ en, scale, onOpen, highlighted, mobile, outside: out }: {
  en: Dataset['entities'][number];
  scale: TimeScale;
  onOpen: () => void;
  highlighted: boolean;
  mobile: boolean;
  outside: boolean;
}) {
  const xOf = useLaneX();
  const [hover, setHover] = useState(false);
  const photo = useFileUrl(en.space?.photo);
  return (
    <group position={place(scale, en.founded.best, xOf(en), -0.1)}>
      {/* A person's photo from their family space: a round picture beside their marker. */}
      {photo && !out && (
        <Html position={[-0.75, 0.35, 0]} center distanceFactor={14} zIndexRange={[4, 0]} style={{ pointerEvents: 'none' }}>
          <img className="person-photo" src={photo} alt="" style={{ borderColor: en.space?.color }} />
        </Html>
      )}
      <mesh scale={highlighted ? 2.2 : hover ? 1.5 : 1}>
        <octahedronGeometry args={[0.22]} />
        <meshStandardMaterial color={en.space?.color ?? '#ffffff'} emissive={highlighted ? '#ffe066' : en.space?.color ?? '#8899aa'} emissiveIntensity={highlighted ? 2 : 0.6} transparent opacity={out ? 0.2 : 1} />
      </mesh>
      {!out && <HitArea radius={0.3} minPx={mobile ? MIN_TAP_RADIUS.mobile : MIN_TAP_RADIUS.desktop} onClick={onOpen} onOver={() => setHover(true)} onOut={() => setHover(false)} />}
      {!out && (hover || highlighted) && (
        <Html position={[0, 0.7, 0]} center distanceFactor={14} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <div className="en-label">{en.name} <span>· {en.space ? 'born' : 'founded'} {formatShort(en.founded)}</span></div>
        </Html>
      )}
    </group>
  );
}

/** Most bubbles and labels on screen at once; everything else is a faint dot until you zoom in. */
const SCREEN_BUDGET = { mobile: { maxBubbles: 60, maxLabels: 30 }, desktop: { maxBubbles: 150, maxLabels: 50 } };

/** How many imported people/organisations get a full diamond at once (the rest are faint markers). */
const ENTITY_BUDGET = { full: 25, expanded: 60 };

/**
 * Imported people and organisations that aren't among the most-covered in view: one instanced
 * mesh of small faint diamonds (cheap however many there are). On desktop, hover shows the name
 * and a click opens them. On phones they're smaller than a fingertip, so they aren't hit-tested
 * here: a tap on the river picks the nearest one on screen instead (DotTap).
 */
function EntityDots({ entities, scale, win, mobile, onOpen }: {
  entities: Dataset['entities'];
  scale: TimeScale;
  win: TimeScale['window'];
  mobile: boolean;
  onOpen: (id: string) => void;
}) {
  const xOf = useLaneX();
  const ref = useRef<THREE.InstancedMesh>(null);
  const [hover, setHover] = useState<number | null>(null);
  const points = useMemo(
    () =>
      entities.map((en) => entityDotPos(en, xOf, scale)),
    [entities, scale, xOf],
  );
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new THREE.Matrix4();
    entities.forEach((en, i) => {
      const sc = inside(win, en.founded.best) ? 1 : 0.6;
      mesh.setMatrixAt(i, m.makeScale(sc, sc, sc).setPosition(points[i]));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [entities, points, win]);

  if (entities.length === 0) return null;
  const hovered = hover !== null ? entities[hover] : undefined;
  return (
    <group>
      <instancedMesh
        key={`${entities.length}-${mobile}`}
        ref={ref}
        args={[undefined, undefined, entities.length]}
        {...(mobile ? { raycast: () => null } : {})}
        onPointerMove={(e) => { e.stopPropagation(); setHover(e.instanceId ?? null); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHover(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { e.stopPropagation(); if (!wasDrag(e) && e.instanceId !== undefined) onOpen(entities[e.instanceId].id); }}
      >
        <octahedronGeometry args={[0.1]} />
        <meshBasicMaterial color="#c9d2e6" transparent opacity={0.35} />
      </instancedMesh>
      {hovered && (
        <Html position={points[hover!].toArray()} center distanceFactor={10} zIndexRange={[6, 0]} style={{ pointerEvents: 'none' }}>
          <div className="en-label">{hovered.name} <span>· {hovered.kind === 'person' ? 'born' : 'founded'} {formatShort(hovered.founded)}</span></div>
        </Html>
      )}
    </group>
  );
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
type Picked = { pos: THREE.Vector3; kind: 'event' | 'entity'; id: string; title: string; sub: string; color: string } | null;

/**
 * Phones: faint event dots and people/organisation markers are smaller than a fingertip, so a tap
 * on the river (one that didn't hit a bubble) picks the nearest of them on screen, within a
 * fingertip's reach, and shows a small card saying what it is, with a button to open it.
 */
function DotTap({ tapRef, events, faint, outside, resolved, entities, win, scale, onOpenEvent, onOpenEntity }: {
  tapRef: MutableRefObject<((e: MouseEvent) => void) | undefined>;
  events: TimelineEvent[];
  faint: Set<string>;
  outside: Set<string>;
  resolved: Map<string, ResolvedDate>;
  entities: Dataset['entities'];
  win: TimeScale['window'];
  scale: TimeScale;
  onOpenEvent: (id: string) => void;
  onOpenEntity: (id: string) => void;
}) {
  const { camera, size, gl } = useThree();
  const xOf = useLaneX();
  const [picked, setPicked] = useState<Picked>(null);
  useEffect(() => setPicked(null), [win]); // a new view: the card would point at the wrong place
  useEffect(() => {
    tapRef.current = (e: MouseEvent) => {
      if (e.target !== gl.domElement) return; // a tap on a card or label, not on the river
      const rect = gl.domElement.getBoundingClientRect();
      const cands: Exclude<Picked, null>[] = [];
      for (const ev of events) {
        if (!faint.has(ev.id) || outside.has(ev.id)) continue;
        const d = resolved.get(ev.id)!.date;
        cands.push({ pos: faintDotPos(ev, d.best, xOf, scale), kind: 'event', id: ev.id, title: ev.title, color: colorOf(ev), sub: `${formatShort(d)} · ${cap(ev.field)} event` });
      }
      for (const en of entities) {
        if (!inside(win, en.founded.best)) continue;
        cands.push({ pos: entityDotPos(en, xOf, scale), kind: 'entity', id: en.id, title: en.name, color: '#c9d2e6', sub: `${en.kind === 'person' ? 'Person · born' : `${cap(en.kind)} · founded`} ${formatShort(en.founded)}` });
      }
      const v = new THREE.Vector3();
      const pts = cands.map((c) => {
        v.copy(c.pos).project(camera);
        return { x: ((v.x + 1) / 2) * size.width, y: ((1 - v.y) / 2) * size.height, visible: v.z < 1 && Math.abs(v.x) <= 1.05 && Math.abs(v.y) <= 1.05 };
      });
      const i = nearestWithin(pts, e.clientX - rect.left, e.clientY - rect.top);
      setPicked(i < 0 ? null : cands[i]);
    };
    return () => { tapRef.current = undefined; };
  });
  if (!picked) return null;
  return (
    <Html position={picked.pos.toArray()} center zIndexRange={[7, 0]}>
      <div className="dot-card" onPointerDown={(e) => e.stopPropagation()}>
        <div className="dot-card-head">
          <span className="dot-card-mark" style={{ color: picked.color }} aria-hidden>{picked.kind === 'entity' ? '◆' : '●'}</span>
          <b>{picked.title}</b>
          <button className="dot-card-x" onClick={() => setPicked(null)} aria-label="Close">✕</button>
        </div>
        <small>{picked.sub}</small>
        <button className="primary" onClick={() => { const p = picked; setPicked(null); (p.kind === 'entity' ? onOpenEntity : onOpenEvent)(p.id); }}>
          Open {picked.kind === 'entity' ? picked.sub.split(' ·')[0].toLowerCase() : 'event'}
        </button>
      </div>
    </Html>
  );
}

/**
 * Overlapping bubbles fanned out in a ring around where you clicked, in date order clockwise
 * from the top, each labelled with its date and title. Above the ring floats a button to
 * expand exactly their span. Picking one opens its menu.
 */
function FanRing({ events, resolved, at, onPick, onExpand, onExpandAll }: {
  events: TimelineEvent[]; // already sorted by date
  resolved: Map<string, ResolvedDate>;
  at: [number, number, number];
  onPick: (id: string) => void;
  onExpand: () => void; // just these events
  onExpandAll: () => void; // everything in their period
}) {
  const { camera, size } = useThree();
  const n = events.length;
  const R = fanRadius(n);
  const sp = new THREE.Vector3(...at).project(camera);
  const sx = ((sp.x + 1) / 2) * size.width;
  const sy = ((1 - sp.y) / 2) * size.height;
  const LABEL = size.width < 760 ? 175 : 225; // how far a button reaches from its dot
  // A narrow screen has no room for labels on both sides: put them all on the roomier side.
  const only = size.width < (R + LABEL) * 2 + 40 ? (sx < size.width / 2 ? 'right' : 'left') : undefined;
  // Tighter rows when there are lots (still ≥ 44px on phones).
  const row = size.width < 760 ? FAN_ROW : n > 16 ? 38 : FAN_ROW;
  const pos = fanPositions(n, R, only, row);
  const half = Math.max(R, ...pos.map((p) => Math.abs(p.y))) + 30;
  const box = half * 2;
  // Keep the buttons on screen: slide them (not the hub) sideways / up / down near an edge.
  const left = Math.min(...pos.map((p) => p.x - (p.side === 'left' ? LABEL : 13)));
  const right = Math.max(...pos.map((p) => p.x + (p.side === 'right' ? LABEL : 13)));
  const dx = Math.max(0, 8 - (sx + left)) - Math.max(0, sx + right - (size.width - 8));
  const topY = -half - 50; // "Expand these N events" sits above the ring…
  const bottomY = half + 22; // …and "Expand everything in this period" below it
  const dy = Math.max(0, 8 - (sy + topY)) - Math.max(0, sy + bottomY + 24 - (size.height - 8));
  const years = events.map((e) => resolved.get(e.id)!.date);
  const first = events[0];
  const last = events[n - 1];
  // The expand button sits over the middle of the labels (not the hub, which may be near an
  // edge), slid inwards so its whole width stays on screen. Width is estimated from its text.
  const expandText = `Expand these ${n} events · ${formatShort(years[0])} – ${formatShort(years[n - 1])}`;
  const btnHalf = Math.min(size.width - 32, size.width < 760 ? 320 : 9999, expandText.length * 7.4 + 34) / 2;
  const centre = sx + dx + (left + right) / 2;
  const btnX = Math.min(Math.max(centre, btnHalf + 8), size.width - btnHalf - 8) - sx + half;

  return (
    <Html position={at} center zIndexRange={[1000, 999]} style={{ pointerEvents: 'none' }}>
      <div className="fan" style={{ width: box, height: box }} role="menu" aria-label={`${n} overlapping events`} onPointerDown={(e) => e.stopPropagation()}>
        <svg className="fan-lines" width={box} height={box} aria-hidden>
          {pos.map((p, i) => <line key={i} x1={half} y1={half} x2={half + p.x + dx} y2={half + p.y + dy} />)}
        </svg>
        <div className="fan-hub" style={{ left: half, top: half }}>{n}</div>
        <button className="fan-expand" style={{ left: btnX, top: half + topY + dy, maxWidth: btnHalf * 2 }} onClick={onExpand} title="Just these events, on a river of their own">
          {expandText}
        </button>
        <button className="fan-expand fan-expand-all" style={{ left: btnX, top: half + bottomY + dy, maxWidth: btnHalf * 2 }} onClick={onExpandAll} title="The whole river between these dates">
          Expand everything in this period · {formatShort(years[0])} – {formatShort(years[n - 1])}
        </button>
        {events.map((ev, i) => {
          const p = pos[i];
          return (
            <button
              key={ev.id}
              role="menuitem"
              className={`fan-item ${p.side}` /* labels point away from the centre */}
              style={{ left: half + p.x + dx, top: half + p.y + dy }}
              onClick={() => onPick(ev.id)}
              title={ev === first ? 'Earliest' : ev === last ? 'Latest' : undefined}
            >
              <i style={{ background: colorOf(ev) }} />
              <span><small>{formatShort(resolved.get(ev.id)!.date)}</small> {ev.title}</span>
            </button>
          );
        })}
      </div>
    </Html>
  );
}

/**
 * Phones: the overlapping events as a curved list you can scroll, like the big-screen ring
 * but able to hold any number of events. Every event hangs off the count bubble at the left
 * edge; rows swing furthest out in the middle of the screen and tuck back in towards the top
 * and bottom, so the arc "rolls" as you scroll.
 *
 * The yellow "Expand these N events" box sits in the middle of the list (same style as on big
 * screens) and starts centred on screen, so it's the first thing you see.
 *
 * The river stays locked while this is open; ✕, a tap on empty space, picking an event or
 * expanding closes it.
 */
function FanSheet({ data, ids, onClose, onPick, onExpand, onExpandAll }: {
  data: Dataset;
  ids: string[]; // already sorted by date
  onClose: () => void;
  onPick: (id: string) => void;
  onExpand: () => void; // just these events
  onExpandAll: () => void; // everything in their period
}) {
  const events = ids.map((id) => data.events.find((e) => e.id === id)).filter((e): e is TimelineEvent => !!e);
  const dates = events.map((e) => resolveEventDate(e, data).date);
  const sheet = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  // Where each row sits right now: how far out along the arc (x) and its middle (y), in sheet pixels.
  const [layout, setLayout] = useState<{ w: number; h: number; rows: { x: number; y: number; d: number }[] }>({ w: 0, h: 0, rows: [] });

  // The two expand boxes go in the middle of the list: "these N events", then "everything in this period".
  const mid = Math.floor(events.length / 2);
  type Row = { kind: 'event'; i: number } | { kind: 'expand' } | { kind: 'expandAll' };
  const order: Row[] = [
    ...events.slice(0, mid).map((_, i): Row => ({ kind: 'event', i })),
    { kind: 'expand' },
    { kind: 'expandAll' },
    ...events.slice(mid).map((_, i): Row => ({ kind: 'event', i: i + mid })),
  ];
  const expandRow = mid;

  const HUB_X = 18; // the count bubble, half off the left edge like the ring's hub

  // Work out every row's place on the arc from where it is on screen.
  const measure = useCallback(() => {
    const el = sheet.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const h = box.height;
    const w = box.width;
    const reach = Math.min(w * 0.22, 120); // how far the middle of the arc swings out
    const next = rows.current.map((r) => {
      if (!r) return { x: HUB_X + 28, y: -999, d: 9 };
      const rb = r.getBoundingClientRect();
      const y = rb.top - box.top + rb.height / 2;
      const d = (y - h / 2) / (h / 2); // -1 at the top of the screen, 0 in the middle, 1 at the bottom
      const x = HUB_X + 28 + reach * Math.sqrt(Math.max(0, 1 - Math.min(1, d * d)));
      return { x, y, d };
    });
    setLayout({ w, h, rows: next });
  }, []);

  // Start with the expand box in the middle of the screen.
  useLayoutEffect(() => {
    const sc = scroller.current;
    const row = rows.current[expandRow];
    const below = rows.current[expandRow + 1];
    if (sc && row) sc.scrollTop = (below ? (row.offsetTop + below.offsetTop + below.offsetHeight) / 2 : row.offsetTop + row.offsetHeight / 2) - sc.clientHeight / 2;
    measure();
  }, [expandRow, measure]);

  // Re-measure on scroll (once per frame) and when the screen size changes.
  useEffect(() => {
    let frame = 0;
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; measure(); });
    };
    const sc = scroller.current;
    sc?.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      sc?.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, [measure]);

  if (!events.length) return null;
  const from = formatShort(dates[0]);
  const to = formatShort(dates[dates.length - 1]);
  const hubY = layout.h / 2;
  // A tap on empty space (not a pill) closes the list.
  const closeIfEmpty = (e: React.MouseEvent) => {
    const t = e.target as HTMLElement;
    if (t === e.currentTarget || t.classList.contains('fs-row') || t.classList.contains('fs-pad')) onClose();
  };

  return (
    <div ref={sheet} className="fan-sheet" role="dialog" aria-label={`${events.length} overlapping events`}>
      {/* Lines from the hub to every row that's on screen. */}
      <svg className="fs-lines" width={layout.w} height={layout.h} aria-hidden>
        {layout.rows.map((r, i) =>
          Math.abs(r.d) < 1.15 ? <line key={i} x1={HUB_X} y1={hubY} x2={r.x + 14} y2={r.y} className={order[i]?.kind === 'expand' ? 'to-expand' : order[i]?.kind === 'expandAll' ? 'to-expand-all' : ''} /> : null,
        )}
      </svg>
      <div className="fs-hub" style={{ left: HUB_X, top: hubY }} aria-hidden>{events.length}</div>

      <div ref={scroller} className="fs-scroll" onClick={closeIfEmpty}>
        <div className="fs-pad" />
        {order.map((row, k) => {
          const pos = layout.rows[k];
          const x = pos?.x ?? HUB_X + 28;
          const style = { transform: `translateX(${x}px)`, maxWidth: Math.max(160, layout.w - x - 12), opacity: pos ? Math.max(0.25, 1 - Math.max(0, Math.abs(pos.d) - 0.85) * 2) : 1 };
          return (
            <div key={row.kind === 'event' ? events[row.i].id : row.kind} className="fs-row" ref={(el) => { rows.current[k] = el; }}>
              {row.kind === 'expand' ? (
                <button className="fan-expand fs-expand" style={style} onClick={onExpand}>
                  ⤢ Expand these {events.length} events
                  <small>{from} – {to}</small>
                </button>
              ) : row.kind === 'expandAll' ? (
                <button className="fan-expand fan-expand-all fs-expand" style={style} onClick={onExpandAll}>
                  ⤢ Expand everything in this period
                  <small>{from} – {to}</small>
                </button>
              ) : (
                <button className="fan-item" style={style} onClick={() => onPick(events[row.i].id)}>
                  <i style={{ background: colorOf(events[row.i]) }} />
                  <span><small>{formatShort(dates[row.i])}</small> {events[row.i].title}</span>
                </button>
              )}
            </div>
          );
        })}
        <div className="fs-pad" />
      </div>

      <button className="fs-close" onClick={onClose} aria-label="Close this list">✕</button>
    </div>
  );
}

/** The menu for a selected bubble. The scale bar then expands time around it. */
function BubbleMenu({ ev, resolved, at, onOpen, onClose }: {
  ev: TimelineEvent;
  resolved: ResolvedDate;
  at: [number, number, number];
  onOpen: () => void;
  onClose: () => void;
}) {
  // Keep the menu on screen when its bubble is near an edge.
  const { camera, size } = useThree();
  const sx = ((new THREE.Vector3(...at).project(camera).x + 1) / 2) * size.width;
  const half = (size.width < 760 ? 250 : 230) / 2 + 12;
  const dx = Math.max(0, half - sx) - Math.max(0, sx + half - size.width);
  return (
    <Html position={[at[0], at[1] + 1.4, at[2]]} center zIndexRange={[31, 0]}>
      {/* Clicks on the menu stop here, so they never fall through to a bubble behind it. */}
      <div className="bubble-menu" role="dialog" aria-label={ev.title} style={{ transform: `translateX(${dx}px)` }} onPointerDown={(e) => e.stopPropagation()}>
        <div className="bm-head">
          <span><small>{formatShort(resolved.date)}</small><b>{ev.title}</b></span>
          <button className="x" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <button className="primary" onClick={onOpen}>{ev.business ? (ev.business.founding ? 'Open business map' : 'Open details') : ev.topicIds.length ? `Open debates (${ev.topicIds.length})` : 'Open details & links'}</button>
        {ev.business && <small className="bm-hint">Told by the business itself (verified).</small>}
        <small className="bm-hint">Pick Years, Months, Weeks or Days on the scale bar to expand time around this event.</small>
      </div>
    </Html>
  );
}

/** Everything inside the 3D canvas: camera, animations, level-of-detail planner and the river. */
function Scene(props: Props & { fan: FanState; setFan: (f: FanState) => void; dotTap: MutableRefObject<((e: MouseEvent) => void) | undefined>; pan: number }) {
  const { fan, setFan } = props;
  const { data, view, level, highlightId, selectedId, onSelect, mobile, showImported, onOpenEvent, onOpenEntity } = props;
  const { camera, size, gl } = useThree();
  const rig = mobile ? RIG.mobile : RIG.desktop;

  // ---- The scale being drawn, and the animation between scales ----
  const target = useMemo(() => makeScale(currentWindow(view.change.stack)), [view.change.stack]);
  const [display, setDisplay] = useState<TimeScale>(target); // what's on screen right now
  const displayRef = useRef(display);
  const pose = useRef<CameraPose>({ s: props.targetS, latC: 0, latL: 0 });
  const trans = useRef<{ from: TimeScale; to: TimeScale; start: CameraPose; aFrom: number; aTo: number; t0: number } | null>(null);
  const lastSeq = useRef(view.seq);
  const lastReported = useRef(Number.NaN);
  const lastReportAt = useRef(0);
  const sideways = useRef(0);
  const targetRef = useRef(props.targetS);
  targetRef.current = props.targetS;

  // A new request starts an animation from whatever is on screen now (even mid-animation).
  useLayoutEffect(() => {
    if (view.seq === lastSeq.current) return;
    lastSeq.current = view.seq;
    const { aFrom, aTo } = anchorMoments(view.change.anchor, pose.current, displayRef.current);
    trans.current = { from: displayRef.current, to: target, start: { ...pose.current }, aFrom, aTo, t0: performance.now() };
  }, [view.seq, view.change.anchor, target]);

  // Slide the camera towards the highlighted item's lane: most of the way on phones, a little on desktop.
  const byId = useMemo(() => new Map(data.events.map((e) => [e.id, e])), [data.events]);
  // A personal lane is beyond a phone's screen, so on phones the camera goes all the way to it.
  // `sideFocus` (a lane chosen in the legend) wins over the highlighted item.
  const focusItem = highlightId ? (byId.get(highlightId) ?? data.entities.find((e) => e.id === highlightId)) : undefined;
  const autoSide = focusItem ? props.lanes.xOf(focusItem) * (mobile ? (focusItem.space ? 1 : 0.8) : 0.3) : 0;
  // Dragging left or right pans across the lanes (`pan`), on top of wherever the focus puts the camera.
  const sidewaysTarget = Math.max(-props.lanes.extent, Math.min(props.lanes.extent, (props.sideFocus ?? autoSide) + props.pan));

  /** Put the camera where `pose` says, for the scale currently drawn, and report the time there. */
  const applyCamera = () => {
    const f = cameraFrame(pose.current, displayRef.current, rig, sideways.current);
    camera.position.set(...f.position);
    camera.lookAt(...f.look);
    camera.updateMatrixWorld(); // so labels placed this frame use the new camera too
    // Tell the page the camera's time at most every REPORT_MS: each report re-renders the whole
    // page (header, overview bar and this river), and doing that every frame made scrolling
    // jolt on phones. Applied every frame, so the last position is always reported once it settles.
    const s = pose.current.s;
    const now = performance.now();
    if (!(Math.abs(s - lastReported.current) < 0.02) && now - lastReportAt.current >= REPORT_MS) {
      lastReported.current = s;
      lastReportAt.current = now;
      props.onCameraTime(cameraTime(pose.current, displayRef.current));
    }
  };

  // During an animation each new scale is drawn by React a moment after we choose it. The
  // matching camera pose waits here (`pending`) and is applied in the same update that moves
  // the bubbles, so the camera and the river never get out of step (that would jitter).
  const pending = useRef<{ scale: TimeScale; pose: CameraPose } | null>(null);
  useLayoutEffect(() => {
    if (pending.current?.scale === display) {
      pose.current = pending.current.pose;
      pending.current = null;
    }
    displayRef.current = display;
    applyCamera();
  }, [display]); // eslint-disable-line react-hooks/exhaustive-deps

  const sidePathRef = useRef(props.sidePath);
  sidePathRef.current = props.sidePath;
  useFrame((_, dt) => {
    // On a family-history river the camera follows the line of descent sideways as you travel.
    const path = sidePathRef.current;
    const goal = path?.length
      ? Math.max(-props.lanes.extent, Math.min(props.lanes.extent, slotAlong(path, cameraTime(pose.current, displayRef.current)) * THREAD_SPACING + props.pan))
      : sidewaysTarget;
    sideways.current += (goal - sideways.current) * Math.min(1, dt * 2);
    const t = trans.current;
    if (t) {
      const u = (performance.now() - t.t0) / EXPAND_MS;
      const e = easeOut(u);
      const scaleNow = u >= 1 ? t.to : blendScales(t.from, t.to, e);
      const poseNow = transitionPose(t.start, t.from, scaleNow, t.aFrom, t.aTo, u >= 1 ? 1 : e, rig);
      pending.current = { scale: scaleNow, pose: poseNow };
      setDisplay(scaleNow); // the camera follows in the layout effect, together with the bubbles
      if (u >= 1) {
        trans.current = null;
        props.setTargetS(poseNow.s); // stay exactly here afterwards
        targetRef.current = poseNow.s;
      }
      return;
    }
    // Normal travel: ease towards the target.
    pose.current.s += (targetRef.current - pose.current.s) * Math.min(1, dt * 3);
    applyCamera();
  });

  // ---- Dates, importance and which events are drawn ----
  const resolved = useMemo(() => resolveAllDates(data), [data]);
  const importance = useMemo(() => importanceMap(data), [data]);
  // Focused on a space: only its items are drawn; the world and other spaces are single lines.
  const focus = props.lanes.focus;
  const events = useMemo(
    () => data.events.filter((e) => (focus ? (props.lanes.inFocus?.(e) ?? e.space?.id === focus) : showImported || e.provenance?.importedFrom !== 'wikidata')),
    [data.events, showImported, focus, props.lanes],
  );
  const win = display.window;
  const outside = useMemo(() => new Set(events.filter((e) => !inside(win, resolved.get(e.id)!.date.best)).map((e) => e.id)), [events, resolved, win]);

  // ---- Level of detail: a few times a second, project events to the screen and plan them. ----
  const [plan, setPlan] = useState<RiverPlan>({ bubbles: [], faint: [], stacks: [] });
  const planRef = useRef(plan);
  planRef.current = plan;
  const lastKey = useRef('');
  const sinceLast = useRef(1);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  const up = useMemo(() => new THREE.Vector3(), []);
  useEffect(() => { sinceLast.current = 1; }, [display, level, highlightId, events, mobile]); // re-plan right away

  useFrame((_, dt) => {
    sinceLast.current += dt;
    if (sinceLast.current < 0.2) return;
    sinceLast.current = 0;
    const fovTan = Math.tan(((camera as THREE.PerspectiveCamera).fov * Math.PI) / 360);
    const scale = displayRef.current;
    const items: ScreenItem[] = [];
    const offscreen: string[] = [];
    for (const ev of events) {
      if (outside.has(ev.id)) continue; // drawn as dim dots, never bubbles
      tmp.set(...place(scale, resolved.get(ev.id)!.date.best, props.lanes.xOf(ev), 0.6));
      up.copy(tmp).setY(tmp.y + 1);
      const dist = camera.position.distanceTo(tmp);
      tmp.project(camera);
      up.project(camera);
      if (dist > VIEW_DISTANCE || tmp.z > 1 || Math.abs(tmp.x) > 1.15 || Math.abs(tmp.y) > 1.15) {
        offscreen.push(ev.id);
        continue;
      }
      const pxPerUnit = size.height / (2 * dist * fovTan);
      const upPx = Math.abs(up.y - tmp.y) * (size.height / 2); // screen pixels per unit straight up here
      const labelScale = 14 / (2 * fovTan * dist); // how drei's <Html distanceFactor={14}> scales a label here
      const score = importance.get(ev.id)!.score;
      const radius = ev.topicIds.length ? 0.5 : ev.provenance?.importedFrom === 'wikidata' ? 0.26 : 0.32;
      items.push({
        id: ev.id,
        x: ((tmp.x + 1) / 2) * size.width,
        y: ((1 - tmp.y) / 2) * size.height,
        r: radius * pxPerUnit,
        importance: score,
        major: score >= LOD_THRESHOLD[level],
        pinned: ev.id === highlightId,
        // These mirror where EventNode draws its label, so the planner can tell which collide.
        // A quiet event (a child's birth on a person's river) keeps its dot but takes no label room.
        labelW: props.quietIds?.has(ev.id) ? 1 : ((ev.title.length + 10) * 6.8 + 18) * labelScale,
        labelH: props.quietIds?.has(ev.id) ? 1 : 24 * labelScale,
        labelLift: (radius + 0.6) * upPx,
      });
    }
    const p = planScreen(items, { minRadius: mobile ? MIN_TAP_RADIUS.mobile : MIN_TAP_RADIUS.desktop, gap: 0, ...(mobile ? SCREEN_BUDGET.mobile : SCREEN_BUDGET.desktop) });
    p.faint.push(...offscreen);
    const key = planKey(p);
    if (key !== lastKey.current) {
      lastKey.current = key;
      setPlan(p);
    }
  });

  // ---- Fan-out rings and the bubble menu ----
  const cursor = useRef<{ x: number; y: number } | null>(null);
  const posOf = (id: string) => place(display, resolved.get(id)!.date.best, props.lanes.xOf(byId.get(id)!), 0.6);

  const bubbleClick = (id: string) => {
    const stack = overlapping(planRef.current, id);
    onSelect(null);
    if (stack.length) {
      // Overlapping: fan them out, earliest first (they go round clockwise from the top).
      const sorted = [...stack].sort((a, b) => resolved.get(a)!.date.best - resolved.get(b)!.date.best);
      setFan({ ids: sorted, at: posOf(id) });
    } else {
      setFan(null);
      onSelect(id);
    }
  };

  // The menu closes on a click elsewhere, Escape, or scrolling. The ring does NOT close on a
  // scroll: while it's open the river is locked (see River below), so scrolling never loses it.
  // Only its dim backdrop, its ✕, Escape or picking something closes it.
  useEffect(() => {
    if (!selectedId && !fan) return;
    const outsideClick = (e: Event) => {
      if (!(e.target instanceof Element) || !e.target.closest('.fan, .fan-sheet, .bubble-menu, .scene-dim')) onSelect(null);
    };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setFan(null); onSelect(null); } };
    window.addEventListener('pointerdown', outsideClick, true);
    window.addEventListener('wheel', outsideClick, true);
    window.addEventListener('keydown', esc);
    return () => {
      window.removeEventListener('pointerdown', outsideClick, true);
      window.removeEventListener('wheel', outsideClick, true);
      window.removeEventListener('keydown', esc);
    };
  }, [selectedId, fan, onSelect, setFan]);
  useEffect(() => { setFan(null); }, [view.seq, setFan]);

  // The cursor, for the hover magnifier (desktop only).
  useEffect(() => {
    if (mobile) return;
    const el = gl.domElement;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      cursor.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const leave = () => { cursor.current = null; };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [gl, mobile]);

  // People and organisations. Hand-picked and personal ones always get a full diamond; of the
  // thousands from the Wikidata import, only the most-covered few in view do (plus a highlighted
  // one) and the rest are faint markers, so the river stays fast on a phone.
  const { entityNodes, entityDots } = useMemo(() => {
    const dated = data.entities.filter((en) => !en.space?.undated && !en.undated /* no birth date: nowhere to draw them */ && (!focus || (props.lanes.inFocus?.(en) ?? en.space?.id === focus)));
    const imported = (en: Dataset['entities'][number]) => en.provenance?.importedFrom === 'wikidata';
    const bulk = showImported ? dated.filter(imported) : [];
    const budget = level === 'full' ? ENTITY_BUDGET.full : ENTITY_BUDGET.expanded;
    const major = new Set(
      bulk
        .filter((en) => inside(win, en.founded.best))
        .sort((a, b) => (b.provenance?.sitelinks ?? 0) - (a.provenance?.sitelinks ?? 0))
        .slice(0, budget)
        .map((en) => en.id),
    );
    if (highlightId) major.add(highlightId);
    return {
      entityNodes: [...dated.filter((en) => !imported(en)), ...bulk.filter((en) => major.has(en.id))],
      entityDots: bulk.filter((en) => !major.has(en.id)),
    };
  }, [data.entities, showImported, level, win, highlightId, focus, props.lanes]); // eslint-disable-line react-hooks/exhaustive-deps

  const faint = useMemo(() => new Set(plan.faint), [plan]);
  const selectedEv = selectedId ? byId.get(selectedId) : undefined;
  const fanEvents = fan ? fan.ids.map((id) => byId.get(id)!).filter(Boolean) : [];

  return (
    <LaneCtx.Provider value={props.lanes.xOf}>
      <color attach="background" args={['#05070f']} />
      <fog attach="fog" args={['#05070f', 20, 90]} />
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 10, 0]} intensity={1} />
      <Stars radius={150} depth={60} count={3000} factor={4} fade speed={0.5} />
      <Lanes scale={display} layout={props.lanes} onPick={props.onPickLane} />
      {props.lifelines && <Lifelines scale={display} lines={props.lifelines} />}
      {props.branches && <Branches scale={display} branches={props.branches} onBranch={props.onBranch} />}
      <Particles />
      <Ticks scale={display} />
      {!props.lockYears && <EndCaps scale={display} mobile={mobile} onContinue={props.onContinue} onCollapse={props.onCollapse} />}

      {plan.bubbles.map(({ id, showLabel, labelBelow }) => {
        const ev = byId.get(id);
        if (!ev || outside.has(id)) return null;
        const r = resolved.get(id)!;
        // Bubbles drawn on top of each other look like one: the label counts them, so a tap that
        // opens a list of two doesn't look like one went missing.
        const together = props.countOverlaps && showLabel ? overlapping(plan, id).length : 0;
        return (
          <group key={id}>
            <EventNode ev={ev} resolved={r} scale={display} onClick={() => bubbleClick(id)} highlighted={highlightId === id} selected={selectedId === id} showLabel={showLabel && !props.quietIds?.has(id)} labelBelow={labelBelow} mobile={mobile} cursor={cursor} together={together} />
            {/* A made-up marker (an estimated birth, "together by about…") gets no span: its range is only a guess, and a decades-long line reads as a thread of its own. */}
            {spanVisible(r.date, display) && !ev.id.includes(`:${VIRTUAL}`) && <UncertaintySpan resolved={r} lane={props.lanes.xOf(ev)} color={colorOf(ev)} y={0.6} scale={display} dim={!!ev.provenance} slim={props.slimSpans} />}
          </group>
        );
      })}

      <FaintDots events={events} faint={faint} outside={outside} resolved={resolved} scale={display} mobile={mobile} onSelect={(id) => { setFan(null); onSelect(id); }} />

      {entityNodes.map((en) => (
        <EntityNode key={en.id} en={en} scale={display} onOpen={() => onOpenEntity(en.id)} highlighted={highlightId === en.id} mobile={mobile} outside={!inside(win, en.founded.best)} />
      ))}
      <EntityDots entities={entityDots} scale={display} win={win} mobile={mobile} onOpen={onOpenEntity} />
      {mobile && (
        <DotTap tapRef={props.dotTap} events={events} faint={faint} outside={outside} resolved={resolved} entities={entityDots} win={win} scale={display}
          onOpenEvent={(id) => { setFan(null); onSelect(id); }} onOpenEntity={onOpenEntity} />
      )}

      {fan && !mobile && (
        <FanRing
          events={fanEvents}
          resolved={resolved}
          at={fan.at}
          onPick={(id) => { setFan(null); onSelect(id); }}
          onExpand={() => { setFan(null); props.onShowCluster(fan.ids); }}
          onExpandAll={() => { setFan(null); props.onExpandCluster(fan.ids); }}
        />
      )}
      {selectedEv && !fan && (
        <BubbleMenu
          ev={selectedEv}
          resolved={resolved.get(selectedEv.id)!}
          at={posOf(selectedEv.id)}
          onOpen={() => { onSelect(null); onOpenEvent(selectedEv.id); }}
          onClose={() => onSelect(null)}
        />
      )}
    </LaneCtx.Provider>
  );
}

export function River(props: Props) {
  const { setTargetS, mobile, view, onStep } = props;
  const wrap = useRef<HTMLDivElement>(null);
  const stepRef = useRef(onStep);
  stepRef.current = onStep;
  const topicOpen = useRef(false);
  topicOpen.current = !!props.topic;
  const scale = useMemo(() => makeScale(currentWindow(view.change.stack)), [view.change.stack]);
  // The fanned-out cluster lives here (not in the 3D scene) so the page-level dim layer can see it.
  const [fan, setFan] = useState<FanState>(null);
  // A tap that hit nothing in 3D goes to DotTap (phones), which finds the dot it meant.
  const dotTap = useRef<((e: MouseEvent) => void) | undefined>(undefined);
  const fanOpen = useRef(false);
  fanOpen.current = !!fan;
  // Where the last press started, so a drag that ends on empty water isn't taken as a tap there.
  const pressAt = useRef<{ x: number; y: number } | null>(null);
  // How far the river has been dragged sideways, across its lanes. Back to the middle when the
  // lanes change (a space focused or left) or something new is highlighted.
  const [pan, setPan] = useState(0);
  const extent = useRef(props.lanes.extent);
  extent.current = props.lanes.extent;
  useEffect(() => setPan(0), [props.lanes.focus, props.highlightId, props.sidePath]);

  // Scroll / drag / swipe / arrow keys travel through time; + / − step the scale bar.
  // While a cluster is fanned out, the river is locked: scrolling or swiping moves the list
  // of events instead, so you can reach every one (and the expand button) without losing it.
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const lock = props.lockYears;
    const [lo, hi] = lock ? lockRange(scale, lock, mobile ? LOCK_MARGIN.mobile : LOCK_MARGIN.desktop) : [scale.sMin, scale.sMax];
    const clamp = (s: number) => Math.max(lo, Math.min(hi, s));
    const typing = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
    const onWheel = (e: WheelEvent) => {
      if (fanOpen.current) return; // let the event list scroll instead
      e.preventDefault();
      stopFling();
      setTargetS((s) => clamp(s + e.deltaY * 0.015));
    };
    // On phones the river follows your finger (one pixel of drag moves it about one pixel on screen),
    // and a flick carries on and slows to a stop, so you can move a little to read a family's
    // events or flick to cross centuries. With a mouse, dragging scrubs as before.
    const perPx = () => (mobile ? groundPerPixel(RIG.mobile, 70, el.clientHeight) : 0.15);
    // Left and right pan across the lanes (a family's people, the world's lines); each drag goes
    // one way or the other, decided once it has moved a little.
    const perPxX = () => sidewaysPerPixel(mobile ? RIG.mobile : RIG.desktop, mobile ? 70 : 60, el.clientHeight);
    let axis: 'x' | 'y' | null = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let lastY: number | null = null;
    let lastT = 0;
    let vel = 0; // scale units per millisecond, from the last moves
    let fling = 0; // animation frame of a running flick
    const stopFling = () => { if (fling) cancelAnimationFrame(fling); fling = 0; };
    const down = (e: PointerEvent) => {
      stopFling();
      pressAt.current = { x: e.clientX, y: e.clientY };
      lastY = fanOpen.current ? null : e.clientY;
      lastX = startX = e.clientX;
      startY = e.clientY;
      axis = null;
      lastT = performance.now();
      vel = 0;
    };
    const move = (e: PointerEvent) => {
      if (lastY === null) return;
      axis ??= dragAxis(e.clientX - startX, e.clientY - startY);
      if (axis === null) return;
      if (axis === 'x') {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        const lim = extent.current + 2;
        setPan((p) => Math.max(-lim, Math.min(lim, p - dx * perPxX())));
        return;
      }
      const now = performance.now();
      // Later times are further up the screen, so pulling the river down brings them towards
      // you: the river moves with your finger, like any list on a phone.
      const ds = (mobile ? e.clientY - lastY : lastY - e.clientY) * perPx();
      const dt = now - lastT;
      if (dt > 0) vel = 0.7 * (ds / dt) + 0.3 * vel;
      lastY = e.clientY;
      lastT = now;
      setTargetS((s) => clamp(s + ds));
    };
    const up = () => {
      const flick = mobile && axis === 'y' && lastY !== null && performance.now() - lastT < 80 && Math.abs(vel) > 0.002;
      lastY = null;
      if (!flick) return;
      let prev = performance.now();
      const step = (now: number) => {
        const dt = Math.min(50, now - prev);
        prev = now;
        const ds = vel * dt;
        vel = flingDecay(vel, dt);
        setTargetS((s) => clamp(s + ds));
        fling = Math.abs(vel) > 0.0005 ? requestAnimationFrame(step) : 0;
      };
      fling = requestAnimationFrame(step);
    };
    const key = (e: KeyboardEvent) => {
      if (typing(e.target) || topicOpen.current || fanOpen.current) return; // not while typing, or while a map or event list is open
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') setTargetS((s) => clamp(s + 5));
      if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') setTargetS((s) => clamp(s - 5));
      if (e.key === '+' || e.key === '=') stepRef.current(1);
      if (e.key === '-' || e.key === '_') stepRef.current(-1);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    window.addEventListener('keydown', key);
    return () => {
      stopFling();
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
      window.removeEventListener('keydown', key);
    };
  }, [setTargetS, mobile, scale, props.lockYears]);

  return (
    <div ref={wrap} className={`river ${props.lockYears ? 'person-river' : ''}`} style={{ touchAction: 'none' }}>
      <Canvas camera={{ fov: mobile ? 70 : 60, near: 0.1, far: 400 }} dpr={mobile ? [1, 1.5] : [1, 2]} onPointerMissed={(e) => { const p = pressAt.current; if (!p || Math.hypot(e.clientX - p.x, e.clientY - p.y) <= TAP_SLOP) dotTap.current?.(e); }}>
        {props.topic ? <TopicScene {...props.topic} /> : <Scene {...props} fan={fan} setFan={setFan} dotTap={dotTap} pan={pan} />}
      </Canvas>
      {/* While a cluster is fanned out, dim everything else; a click on the dim closes the ring. */}
      {fan && !props.topic && <div className="scene-dim" onPointerDown={() => setFan(null)} />}
      {fan && !props.topic && mobile && (
        <FanSheet
          data={props.data}
          ids={fan.ids}
          onClose={() => setFan(null)}
          onPick={(id) => { setFan(null); props.onSelect(id); }}
          onExpand={() => { setFan(null); props.onShowCluster(fan.ids); }}
          onExpandAll={() => { setFan(null); props.onExpandCluster(fan.ids); }}
        />
      )}
    </div>
  );
}
