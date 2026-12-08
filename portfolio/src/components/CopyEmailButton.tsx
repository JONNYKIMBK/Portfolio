"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { copyTextToClipboard } from "@/lib/clipboard";

interface CopyEmailButtonProps {
  email: string;
  copyLabel: string;
  copyAriaLabel: string;
  copiedLabel: string;
  copiedAnnouncement: string;
  errorAnnouncement: string;
}

const FEEDBACK_RESET_MS = 2500;

export function CopyEmailButton({
  email,
  copyLabel,
  copyAriaLabel,
  copiedLabel,
  copiedAnnouncement,
  errorAnnouncement,
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    const succeeded = await copyTextToClipboard(email);
    setStatus(succeeded ? "copied" : "error");

    if (succeeded) {
      timeoutRef.current = setTimeout(() => {
        setStatus("idle");
        timeoutRef.current = null;
      }, FEEDBACK_RESET_MS);
    }
  };

  const isCopied = status === "copied";
  const liveMessage =
    status === "copied"
      ? copiedAnnouncement
      : status === "error"
        ? errorAnnouncement
        : "";

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={isCopied ? copiedLabel : copyAriaLabel}
        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-[color,background-color,border-color,scale] duration-200 ease-out motion-safe:active:scale-[0.98] ${
          isCopied
            ? "bg-accent text-accent-foreground"
            : "border border-border-strong bg-surface-elevated text-foreground hover:border-accent hover:text-accent"
        }`}
      >
        {isCopied ? (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{isCopied ? copiedLabel : copyLabel}</span>
      </button>

      <span role="status" aria-live="polite" className="sr-only">
        {liveMessage}
      </span>

      {status === "error" ? (
        <p className="order-last basis-full text-xs text-muted sm:max-w-xs sm:text-right">
          {errorAnnouncement}
        </p>
      ) : null}
    </>
  );
}
