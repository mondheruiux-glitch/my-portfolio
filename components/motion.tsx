"use client";

import { motion, MotionConfig, useSpring, type HTMLMotionProps, type Transition } from "motion/react";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Every spring on the page is one of these two, so things feel like the same paper. */
export const soft: Transition = { type: "spring", stiffness: 120, damping: 20, mass: 0.9 };
export const snap: Transition = { type: "spring", stiffness: 380, damping: 30 };

/** For scroll-linked values, which MotionConfig does not cover. */
export const calm = <T,>(value: T, rest: T) =>
  typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches ? rest : value;

export function MotionRoot({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const tags = { h1: motion.h1, h2: motion.h2, h3: motion.h3, p: motion.p };

/** Words rise from behind a cut, one after another. */
export function Words({
  as = "h2",
  text,
  delay = 0,
  step = 0.055,
  className,
  id,
}: {
  as?: keyof typeof tags;
  text: string;
  delay?: number;
  step?: number;
  className?: string;
  id?: string;
}) {
  const Tag = tags[as];
  return (
    <Tag
      id={id}
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ staggerChildren: step, delayChildren: delay }}
      variants={{ hidden: {}, shown: {} }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="-mb-[.18em] inline-block overflow-clip pb-[.18em] align-baseline [overflow-clip-margin:.06em]">
            <Rise>{w}</Rise>
          </span>
        </span>
      ))}
    </Tag>
  );
}

/** One piece that rises into place. Follows the nearest parent with "hidden" and "shown". */
export function Rise({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.span
      data-m
      className={cn("inline-block origin-bottom-left", className)}
      variants={{ hidden: { y: "118%", rotate: 7 }, shown: { y: 0, rotate: 0 } }}
      transition={{ type: "spring", stiffness: 170, damping: 22 }}
    >
      {children}
    </motion.span>
  );
}

/** Slides up and settles when it scrolls into view. */
export function Settle({
  delay = 0,
  y = 44,
  rotate = 0,
  ...props
}: { delay?: number; y?: number; rotate?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      data-m
      initial={{ opacity: 0, y, rotate }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ ...soft, delay }}
      {...props}
    />
  );
}

/** Leans towards the pointer. */
export function Magnet({ children, pull = 0.28 }: { children: ReactNode; pull?: number }) {
  const x = useSpring(0, { stiffness: 260, damping: 16 });
  const y = useSpring(0, { stiffness: 260, damping: 16 });
  return (
    <motion.span
      className="inline-block"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * pull);
        y.set((e.clientY - r.top - r.height / 2) * pull);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Tilts in 3D under the pointer, as if picked up by the corner. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const s = { stiffness: 220, damping: 18 };
  const rotateX = useSpring(0, s);
  const rotateY = useSpring(0, s);
  const y = useSpring(0, s);
  const reset = () => {
    rotateY.set(0);
    rotateX.set(0);
    y.set(0);
  };
  return (
    <motion.span
      className={cn("block [transform-style:preserve-3d]", className)}
      style={{ rotateX, rotateY, y }}
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.parentElement!.getBoundingClientRect();
        rotateY.set(-7 + ((e.clientX - r.left) / r.width - 0.5) * 42);
        rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -24);
        y.set(-12);
      }}
      onPointerLeave={reset}
    >
      {children}
    </motion.span>
  );
}
