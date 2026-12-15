"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          setCopied(false);
        }
      }}
      className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 font-label text-[13px] transition-colors ${copied ? "border-sage text-sage" : "border-line text-muted hover:border-coral hover:text-coral"}`}
      aria-label="Salin alamat email"
    >
      {copied ? "Tersalin ✓" : "Salin"}
    </button>
  );
}
