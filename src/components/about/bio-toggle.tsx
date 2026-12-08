"use client";

import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import { cn, focusRing } from "@/lib/utils";

type BioToggleProps = {
  bio: string;
  name: string;
};

/** Long bio shown as a clamped excerpt with an accessible "Read more" toggle. */
export function BioToggle({ bio, name }: BioToggleProps) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div className="mt-4">
      <p
        id={id}
        className={cn("text-base leading-relaxed text-neutral-80", !open && "line-clamp-4")}
      >
        {bio}
      </p>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "mt-2 inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-md text-sm font-bold text-wisteria-700 hover:text-wisteria-900",
          focusRing,
        )}
      >
        {open ? "Show less" : "Read more"}
        <span className="sr-only"> about {name}</span>
        <ChevronDown
          aria-hidden="true"
          className={cn("size-4 transition-transform motion-reduce:transition-none", open && "rotate-180")}
        />
      </button>
    </div>
  );
}
