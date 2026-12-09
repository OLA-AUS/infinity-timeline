// The top-level screen. Holds the app's state and wires the pieces together:
//   River (3D timeline)  →  click an event  →  ClaimMap (mind map)  →  SourcePanel (provenance)
// plus the time-scale controls (ScaleBar, Breadcrumb, OverviewBar) and search (SearchBar).
//
// Time scale: `view` holds the stack of steps the river is showing (full river, expanded
// periods, a Years/Months/Weeks/Days window — src/lib/viewStack.ts) and where the camera
// should end up after the latest change. The river does the animation and camera maths
// (src/lib/cameraAnchor.ts); when it's done it sets `targetS` — the camera's distance along
// the river in the new scale — so nothing moves afterwards. `cameraYear` is the time at the
// camera, shown in the big date readout.
//
// Topic rivers: while a claim map is open, the 3D view shows the topic river of an
// "anchor" event (src/lib/related.ts). `topicPos` is where you are along it, in stops;
// gliding changes it, and whichever stop is nearest becomes the map's centre. Clicking a
// linked bubble or a branch point makes a new anchor. `trail` records each centre you've
// visited and how, for the breadcrumb.
//
// Personal spaces: `world` is the public data (seed + data/ files). The spaces on this device
// (IndexedDB, src/lib/usePersonalSpaces.ts) are merged on top of it as extra lanes, so `data`
// is what everything else sees. Votes on personal items are saved back into their space.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { seed } from './data/seed';
import { loadRepoData, mergeDatasets } from './data/repoData';
import type { Dataset, Field, FuzzyDate, TimelineEvent } from './types';
import { FIELDS } from './types';
import { River, type ViewRequest } from './components/River';
import { ClaimMap, type Focus, type TrailStep } from './components/ClaimMap';
import { buildGraph, topicRiver, type Edge, type TopicRiver } from './lib/related';
import { SourcePanel, type PanelTarget } from './components/SourcePanel';
import { Breadcrumb, OverviewBar, ScaleBar } from './components/TimeNav';
import { SearchBar } from './components/SearchBar';
import { SpacesPanel } from './components/SpacesPanel';
import { SuggestEvent } from './components/SuggestEvent';
import { PersonPanel } from './components/PersonPanel';
import { buildWorldIndex } from './lib/familyLinks';
import { dateWords } from './lib/familyResearch';
import { suggestionFromFamily, type SuggestInput } from './lib/suggest';
import { BusinessForm } from './components/BusinessForm';
import { BusinessPanel } from './components/BusinessPanel';
import { ownRiver } from './lib/business';
import { usePersonalSpaces } from './lib/usePersonalSpaces';
import { parsePid, pid, PERSONAL_PREFIX, updateSpace, votePersonal, withSpaces } from './lib/personal';
import { useRiverLines } from './lib/useRiverLines';
import { maxLines, visibleLines } from './lib/riverLines';
import { LinesSheet } from './components/LinesSheet';
import { LOCK_MARGIN, lockRange } from './lib/cameraAnchor';
import { ancestryRiver, lineage, oldestAncestor, estimateBirths, personRiver, virtualPerson, VIRTUAL, wholeFamilyRiver, withEstimates, type PersonRiver } from './lib/personRiver';
import { setRiverStraight } from './lib/time';
import { presetFor } from './lib/spacePresets';
import { formatShort } from './lib/dates';
import { clusterLabel, clusterRiver, clusterTheme, resultsDataset, resultYears, riverLabel, type ResultsRiver } from './lib/resultsRiver';
import { laneLayout, MINE, MINE_COLOR } from './lib/laneLayout';
import type { SpaceTag } from './types';
import { FAMILY_KIND_COLOR, FIELD_COLOR, fieldLabel, laneX } from './lib/time';
import { importanceMap } from './lib/importance';
import { resolveEventDate } from './lib/dateDispute';
import { formatForWindow, makeScale, SCALE_LEVELS, type ScaleLevel } from './lib/timeScale';
import {
  chooseLevel,
  collapse,
  continueWindow,
  followTarget,
  FOLLOW_MARGIN,
  crumbs,
  currentLevel,
  currentWindow,
  expandCluster,
  FULL_RIVER,
  goToStep,
  levelForPrecision,
  periodAvailable,
  type ViewChange,
  type ViewStack,
} from './lib/viewStack';
import type { SearchResult } from './lib/search';
import { visibleRange } from './lib/bulk';
import { useBulkData } from './lib/useBulkData';

/** Screens narrower than this get the mobile "dive" layout and bigger tap targets. */
const MOBILE_WIDTH = 760;
/** Where the relevance slider starts: direct links plus strong two-step connections. */
const DEFAULT_RELEVANCE = 0.4;
/** The breadcrumb trail keeps this many steps. */
const MAX_TRAIL = 12;
/** How a family person's river is shown: their life, everyone descended from them, or their family history. */
type PersonMode = 'life' | 'whole' | 'ancestry';
/** On a person's river the scale bar is about them: their whole span, then years and months (no full river to get lost in). */
const PERSON_LEVELS: ScaleLevel[] = ['period', 'years', 'months'];
const PERSON_SPAN_LABEL: Record<PersonMode, string> = { life: 'Whole life', whole: 'Whole family', ancestry: 'Whole history' };

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));
/** Which stop an event is on a topic river (the river's start if it isn't on it). */
const stopOf = (r: TopicRiver, id: string) => {
  const i = r.stops.findIndex((s) => s.eventId === id);
  return i >= 0 ? i : Math.max(0, r.stops.findIndex((s) => s.eventId === r.anchorId));
};

export default function App() {
  // Demo seed + real data files from data/, merged once at start-up.
  const initial = useMemo(() => mergeDatasets(seed, loadRepoData()), []);
  const [world, setWorld] = useState<Dataset>(initial);
  // Personal spaces, only on this device, merged in as extra lanes.
  const personal = usePersonalSpaces();
  const laneTags = useMemo<SpaceTag[]>(() => personal.spaces.filter((s) => !s.hidden).map((s, lane) => ({ id: s.id, name: s.name, color: s.color, lane })), [personal.spaces]);
  // Which world lines the river shows, and their order (chosen on this device; src/lib/riverLines.ts).
  const [mobile, setMobile] = useState(window.innerWidth < MOBILE_WIDTH);
  // At most five world lines on a phone, seven on a bigger screen (plus your own rivers' line).
  const maxL = maxLines(mobile);
  const lines = useRiverLines(maxL);
  const shownFields = useMemo(() => visibleLines(lines.prefs, lines.peek, maxL), [lines.prefs, lines.peek, maxL]);
  const linesOn = lines.prefs.order.filter((f) => !lines.prefs.hidden.includes(f)).length;
  const [linesOpen, setLinesOpen] = useState(false);
  const [spacesOpen, setSpacesOpen] = useState(false);
  const [suggestInitial, setSuggestInitial] = useState<Partial<SuggestInput> | undefined>(undefined);
  // Where the My rivers drawer opens: a space and one of its Add forms (null = the list).
  const [spacesStart, setSpacesStart] = useState<{ spaceId: string; add?: 'event' | 'person' | 'source' | 'resource' } | null>(null);
  const [suggestOpen, setSuggestOpen] = useState(false);
  const [businessFormOpen, setBusinessFormOpen] = useState(false);
  // A business's map (its founding mind map, or an event on its own river): src/lib/business.ts.
  const [bizPanel, setBizPanel] = useState<{ id: string; eventId?: string } | null>(null);
  const openSpaces = (start: typeof spacesStart = null) => { setSuggestOpen(false); setBusinessFormOpen(false); setLinesOpen(false); setSpacesStart(start); setSpacesOpen(true); };
  // A space chosen from its chip (shown as the full river, its people as lifelines; the world and
  // other spaces shrink to single lines beside it), 'world' = back to the main river, or null =
  // the camera follows the highlighted item.
  const [laneFocus, setLaneFocus] = useState<string | null>(null);
  // "Show all N on their own river" from search: the river shows only those results.
  const [resultsRiver, setResultsRiver] = useState<ResultsRiver | null>(null);
  /** The span a results river was opened over (its events, plus a little either side). */
  const [riverWindow, setRiverWindow] = useState<{ start: number; end: number } | null>(null);
  /** Set while asking "leaving the selected events?": the time the river was scrolled to. */
  const [leaving, setLeaving] = useState<number | null>(null);
  const focusSpace = personal.spaces.find((s) => s.id === laneFocus && !s.hidden);
  // A family is shown one person at a time (src/lib/personRiver.ts): their life down the middle,
  // partners alongside, children branching off to dive into ('life'), the whole family from them
  // down ('whole'), or their family history: every known ancestor flowing into them ('ancestry').
  // A diary is one line with every entry on it.
  const isFamily = !!focusSpace && !presetFor(focusSpace.kind).line;
  const [personView, setPersonView] = useState<{ spaceId: string; id: string; mode: PersonMode } | null>(null);
  const familyStart = useMemo(
    () => (isFamily ? oldestAncestor(focusSpace!.people, estimateBirths(focusSpace!.people, focusSpace!.events)) : null),
    [isFamily, focusSpace],
  );
  const personId = isFamily ? (personView?.spaceId === focusSpace!.id && focusSpace!.people.some((p) => p.id === personView.id && !p.archived) ? personView.id : familyStart) : null;
  const personMode: PersonMode = personView && personView.id === personId ? personView.mode : 'life';
  const wholeFamily = personMode !== 'life';
  const pr: PersonRiver | null = useMemo(() => {
    if (!isFamily || !personId) return null;
    const now = new Date().getFullYear();
    const make = personMode === 'whole' ? wholeFamilyRiver : personMode === 'ancestry' ? ancestryRiver : personRiver;
    return make(focusSpace!.people, focusSpace!.events, personId, now);
  }, [isFamily, focusSpace, personId, personMode]);
  const family = pr?.layout ?? null;
  const quietIds = useMemo(() => (pr && focusSpace ? new Set([...pr.quiet].map((id) => pid(focusSpace.id, id))) : undefined), [pr, focusSpace]);
  /** The breadcrumb from the top of the tree down to the person shown. */
  const personTrail = useMemo(() => (pr && personId ? lineage(focusSpace!.people, personId).map((id) => ({ id, name: focusSpace!.people.find((p) => p.id === id)?.name ?? 'Someone' })) : []), [pr, personId, focusSpace]);
  const openPerson = useCallback((spaceId: string, id: string, mode: PersonMode = 'life') => {
    setLaneFocus(spaceId);
    setPersonView({ spaceId, id, mode });
  }, []);
  // ⟲ on the person bar: back to the family's first view (the earliest ancestor's life). The
  // counter re-runs the opening even when that's already the person shown (after zooming in).
  const [familyReset, setFamilyReset] = useState(0);
  const resetFamily = useCallback(() => {
    setPersonView(null);
    setFamilyReset((n) => n + 1);
  }, []);
  // A person's river runs straight: the gentle bends of the world river only got in the way.
  setRiverStraight(!!pr);
  const lanes = useMemo(() => {
    const opts = { combine: true, maxLines: maxL };
    if (laneFocus === MINE && laneTags.length > 1) return laneLayout(laneTags, MINE, undefined, 0, false, shownFields, opts);
    if (focusSpace && presetFor(focusSpace.kind).line) return laneLayout(laneTags, focusSpace.id, new Map(), 1, true, shownFields, opts);
    if (!focusSpace || !family) return laneLayout(laneTags, null, undefined, 0, false, shownFields, opts);
    const slots = new Map<string, number>();
    family.eventSlot.forEach((v, k) => slots.set(pid(focusSpace.id, k), v));
    family.personSlot.forEach((v, k) => slots.set(pid(focusSpace.id, k), v));
    return laneLayout(laneTags, focusSpace.id, slots, family.width, false, shownFields, opts);
  }, [laneTags, focusSpace, family, shownFields, laneFocus, maxL]);
  const sideFocus = laneFocus ? 0 : null;
  const plainLanes = useMemo(() => laneLayout([], null), []);
  // A business's own river has one line: its own.
  const businessLanes = useMemo(() => laneLayout([], null, undefined, 0, false, ['business']), []);
  const [view, setView] = useState<ViewRequest>({ change: { stack: FULL_RIVER, anchor: { camera: true } }, seq: 0 });
  const stack = view.change.stack;
  const window_ = currentWindow(stack);
  const scale = useMemo(() => makeScale(window_), [window_]);
  const level = currentLevel(stack);
  const [targetS, setTargetS] = useState(() => makeScale(null).toS(1900)); // where the camera is heading
  const [year, setYear] = useState(1900); // the time at the camera (for the big date readout)
  const yearRef = useRef(year);
  yearRef.current = year;

  // The big Wikidata import streams in by period as you travel and expand (src/lib/useBulkData.ts):
  // the most important items of all history first, finer detail the narrower the view.
  const onScreen = useMemo(() => visibleRange(scale, scale.toS(year), window_), [scale, year, window_]);
  const worldIds = useMemo(() => new Set(world.events.map((e) => e.id)), [world.events]);
  const bulk = useBulkData(onScreen, worldIds);
  const withBulk = useMemo(() => mergeDatasets(world, bulk.data), [world, bulk.data]);
  const data = useMemo(() => withSpaces(withBulk, personal.spaces), [withBulk, personal.spaces]);
  // The family tools' index of public-river events: built only once a family river or a person's
  // page asks for it, from the curated events plus the search list of every imported one.
  const [worldWanted, setWorldWanted] = useState(false);
  const familyWorld = useMemo(
    () => (worldWanted ? buildWorldIndex(world.events, bulk.searchRows ?? []) : null),
    [worldWanted, world.events, bulk.searchRows],
  );
  const loadSearch = bulk.loadSearch;
  const needWorld = useCallback(() => { setWorldWanted(true); loadSearch(); }, [loadSearch]);
  // What the river draws: only a search's results (on every line), or everything on the lines
  // that are showing. Hidden lines are still searched and still open in claim maps.
  const offRiver = useMemo(() => new Set<Field>(lines.prefs.order.filter((f) => !shownFields.includes(f))), [lines.prefs, shownFields]);
  // On a person's river only that person's part of the family shows, with estimated births for
  // anyone the tree has no date for (so they have a place, and a branch to tap).
  const riverBase = useMemo(() => {
    if (!pr || !focusSpace) return data;
    const est = estimateBirths(focusSpace.people, focusSpace.events);
    const view = {
      ...focusSpace,
      people: withEstimates(focusSpace.people, est).filter((p) => pr.people.has(p.id)),
      // Plus the markers made up for this view only: estimated births, "together by about…".
      events: [...focusSpace.events.filter((e) => pr.events.has(e.id)), ...pr.virtual],
    };
    return withSpaces(withBulk, personal.spaces.map((sp) => (sp.id === focusSpace.id ? view : sp)));
  }, [pr, focusSpace, data, withBulk, personal.spaces]);
  const riverData = useMemo(() => {
    if (resultsRiver) return resultsDataset(data, resultsRiver);
    if (riverBase !== data) return riverBase;
    if (!offRiver.size) return data;
    const on = (x: { field: Field; space?: unknown }) => !!x.space || !offRiver.has(x.field);
    return { ...data, events: data.events.filter(on), entities: data.entities.filter(on) };
  }, [data, resultsRiver, offRiver]);
  // A results river is centred sideways on the lanes its results are in (all of a group's
  // expulsions are in the Politics lane, at the river's edge, half off a phone's screen).
  const resultsSide = useMemo(() => {
    if (!resultsRiver || !riverData.events.length) return null;
    if (resultsRiver.business) return riverData.events.reduce((s, e) => s + businessLanes.xOf(e), 0) / riverData.events.length;
    return riverData.events.reduce((s, e) => s + laneX(e), 0) / riverData.events.length;
  }, [resultsRiver, riverData, businessLanes]);
  const [selected, setSelected] = useState<string | null>(null); // the selected bubble on the main river
  const [path, setPath] = useState<Focus[] | null>(null); // open claim map breadcrumb, or null = river
  const [panel, setPanel] = useState<PanelTarget | null>(null); // open source/entity panel
  /** A panel target that is a person in one of your family rivers opens their page instead. */
  const personOf = (t: PanelTarget) => {
    if (t.kind !== 'entity') return null;
    const p = parsePid(t.id);
    const space = p && personal.spaces.find((s) => s.id === p.spaceId);
    return space && space.people.some((x) => x.id === p!.localId && !x.archived) ? { space, personId: p!.localId } : null;
  };
  useEffect(() => { if (panel && parsePid(panel.id)) needWorld(); }, [panel]); // eslint-disable-line react-hooks/exhaustive-deps
  const [highlight, setHighlight] = useState<string>(); // event/entity to make glow after a jump
  const [showImported, setShowImported] = useState(true);
  const importedCount = useMemo(() => data.events.filter((e) => e.provenance?.importedFrom === 'wikidata').length, [data.events]);

  // ---- Topic river state (only used while a claim map is open) ----
  // The relatedness graph is only needed while a claim map is open, so it's built on first use
  // (not every time the river loads a new stretch of events) and kept until the data changes.
  const graphCache = useRef<{ data: Dataset; graph: Map<string, Edge[]> } | null>(null);
  const getGraph = useCallback(() => {
    if (graphCache.current?.data !== data) graphCache.current = { data, graph: buildGraph(data) };
    return graphCache.current.graph;
  }, [data]);
  const [anchor, setAnchor] = useState<string | null>(null); // the event whose topic river is shown
  const [relevance, setRelevance] = useState(DEFAULT_RELEVANCE); // 0 = direct links only, 1 = loose
  const [topicPos, setTopicPos] = useState(0); // where you are along the river, in stops
  const [trail, setTrail] = useState<TrailStep[]>([]);
  const river = useMemo(() => (anchor ? topicRiver(anchor, data, getGraph(), relevance) : null), [anchor, data, getGraph, relevance]);
  const gliding = useRef(false); // true while the user is gliding (so the nearest stop takes over the centre)
  const snapTimer = useRef<number>();
  const riverRef = useRef(river);
  riverRef.current = river;
  const pathRef = useRef(path);
  pathRef.current = path;

  useEffect(() => {
    const r = () => setMobile(window.innerWidth < MOBILE_WIDTH);
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  /** River distance for a moment with scale `sc` (clamped to the river). */
  const sFor = useCallback((sc: ReturnType<typeof makeScale>, y: number) => Math.max(sc.sMin, Math.min(sc.sMax, sc.toS(y))), []);

  /**
   * Apply a change to what the river shows. The river animates it; the target is also set
   * here, so it still lands in the right place if the 3D river is being re-created (e.g.
   * straight after closing a claim map).
   */
  const apply = useCallback((change: ViewChange | null) => {
    if (!change) return;
    setView((v) => ({ change, seq: v.seq + 1 }));
    const next = makeScale(currentWindow(change.stack));
    const a = change.anchor;
    setTargetS(sFor(next, 'at' in a ? a.at : yearRef.current + (a.shift ?? 0)));
  }, [sFor]);

  // Opening a space as the full river opens the river at the space's own years: a family from
  // 1820 to 2000 fills the screen instead of sitting in a sliver of the full river (on a phone
  // or a Fold that left everything crammed at the top). The camera starts at the middle of its
  // dates. Going back to the world returns to the full river, unless you've moved on since.
  const focusStack = useRef<ViewStack | null>(null);
  useEffect(() => {
    if (pr) {
      // A person's river is locked to their years (whole family: from them to the last life).
      const change = expandCluster(FULL_RIVER, [pr.window.start, pr.window.end]);
      // About 1.5 river units a year (a busy decade fills about half a phone screen), at most 160.
      const steps = change.stack.map((st, i) => (i === change.stack.length - 1 && st.window ? { ...st, window: { ...st.window, length: Math.max(40, Math.min(160, (pr.window.end - pr.window.start) * 1.5)) } } : st));
      const next = { stack: steps, anchor: { at: pr.window.start } };
      focusStack.current = next.stack;
      apply(next);
      return;
    }
    if (!focusSpace) {
      if (focusStack.current && view.change.stack === focusStack.current) apply({ stack: FULL_RIVER, anchor: { camera: true } });
      focusStack.current = null;
      return;
    }
    const now = new Date().getFullYear() + 1;
    const years = [...focusSpace.people.filter((p) => !p.archived && p.born).map((p) => p.born!.best), ...focusSpace.events.filter((e) => !e.archived).map((e) => e.date.best)]
      .filter((y) => Number.isFinite(y) && y <= now)
      .sort((a, b) => a - b);
    if (!years.length) return;
    const change = expandCluster(FULL_RIVER, [years[0], years[years.length - 1]]);
    const next = { ...change, anchor: { at: years[Math.floor(years.length / 2)] } };
    focusStack.current = next.stack;
    apply(next);
  }, [focusSpace?.id, personId, personMode, pr?.window.start, pr?.window.end, familyReset]); // eslint-disable-line react-hooks/exhaustive-deps

  // Scrolling past the open block opens the next (or previous) one, like Continue does:
  // 1830s → 1840s going forward, → 1820s going back. It goes by where the camera is heading
  // (not where it is), so a tap on the overview bar opens the block around the tapped time.
  // Not while a claim map is open: the main river isn't being travelled then.
  // On a results river (search results, a cluster's events, a business's own river) scrolling past
  // its events doesn't open the next block: the river pauses at the edge and asks whether to
  // close the events or go back to them (`leaving` holds the time you scrolled to).
  useEffect(() => {
    if (path || !window_) return;
    const at = scale.toYear(targetS);
    if (pr && scale.window) {
      // Locked to the person's years: the river stops near their start and end.
      const [lo, hi] = lockRange(scale, pr.window, mobile ? LOCK_MARGIN.mobile : LOCK_MARGIN.desktop);
      const s = Math.min(hi, Math.max(lo, targetS));
      if (Math.abs(s - targetS) > 1e-6) {
        setTargetS(s);
        return;
      }
    }
    if (resultsRiver && riverWindow) {
      const margin = (riverWindow.end - riverWindow.start) * FOLLOW_MARGIN;
      const outside = at < riverWindow.start - margin || at > riverWindow.end + margin;
      if (leaving !== null || outside) {
        if (leaving === null) setLeaving(at);
        const edge = Math.min(riverWindow.end, Math.max(riverWindow.start, at));
        if (Math.abs(edge - at) > 1e-9) setTargetS(sFor(scale, edge)); // hold the river at the edge while the question is open
        return;
      }
    }
    apply(followTarget(stack, at));
  }, [targetS, stack, scale, window_, path, apply, resultsRiver, riverWindow, leaving, sFor, pr, mobile]);

  const selectedYear = () => {
    const ev = selected ? data.events.find((e) => e.id === selected) : undefined;
    return ev ? resolveEventDate(ev, data).date.best : undefined;
  };

  /** A level on the scale bar. */
  const chooseScale = (l: ScaleLevel) => apply(chooseLevel(stack, l, yearRef.current, selectedYear()));

  /** + / − keys: one step along the scale bar (skipping Period unless one is expanded). */
  const stepScale = (dir: 1 | -1) => {
    const usable = pr ? PERSON_LEVELS : SCALE_LEVELS.filter((l) => l !== 'period' || periodAvailable(stack));
    const next = usable[usable.indexOf(level) + dir];
    if (next) chooseScale(next);
  };

  /** "Expand everything in this period" on a fanned-out cluster: the whole river between its dates. */
  const onExpandCluster = (ids: string[]) => {
    const years = ids.map((id) => riverData.events.find((e) => e.id === id)).filter(Boolean).map((e) => resolveEventDate(e!, riverData).date.best);
    if (years.length) apply(expandCluster(stack, years));
  };

  /** Fly to a date, with the scale its precision deserves, and highlight `id`. */
  const flyTo = useCallback((date: FuzzyDate, id: string) => {
    setHighlight(id);
    // Stay in a focused space when the pick is in it; otherwise let the camera follow the item.
    setLaneFocus((f) => (f && f !== 'world' && parsePid(id)?.spaceId === f ? f : null));
    const lvl = levelForPrecision(date.precision);
    apply(lvl === 'full' ? { stack: FULL_RIVER, anchor: { at: date.best } } : chooseLevel(FULL_RIVER, lvl, date.best, date.best));
  }, [apply]);

  /** Fly to where an entity was born/founded (the "rabbit hole" jump). */
  const jumpToEntity = useCallback((id: string) => {
    const local = parsePid(id);
    const famSpace = local && personal.spaces.find((sp) => sp.id === local.spaceId && !presetFor(sp.kind).line);
    if (famSpace && local && famSpace.people.some((p) => p.id === local.localId)) {
      setPath(null);
      openPerson(famSpace.id, local.localId); // a family member: their own river
      return;
    }
    const e = data.entities.find((x) => x.id === id);
    if (!e) return;
    setPath(null);
    flyTo(e.founded, id);
  }, [data, flyTo, personal.spaces, openPerson]);

  // ---- Topic rivers ----

  /** Open the claim map on an event, with that event's topic river behind it. */
  const openMap = useCallback((eventId: string, openPath?: Focus[]) => {
    // A business's events open its own map, not a claim map: it's the business's story, not a debate.
    const bizEv = (resultsRiver?.events ?? []).find((e) => e.id === eventId) ?? data.events.find((e) => e.id === eventId && e.business);
    if (bizEv?.business) {
      setBizPanel({ id: bizEv.business.id, eventId: bizEv.business.founding ? undefined : eventId });
      setHighlight(eventId);
      return;
    }
    const r = topicRiver(eventId, data, getGraph(), relevance);
    gliding.current = false;
    setAnchor(eventId);
    setTopicPos(stopOf(r, eventId));
    setTrail([{ eventId, anchorId: eventId, via: 'start' }]);
    setPath(openPath ?? [{ kind: 'event', id: eventId }]);
    setHighlight(eventId);
  }, [data, getGraph, relevance, resultsRiver]);

  /** Make another event the centre and swap in its topic river (a linked bubble, or a branch point). */
  const switchTo = useCallback((eventId: string, via: 'click' | 'branch') => {
    const r = topicRiver(eventId, data, getGraph(), relevance);
    gliding.current = false;
    setAnchor(eventId);
    setTopicPos(stopOf(r, eventId));
    setTrail((t) => [...t, { eventId, anchorId: eventId, via }].slice(-MAX_TRAIL));
    setPath([{ kind: 'event', id: eventId }]);
    setHighlight(eventId);
  }, [data, getGraph, relevance]);

  /** Scroll / drag: glide along the river, then settle on the nearest stop once you stop moving. */
  const glide = useCallback((deltaStops: number) => {
    const r = riverRef.current;
    if (!r) return;
    gliding.current = true;
    setTopicPos((p) => clamp(p + deltaStops, 0, r.stops.length - 1));
    window.clearTimeout(snapTimer.current);
    snapTimer.current = window.setTimeout(() => setTopicPos((p) => Math.round(p)), 250);
  }, []);

  /** Tap a stop (or ◀ ▶): glide straight to it. */
  const goToStop = useCallback((i: number) => {
    gliding.current = true;
    setTopicPos(i);
  }, []);

  // While gliding, whichever stop is nearest becomes the map's centre. The trail keeps one
  // "glide" step that updates as you go, rather than one per event passed.
  useEffect(() => {
    const r = riverRef.current;
    const p = pathRef.current;
    if (!r || !p || !gliding.current) return;
    const stop = r.stops[Math.round(topicPos)];
    if (!stop || stop.eventId === p[0].id) return;
    setPath([{ kind: 'event', id: stop.eventId }]);
    setHighlight(stop.eventId);
    setTrail((t) => {
      const step: TrailStep = { eventId: stop.eventId, anchorId: r.anchorId, via: 'glide' };
      return t[t.length - 1]?.via === 'glide' ? [...t.slice(0, -1), step] : [...t, step].slice(-MAX_TRAIL);
    });
  }, [topicPos]);

  // When the river itself changes (relevance slider, a vote), keep the current centre in
  // place if it's still on the river; otherwise go back to where the river starts.
  useEffect(() => {
    const p = pathRef.current;
    if (!river || !p) return;
    gliding.current = false;
    const i = river.stops.findIndex((s) => s.eventId === p[0].id);
    if (i >= 0) {
      setTopicPos((pos) => (Math.round(pos) === i ? pos : i));
    } else {
      setTopicPos(stopOf(river, river.anchorId));
      setPath([{ kind: 'event', id: river.anchorId }]);
    }
  }, [river]);

  /** Tap a step in the breadcrumb trail: go back to that event, on the river you were on then. */
  const trailJump = useCallback((i: number) => {
    const step = trail[i];
    if (!step) return;
    const r = topicRiver(step.anchorId, data, getGraph(), relevance);
    gliding.current = false;
    setAnchor(step.anchorId);
    setTopicPos(stopOf(r, step.eventId));
    setTrail((t) => t.slice(0, i + 1));
    setPath([{ kind: 'event', id: step.eventId }]);
    setHighlight(step.eventId);
  }, [trail, data, getGraph, relevance]);

  /** "Back to main river": close the map and land on the main river at the event you were on. */
  const backToMain = useCallback(() => {
    const current = pathRef.current?.[0];
    setPath(null);
    setAnchor(null);
    setTrail([]);
    const ev = current && data.events.find((e) => e.id === current.id);
    if (ev) flyTo(resolveEventDate(ev, data).date, ev.id);
  }, [data, flyTo]);

  /** Fly to an event, then open its claim map (optionally deeper) once the camera arrives. */
  const flyToEvent = useCallback((id: string, openPath?: Focus[]) => {
    const e = data.events.find((x) => x.id === id);
    if (!e) return;
    setPath(null);
    flyTo(resolveEventDate(e, data).date, id);
    if (openPath) window.setTimeout(() => openMap(id, openPath), 1100);
  }, [data, flyTo, openMap]);

  /** Open a claim inside its event's map, via its parent claims (so the breadcrumb makes sense). */
  const openClaim = useCallback((claimId: string, eventId: string) => {
    const chain: Focus[] = [];
    for (let c = data.claims.find((x) => x.id === claimId); c; c = c.parentClaimId ? data.claims.find((x) => x.id === c!.parentClaimId) : undefined) {
      chain.unshift({ kind: 'claim', id: c.id });
    }
    const claim = data.claims.find((x) => x.id === claimId);
    if (!claim) return;
    flyToEvent(eventId, [{ kind: 'event', id: eventId }, { kind: 'topic', id: claim.topicId }, ...chain]);
  }, [data, flyToEvent]);

  /** Opening something on a hidden line shows that line for now (it isn't saved). */
  const revealLine = useCallback((field: Field | undefined, id: string) => {
    if (field && !id.startsWith(PERSONAL_PREFIX) && offRiver.has(field)) lines.showForNow(field);
  }, [offRiver, lines]);

  // Whatever the river is sent to (a search pick, a link, a hot list, a jump to a person) shows
  // its line for now if that line is hidden, so the camera never lands on nothing.
  useEffect(() => {
    if (!highlight) return;
    const it = data.events.find((e) => e.id === highlight) ?? data.entities.find((e) => e.id === highlight);
    if (it && !it.space) revealLine(it.field, highlight);
  }, [highlight]); // eslint-disable-line react-hooks/exhaustive-deps

  /** A search result was picked. */
  const onPick = useCallback((r: SearchResult) => {
    setPanel(null);
    revealLine(r.field, r.id);
    // From the bulk import and not loaded yet: fetch its tile first, then come back here.
    const loaded = r.kind === 'event' ? data.events.some((e) => e.id === r.id) : r.kind === 'entity' ? data.entities.some((e) => e.id === r.id) : true;
    if (!loaded && r.tile !== undefined) {
      bulk.ensureTile(r.tile).then(() => setPendingPick(r));
      return;
    }
    // Someone in a family river (or one of their events): open that person's river, where they
    // and their branches are, rather than flying the full river to a date they may not have.
    const local = parsePid(r.id);
    const famSpace = local && personal.spaces.find((sp) => sp.id === local.spaceId && !presetFor(sp.kind).line);
    if (famSpace && local) {
      const who = r.kind === 'entity' ? local.localId : famSpace.events.find((e) => e.id === local.localId)?.peopleIds[0];
      if (who && famSpace.people.some((p) => p.id === who)) {
        openPerson(famSpace.id, who);
        setHighlight(r.id);
        return;
      }
    }
    if (r.kind === 'event') return flyToEvent(r.id);
    if (r.kind === 'entity') {
      jumpToEntity(r.id);
      setPanel({ kind: 'entity', id: r.id });
      return;
    }
    openClaim(r.id, r.eventId!); // a claim: fly to its event, then open the map at the claim
  }, [flyToEvent, jumpToEntity, openClaim, data, bulk, revealLine, personal.spaces, openPerson]);

  // Finish a pick once its tile has arrived and the item is on the river.
  const [pendingPick, setPendingPick] = useState<SearchResult | null>(null);
  useEffect(() => {
    if (!pendingPick) return;
    const here = pendingPick.kind === 'event' ? data.events.some((e) => e.id === pendingPick.id) : data.entities.some((e) => e.id === pendingPick.id);
    if (here) {
      setPendingPick(null);
      onPick(pendingPick);
    }
  }, [pendingPick, data, onPick]);

  /** Fly to a public-river event picked in the family tools (loading its tile first if needed). */
  const goToWorld = useCallback((id: string) => {
    setSpacesOpen(false);
    const ev = data.events.find((e) => e.id === id);
    if (ev) { setPanel(null); revealLine(ev.field, id); flyToEvent(id); return; }
    const row = bulk.searchRows?.find((r) => r[0] === id);
    if (!row) return;
    const [, title, kind, field, y, tile] = row;
    onPick({ kind: kind === 'event' ? 'event' : 'entity', id, title, detail: '', field, date: { earliest: y, latest: y + 1, best: y + 0.5, precision: 'year', method: 'documented', sources: [] }, score: 0, tile });
  }, [data, bulk.searchRows, onPick, flyToEvent, revealLine]);

  /** Open a search's results as their own river, spread over their span, starting at the oldest.
   *  `back` is where ✕ Close returns to (the full river at the current year if not given). */
  const [riverBack, setRiverBack] = useState<ViewChange | null>(null);
  const showResultsRiver = useCallback((r: ResultsRiver, back: ViewChange | null = null) => {
    setPanel(null);
    setLaneFocus(null);
    setResultsRiver(r);
    setRiverBack(back);
    setLeaving(null);
    const change = expandCluster(FULL_RIVER, resultYears(r));
    setRiverWindow(change ? currentWindow(change.stack) : null);
    apply(change);
  }, [apply]);
  const leaveResultsRiver = useCallback(() => {
    setResultsRiver(null);
    setLeaving(null);
    apply(riverBack ?? { stack: FULL_RIVER, anchor: { at: year } });
    setRiverBack(null);
  }, [apply, year, riverBack]);
  /** "Close events" after scrolling past them: the main river at the time you scrolled to. */
  const closeEventsAt = useCallback((at: number) => {
    setResultsRiver(null);
    setRiverBack(null);
    setLeaving(null);
    apply({ stack: FULL_RIVER, anchor: { at } });
  }, [apply]);
  /** "Go to events": back to the first event on the results river. */
  const backToEvents = useCallback(() => {
    setLeaving(null);
    const first = resultsRiver ? Math.min(...resultYears(resultsRiver)) : year;
    setTargetS(sFor(scale, first));
  }, [resultsRiver, year, scale, sFor]);

  /** "Expand these N events" on a fanned-out cluster: just those events, on a river of their own
   *  (each on its own line, at its true date, from the earliest). ✕ Close comes back here. */
  const onShowCluster = (ids: string[]) => {
    const byId = new Map(riverData.events.map((e) => [e.id, e]));
    const events = ids.map((id) => byId.get(id)).filter((e): e is TimelineEvent => !!e);
    if (!events.length) return;
    const dates = new Map(events.map((e) => [e.id, resolveEventDate(e, riverData).date]));
    // Most important first, so the fallback theme names the event that matters most.
    const imp = importanceMap({ ...riverData, events });
    const ranked = [...events].sort((a, b) => (imp.get(b.id)?.score ?? 0) - (imp.get(a.id)?.score ?? 0));
    const label = clusterLabel(clusterTheme(ranked, data, fieldLabel), events.length);
    showResultsRiver(clusterRiver(events, dates, label), { stack, anchor: { at: year } });
  };

  // On a results river, a result that isn't loaded yet fetches its tile before its map opens.
  const [pendingOpen, setPendingOpen] = useState<string | null>(null);
  const openFromRiver = useCallback((id: string) => {
    // A marker made up for a person's river (an estimated birth, "together by about…") opens the
    // page of the person it's about, where the real date can be added.
    const local = parsePid(id);
    if (local && local.localId.startsWith(VIRTUAL)) {
      const who = virtualPerson(local.localId);
      if (who) setPanel({ kind: 'entity', id: pid(local.spaceId, who) });
      return;
    }
    const r = resultsRiver?.results.find((x) => x.id === id);
    if (r && r.tile !== undefined && !data.events.some((e) => e.id === id)) {
      bulk.ensureTile(r.tile).then(() => setPendingOpen(id));
      return;
    }
    openMap(id);
  }, [resultsRiver, data, bulk, openMap]);
  useEffect(() => {
    if (pendingOpen && data.events.some((e) => e.id === pendingOpen)) {
      setPendingOpen(null);
      openMap(pendingOpen);
    }
  }, [pendingOpen, data, openMap]);

  // Local demo voting. In production this posts to the API and is logged in the edit history.
  // Note the two separate signals: "agree" only touches the claim's opinion counts;
  // "well sourced" touches the evidence, which is what moves a claim's status.
  const vote = useCallback((kind: 'agree' | 'well_sourced', id: string, value: 1 | -1) => {
    const mine = votePersonal(personal.spaces, id, kind, value, kind === 'agree' ? 1 : 10, new Date().toISOString());
    if (mine) return personal.put(mine);
    setWorld((d) => {
      const key = value === 1 ? 'up' : 'down';
      if (kind === 'agree') {
        return { ...d, claims: d.claims.map((c) => (c.id === id ? { ...c, agree: { ...c.agree, [key]: c.agree[key] + 1 } } : c)) };
      }
      return { ...d, evidence: d.evidence.map((e) => (e.id === id ? { ...e, wellSourced: { ...e.wellSourced, [key]: e.wellSourced[key] + 10 } } : e)) };
    });
  }, [personal]);

  // Votes on links between events. Same two signals: only "well sourced" changes link strength.
  const voteLink = useCallback((id: string, kind: 'agree' | 'well_sourced', value: 1 | -1) => {
    const mine = votePersonal(personal.spaces, id, kind, value, kind === 'agree' ? 1 : 10, new Date().toISOString());
    if (mine) return personal.put(mine);
    const key = value === 1 ? 'up' : 'down';
    setWorld((d) => ({
      ...d,
      links: d.links.map((l) => {
        if (l.id !== id) return l;
        return kind === 'agree'
          ? { ...l, agree: { ...l.agree, [key]: l.agree[key] + 1 } }
          : { ...l, wellSourced: { ...l.wellSourced, [key]: l.wellSourced[key] + 10 } };
      }),
    }));
  }, [personal]);

  // "Show" on a personal event: it may have only just been added, so wait until it's in the data.
  const [showPending, setShowPending] = useState<string | null>(null);
  useEffect(() => {
    if (!showPending) return;
    const ev = data.events.find((e) => e.id === showPending);
    if (!ev) return;
    setShowPending(null);
    setSpacesOpen(false);
    setPath(null);
    flyTo(resolveEventDate(ev, data).date, ev.id);
  }, [showPending, data, flyTo]);

  // If the event in the middle of the map disappears (a personal event removed, or its space
  // hidden), close the map rather than show something that isn't there.
  useEffect(() => {
    if (path && !data.events.some((e) => e.id === path[0].id)) {
      setPath(null);
      setAnchor(null);
      setTrail([]);
    }
  }, [data, path]);

  return (
    <div className="app">
      <River
        data={riverData}
        view={view}
        level={level}
        targetS={targetS}
        setTargetS={setTargetS}
        onCameraTime={setYear}
        onOpenEvent={openFromRiver}
        onOpenEntity={(id) => setPanel({ kind: 'entity', id })}
        highlightId={highlight}
        selectedId={selected}
        onSelect={setSelected}
        mobile={mobile}
        showImported={showImported || !!resultsRiver}
        onShowCluster={onShowCluster}
        countOverlaps={!!resultsRiver}
        onExpandCluster={onExpandCluster}
        onContinue={(dir) => apply(continueWindow(stack, dir))}
        onCollapse={() => apply(collapse(stack))}
        onStep={stepScale}
        topic={path && river ? { data, river, pos: topicPos, mobile, onPick: goToStop, onBranch: (id) => switchTo(id, 'branch') } : undefined}
        spaces={resultsRiver ? [] : laneTags}
        sideFocus={resultsRiver ? resultsSide : sideFocus}
        lanes={resultsRiver?.business ? businessLanes : resultsRiver ? plainLanes : lanes}
        lifelines={resultsRiver ? undefined : family?.lines}
        onPickLane={(key) => setLaneFocus(key)}
        branches={pr && !resultsRiver ? pr.branches.map((b, i) => ({ ...b, key: `${b.kind}-${b.personIds.join('+')}-${i}` })) : undefined}
        onBranch={(b) => {
          if (!focusSpace) return;
          // Up goes to the parent on the bloodline (the one the breadcrumb follows).
          const to = b.kind === 'parents' ? (personTrail.length > 1 ? personTrail[personTrail.length - 2].id : b.personIds[0]) : b.personIds[0];
          openPerson(focusSpace.id, to);
        }}
        lockYears={pr && !resultsRiver ? pr.window : null}
        quietIds={resultsRiver ? undefined : quietIds}
        slimSpans={!!pr && !resultsRiver}
        sidePath={pr && !resultsRiver ? pr.sidePath : null}
      />

      {/* The main river's header: brand and the big date on one line, the scale bar under it,
          and the breadcrumb of expanded periods (only when there is one). Kept slim and
          see-through so the river gets the room. Hidden while a claim map is open: the map has
          its own header, and the overlay is see-through so the topic river shows behind it. */}
      {!path && (
        <header className="hud">
          <div className="hud-top">
            <div className="brand">∞ Infinity Timeline <span className="demo-tag">prototype · demo data</span></div>
            {/* Which of your own rivers this is, between the name and the date. */}
            {focusSpace && !resultsRiver && <div className="space-title"><i style={{ background: focusSpace.color }} />{focusSpace.name}</div>}
            <div className="year" aria-live="polite">{formatForWindow(year, window_)}</div>
          </div>
          {pr && !resultsRiver
            ? <ScaleBar level={level === 'full' ? 'period' : level} periodAvailable levels={PERSON_LEVELS} labels={{ period: PERSON_SPAN_LABEL[personMode] }} onChoose={chooseScale} />
            : <ScaleBar level={level} periodAvailable={periodAvailable(stack)} onChoose={chooseScale} />}
          {/* Search at the top, under the scale: its results open downwards, into the room above
              a phone's keyboard, and the "results river" chip sits right under it. While a period
              is expanded, its breadcrumb shares this row instead of taking a line of its own. */}
          <div className={`dock-row${stack.length > 1 && !(pr && !resultsRiver) ? ' with-crumbs' : ''}`}>
            {/* On a person's river the person bar below is the breadcrumb. */}
            {!(pr && !resultsRiver) && <Breadcrumb labels={crumbs(stack)} onGoTo={(i) => apply(goToStep(stack, i))} />}
            {/* In a focused space this opens straight at its Add event form. */}
            <button
              className="spaces-btn"
              onClick={() => (spacesOpen ? setSpacesOpen(false) : openSpaces(focusSpace ? { spaceId: focusSpace.id, add: 'event' } : null))}
              aria-expanded={spacesOpen}
              aria-label={focusSpace ? `Add to ${focusSpace.name} (private, on this device)` : 'My rivers: family, diary, life story and more (private, on this device)'}
            >
              ＋ {focusSpace ? (mobile ? 'Add' : `Add to ${focusSpace.name}`) : mobile ? 'Mine' : 'My rivers'}
            </button>
            <SearchBar
              data={data}
              mobile={mobile}
              onPick={onPick}
              onOpenPanel={bulk.loadSearch}
              onShowRiver={showResultsRiver}
              onContribute={(what) => {
                if (what === 'mine') return openSpaces();
                setSpacesOpen(false);
                setLinesOpen(false);
                setSuggestOpen(what === 'world');
                setBusinessFormOpen(what === 'business');
              }}
              bulkRows={bulk.searchRows}
              onOpenEvent={(id) => { revealLine(data.events.find((e) => e.id === id)?.field, id); flyToEvent(id, [{ kind: 'event', id }]); }}
              onOpenClaim={(c, id) => { revealLine(data.events.find((e) => e.id === id)?.field, id); openClaim(c, id); }}
              offRiver={offRiver}
              onOpenLines={() => { setSpacesOpen(false); setSuggestOpen(false); setLinesOpen(true); }}
              linesNote={`${shownFields.length} of ${lines.prefs.order.length} lines showing`}
              help={mobile
                ? 'Swipe the river to travel · pick a scale at the top · tap overlapping bubbles to list them and expand their period · tap near a small dot or ◆ to see what it is (◆ = people & organisations)'
                : 'Scroll or drag to travel · pick a scale under the date (or + / −) · click overlapping bubbles to fan them out and expand them · ◆ = people & organisations · press / to search'}
            />
          </div>
          {!resultsRiver && lines.peek.map((f) => (
            <div key={f} className="results-chip peek-chip" role="status">
              <span><i style={{ background: FIELD_COLOR[f] }} />{fieldLabel(f)[0].toUpperCase() + fieldLabel(f).slice(1)} line shown for now</span>
              <span className="peek-actions">{linesOn < maxL ? <button onClick={() => lines.keep(f)}>Keep it</button> : <button onClick={() => setLinesOpen(true)} title={`Up to ${maxL} lines on this screen: turn one off to keep this`}>Swap a line</button>}<button onClick={() => lines.unpeek(f)}>Hide again</button></span>
            </div>
          ))}
          {resultsRiver && !resultsRiver.business && (
            <button className="results-chip" onClick={leaveResultsRiver} title="Back to the full river">
              <span>🌊 {riverLabel(resultsRiver)}</span> <b>✕ Close</b>
            </button>
          )}
          {pr && !resultsRiver && focusSpace && (
            <div className="results-chip person-bar" role="navigation" aria-label="Whose river this is">
              {/* Back to how the family opens: the earliest ancestor's own river, over their whole life. */}
              <button className="person-reset" onClick={resetFamily} title="Start again from the earliest ancestor" aria-label="Start again from the earliest ancestor">⟲</button>
              <span className="person-trail" ref={(el) => { if (el) el.scrollLeft = el.scrollWidth; /* the person shown is at the end */ }}>
                {personTrail.map((t, i) => (
                  <span key={t.id}>
                    {i > 0 && <i>›</i>}
                    {i < personTrail.length - 1 || wholeFamily ? (
                      <button onClick={() => openPerson(focusSpace.id, t.id)}>{t.name}</button>
                    ) : (
                      // The person shown: tap for their mind map (birth, family, photos, questions…).
                      <button className="here" onClick={() => setPanel({ kind: 'entity', id: pid(focusSpace.id, t.id) })} title="Show details">{t.name} <span className="details-i" aria-label="details">ⓘ</span></button>
                    )}
                  </span>
                ))}
              </span>
              <span className="person-modes" role="group" aria-label="How to show them">
                {([
                  ['life', '👤', 'Life', 'Just their own life, partners and children'],
                  ['ancestry', '🧬', 'Family history', 'Every known ancestor, both sides, flowing into them'],
                  ['whole', '🌳', 'Whole family', 'Everyone descended from them, with their partners, in one river'],
                ] as const).map(([m, icon, label, title]) => (
                  <button key={m} className={`person-toggle${personMode === m ? ' on' : ''}`} aria-pressed={personMode === m} title={title} onClick={() => personMode !== m && openPerson(focusSpace.id, personId!, m)}>
                    {icon} {mobile && personMode !== m ? '' : label}
                  </button>
                ))}
              </span>
            </div>
          )}
          {resultsRiver?.business && (
            <button className="results-chip biz-chip" onClick={leaveResultsRiver} title="Back to the main river">
              <span>🏢 {riverLabel(resultsRiver)}</span> <b>✕ Close</b>
            </button>
          )}
        </header>
      )}

      {/* Bottom: the legend and a thin "where am I in all of history" bar (plus a fine scrubber
          on big screens). Search and "＋ Mine" are at the top, under the scale bar. */}
      {!path && (
        <footer className="hud-bottom">
          <div className="lanes">
            {/* In a focused space, the way back comes first. Then personal lanes, so they're always in
                reach without swiping along the legend. */}
            {(focusSpace || laneFocus === MINE) && <button className="lane-chip" onClick={() => setLaneFocus('world')}>↩ World</button>}
            {!resultsRiver && laneTags.length > 1 && (
              <button className={`lane-chip ${laneFocus === MINE ? 'on' : ''}`} onClick={() => setLaneFocus(laneFocus === MINE ? 'world' : MINE)} title="All your rivers side by side, only on this device">
                <i style={{ background: MINE_COLOR }} />My rivers
              </button>
            )}
            {focusSpace && (
              <button className="lane-chip add" onClick={() => openSpaces({ spaceId: focusSpace.id, add: 'event' })}>＋ Add to {focusSpace.name}</button>
            )}
            {focusSpace && (
              <button className="lane-chip add" onClick={() => openSpaces({ spaceId: focusSpace.id, add: 'resource' })}>📎 {focusSpace.name} resources</button>
            )}
            {/* The focused river's own chip would only lead back to the world (↩ World does that); its name is in the header. */}
            {!resultsRiver && laneTags.filter((l) => l.id !== focusSpace?.id).map((l) => (
              <button key={l.id} className={`lane-chip ${laneFocus === l.id ? 'on' : ''}`} onClick={() => setLaneFocus(laneFocus === l.id ? 'world' : l.id)} title={`${l.name} — only on this device`}>
                <i style={{ background: l.color }} />{l.name}
              </button>
            ))}
            {focusSpace && presetFor(focusSpace.kind).line ? (
              <span><i style={{ background: focusSpace.color }} />{presetFor(focusSpace.kind).items.toLowerCase()}{focusSpace.release?.years ? ` · open ${focusSpace.release.years} years after they're written` : ' · private'}</span>
            ) : focusSpace ? (
              // Focused: the colours of this space's markers (threads are coloured by family name).
              Object.entries(FAMILY_KIND_COLOR).map(([k, c]) => <span key={k}><i style={{ background: c }} />{k}</span>)
            ) : (
              <>
                {(resultsRiver?.business ? (['business'] as Field[]) : resultsRiver ? FIELDS : shownFields).map((f) => <span key={f}><i style={{ background: FIELD_COLOR[f] }} />{fieldLabel(f)}</span>)}
                {!resultsRiver && shownFields.length < FIELDS.length && <button className="lane-chip" onClick={() => setLinesOpen(true)}>{FIELDS.length - shownFields.length} more lines</button>}
                <span><i className="span-swatch" />uncertain date</span>
                <span><i className="span-swatch disputed" />disputed date</span>
                <span title={mobile ? 'Tap near one to see who it is' : 'Hover over one to see who it is'}><b className="entity-swatch" aria-hidden>◆</b>people &amp; organisations</span>
                {importedCount > 0 && (
                  <label className="toggle">
                    <input type="checkbox" checked={showImported} onChange={(e) => setShowImported(e.target.checked)} />
                    {(bulk.manifest ? Math.max(importedCount, bulk.manifest.counts.events + importedCount - bulk.data.events.length) : importedCount).toLocaleString()} Wikidata events{bulk.loading ? ' · loading…' : ''}
                  </label>
                )}
              </>
            )}
          </div>
          <OverviewBar window={window_} year={year} onTravel={(y) => setTargetS(sFor(scale, y))} />
          {/* On big screens a fine slider for travelling inside the current window; phones swipe the river instead. */}
          {!mobile && (
            <input
              className="scrubber"
              type="range"
              min={scale.sMin}
              max={scale.sMax}
              step={0.25}
              value={Math.max(scale.sMin, Math.min(scale.sMax, targetS))}
              onChange={(e) => setTargetS(Number(e.target.value))}
              aria-label="Travel through time"
            />
          )}
        </footer>
      )}

      {path && (
        <ClaimMap
          data={data}
          path={path}
          setPath={setPath}
          onClose={backToMain}
          onOpenSource={(id) => setPanel({ kind: 'source', id })}
          onOpenEntity={(id) => setPanel({ kind: 'entity', id })}
          onVote={vote}
          mobile={mobile}
          personal={personal.loaded ? { spaces: personal.spaces, onUpdate: personal.update } : undefined}
          topic={river ? {
            river,
            graph: getGraph(),
            pos: topicPos,
            relevance,
            setRelevance,
            onGlide: glide,
            onStop: goToStop,
            onSwitchEvent: switchTo,
            trail,
            onTrailJump: trailJump,
            onVoteLink: voteLink,
            offRiver,
          } : undefined}
        />
      )}

      {spacesOpen && !path && (
        <SpacesPanel
          spaces={personal.spaces}
          start={spacesStart}
          storageError={personal.storageError}
          onAdd={personal.add}
          onUpdate={personal.update}
          onRemove={personal.remove}
          onShowEvent={setShowPending}
          onGoToLane={(id) => { setLaneFocus(id); if (mobile) setSpacesOpen(false); }}
          world={familyWorld}
          onNeedWorld={needWorld}
          onOpenPerson={(spaceId, personId) => { setSpacesOpen(false); setPanel({ kind: 'entity', id: pid(spaceId, personId) }); }}
          onGoToWorld={goToWorld}
          onClose={() => setSpacesOpen(false)}
        />
      )}

      {linesOpen && !path && (
        <LinesSheet
          prefs={lines.prefs}
          peek={lines.peek}
          max={maxL}
          mobile={mobile}
          onToggle={lines.toggle}
          onMove={lines.move}
          onReset={lines.reset}
          spaces={personal.spaces}
          onToggleSpace={(id, show) => personal.update(id, (s) => updateSpace(s, { hidden: !show }, new Date().toISOString()))}
          onClose={() => setLinesOpen(false)}
        />
      )}

      {suggestOpen && !path && <SuggestEvent key={suggestInitial?.title ?? ''} initial={suggestInitial} onClose={() => { setSuggestOpen(false); setSuggestInitial(undefined); }} onOpenSpaces={() => openSpaces()} />}
      {businessFormOpen && !path && <BusinessForm onClose={() => setBusinessFormOpen(false)} />}
      {leaving !== null && resultsRiver && !path && (
        <div className="leave-dim" role="presentation">
          <div className="leave-dialog" role="alertdialog" aria-labelledby="leave-title">
            <h3 id="leave-title">Leaving the selected events</h3>
            <p className="muted">You've scrolled {leaving < (riverWindow?.start ?? 0) ? 'before' : 'past'} the events on this river. Going on closes them{resultsRiver.business ? ` (${riverLabel(resultsRiver)})` : ''}.</p>
            <div className="leave-buttons">
              <button onClick={() => closeEventsAt(leaving)}>Close events</button>
              <button className="primary" onClick={backToEvents}>Go to events</button>
            </div>
          </div>
        </div>
      )}
      {bizPanel && !path && (() => {
        const b = data.businesses?.find((x) => x.id === bizPanel.id);
        if (!b) return null;
        const inOwnRiver = resultsRiver?.business === b.id;
        return (
          <BusinessPanel
            key={`${b.id}:${bizPanel.eventId ?? ''}`}
            business={b}
            eventId={bizPanel.eventId}
            onClose={() => setBizPanel(null)}
            onOpenRiver={inOwnRiver ? undefined : () => { setBizPanel(null); showResultsRiver(ownRiver(b), { stack, anchor: { at: year } }); }}
          />
        );
      })()}

      {panel && personOf(panel) && (() => {
        const { space, personId } = personOf(panel)!;
        return (
          <PersonPanel
            key={panel.id}
            space={space}
            personId={personId}
            world={familyWorld}
            onUpdate={(fn) => personal.update(space.id, fn)}
            onOpenPerson={(id) => setPanel({ kind: 'entity', id: pid(space.id, id) })}
            onShowEvent={(id) => { setPanel(null); setShowPending(id); }}
            onGoToWorld={(id) => { setPanel(null); goToWorld(id); }}
            onSuggestWorld={(ev) => {
              setPanel(null);
              setSuggestInitial(suggestionFromFamily(ev, space.people, space.sources, dateWords(ev.date)));
              setSpacesOpen(false); setBusinessFormOpen(false); setLinesOpen(false);
              setSuggestOpen(true);
            }}
            onOpenRiver={space.hidden || presetFor(space.kind).line ? undefined : (mode) => { setPanel(null); openPerson(space.id, personId, mode); }}
            onBack={() => { setPanel(null); openSpaces({ spaceId: space.id }); }}
            onClose={() => setPanel(null)}
          />
        );
      })()}
      {panel && !personOf(panel) && (
        <SourcePanel data={data} target={panel} onOpen={setPanel} onJump={(id) => { setPanel(null); jumpToEntity(id); }} onClose={() => setPanel(null)} />
      )}
    </div>
  );
}
