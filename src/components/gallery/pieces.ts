/**
 * Where a piece starts on the open gallery's track. In a language read from
 * right to left the track runs to the left, and scroll positions are negative.
 */
export function pieceOffset(track: HTMLElement, index: number): number {
  const forward = getComputedStyle(track).direction === "rtl" ? -1 : 1;
  return forward * index * track.clientWidth;
}
