"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CrayonUnderline } from "@/components/drawn";
import { ArrowDown } from "@/components/icons";
import { calm, Magnet, Rise, soft } from "@/components/motion";

const mask = "-mb-[.2em] inline-block overflow-clip pb-[.2em] [overflow-clip-margin:.06em]";
const Word = ({ children }: { children: string }) => (
  <span className={mask}>
    <Rise>{children}</Rise>
  </span>
);

/** The headline. Arrives word by word, then falls behind the page as you scroll. */
export function HeroCopy({ onShuffle }: { onShuffle: () => void }) {
  const { scrollY } = useScroll();
  const y = useSpring(
    useTransform(scrollY, (v) => calm(v * 0.38, 0)),
    { stiffness: 200, damping: 34 },
  );
  const opacity = useTransform(scrollY, [120, 560], [1, 0]);
  const late = (delay: number) => ({
    "data-m": true,
    initial: { opacity: 0, y: 26 },
    animate: { opacity: 1, y: 0 },
    transition: { ...soft, delay },
  });

  return (
    <div className="pointer-events-none absolute inset-x-0 top-[52%] z-20 mx-auto w-[min(72vw,980px)] -translate-y-1/2 text-center sm:w-[min(88vw,980px)]">
      <motion.div style={{ y, opacity }}>
        <motion.h1
          initial="hidden"
          animate="shown"
          variants={{ hidden: {}, shown: {} }}
          transition={{ staggerChildren: 0.09, delayChildren: 0.15 }}
          className="text-[clamp(2.75rem,6.3vw,6.25rem)] font-medium leading-[1.02] tracking-[-0.045em]"
        >
          <Word>Hi,</Word> <Word>I’m</Word>{" "}
          <motion.button
            type="button"
            data-m
            onClick={onShuffle}
            aria-label="Shuffle the books"
            variants={{ hidden: { scale: 0, rotate: -70 }, shown: { scale: 1, rotate: -6 } }}
            transition={{ type: "spring", stiffness: 260, damping: 13 }}
            whileHover={{ scale: 1.14, rotate: 5 }}
            whileTap={{ scale: 0.9, rotate: -14 }}
            className="pointer-events-auto mx-[.04em] inline-block h-[.98em] w-[.8em] overflow-hidden rounded-[.12em] align-[-.18em] shadow-[0_.08em_.2em_rgb(40_30_20/.35)]"
          >
            <img src="/portrait-face.webp" alt="" width={330} height={405} className="h-full w-full object-cover" />
          </motion.button>{" "}
          <Word>Mondher,</Word>{" "}
          <span className="whitespace-nowrap">
            <Word>a</Word> <Word>senior</Word>
          </span>{" "}
          <Word>UX/UI</Word>{" "}
          <span className="relative isolate inline-block">
            <Word>designer.</Word>
            <CrayonUnderline delay={1.15} />
          </span>
        </motion.h1>
        <motion.p
          {...late(0.75)}
          className="mx-auto mt-6 max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground sm:text-lg"
        >
          I design websites, apps and dashboards that feel right for the people who use them, and I use Claude AI to build them
          faster.
        </motion.p>
        <motion.div {...late(0.9)} className="pointer-events-auto mt-7 inline-flex flex-wrap justify-center gap-2.5">
          <Magnet>
            <a href="#contact" className="pill bg-foreground text-background">
              Let’s work together
            </a>
          </Magnet>
          <Magnet>
            <a href="#work" className="pill group border border-foreground/20 bg-card">
              See the work
              <ArrowDown className="transition-transform duration-300 group-hover:translate-y-1" />
            </a>
          </Magnet>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** A small label that trails the mouse while it is over a book. */
export function BookCursor() {
  const [shown, setShown] = useState(false);
  const x = useSpring(0, { stiffness: 420, damping: 32 });
  const y = useSpring(0, { stiffness: 420, damping: 32 });
  const was = useRef(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const over = e.pointerType === "mouse" && !e.buttons && !!(e.target as Element).closest?.(".orbit-book");
      if (over && !was.current) {
        x.jump(e.clientX);
        y.jump(e.clientY);
      }
      x.set(e.clientX);
      y.set(e.clientY);
      if (over !== was.current) setShown((was.current = over));
    };
    const hide = () => setShown((was.current = false));
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", hide, { passive: true });
    addEventListener("scroll", hide, { passive: true });
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", hide);
      removeEventListener("scroll", hide);
    };
  }, [x, y]);

  return (
    <motion.div aria-hidden="true" style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-40">
      <motion.span
        initial={false}
        animate={shown ? { scale: 1, opacity: 1, rotate: -5 } : { scale: 0.4, opacity: 0, rotate: 12 }}
        transition={{ type: "spring", stiffness: 480, damping: 24 }}
        className="ml-4 mt-5 block origin-top-left whitespace-nowrap rounded-full bg-accent px-3.5 py-1.5 text-[13px] font-medium"
      >
        Open or throw
      </motion.span>
    </motion.div>
  );
}
