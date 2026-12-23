"use client";

import { useState } from "react";
import { stack } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Tools as book spines. Upright on a shelf on desktop, a flat pile on phones. */
export function StackShelf() {
  const [on, setOn] = useState(0);

  return (
    <section id="stack" data-nav="stack" className="wrap pt-28 sm:pt-40" aria-labelledby="stack-title">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <h2 id="stack-title" className="section-title">
          My stack
        </h2>
        <p className="max-w-[34ch] text-muted-foreground">Pull a book off the shelf to see how I use each tool.</p>
      </div>

      <ul className="mt-14 flex flex-col gap-1 lg:h-[440px] lg:flex-row lg:items-end lg:gap-1.5">
        {stack.map((tool, i) => {
          const active = on === i;
          return (
            <li
              key={tool.name}
              data-on={active}
              className="spine spine-row relative overflow-hidden rounded-md shadow-[inset_0_0_0_1px_rgb(20_20_20/.08)] lg:block lg:rounded-b-none lg:rounded-t-md"
              style={{ background: tool.bg, color: tool.fg, height: undefined }}
            >
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`tool-${i}`}
                onClick={() => setOn(i)}
                className={cn(
                  "flex h-14 w-full items-center gap-4 px-4 text-left -outline-offset-4 outline-current lg:h-[var(--spine)] lg:flex-col-reverse lg:px-0 lg:py-5",
                  active && "lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-20",
                )}
                style={{ "--spine": `${[400, 372, 424, 384, 410, 364, 396, 420, 376, 404, 388][i]}px` } as React.CSSProperties}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white lg:size-10">
                  <img src={`/stack/${tool.logo}`} alt="" className="size-5 object-contain lg:size-6" loading="lazy" />
                </span>
                <span className="font-display text-lg font-semibold tracking-[-0.02em] lg:mb-auto lg:text-xl lg:[writing-mode:vertical-rl]">{tool.name}</span>
              </button>
              <div id={`tool-${i}`} inert={!active} className={cn("min-h-0 overflow-hidden", active ? "lg:h-[424px]" : "lg:hidden")}>
                <div
                  className={cn(
                    "transition-opacity duration-500 lg:flex lg:h-full lg:w-[360px] lg:items-end lg:pl-24 lg:pr-6",
                    active ? "opacity-100" : "opacity-0",
                  )}
                >
                  <p className="px-4 pb-6 pt-1 text-[17px] leading-relaxed lg:px-0">{tool.text}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="hidden h-3 rounded-b-sm bg-foreground lg:block" />
    </section>
  );
}
