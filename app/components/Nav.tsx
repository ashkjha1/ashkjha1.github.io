"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const tabs = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

export default function Nav() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  return (
    <nav aria-label="Primary" className="flex flex-wrap items-center justify-between gap-1 rounded-[28px] border border-ln bg-s1 py-1.5 pl-5 pr-2">
      <Link href="/" aria-label="Home" className="flex min-h-11 min-w-11 items-center font-mono text-xl font-medium">
        {">"}<span className="text-ac">_</span>
      </Link>
      <div className="flex flex-wrap items-center gap-0.5">
        {tabs.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            aria-current={path === t.href ? "page" : undefined}
            className={`flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors ${path === t.href ? "bg-btn text-on" : "hover:text-ac"}`}
          >
            {t.label}
          </Link>
        ))}
        <button type="button" onClick={toggleTheme} aria-label="Toggle light and dark mode" className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ln bg-s2">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </nav>
  );
}
