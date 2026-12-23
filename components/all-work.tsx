"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import { Book } from "@/components/book";
import { useBooks } from "@/components/book-provider";
import { projects, type Category } from "@/lib/projects";
import { cn } from "@/lib/utils";

const filters = ["All", "Web", "Mobile", "Dashboard"] as const;
type Filter = (typeof filters)[number];
const list = (f: Filter) => (f === "All" ? projects : projects.filter((p) => p.categories.includes(f as Category)));

export function AllWork() {
  const [filter, setFilter] = useState<Filter>("All");
  const { open } = useBooks();

  const choose = (f: Filter) => {
    const update = () => setFilter(f);
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return update();
    document.startViewTransition(() => flushSync(update));
  };

  return (
    <section data-nav="work" className="wrap pt-28 sm:pt-40" aria-labelledby="all-work">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 id="all-work" className="section-title">
          The whole shelf
        </h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => choose(f)}
              className={cn(
                "flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors duration-300",
                filter === f ? "border-foreground bg-foreground text-background" : "border-border bg-card hover:border-foreground/40",
              )}
            >
              {f}
              <span className="tabular-nums opacity-70 max-sm:hidden">{list(f).length}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 sm:gap-x-9 sm:gap-y-14 lg:grid-cols-5 lg:gap-x-11">
        {list(filter).map((p) => (
          <li key={p.id} style={{ viewTransitionName: `shelf-${p.id}` }}>
            <button
              type="button"
              onClick={(e) => open(p.id, e.currentTarget.querySelector<HTMLElement>(".shelf-book"))}
              className="shelf-item group relative isolate block w-full text-left"
            >
              <span className="shelf-book block">
                <Book project={p} />
              </span>
              <span className="mt-5 block font-display text-lg font-semibold leading-tight tracking-[-0.02em]">{p.title}</span>
              <span className="mt-1 block text-sm leading-snug text-muted-foreground">{p.kind}</span>
            </button>
          </li>
        ))}
        <li className="flex sm:col-span-2 lg:pl-4" style={{ viewTransitionName: "shelf-note" }}>
          <p className="self-center font-display text-lg leading-snug tracking-[-0.015em] text-muted-foreground sm:max-w-[26ch] sm:text-2xl">
            Due to confidentiality, not all of my work is displayed. Some larger projects remain private.
          </p>
        </li>
      </ul>
    </section>
  );
}
