"use client";

import { useState } from "react";

/** Shares the current page with the device's share sheet, or copies the link. */
export function ShareButton({ title }: { title: string }) {
  const [message, setMessage] = useState("");

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage("Link copied");
    } catch (error) {
      // The visitor closed the share sheet: not an error worth showing.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setMessage("Couldn't copy the link");
    }
    setTimeout(() => setMessage(""), 3000);
  }

  return (
    <span className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={share}
        className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 font-semibold text-ink transition-colors hover:border-terracotta hover:text-terracotta"
      >
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M12 15V4M8 8l4-4 4 4M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
        </svg>
        Share
      </button>
      <span role="status" className="text-sm font-semibold text-sea">
        {message}
      </span>
    </span>
  );
}
