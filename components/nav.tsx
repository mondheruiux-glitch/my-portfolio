"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { snap } from "@/components/motion";
import { cn } from "@/lib/utils";

const items = [
  ["home", "Home"],
  ["work", "Work"],
  ["about", "About"],
  ["services", "Services"],
  ["stack", "Stack"],
  ["contact", "Contact"],
] as const;

export function Nav() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive((e.target as HTMLElement).dataset.nav!)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("[data-nav]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, []);

  return (
    <motion.nav
      aria-label="Main"
      initial={{ y: -90 }}
      animate={{ y: 0 }}
      transition={{ ...snap, delay: 0.5 }}
      data-m
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-3 sm:top-6"
    >
      <ul className="flex rounded-full bg-card/95 p-1 shadow-[0_10px_30px_-14px_rgb(60_45_25/.45)] backdrop-blur-md">
        {items.map(([id, label]) => (
          <li key={id} className={cn(id === "home" && "max-[479px]:hidden")}>
            <a
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className={cn(
                "relative flex h-11 items-center rounded-full px-3 max-[359px]:px-2 text-[13px] font-medium transition-colors duration-300 sm:px-[18px] sm:text-sm",
                active === id ? "text-foreground" : "text-foreground/75 hover:text-foreground",
              )}
            >
              {active === id && (
                <motion.span layoutId="nav-pill" transition={snap} className="absolute inset-0 rounded-full bg-accent" />
              )}
              <span className="relative">{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
