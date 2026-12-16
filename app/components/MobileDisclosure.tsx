"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

// Content is collapsed behind a button below the md breakpoint and always visible from md up.
export default function MobileDisclosure({
  show,
  hide,
  className = "",
  children,
}: {
  show: string;
  hide: string;
  className?: string;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <>
      <div id={id} className={`${className} ${open ? "" : "max-md:hidden"}`}>
        {children}
      </div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-ln bg-s2 text-sm font-semibold transition motion-safe:active:scale-[0.98] md:hidden"
      >
        {open ? hide : show}
        <ChevronDown aria-hidden="true" size={18} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
    </>
  );
}
