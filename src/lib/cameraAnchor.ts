// Moving the camera smoothly while the river's timescale changes.
//
// Every change of level or expansion (src/lib/viewStack.ts) names an *anchor*: the moment
// the camera should end up at. Over about half a second we blend the old scale into the
// new one (blendScales) and, on every frame, place the camera with transitionPose:
//
//   • the anchor glides from where it is on screen to the camera's own spot, so the camera
//     arrives at it exactly when the animation ends
//   • for "stay where you are" changes (going back, collapsing) the anchor *is* the moment
//     at the camera, so the camera simply keeps showing that moment while the river around
//     it stretches or squeezes
//   • for Continue, the anchor slides by the window's length, so the river slides past
//   • sideways, the camera starts exactly where it was and eases over to the middle of the
//     river by the end — no sudden sideways hop
//
// At the very first frame the camera is exactly where it was, and at the last it's exactly
// on the anchor, so nothing ever jumps. All of this is plain maths, tested directly in
// cameraAnchor.test.ts.
import type { Year } from '../types';
import { riverX, yearToS } from './time';
import type { TimeScale } from './timeScale';

/** Camera placement relative to the point it follows. */
export interface Rig {
  back: number; // how far behind the followed point the camera sits
  height: number; // how high above the water
  ahead: number; // how far ahead of the followed point it looks
}

/**
 * Desktop flies low along the river, looking ahead. Phones look steeply down at the point
 * they follow (the "dive"), so that point sits in the middle of the screen, clear of the
 * footer. The big date readout always shows the time at that followed point.
 */
export const RIG: Record<'desktop' | 'mobile', Rig> = {
  desktop: { back: 14, height: 5, ahead: 12 },
  mobile: { back: 10, height: 14, ahead: 0 },
};

/**
 * How far along the river (in scale units) one screen pixel covers near the point the camera
 * follows, for a camera looking down at it. Dragging on a phone moves the river by this much
 * per pixel, so the river follows your finger instead of racing ahead of it.
 */
export function groundPerPixel(rig: Rig, fovDeg: number, heightPx: number): number {
  const run = rig.back + rig.ahead;
  const dist = Math.hypot(run, rig.height);
  const tilt = Math.atan2(rig.height, run); // how steeply the camera looks down
  const visible = (2 * dist * Math.tan((fovDeg * Math.PI) / 360)) / Math.sin(tilt);
  return visible / Math.max(1, heightPx);
}

/**
 * How far sideways (in world units) one screen pixel covers at the point the camera looks at.
 * Dragging left or right pans across the lanes by this much per pixel.
 */
export function sidewaysPerPixel(rig: Rig, fovDeg: number, heightPx: number): number {
  const dist = Math.hypot(rig.back + rig.ahead, rig.height);
  return (2 * dist * Math.tan((fovDeg * Math.PI) / 360)) / Math.max(1, heightPx);
}

/** Which way a drag goes, once it has moved far enough to tell (`null` until then). */
export function dragAxis(dx: number, dy: number, slop = 8): 'x' | 'y' | null {
  if (Math.hypot(dx, dy) < slop) return null;
  return Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
}

/**
 * Where the camera's followed point may go on a river locked to some years (a person's river).
 * On phones the followed point is the middle of the screen, so it stops `margin` units inside
 * each end: the start of the life sits near the bottom of the screen and the end near the top,
 * instead of half the screen showing the dark water before they were born. A span shorter than
 * a screen is simply centred.
 */
export function lockRange(scale: TimeScale, years: { start: number; end: number }, margin: number): [number, number] {
  const lo = Math.max(scale.sMin, scale.toS(years.start));
  const hi = Math.min(scale.sMax, scale.toS(years.end));
  if (hi - lo <= 2 * margin) return [(lo + hi) / 2, (lo + hi) / 2];
  return [lo + margin, hi - margin];
}
/** How far inside each end the phone camera stops (clear of the header above and the legend below). */
export const LOCK_MARGIN = { mobile: 6, desktop: 0 };

/**
 * A flick keeps the river moving after your finger lifts, slowing smoothly to a stop.
 * `velocity` is in scale units per millisecond; returns the new velocity after `dt` ms.
 */
export const FLING_TAU = 325;
export const flingDecay = (velocity: number, dt: number) => velocity * Math.exp(-dt / FLING_TAU);

/** How long a level change or expansion animates, in milliseconds. */
export const EXPAND_MS = 500;

/** Ease-out: starts quickly and settles gently (u from 0 to 1). */
export const easeOut = (u: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, u)), 3);

/**
 * The river's sideways wiggle at a moment in time. It depends only on the year (via the
 * full-river scale), so expanding time never moves an event sideways.
 */
export const meander = (year: Year) => riverX(yearToS(year));

/**
 * Where the camera is: `s` is the distance along the river it follows (in the current
 * scale's units). `latC` and `latL` are small sideways offsets for the camera and the
 * point it looks at, used only while a transition eases sideways (0 the rest of the time).
 */
export interface CameraPose {
  s: number;
  latC: number;
  latL: number;
}

export interface CameraFrame {
  position: [number, number, number];
  look: [number, number, number];
}

/** Turn a pose into an actual camera position and look-at point, for a given scale. */
export function cameraFrame(pose: CameraPose, scale: TimeScale, rig: Rig, sideways = 0): CameraFrame {
  const camS = pose.s - rig.back;
  const lookS = pose.s + rig.ahead;
  return {
    position: [meander(scale.toYear(camS)) + pose.latC + sideways, rig.height, -camS],
    look: [meander(scale.toYear(lookS)) + pose.latL + sideways, 0, -lookS],
  };
}

/** The time at the camera — what the big date readout shows. */
export const cameraTime = (pose: CameraPose, scale: TimeScale) => scale.toYear(pose.s);

/**
 * The camera pose part-way through a transition.
 *   start    — the pose when the transition began (with scale `from`)
 *   now      — the scale for this frame (a blend of `from` and the target)
 *   aFrom    — the anchor moment at the start; aTo — at the end (they differ only for Continue)
 *   e        — eased progress, 0 → 1
 */
export function transitionPose(start: CameraPose, from: TimeScale, now: TimeScale, aFrom: Year, aTo: Year, e: number, rig: Rig): CameraPose {
  // How far ahead of the camera the anchor was at the start; this shrinks to 0.
  const depth0 = from.toS(aFrom) - start.s;
  const anchor = aFrom + (aTo - aFrom) * e;
  const s = now.toS(anchor) - depth0 * (1 - e);
  // Sideways: start exactly where we were, ease to the river's middle by the end.
  const before = cameraFrame(start, from, rig);
  const camMid = meander(now.toYear(s - rig.back));
  const lookMid = meander(now.toYear(s + rig.ahead));
  return { s, latC: (before.position[0] - camMid) * (1 - e), latL: (before.look[0] - lookMid) * (1 - e) };
}

/** Resolve a view change's anchor into start and end moments for transitionPose. */
export function anchorMoments(anchor: { at: Year } | { camera: true; shift?: number }, pose: CameraPose, from: TimeScale): { aFrom: Year; aTo: Year } {
  if ('at' in anchor) return { aFrom: anchor.at, aTo: anchor.at };
  const here = cameraTime(pose, from);
  return { aFrom: here, aTo: here + (anchor.shift ?? 0) };
}
