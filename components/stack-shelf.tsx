"use client";

import { motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { Words } from "@/components/motion";
import { stack } from "@/lib/content";
import { cn } from "@/lib/utils";

/** Tools as book spines. Upright on a shelf on desktop, a flat pile on phones. */
export function StackShelf() {
  const [on, setOn] = useState(0);
  const shelf = useRef<HTMLUListElement>(null);
  const landed = useInView(shelf, { once: true, amount: 0.3 });

  return (
    <section id="stack" data-nav="stack" className="wrap pt-28 sm:pt-40" aria-labelledby="stack-title">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <Words id="stack-title" className="section-title" text="My tools" />
        <p className="max-w-[42ch] text-muted-foreground">The tools behind my work, from the first idea to the live site. Pick a book to see how I use each one.</p>
      </div>

      <ul ref={shelf} className="spine-shelf mt-14 flex flex-col gap-1 lg:h-[440px] lg:flex-row lg:items-end lg:gap-1.5">
        {stack.map((tool, i) => {
          const active = on === i;
          return (
            <motion.li
              key={tool.name}
              data-m
              // Books drop onto the shelf one by one and rock to a stop.
              initial={{ y: -240, rotate: i % 2 ? 13 : -11, opacity: 0 }}
              animate={landed ? { y: 0, rotate: 0, opacity: 1 } : undefined}
              transition={{
                delay: i * 0.055,
                y: { type: "spring", stiffness: 210, damping: 17, delay: i * 0.055 },
                rotate: { type: "spring", stiffness: 130, damping: 8, delay: i * 0.055 },
                opacity: { duration: 0.15, delay: i * 0.055 },
              }}
              data-on={active}
              className="spine spine-row relative overflow-hidden rounded-md shadow-[inset_0_0_0_1px_rgb(20_20_20/.08)] lg:block lg:rounded-b-none lg:rounded-t-md"
              style={{ background: tool.bg, color: tool.fg, transformOrigin: "50% 100%" }}
            >
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`tool-${i}`}
                onClick={() => setOn(i)}
                className={cn(
                  "flex h-14 w-full items-center gap-4 px-4 text-left -outline-offset-4 outline-current lg:h-[var(--spine)] lg:flex-col-reverse lg:px-0 lg:pb-9 lg:pt-5",
                  active && "lg:absolute lg:inset-y-0 lg:left-0 lg:h-full lg:w-20",
                )}
                style={
                  { "--spine": `${[424, 384, 412, 376, 432, 392, 416][i]}px` } as React.CSSProperties
                }
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white lg:size-10">
                  <img src={`/stack/${tool.logo}`} alt="" className="size-5 object-contain lg:size-6" loading="lazy" />
                </span>
                <span className="font-display text-lg font-semibold tracking-[-0.02em] lg:mb-auto lg:text-xl lg:[writing-mode:vertical-rl]">
                  {tool.name}
                </span>
              </button>
              <div
                id={`tool-${i}`}
                inert={!active}
                className={cn("min-h-0 overflow-hidden", active ? "lg:h-[440px]" : "lg:hidden")}
              >
                <div
                  className={cn(
                    "transition-opacity duration-500 lg:flex lg:h-full lg:w-[360px] lg:items-end lg:pb-3 lg:pl-[84px] lg:pr-5 xl:w-[480px] xl:pl-24",
                    active ? "opacity-100" : "opacity-0",
                  )}
                >
                  <p className="px-4 pb-6 pt-1 text-[17px] leading-relaxed lg:px-0 xl:text-xl xl:leading-relaxed">{tool.text}</p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
      <motion.div
        data-m
        initial={{ scaleX: 0 }}
        animate={landed ? { scaleX: 1 } : undefined}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="hidden h-3 origin-left rounded-b-sm bg-foreground lg:block"
      />
    </section>
  );
}
