"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { Book } from "@/components/book";
import { useBooks } from "@/components/book-provider";
import { snap, soft, Tilt, Words } from "@/components/motion";
import { projects, type Category } from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters = ["All", "Web", "Mobile", "Dashboard"] as const;
type Filter = (typeof filters)[number];
const list = (f: Filter) => (f === "All" ? projects : projects.filter((p) => p.categories.includes(f as Category)));

export function AllWork() {
  const [filter, setFilter] = useState<Filter>("All");
  const { open } = useBooks();

  return (
    <section data-nav="work" className="wrap pt-28 sm:pt-40" aria-labelledby="all-work">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <Words id="all-work" className="section-title" text="The whole shelf" />
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "relative flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300",
                filter === f ? "border-foreground text-background" : "border-border bg-card hover:border-foreground/40",
              )}
            >
              {filter === f && (
                <motion.span layoutId="filter-pill" transition={snap} className="absolute -inset-px rounded-full bg-foreground" />
              )}
              <span className="relative">{f}</span>
              <span className="relative tabular-nums opacity-70 max-sm:hidden">{list(f).length}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-9 sm:gap-y-14 lg:grid-cols-5 lg:gap-x-11">
        <AnimatePresence mode="popLayout">
          {list(filter).map((p, i) => (
            <motion.li
              key={p.id}
              data-m
              layout
              initial={{ opacity: 0, y: 110, rotate: i % 2 ? 9 : -8 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.6, rotate: i % 2 ? 12 : -12, transition: { duration: 0.22 } }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{
                ...soft,
                stiffness: 150,
                damping: 17,
                delay: (i % 5) * 0.06,
                layout: { ...soft, stiffness: 190, damping: 24 },
              }}
            >
              <button
                type="button"
                onClick={(e) => open(p.id, e.currentTarget.querySelector<HTMLElement>(".shelf-book"))}
                className="shelf-item group relative isolate block w-full text-left"
              >
                <span className="shelf-book block">
                  <Tilt>
                    <Book project={p} />
                  </Tilt>
                </span>
                <span className="mt-5 block font-display text-lg font-semibold leading-tight tracking-[-0.02em]">{p.title}</span>
                <span className="mt-1 block text-sm leading-snug text-muted-foreground">{p.kind}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
        <motion.li layout="position" transition={soft} className="flex sm:col-span-2 lg:pl-4">
          <p className="self-center font-display text-lg leading-snug tracking-[-0.015em] text-muted-foreground sm:max-w-[26ch] sm:text-2xl">
            Due to confidentiality, not all of my work is displayed. Some larger projects remain private.
          </p>
        </motion.li>
      </ul>
    </section>
  );
}
