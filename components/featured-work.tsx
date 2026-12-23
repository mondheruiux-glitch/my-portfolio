"use client";

import type { CSSProperties } from "react";
import { ResultValue } from "@/components/book-dialog";
import { ArrowUpRight } from "@/components/icons";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Structure adapted from 21st.dev "Featured Project Hero" (visual, summary, outcome, action).
type Panel = { id: string; headline: string; bg: string; fg: string; button: string; frame: string; desktop?: string; phones?: string[] };

const panels: Panel[] = [
  { id: "rightgive", headline: "Making RightGive as trustworthy as the causes it supports", bg: "#D7DF58", fg: "#06382B", button: "#06382B", frame: "#04130E", desktop: "/work/rightgive-desktop.webp", phones: ["/work/rightgive-phone.webp"] },
  { id: "ic-streaming", headline: "Making Islam Channel easier to browse, pray and give", bg: "#FFC800", fg: "#131015", button: "#131015", frame: "#000", desktop: "/work/ic-streaming-desktop.webp", phones: ["/work/ic-streaming-phone.webp"] },
  { id: "takaful-web", headline: "Making shared home cover easy to understand", bg: "#00C685", fg: "#0A1A14", button: "#0A1A14", frame: "#06120E", desktop: "/work/takaful-web-desktop.webp", phones: ["/work/takaful-web-phone.webp"] },
  { id: "takaful-dashboard", headline: "A staff dashboard that opens on the work, not the metrics", bg: "#0A1A14", fg: "#F2FBF7", button: "#00C685", frame: "#1C3A30", desktop: "/work/takaful-dashboard-desktop.webp" },
  { id: "ic-mobile", headline: "Islam Channel, designed for the phone in your hand", bg: "#2A2430", fg: "#FFFFFF", button: "#FFC800", frame: "#000", phones: ["/work/ic-mobile-phone-1.webp", "/work/ic-mobile-phone-2.webp"] },
];

const onButton = (hex: string) => (["#00C685", "#FFC800"].includes(hex) ? "#0A1A14" : "#FFFFFF");

export function FeaturedWork() {
  return (
    <section id="work" data-nav="work" className="relative z-30 pt-28 sm:pt-36">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4 sm:mb-14">
          <h2 className="section-title">Five new projects, live now</h2>
          <p className="max-w-[38ch] text-muted-foreground">
            I researched, designed and built each one. Every project has a full case study and a prototype you can use.
          </p>
        </div>
        <div className="flex flex-col gap-5">
          {panels.map((panel, n) => (
            <FeaturedPanel key={panel.id} panel={panel} n={n} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedPanel({ panel, n }: { panel: Panel; n: number }) {
  const project = projects.find((p) => p.id === panel.id)!;
  return (
    <article
      className="stack-panel grid overflow-hidden rounded-[28px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)]"
      style={{ background: panel.bg, color: panel.fg, "--n": n } as CSSProperties}
    >
      <div className="flex flex-col p-7 sm:p-10 lg:p-12">
        <p className="font-medium">{project.title}</p>
        <h3 className="mt-4 text-[clamp(1.875rem,3.1vw,3rem)] font-medium leading-[1.04] tracking-[-0.035em]">{panel.headline}</h3>
        <dl className="mt-8 grid grid-cols-2 gap-6 lg:mt-auto lg:pt-10">
          {project.results.map((r) => (
            <div key={r.label} className="flex flex-col-reverse justify-end gap-1.5">
              <dt className="max-w-[26ch] text-sm leading-snug">{r.label}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-none tracking-[-0.04em]">
                <ResultValue {...r} />
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-8 flex flex-wrap gap-2.5">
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
              <span className="sr-only">
                : {project.title} (opens in a new tab)
              </span>
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>

      <div className="relative min-h-[300px] sm:min-h-[420px] lg:min-h-0">
        {panel.desktop ? (
          <>
            <img
              src={panel.desktop}
              alt={`${project.title}, desktop screen`}
              width={1440}
              height={900}
              loading="lazy"
              className="absolute left-7 top-4 w-[112%] max-w-none rounded-2xl border-[7px] sm:left-14 lg:left-6 lg:top-1/2 lg:-translate-y-1/2"
              style={{ borderColor: panel.frame }}
            />
            {panel.phones && <Phone src={panel.phones[0]} frame={panel.frame} title={project.title} className="-bottom-24 right-6 w-[29%] max-w-[210px] sm:right-10" />}
          </>
        ) : (
          panel.phones?.map((src, i) => (
            <Phone
              key={src}
              src={src}
              frame={panel.frame}
              title={project.title}
              className={i === 0 ? "left-[12%] top-8 w-[36%] max-w-[270px] lg:top-14" : "right-[12%] top-20 w-[36%] max-w-[270px] lg:top-36"}
            />
          ))
        )}
      </div>
    </article>
  );
}

function Phone({ src, frame, title, className }: { src: string; frame: string; title: string; className: string }) {
  return (
    <img
      src={src}
      alt={`${title}, phone screen`}
      width={520}
      height={1125}
      loading="lazy"
      className={cn("absolute rounded-[clamp(18px,2.4vw,34px)] border-[6px] shadow-[0_24px_50px_-20px_rgb(0_0_0/.55)] sm:border-[8px]", className)}
      style={{ borderColor: frame }}
    />
  );
}
