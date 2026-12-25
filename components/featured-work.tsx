"use client";

import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Improvement } from "@/components/improvement";
import { ArrowUpRight } from "@/components/icons";
import { soft, Words } from "@/components/motion";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Structure adapted from 21st.dev "Featured Project Hero" (visual, summary, outcome, action).
type Panel = {
  id: string;
  headline: string;
  /** What I redesigned and how it helps people. */
  intro: string;
  bg: string;
  fg: string;
  button: string;
  frame: string;
  desktop?: string;
  phones?: string[];
};

const panels: Panel[] = [
  {
    id: "rightgive",
    headline: "A clearer, easier way to give",
    intro: "I redesigned the donation journey to improve the user experience, with every cost shown up front and no account needed to pay.",
    bg: "#D7DF58",
    fg: "#06382B",
    button: "#06382B",
    frame: "#04130E",
    desktop: "/work/rightgive-desktop.webp",
    phones: ["/work/rightgive-phone.webp"],
  },
  {
    id: "ic-streaming",
    headline: "A streaming experience that is easy to explore",
    intro: "I redesigned the website to improve the user experience, bringing live TV, prayer times and giving within easy reach.",
    bg: "#FFC800",
    fg: "#131015",
    button: "#131015",
    frame: "#000",
    desktop: "/work/ic-streaming-desktop.webp",
    phones: ["/work/ic-streaming-phone.webp"],
  },
  {
    id: "takaful-web",
    headline: "Shared home cover made simple",
    intro: "I redesigned the journey from quote to member portal, explaining the shared pool in plain words so it is easier to follow.",
    bg: "#00C685",
    fg: "#0A1A14",
    button: "#0A1A14",
    frame: "#06120E",
    desktop: "/work/takaful-web-desktop.webp",
    phones: ["/work/takaful-web-phone.webp"],
  },
  {
    id: "takaful-dashboard",
    headline: "Dashboards built around the next task",
    intro: "I redesigned the staff dashboards to improve the daily workflow, so each role sees what needs doing and claims keep moving.",
    bg: "#0A1A14",
    fg: "#F2FBF7",
    button: "#00C685",
    frame: "#1C3A30",
    desktop: "/work/takaful-dashboard-desktop.webp",
  },
  {
    id: "ic-mobile",
    headline: "Live TV, shows and prayer times, all in one app",
    intro: "I designed the Islam Channel app and enhanced its main features, live TV, shows and prayer times, so they are quick to reach and easy to follow.",
    bg: "#2A2430",
    fg: "#FFFFFF",
    button: "#FFC800",
    frame: "#000",
    phones: ["/work/ic-mobile-phone-1.webp", "/work/ic-mobile-phone-2.webp"],
  },
];

const onButton = (hex: string) => (["#00C685", "#FFC800"].includes(hex) ? "#0A1A14" : "#FFFFFF");

export function FeaturedWork() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 88px", "end end"] });
  return (
    <section id="work" data-nav="work" className="relative z-30 pt-28 sm:pt-36">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 sm:mb-14">
          <Words className="section-title" text="Five new projects, live now" />
          <p className="max-w-[38ch] text-muted-foreground">
            I researched and designed each one, and built it with the help of Claude AI. Open the case study for the full story,
            or try the prototype.
          </p>
        </div>
        <div ref={list} className="flex flex-col gap-5">
          {panels.map((panel, n) => (
            <FeaturedPanel key={panel.id} panel={panel} n={n} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedPanel({ panel, n, progress }: { panel: Panel; n: number; progress: MotionValue<number> }) {
  const last = panels.length - 1;
  // Each panel starts to sink when the next one arrives.
  const sink = useTransform(progress, [n / last, 1], [1, 1 - (last - n) * 0.028]);
  const project = projects.find((p) => p.id === panel.id)!;
  return (
    <motion.article
      className="stack-panel grid overflow-hidden rounded-[28px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
      style={{ background: panel.bg, color: panel.fg, "--n": n, "--sink": n === last ? 1 : sink } as MotionStyle}
    >
      <div className="flex flex-col p-7 sm:p-10 lg:p-12">
        <p className="flex flex-wrap gap-x-2.5 text-[15px]">
          <span className="font-semibold">{project.title}</span>
          <span>{project.kind}</span>
        </p>
        <Words
          as="h3"
          step={0.035}
          text={panel.headline}
          className="mt-4 text-balance text-[clamp(1.875rem,3.1vw,3rem)] font-medium leading-[1.04] tracking-[-0.035em]"
        />
        <p className="mt-5 max-w-[46ch] text-pretty text-base leading-relaxed xl:text-[17px]">{panel.intro}</p>
        <div className="mt-8 lg:mt-auto lg:pt-8">
          <h4 className="text-[15px] font-semibold">What I changed</h4>
          <ul className="mt-3">
            {project.results.map((r, i) => (
              <Improvement key={r.title} row {...r} delay={0.2 + i * 0.25} />
            ))}
          </ul>
        </div>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {project.links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className={cn("pill", i > 0 && "border border-current")}
              style={i === 0 ? { background: panel.button, color: onButton(panel.button) } : undefined}
            >
              {l.label}
              <span className="sr-only">: {project.title} (opens in a new tab)</span>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>

      <motion.div
        // The column triggers its screens: they start outside it, so they would never count as visible themselves.
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: 0.25 }}
        variants={{ hidden: {}, shown: {} }}
        className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-0"
      >
        {panel.desktop ? (
          <>
            <motion.img
              data-m
              variants={{ hidden: { x: 220, rotate: 5, opacity: 0 }, shown: { x: 0, rotate: 0, opacity: 1 } }}
              transition={{ ...soft, delay: 0.1 }}
              src={panel.desktop}
              alt={`${project.title}, desktop screen`}
              width={1440}
              height={900}
              loading="lazy"
              className="absolute left-7 top-4 w-[112%] max-w-none rounded-2xl border-[7px] sm:left-14 lg:left-6 lg:top-1/2 lg:-translate-y-1/2"
              style={{ borderColor: panel.frame }}
            />
            {panel.phones && (
              <Phone
                src={panel.phones[0]}
                frame={panel.frame}
                title={project.title}
                delay={0.35}
                className="-bottom-24 right-6 w-[29%] max-w-[210px] sm:right-10"
              />
            )}
          </>
        ) : (
          panel.phones?.map((src, i) => (
            <Phone
              key={src}
              src={src}
              frame={panel.frame}
              title={project.title}
              delay={0.1 + i * 0.16}
              className={
                i === 0
                  ? "left-[12%] top-8 w-[36%] max-w-[270px] lg:top-14"
                  : "right-[12%] top-20 w-[36%] max-w-[270px] lg:top-36"
              }
            />
          ))
        )}
      </motion.div>
    </motion.article>
  );
}

function Phone({
  src,
  frame,
  title,
  delay,
  className,
}: {
  src: string;
  frame: string;
  title: string;
  delay: number;
  className: string;
}) {
  return (
    <motion.img
      data-m
      variants={{ hidden: { y: 420, rotate: 14 }, shown: { y: 0, rotate: 0 } }}
      transition={{ type: "spring", stiffness: 90, damping: 14, delay }}
      src={src}
      alt={`${title}, phone screen`}
      width={520}
      height={1125}
      loading="lazy"
      className={cn(
        "absolute rounded-[clamp(18px,2.4vw,34px)] border-[6px] shadow-[0_24px_50px_-20px_rgb(0_0_0/.55)] sm:border-[8px]",
        className,
      )}
      style={{ borderColor: frame }}
    />
  );
}
