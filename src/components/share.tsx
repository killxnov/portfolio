"use client";
import { useState } from "react";
export function CopyLink() {
  const [status, setStatus] = useState("Copiar link");
  return (
    <button
      className="copy-button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(location.href);
          setStatus("Link copiado");
        } catch {
          setStatus("Copie o endereço da página");
        }
      }}
    >
      <span aria-live="polite">{status}</span>
    </button>
  );
}
