"use client";

import React, { useEffect, useRef } from "react";

/**
 * Enables smooth full-screen section stepping on desktop wheel input while
 * keeping mobile touch scrolling 100% free and native (preventing scroll-snap
 * from jumping to or trapping at the footer on mobile).
 */
export function HomeSnapContainer({
  children,
}: {
  children: React.ReactNode;
}) {
  const lockRef = useRef(false);
  const currentIdxRef = useRef(0);

  useEffect(() => {
    const html = document.documentElement;
    const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
    const prevScrollPadding = html.style.scrollPaddingTop;
    const prevSnapType = html.style.scrollSnapType;
    const prevScrollBehavior = html.style.scrollBehavior;

    html.style.scrollPaddingTop = "4.5rem";

    if (isTouchDevice) {
      // Never enable CSS scroll-snap on mobile so it opens at top and never locks on the footer
      html.style.scrollSnapType = "none";
      html.style.scrollBehavior = "auto";
    } else {
      html.style.scrollSnapType = "y proximity";
    }

    function getSnapSections(): HTMLElement[] {
      return Array.from(
        document.querySelectorAll<HTMLElement>("[data-snap-section]")
      );
    }

    function syncActiveIndex() {
      const sections = getSnapSections();
      if (sections.length === 0) return;
      const navbarOffset = 72;
      const scrollTop = window.scrollY + navbarOffset;
      let bestIdx = 0;
      let bestDist = Infinity;

      sections.forEach((el, idx) => {
        const top = el.getBoundingClientRect().top + window.scrollY;
        const dist = Math.abs(top - scrollTop);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      currentIdxRef.current = bestIdx;
    }

    function handleWheel(event: WheelEvent) {
      if (Math.abs(event.deltaY) < 8) return;
      const sections = getSnapSections();
      if (sections.length < 2) return;

      if (lockRef.current) {
        event.preventDefault();
        return;
      }

      syncActiveIndex();
      const direction = event.deltaY > 0 ? 1 : -1;
      const nextIdx = Math.max(
        0,
        Math.min(sections.length - 1, currentIdxRef.current + direction)
      );

      if (nextIdx === currentIdxRef.current) return;

      event.preventDefault();
      lockRef.current = true;
      currentIdxRef.current = nextIdx;

      const target = sections[nextIdx];
      const navbarOffset = 72;
      const targetTop =
        target.tagName.toLowerCase() === "footer"
          ? Math.max(
              0,
              document.documentElement.scrollHeight - window.innerHeight
            )
          : Math.max(
              0,
              target.getBoundingClientRect().top + window.scrollY - navbarOffset
            );

      window.scrollTo({
        top: targetTop,
        behavior: "smooth",
      });

      window.setTimeout(() => {
        lockRef.current = false;
      }, 650);
    }

    if (!isTouchDevice) {
      window.addEventListener("wheel", handleWheel, { passive: false });
      window.addEventListener("scroll", syncActiveIndex, { passive: true });
    }

    return () => {
      if (!isTouchDevice) {
        window.removeEventListener("wheel", handleWheel);
        window.removeEventListener("scroll", syncActiveIndex);
      }
      html.style.scrollPaddingTop = prevScrollPadding;
      html.style.scrollSnapType = prevSnapType;
      html.style.scrollBehavior = prevScrollBehavior;
    };
  }, []);

  return <div className="relative overflow-hidden bg-black">{children}</div>;
}
