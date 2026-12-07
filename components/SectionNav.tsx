"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "@/data/navigation";

/* A section counts as current once its top has passed this fraction of the
   viewport height, capped in px: on a tall window 35% reaches far enough
   down to mark the second section before the page has scrolled at all. */
const ACTIVATION_LINE = 0.35;
const ACTIVATION_LINE_MAX = 280;

const SectionNav = ({ className }: { className?: string }) => {
  const [activeId, setActiveId] = useState(NAV_ITEMS[0].id);
  const [marker, setMarker] = useState<{ top: number; height: number } | null>(
    null
  );
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((section): section is HTMLElement => section !== null);
    if (sections.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = Math.min(
        window.innerHeight * ACTIVATION_LINE,
        ACTIVATION_LINE_MAX
      );
      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      // The last section can be too short to ever reach the line.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1].id;
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const link = linkRefs.current.get(activeId);
    if (link) setMarker({ top: link.offsetTop, height: link.offsetHeight });
  }, [activeId]);

  return (
    <nav aria-label="Sections" className={className}>
      <ul className="relative border-l border-border text-base">
        {marker && (
          <li
            aria-hidden="true"
            className="absolute -left-px top-0 w-0.5 rounded-full bg-accent transition-[transform,height] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              height: marker.height,
              transform: `translateY(${marker.top}px)`,
            }}
          />
        )}
        {NAV_ITEMS.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                ref={(el) => {
                  if (el) linkRefs.current.set(item.id, el);
                  else linkRefs.current.delete(item.id);
                }}
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={`block py-1 pl-4 transition-colors duration-150 hover:text-foreground ${
                  active ? "font-medium text-foreground" : "text-muted"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default SectionNav;
