"use client";
import { useState, useTransition } from "react";

export type Result = { ok: boolean; message: string };

// A form that keeps what you typed, and shows if saving worked
export default function OwnerForm({
  action,
  button,
  className = "stack",
  clearAfter = false,
  children,
}: {
  action: (form: FormData) => Promise<Result>;
  button: string;
  className?: string;
  clearAfter?: boolean;
  children: React.ReactNode;
}) {
  const [result, setResult] = useState<Result | null>(null);
  const [saving, startSaving] = useTransition();

  return (
    <form
      className={className}
      onChange={() => setResult(null)}
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        startSaving(async () => {
          try {
            const answer = await action(new FormData(form));
            setResult(answer);
            if (answer?.ok && clearAfter) form.reset();
          } catch (error) {
            // Going to another page also arrives here, and must go on
            if (isRedirect(error)) throw error;
            setResult({ ok: false, message: "Not saved. Please try again." });
          }
        });
      }}
    >
      {children}
      <div className="row w">
        <button className="pri" disabled={saving}>
          {saving ? "Saving..." : button}
        </button>
        <span role="status" className={`say ${result?.ok ? "yes" : "no"}`}>
          {result?.message}
        </span>
      </div>
    </form>
  );
}

function isRedirect(error: unknown) {
  return (
    error instanceof Error &&
    "digest" in error &&
    String(error.digest).startsWith("NEXT_REDIRECT")
  );
}
