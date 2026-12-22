const NAME = "gg-piece";

/**
 * Runs `change` while `from` grows or shrinks into the element it returns.
 * Browsers without view transitions make the same change at once.
 */
export function morph(
  from: HTMLElement | null | undefined,
  reduced: boolean,
  change: () => HTMLElement | null | undefined,
) {
  if (reduced || !from || !document.startViewTransition) {
    change();
    return;
  }
  let to: HTMLElement | null | undefined;
  from.style.viewTransitionName = NAME;
  const transition = document.startViewTransition(() => {
    from.style.viewTransitionName = "";
    to = change();
    if (to) to.style.viewTransitionName = NAME;
  });
  // A skipped animation (a hidden tab, a second click) still makes the change.
  transition.ready.catch(() => {});
  transition.finished.finally(() => {
    if (to) to.style.viewTransitionName = "";
  });
}
