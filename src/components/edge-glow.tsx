"use client";

import type { PointerEvent, ReactNode } from "react";

export function EdgeGlow({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  function trackPointer(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--edge-x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--edge-y", `${event.clientY - rect.top}px`);
    event.currentTarget.style.setProperty("--edge-active", "1");
  }

  return (
    <div
      className={`${className} edge-glow-card`}
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
      onPointerLeave={(event) => event.currentTarget.style.setProperty("--edge-active", "0")}
    >
      {children}
    </div>
  );
}
