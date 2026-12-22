"use client";

import { useEffect } from "react";

const radius = 140;

export function EdgeGlow() {
  useEffect(() => {
    const edges = document.querySelectorAll<HTMLElement>(
      ".spec-grid, .spec-grid > .spec, .contact-routes > div",
    );
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    function paint() {
      frame = 0;
      for (const edge of edges) {
        const rect = edge.getBoundingClientRect();
        const x = pointer && pointer.x - rect.left;
        const y = pointer && pointer.y - rect.top;
        if (x === null || y === null || x < -radius || x > rect.width + radius ||
            y < -radius || y > rect.height + radius) {
          edge.removeAttribute("data-edge-lit");
          continue;
        }
        edge.style.setProperty("--edge-x", x + "px");
        edge.style.setProperty("--edge-y", y + "px");
        edge.setAttribute("data-edge-lit", "");
      }
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function move(event: PointerEvent) {
      pointer = event.pointerType === "touch" ? null : { x: event.clientX, y: event.clientY };
      queue();
    }
    function clear() {
      pointer = null;
      queue();
    }

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", clear);
    window.addEventListener("blur", clear);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", clear);
      window.removeEventListener("blur", clear);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);
  return null;
}
