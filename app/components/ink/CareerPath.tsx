"use client";

import { useState } from "react";
import { education, experience } from "../../data";

// Newest first: current job, earlier jobs, then education.
const stages = [
  ...experience.map((e) => ({ dates: e.dates, name: e.company, role: e.role, points: e.points.slice(0, 3), more: e.points.slice(3) })),
  { ...education, more: [] as string[] },
];

export default function CareerPath() {
  const [selected, setSelected] = useState(0);
  const now = stages[selected];
  return (
    <>
      <div className="flex flex-col border-l-4 border-[var(--ink)]">
        {stages.map((s, i) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setSelected(i)}
            aria-pressed={i === selected}
            className="ink-stage"
          >
            <span className="block text-[1.375rem] font-bold">{s.name}</span>
            <span className="block text-[0.9375rem]">{s.dates}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex flex-col gap-3.5">
        <h3 className="text-[1.625rem] font-bold leading-snug">{now.role}</h3>
        {now.points.map((p) => (
          <p key={p} className="border-b border-[var(--ln)] pb-3.5">{p}</p>
        ))}
        {now.more.length > 0 && (
          <details key={now.name}>
            <summary className="ink-more">More from {now.name}</summary>
            <div className="flex flex-col gap-3.5 pt-3.5">
              {now.more.map((p) => (
                <p key={p} className="border-b border-[var(--ln)] pb-3.5">{p}</p>
              ))}
            </div>
          </details>
        )}
      </div>
    </>
  );
}
