"use client";
import { useOptimistic, useState, useTransition } from "react";

// An on/off switch that saves by itself
export default function Switch({
  on,
  save,
  children,
}: {
  on: boolean;
  save: (on: boolean) => Promise<void>;
  children: React.ReactNode;
}) {
  const [shown, show] = useOptimistic(on);
  const [failed, setFailed] = useState(false);
  const [, start] = useTransition();

  return (
    <label className="sw">
      <input
        type="checkbox"
        role="switch"
        checked={shown}
        onChange={(e) => {
          const next = e.target.checked;
          start(async () => {
            show(next);
            setFailed(false);
            await save(next).catch(() => setFailed(true));
          });
        }}
      />
      <span>{failed ? "Not saved, try again" : children}</span>
    </label>
  );
}
