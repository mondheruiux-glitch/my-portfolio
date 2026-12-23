"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { calm } from "@/components/motion";

/** The portrait straightens and the picture drifts inside its frame as you scroll. */
export function AboutPortrait() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const rotate = useTransform(p, (v) => calm(Math.min(0, -7 + v * 15.5), 0));
  const y = useTransform(p, (v) => calm(`${-7 + v * 14}%`, "0%"));

  return (
    <motion.div ref={ref} style={{ rotate }} className="max-w-md self-start overflow-hidden rounded-[28px] lg:max-w-none">
      <motion.img
        src="/portrait.webp"
        alt="Mondher Hentati, smiling, in glasses and a black turtleneck"
        width={730}
        height={912}
        loading="lazy"
        style={{ y, scale: 1.16 }}
        className="block h-auto w-full"
      />
    </motion.div>
  );
}
