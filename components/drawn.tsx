"use client";

import { motion } from "motion/react";

/** A crayon stroke that draws itself under a word. */
export function CrayonUnderline({ delay = 0 }: { delay?: number }) {
  return (
    <svg
      viewBox="0 0 400 34"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="absolute inset-x-[-1%] -bottom-[.13em] -z-10 h-[.24em] w-[102%] overflow-visible text-accent"
    >
      <filter id="crayon" x="-5%" y="-60%" width="110%" height="220%">
        <feTurbulence type="fractalNoise" baseFrequency=".55 .9" numOctaves="2" seed="4" result="n" />
        <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.6" result="g" />
        <feComposite in="SourceGraphic" in2="g" operator="in" result="c" />
        <feDisplacementMap in="c" in2="n" scale="5" />
      </filter>
      <motion.path
        d="M5 20C70 9 150 7 215 12s120 8 180-3C330 20 230 20 120 27"
        fill="none"
        stroke="currentColor"
        strokeWidth="9"
        strokeLinecap="round"
        filter="url(#crayon)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.2, 1], opacity: { duration: 0.01, delay } }}
      />
    </svg>
  );
}

export function DrawnRule({ delay = 0 }: { delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      data-m
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className="block h-px origin-left bg-foreground"
    />
  );
}
