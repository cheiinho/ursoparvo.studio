"use client";

import { useEffect, useRef, useState } from "react";

/** Stays at the top while the case is read, and marks the section in view. */
export default function SectionNav({
  label,
  items,
}: {
  label: string;
  items: readonly { id: string; label: string }[];
}) {
  const [current, setCurrent] = useState("");
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) setCurrent(target.id);
          else setCurrent((id) => (id === target.id ? "" : id));
        }
      },
      // A line a third of the way down: only one section can be on it
      { rootMargin: "-33% 0px -67% 0px" },
    );
    for (const { id } of items) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [items]);

  // On a phone the list is wider than the screen: it follows the reading.
  useEffect(() => {
    const link = list.current?.querySelector<HTMLElement>("[aria-current]");
    if (!list.current || !link) return;
    list.current.scrollTo({
      left: link.offsetLeft - (list.current.clientWidth - link.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    });
  }, [current]);

  return (
    <nav className="gg-contents" aria-label={label}>
      <ol ref={list}>
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} aria-current={item.id === current ? "true" : undefined}>
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
