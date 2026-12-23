"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  text: string;
  delay?: number;
  /** Title and text side by side, with a line above. */ row?: boolean;
};

/** One improvement in plain words, with a tick that draws itself. */
export function Improvement({ title, text, delay = 0, row }: Props) {
  return (
    <motion.li
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      className={cn("flex gap-3", row && "border-t border-current/25 py-3.5")}
    >
      <svg
        viewBox="0 0 24 24"
        className="mt-0.5 size-6 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="M3.5 13.2c2 1.6 3.8 3.6 5 6C11.5 12.5 15.5 7.5 21 4"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 0.5, delay, ease: [0.65, 0, 0.2, 1], opacity: { duration: 0.01, delay } }}
        />
      </svg>
      <div className={cn(row && "grid flex-1 gap-x-5 gap-y-1 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:max-xl:grid-cols-1")}>
        <p className="font-display text-[1.1875rem] font-semibold leading-snug tracking-[-0.02em] text-balance">{title}</p>
        <p className={cn("text-[15px] leading-snug", row ? "sm:pt-0.5" : "mt-1 max-w-[30ch]")}>{text}</p>
      </div>
    </motion.li>
  );
}
