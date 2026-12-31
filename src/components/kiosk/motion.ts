/** Products that travel: from their place to the page about them, and from there to the basket. */

const EASE = "cubic-bezier(0.3, 0, 0.1, 1)";
/** A picture touched longer ago than this has nothing to do with what is on the screen now. */
const FRESH_MS = 800;

let touched: { node: Element; box: DOMRect; at: number } | null = null;

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Remembers the picture nearest to what was pressed, before the screen changes. */
export function remember(pressed: Element) {
  const near = pressed.closest(".by-tile, .by-view--product, [data-shelf]");
  const node = near?.querySelector(".by-photo, .by-holder");
  touched = node ? { node: node.cloneNode(true) as Element, box: node.getBoundingClientRect(), at: performance.now() } : null;
}

const source = () => (touched && performance.now() - touched.at < FRESH_MS && !calm() ? touched : null);

/** How to look like it is still at `from`. Everything stands on its base, so bases meet. */
const backTo = (from: DOMRect, at: DOMRect, stage: number) =>
  `translate(${(from.x + from.width / 2 - at.x - at.width / 2) / stage}px, ${(from.bottom - at.bottom) / stage}px) scale(${from.height / at.height})`;

/** The picture that was pressed grows into the one just shown. */
export function grow(shown: Element | null) {
  const from = source();
  const place = shown?.parentElement;
  if (!from || !shown || !place) return;
  // The panel is scaled to fit, and so is every distance inside it
  const stage = place.getBoundingClientRect().width / place.offsetWidth;
  const transformOrigin = "50% 100%";
  shown.animate(
    [
      { transformOrigin, transform: backTo(from.box, shown.getBoundingClientRect(), stage) },
      { transformOrigin, transform: "none" },
    ],
    { duration: 460, easing: EASE },
  );
}

/** A copy of what was pressed goes to the basket, over everything else. */
export function fly(screen: Element | null, basket: Element | null) {
  const from = source();
  if (!from || !screen || !basket) return;
  const frame = screen.getBoundingClientRect();
  const to = basket.getBoundingClientRect();
  const copy = from.node;
  copy.classList.add("by-flight");
  copy.setAttribute("aria-hidden", "true");
  Object.assign((copy as HTMLElement).style, {
    left: `${from.box.x - frame.x}px`,
    top: `${from.box.y - frame.y}px`,
    width: `${from.box.width}px`,
    height: `${from.box.height}px`,
  });
  screen.append(copy);
  const x = to.x + to.width / 2 - from.box.x - from.box.width / 2;
  const y = to.y + to.height / 2 - from.box.y - from.box.height / 2;
  const scale = Math.min(1, (to.height * 0.8) / from.box.height);
  const lift = `translate(${x * 0.25}px, ${y * 0.1 - from.box.height * 0.1}px) scale(${0.75 + scale / 4})`;
  const arrived = `translate(${x}px, ${y}px) scale(${scale})`;
  const flight = copy.animate(
    [
      { transform: "none", opacity: 1, easing: "ease-out" },
      { transform: lift, opacity: 1, offset: 0.3, easing: "cubic-bezier(0.5, 0, 0.3, 1)" },
      { transform: arrived, opacity: 1, offset: 0.9 },
      { transform: arrived, opacity: 0 },
    ],
    { duration: 680 },
  );
  flight.onfinish = flight.oncancel = () => copy.remove();
}
