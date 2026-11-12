"use client";
import { useRef, type ReactNode } from "react";

export function HoverPreview({
  children,
  category,
  description,
  enabled = false,
}: {
  children: ReactNode;
  category: string;
  description: string;
  enabled?: boolean;
}) {
  const card = useRef<HTMLDivElement>(null);
  return (
    <li
      onPointerMove={(event) => {
        if (!enabled || event.pointerType === "touch" || !card.current) return;
        card.current.style.left =
          Math.max(12, Math.min(innerWidth - 344, event.clientX + 20)) + "px";
        card.current.style.top =
          Math.max(12, Math.min(innerHeight - 220, event.clientY + 20)) + "px";
      }}
    >
      {children}
      {enabled && (
        <div ref={card} className="article-hover-preview" aria-hidden="true">
          <p className="mono">{category}</p>
          <p>{description}</p>
        </div>
      )}
    </li>
  );
}
