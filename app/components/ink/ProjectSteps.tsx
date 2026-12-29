"use client";

import { useState } from "react";

export default function ProjectSteps({ steps }: { steps: readonly (readonly [label: string, note: string])[] }) {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className="flex flex-wrap gap-2">
        {steps.map(([label], i) => (
          <button key={label} type="button" onClick={() => setSelected(i)} aria-pressed={i === selected} className="ink-chip text-[0.9375rem]">
            {label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="min-h-[58px] text-[var(--ink-soft)]">{steps[selected][1]}</p>
    </>
  );
}
