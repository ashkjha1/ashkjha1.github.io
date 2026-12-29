"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Download, FolderKanban, House, Mail, Menu, UserRound, X, Zap } from "lucide-react";
import { links, resumeHref } from "../data";
import { marker } from "../fonts";

const tabs = [
  { label: "Home", href: "/", Icon: House },
  { label: "Projects", href: "/#projects", Icon: FolderKanban },
  { label: "About", href: "/#about", Icon: UserRound },
  { label: "Skills", href: "/#skills", Icon: Zap },
  { label: "Contact", href: "/#contact", Icon: Mail },
];

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {}
}

const round = "flex size-11 cursor-pointer items-center justify-center rounded-full border border-ln bg-s2 transition motion-safe:active:scale-95";

export default function Nav() {
  const path = usePathname().replace(/(.)\/$/, "$1");
  // The menu remembers which page it was opened on, so any route change closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === path;
  const [section, setSection] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  // Highlight the tab for whichever section crosses the middle of the screen.
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const middle = window.innerHeight / 2;
      const current = [...document.querySelectorAll<HTMLElement>("main section[id]")].find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= middle && r.bottom > middle;
      });
      setSection(current?.id ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [path]);
  const active = path === "/" ? (section ? `/#${section}` : "/") : path;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenOn(null);
      trigger.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!nav.current?.contains(e.target as Node)) setOpenOn(null);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onResize = () => desktop.matches && setOpenOn(null);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <nav ref={nav} aria-label="Primary" data-scrolled={scrolled || open} className={`${marker.variable} rounded-[28px] border border-ln bg-s1 py-1.5 pl-5 pr-2 max-md:sticky max-md:top-3 max-md:z-50 max-md:shadow-lg max-md:shadow-black/10`}>
      <div className="flex items-center justify-between gap-1">
        <Link href="/" aria-label="Home" onClick={() => setOpenOn(null)} className="flex min-h-11 min-w-11 items-center font-mono text-xl font-medium">
          <span className="logo-prompt">{">"}<span className="text-ac">_</span></span>
          <span className="logo-name">Ashish</span>
        </Link>
        <div className="flex items-center gap-0.5 max-md:gap-2">
          <div className="hidden items-center gap-0.5 md:flex">
            {tabs.map((t) => (
              <a
                key={t.href}
                href={t.href}
                aria-current={active === t.href ? "location" : undefined}
                className={`site-tab flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium transition-colors ${active === t.href ? "bg-btn text-on" : "hover:text-ac"}`}
              >
                {t.label}
              </a>
            ))}
          </div>
          <button type="button" onClick={toggleTheme} aria-label="Toggle light and dark mode" className={`theme-toggle ${round}`}>
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor" />
            </svg>
          </button>
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpenOn(open ? null : path)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`${round} md:hidden`}
          >
            {open ? <X aria-hidden="true" size={22} /> : <Menu aria-hidden="true" size={22} />}
          </button>
        </div>
      </div>
      {open && (
        <div id="mobile-menu" className="menu-in max-h-[calc(100dvh-6.5rem)] -ml-2 overflow-y-auto pr-1 md:hidden">
          <div className="mt-1.5 flex flex-col gap-1 border-t border-ln pt-3">
            {tabs.map(({ label, href, Icon }) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpenOn(null)}
                aria-current={active === href ? "location" : undefined}
                className={`flex min-h-12 items-center gap-3 rounded-2xl px-4 font-medium transition ${active === href ? "bg-btn text-on" : "active:bg-s2"}`}
              >
                <Icon aria-hidden="true" size={20} />
                {label}
              </a>
            ))}
          </div>
          <div className="mt-3 flex flex-col gap-1 border-t border-ln pb-2 pt-3">
            <a href={resumeHref} download onClick={() => setOpenOn(null)} className="flex min-h-12 items-center justify-center gap-2.5 rounded-full border border-ln bg-s2 font-semibold">
              <Download aria-hidden="true" size={18} /> Download resume
            </a>
            <div className="flex justify-around text-sm text-mu">
              {links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 min-w-11 items-center justify-center">
                  {l.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
