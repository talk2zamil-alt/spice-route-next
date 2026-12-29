"use client";
import { useState, useTransition } from "react";

// A button that does one thing. With "sure" it asks again before it does it.
export default function ActionButton({
  action,
  className = "",
  sure,
  children,
}: {
  action: () => Promise<void>;
  className?: string;
  sure?: string;
  children: React.ReactNode;
}) {
  const [asking, setAsking] = useState(false);
  const [failed, setFailed] = useState(false);
  const [working, start] = useTransition();

  return (
    <button
      type="button"
      className={className}
      disabled={working}
      onBlur={() => setAsking(false)}
      onClick={() => {
        if (sure && !asking) return setAsking(true);
        start(async () => {
          setAsking(false);
          setFailed(false);
          await action().catch((error) => {
            if (String(error?.digest).startsWith("NEXT_REDIRECT")) throw error;
            setFailed(true);
          });
        });
      }}
    >
      {working ? "One moment..." : failed ? "Did not work, try again" : asking ? sure : children}
    </button>
  );
}
