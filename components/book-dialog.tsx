"use client";

import { motion } from "motion/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { Book } from "@/components/book";
import { ArrowLeft, ArrowRight, ArrowUpRight, Close } from "@/components/icons";
import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Offset that places the dialog's book on top of the book that was clicked. */
function flightFrom(book: HTMLElement, from: HTMLElement | null) {
  if (!from?.isConnected) return "translateY(40px) scale(.9)";
  const a = from.getBoundingClientRect();
  const b = book.getBoundingClientRect();
  const scale = Math.min(a.width / b.width, a.height / b.height);
  return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${scale})`;
}

type Props = { id: string; from: HTMLElement | null; onSelect: (id: string) => void; onClose: () => void };

export function BookDialog({ id, from, onSelect, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const origin = useRef(from);
  const closing = useRef(false);
  const [shown, setShown] = useState(false);
  const [opened, setOpened] = useState(false);
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];

  useLayoutEffect(() => {
    const d = dialog.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, []);

  // Fly in, then open the cover. Runs again when another project is selected.
  useLayoutEffect(() => {
    const el = book.current;
    if (!el) return;
    const start = flightFrom(el, from);
    setOpened(false);
    el.animate(
      [
        { transform: start, opacity: from ? 1 : 0 },
        { transform: "none", opacity: 1 },
      ],
      {
        duration: reduced() ? 0 : 720,
        easing: "cubic-bezier(.22,1.18,.36,1)",
      },
    );
    const raf = requestAnimationFrame(() => setShown(true));
    const timer = setTimeout(() => setOpened(true), reduced() ? 0 : 480);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [id, from]);

  const close = useCallback(() => {
    if (closing.current) return;
    closing.current = true;
    setOpened(false);
    setShown(false);
    const el = book.current;
    const done = () => {
      dialog.current?.close();
      onClose();
      origin.current?.focus({ preventScroll: true });
    };
    if (!el || reduced()) return done();
    el.animate(
      [
        { transform: "none", opacity: 1 },
        { transform: flightFrom(el, from), opacity: from ? 1 : 0 },
      ],
      {
        duration: 460,
        delay: 160,
        easing: "cubic-bezier(.5,0,.2,1)",
        fill: "forwards",
      },
    ).onfinish = done;
  }, [from, onClose]);

  const step = useCallback(
    (dir: number) => onSelect(projects[(index + dir + projects.length) % projects.length].id),
    [index, onSelect],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [step]);

  const phone = project.imageShape === "phone";

  return (
    <dialog
      ref={dialog}
      className="book-dialog"
      data-shown={shown}
      aria-labelledby="book-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="veil absolute inset-0" onClick={close} />

      <div ref={book} className="dialog-book absolute z-10" style={{ perspective: 1900 }}>
        <button
          type="button"
          className="block"
          aria-label={opened ? "Close the cover" : "Open the cover"}
          onClick={() => setOpened((o) => !o)}
          style={{ "--open": opened ? 1 : 0 } as CSSProperties}
        >
          <span className="pointer-events-none absolute inset-x-[4%] -bottom-[4%] top-[10%] -z-10 rounded-lg bg-[rgb(58_44_28/.35)] blur-xl" />
          <Book
            project={project}
            eager
            page={
              <span className="flex h-full flex-col text-left">
                <img
                  key={project.id}
                  src={project.image}
                  alt={`Screen from ${project.title}`}
                  className={cn("block w-full", phone ? "h-[60%] object-cover object-top" : "h-auto")}
                />
                <span
                  className="flex flex-1 items-center font-display font-medium leading-[1.12] tracking-[-0.025em]"
                  style={{ fontSize: "calc(var(--w) * .078)", padding: "calc(var(--w) * .07) calc(var(--w) * .09)" }}
                >
                  {project.page}
                </span>
              </span>
            }
          />
        </button>
      </div>

      <div
        key={project.id}
        className="dialog-panel absolute z-10 flex flex-col max-[899px]:inset-x-0 max-[899px]:bottom-0 max-[899px]:top-[calc(76px+min(40vw,25dvh)*1.327+20px)] max-[899px]:overflow-y-auto max-[899px]:px-5 max-[899px]:pb-10 min-[900px]:-ml-1 min-[900px]:px-1 min-[900px]:right-[5vw] min-[900px]:top-1/2 min-[900px]:max-h-[calc(100dvh-120px)] min-[900px]:max-w-[540px] min-[900px]:-translate-y-1/2 min-[900px]:overflow-y-auto"
      >
        <p className="text-sm text-muted-foreground">{project.kind}</p>
        <h2
          id="book-title"
          className="mt-2 text-[clamp(2.25rem,4.4vw,4rem)] font-semibold leading-none tracking-[-0.045em]"
          style={{ "--i": 1 } as CSSProperties}
        >
          {project.title}
        </h2>
        <p className="mt-5 text-base leading-relaxed min-[900px]:text-[17px]" style={{ "--i": 2 } as CSSProperties}>
          {project.summary}
        </p>

        {project.results.length > 0 && (
          <dl className="mt-7 grid grid-cols-2 gap-6 border-t border-border pt-5" style={{ "--i": 3 } as CSSProperties}>
            {project.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end gap-1.5">
                <dt className="text-sm leading-snug text-muted-foreground">{r.label}</dt>
                <dd className="font-display text-3xl font-semibold tracking-[-0.03em]">
                  <ResultValue {...r} />
                </dd>
              </div>
            ))}
          </dl>
        )}

        <dl
          className="mt-6 flex flex-wrap gap-x-9 gap-y-3 border-t border-border pt-5 text-sm"
          style={{ "--i": 4 } as CSSProperties}
        >
          {project.facts.map((f) => (
            <div key={f.label}>
              <dt className="text-muted-foreground">{f.label}</dt>
              <dd className="mt-0.5 font-medium">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex flex-wrap gap-2.5 py-1" style={{ "--i": 5 } as CSSProperties}>
          {project.links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              target="_blank"
              rel="noopener"
              className={cn("pill", i === 0 ? "bg-foreground text-background" : "border border-foreground/25")}
            >
              {l.label}
              <ArrowUpRight />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
          {project.note && <p className="text-sm text-muted-foreground">{project.note}</p>}
        </div>
      </div>

      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="absolute right-5 top-5 z-20 grid size-12 place-items-center rounded-full bg-foreground text-background transition-transform duration-300 hover:rotate-90"
      >
        <Close />
      </button>
      <div className="absolute left-5 top-5 z-20 flex gap-2 min-[900px]:bottom-7 min-[900px]:left-1/2 min-[900px]:top-auto min-[900px]:-translate-x-1/2">
        {(
          [
            [-1, "Previous project", ArrowLeft],
            [1, "Next project", ArrowRight],
          ] as const
        ).map(([dir, label, Icon]) => (
          <button
            key={label}
            type="button"
            onClick={() => step(dir)}
            aria-label={label}
            className="grid size-12 place-items-center rounded-full bg-card shadow-[0_8px_22px_-10px_rgb(60_45_25/.5)] transition-transform duration-300 hover:scale-110"
          >
            <Icon />
          </button>
        ))}
      </div>
    </dialog>
  );
}

/** Before, a drawn arrow, then the after value lands. */
export function ResultValue({ before, after, unit }: { before: string; after: string; unit?: string }) {
  return (
    <motion.span
      className="inline-flex items-center gap-[.22em]"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.5 }}
      transition={{ delayChildren: 0.25 }}
      variants={{ hidden: {}, shown: {} }}
    >
      <span className="opacity-70">{before}</span>
      <span className="sr-only"> to </span>
      <svg
        viewBox="0 0 24 16"
        className="h-[.42em] w-[.68em]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <motion.path
          d="M2 8.4C8 7.4 15 7.8 21.6 8M15.4 2.2L22 8l-6.2 6"
          variants={{ hidden: { pathLength: 0, opacity: 0 }, shown: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 0.55, ease: [0.65, 0, 0.2, 1], opacity: { duration: 0.01 } }}
        />
      </svg>
      <motion.span
        data-m
        className="inline-block origin-bottom-left"
        variants={{ hidden: { opacity: 0, scale: 0.3, rotate: -14 }, shown: { opacity: 1, scale: 1, rotate: 0 } }}
        transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.6 }}
      >
        {after}
        {unit}
      </motion.span>
    </motion.span>
  );
}
