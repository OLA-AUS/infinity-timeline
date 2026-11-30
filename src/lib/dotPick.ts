// Finding the small dot a finger meant. Faint event dots and people/organisation markers are far
// smaller than a fingertip, so on phones they aren't hit-tested in 3D at all. Instead a tap on
// empty river looks for the nearest dot on screen within a fingertip's reach.

export interface ScreenPoint {
  x: number;
  y: number;
  /** False for points behind the camera or off the screen. */
  visible: boolean;
}

/** Roughly half a fingertip: a dot further than this from the tap wasn't meant. */
export const DOT_TAP_PX = 28;

/** Index of the visible point nearest the tap and within `maxPx` of it, or -1 if none is. */
export function nearestWithin(points: ScreenPoint[], tx: number, ty: number, maxPx = DOT_TAP_PX): number {
  let best = -1;
  let bestD = maxPx * maxPx;
  points.forEach((p, i) => {
    if (!p.visible) return;
    const d = (p.x - tx) ** 2 + (p.y - ty) ** 2;
    if (d <= bestD) {
      bestD = d;
      best = i;
    }
  });
  return best;
}
