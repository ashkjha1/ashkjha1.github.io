"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

import InkImage from "./InkImage";

type Spot = { id: number; x: number; y: number; dx: number; dy: number; size: number; red: boolean; round: boolean };

// First screen: the painting drifts with the mouse, and a click flicks ink onto the paper.
export default function InkHero({ children }: { children: ReactNode }) {
  const [spots, setSpots] = useState<Spot[]>([]);
  const count = useRef(0);

  function splat(x: number, y: number) {
    const red = Math.random() < 0.45;
    const add = Array.from({ length: 18 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = i ? 14 + Math.random() * 70 : 0;
      const size = i ? 3 + Math.random() * 11 * (1 - distance / 100) : 30;
      return { id: count.current++, x, y, dx: Math.cos(angle) * distance, dy: Math.sin(angle) * distance, size, red, round: i > 0 };
    });
    setSpots((all) => all.concat(add).slice(-180));
  }

  function onClick(e: MouseEvent<HTMLElement>) {
    if ((e.target as Element).closest("a,button")) return;
    const r = e.currentTarget.getBoundingClientRect();
    splat(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100);
  }

  function onMouseMove(e: MouseEvent<HTMLElement>) {
    if (e.currentTarget.clientWidth <= 1180 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--drift", `scale(1.03) translate(${-x * 1.4}%, ${-y * 1.2}%)`);
  }

  return (
    <section className="ink-hero" onClick={onClick} onMouseMove={onMouseMove}>
      <div className="ink-art">
        <InkImage
          name="hero"
          phone="(max-width: 700px) and (orientation: portrait)"
          fetchPriority="high"
          alt="Ink painting of Ashish in glasses and a navy polo, beside a koi, a red brush circle, bamboo, a sword, books and a city skyline"
        />
      </div>
      {spots.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          className="pointer-events-none absolute opacity-85"
          style={{
            left: `calc(${s.x}% + ${s.dx - s.size / 2}px)`,
            top: `calc(${s.y}% + ${s.dy - s.size / 2}px)`,
            width: s.size,
            height: s.size,
            borderRadius: s.round ? "50%" : "46% 54% 40% 60%",
            background: s.red ? "var(--ink-red)" : "var(--ink)",
          }}
        />
      ))}
      <div className="ink-copy">
        <div className="ink-intro">
          {children}
          <button
            type="button"
            onClick={() => splat(5 + Math.random() * 50, 10 + Math.random() * 80)}
            className="min-h-11 cursor-pointer font-bold text-[var(--ink-red)] underline"
          >
            Flick some ink
          </button>
        </div>
      </div>
    </section>
  );
}
