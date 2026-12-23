"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowUpRight } from "@/components/icons";
import { calm, Magnet, Words } from "@/components/motion";
import { site } from "@/lib/content";

// Layout adapted from 21st.dev/@scrollxui/components/footer-with-suite
const nav = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Tools", "#stack"],
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 25%"] });
  // The orange sheet slides in as a card and widens until it fills the page.
  const scaleX = useTransform(scrollYProgress, (v) => calm(0.92 + v * 0.08, 1));
  const radius = useTransform(scrollYProgress, (v) => calm(90 - v * 90, 0));
  const link = "inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline";
  return (
    <footer
      ref={ref}
      id="contact"
      data-nav="contact"
      className="relative isolate mt-28 overflow-hidden bg-background text-foreground sm:mt-40"
    >
      <motion.div
        aria-hidden="true"
        style={{ scaleX, borderTopLeftRadius: radius, borderTopRightRadius: radius }}
        className="absolute inset-0 -z-10 bg-accent"
      />
      <div className="wrap pt-20 sm:pt-28">
        <Words
          text="Let’s work together"
          step={0.1}
          className="font-display text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[.94] tracking-[-0.05em]"
        />
        <div className="mt-10 flex flex-wrap gap-2.5">
          <Magnet>
            <a href={`mailto:${site.email}`} className="pill bg-foreground text-background">
              {site.email}
            </a>
          </Magnet>
          {site.calendly && (
            <a href={site.calendly} target="_blank" rel="noopener" className="pill border border-foreground">
              Book a call
              <ArrowUpRight />
            </a>
          )}
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="pill border border-foreground">
            {site.phone}
          </a>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-12 gap-y-4 border-t border-foreground/30 pt-5 sm:mt-24">
          <ul className="flex flex-wrap gap-x-7">
            {nav.map(([label, href]) => (
              <li key={href}>
                <a href={href} className={link}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-wrap gap-x-7">
            <li>
              <a href={site.linkedin} target="_blank" rel="noopener" className={link}>
                LinkedIn <ArrowUpRight />
              </a>
            </li>
            <li>
              <a href={site.cv} target="_blank" rel="noopener" className={link}>
                CV <ArrowUpRight />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <motion.p
        aria-hidden="true"
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ staggerChildren: 0.035 }}
        variants={{ hidden: {}, shown: {} }}
        className="mt-8 flex select-none justify-center whitespace-pre font-display text-[13.6vw] font-semibold leading-[.78] tracking-[-0.055em]"
        style={{ marginBottom: "-.06em" }}
      >
        {[...site.name].map((c, i) => (
          <motion.span
            key={i}
            data-m
            className="inline-block origin-bottom"
            variants={{ hidden: { y: "105%", rotate: i % 2 ? 16 : -16 }, shown: { y: 0, rotate: 0 } }}
            transition={{ type: "spring", stiffness: 210, damping: 14 }}
            whileHover={{ y: "-9%", rotate: i % 2 ? 5 : -5 }}
          >
            {c}
          </motion.span>
        ))}
      </motion.p>
    </footer>
  );
}
