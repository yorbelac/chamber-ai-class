"use client";

import { useState } from "react";

export function CopyButton({
  text,
  label = "Copy",
  onDark = false,
}: {
  text: string;
  label?: string;
  onDark?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      }}
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
        copied
          ? "bg-pine text-paper"
          : onDark
            ? "bg-clay px-6 py-2.5 text-white hover:bg-[#d9674c]"
            : "bg-ink text-paper hover:bg-clay"
      }`}
    >
      {copied ? (
        <>
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
            <path d="M7.6 13.4 4.2 10l-1.2 1.2 4.6 4.6 10-10-1.2-1.2z" />
          </svg>
          Copied
        </>
      ) : (
        label
      )}
    </button>
  );
}

export function CopyBlock({ text, caption }: { text: string; caption?: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      {caption && (
        <div className="flex items-center justify-between border-b border-line bg-paper-2/60 px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-muted">
          {caption}
        </div>
      )}
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between">
        <p className="whitespace-pre-wrap font-mono text-[0.92rem] leading-relaxed text-ink">{text}</p>
        <CopyButton text={text} />
      </div>
    </div>
  );
}
