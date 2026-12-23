"use client";

import { useEffect, useRef } from "react";
import { Book } from "@/components/book";
import { useBooks } from "@/components/book-provider";
import { ArrowDown } from "@/components/icons";
import { projects } from "@/lib/projects";

/*
  Orbit physics adapted from the book library: every book is a set of springs
  that chase a target on a rounded-rectangle path around the headline.
*/
const KEYS = ["x", "y", "z", "rx", "ry", "rz", "s", "o", "open"] as const;
type Key = (typeof KEYS)[number];
type Vec = Record<Key, number>;
const STIFF: Vec = { x: 120, y: 120, z: 140, rx: 160, ry: 160, rz: 120, s: 170, o: 90, open: 110 };
const DAMP: Vec = { x: 17, y: 17, z: 20, rx: 18, ry: 18, rz: 15, s: 21, o: 19, open: 20 };
const TILTS = [-16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7, -10];
const vec = (s = 0): Vec => ({ x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, s, o: 0, open: 0 });

type Body = { el: HTMLElement; shadow: HTMLElement; id: string; seed: number; tilt: number; p: Vec; v: Vec; t: Vec; hot: boolean };

export function Hero() {
  const stage = useRef<HTMLDivElement>(null);
  const shuffle = useRef<() => void>(() => {});
  const { open, openId } = useBooks();
  const paused = useRef(false);
  const openRef = useRef(open);

  useEffect(() => {
    openRef.current = open;
    paused.current = openId !== null;
  }, [open, openId]);

  useEffect(() => {
    const root = stage.current!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanup = new AbortController();
    const on = { signal: cleanup.signal };
    const els = [...root.querySelectorAll<HTMLElement>(".orbit-book")];
    const shadows = [...root.querySelectorAll<HTMLElement>(".orbit-shadow")];
    let bodies: Body[] = els.map((el, i) => ({
      el,
      shadow: shadows[i],
      id: el.dataset.id!,
      seed: Math.sin(i * 91.7) * 0.5 + 0.5,
      tilt: TILTS[i % TILTS.length],
      p: vec(0.15),
      v: vec(),
      t: vec(1),
      hot: false,
    }));

    let W = 0;
    let H = 0;
    let bw = 0;
    let bh = 0;
    let small = false;
    let path: { x: number; y: number; l: number }[] = [];
    let length = 1;
    let phase = -0.35;
    let spin = 0;
    let mx = 0.5;
    let my = 0.5;
    let px = -999;
    let py = -999;
    let drag: null | { b: Body; id: number; sx: number; sy: number; ox: number; oy: number; lx: number; ly: number; vx: number; vy: number; t: number; moved: boolean } = null;
    let turn: null | { id: number; x: number } = null;
    let suppressClick = false;

    // Rounded-rectangle path, sampled by arc length so the books stay evenly spaced.
    const measure = () => {
      W = root.clientWidth;
      H = root.clientHeight;
      small = W < 760;
      bw = small ? Math.min(W * 0.25, H * 0.13, 128) : Math.max(112, Math.min(W * 0.118, H * 0.205, 210));
      bh = bw * 1.327;
      root.style.setProperty("--w", `${bw}px`);
      const rx = small ? W * 0.55 : Math.min(W * 0.42, 900);
      const ry = small ? H * 0.415 : H * 0.41;
      path = [];
      length = 0;
      for (let i = 0; i <= 720; i++) {
        const a = (i / 720) * Math.PI * 2;
        const x = Math.sign(Math.cos(a)) * Math.sqrt(Math.abs(Math.cos(a))) * rx;
        const y = Math.sign(Math.sin(a)) * Math.sqrt(Math.abs(Math.sin(a))) * ry;
        if (i) length += Math.hypot(x - path[i - 1].x, y - path[i - 1].y);
        path.push({ x, y, l: length });
      }
    };
    const along = (u: number) => {
      const target = (((u % 1) + 1) % 1) * length;
      let lo = 0;
      let hi = path.length - 1;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (path[mid].l < target) lo = mid;
        else hi = mid;
      }
      const k = (target - path[lo].l) / Math.max(1e-6, path[hi].l - path[lo].l);
      return { x: path[lo].x + (path[hi].x - path[lo].x) * k, y: path[lo].y + (path[hi].y - path[lo].y) * k };
    };

    const aim = (t: number) => {
      const cx = W / 2;
      const cy = H * (small ? 0.52 : 0.53);
      bodies.forEach((b, i) => {
        const q = along(phase / (Math.PI * 2) + i / bodies.length);
        // Books crossing the top middle rise and shrink so the menu stays readable.
        const lift = q.y < 0 ? Math.max(0, 1 - Math.abs(q.x) / (W * 0.22)) * Math.min(1, (-q.y / (H * 0.41)) * 1.4) : 0;
        const depth = 0.6 + b.seed * 0.8;
        const bob = calm ? 0 : Math.sin(t * 0.7 + i * 1.7) * 5;
        const sway = calm ? 0 : Math.sin(t * 0.45 + i) * 2.2;
        let x = cx + q.x - (mx - 0.5) * 38 * depth;
        let y = cy + q.y - Math.pow(lift, 0.8) * (H * 0.09 + bh * 0.3) - (my - 0.5) * 26 * depth + bob;
        const dx = x - px;
        const dy = y - py;
        const dist = Math.hypot(dx, dy);
        const reach = bw * 1.25;
        if (!b.hot && !drag && dist < reach && dist > 0) {
          const push = (1 - dist / reach) * bw * 0.35;
          x += (dx / dist) * push;
          y += (dy / dist) * push;
        }
        const hot = b.hot ? 1 : 0;
        Object.assign(b.t, {
          x,
          y,
          z: hot * 70,
          rz: b.tilt + sway - hot * b.tilt * 0.55,
          rx: (my - 0.5) * -16 - hot * 6,
          ry: (mx - 0.5) * 22 + hot * 8,
          s: (1 - lift * 0.25) * (1 + hot * 0.07),
          o: 1,
          open: hot * 0.06,
        });
      });
      if (drag) {
        const { b, vx, vy } = drag;
        Object.assign(b.t, { z: 110, s: 1.1, rz: b.tilt + vx * 2.2, ry: vx * 3, rx: vy * -3 });
      }
    };

    const step = (b: Body, dt: number) => {
      for (const k of KEYS) {
        if (drag?.b === b && (k === "x" || k === "y")) continue;
        b.v[k] += ((b.t[k] - b.p[k]) * STIFF[k] - b.v[k] * DAMP[k]) * dt;
        b.p[k] += b.v[k] * dt;
      }
    };
    const paint = (b: Body, z: number) => {
      const { p } = b;
      const o = Math.max(0, Math.min(1, p.o));
      const up = Math.max(0, p.z) / 120;
      b.el.style.transform = `translate3d(${p.x - bw / 2}px,${p.y - bh / 2}px,${p.z}px) rotateZ(${p.rz}deg) rotateX(${p.rx}deg) rotateY(${p.ry}deg) scale(${p.s})`;
      b.el.style.opacity = String(o);
      b.el.style.zIndex = String(z);
      b.el.style.setProperty("--open", Math.max(0, p.open).toFixed(4));
      b.el.style.setProperty("--gx", `${(p.ry - p.rz * 0.4) * 1.6}%`);
      b.shadow.style.transform = `translate(${p.x - bw / 2 + 10 + up * 26}px,${p.y - bh / 2 + 22 + up * 46}px) rotate(${p.rz}deg) scale(${p.s * (0.94 - up * 0.06)})`;
      b.shadow.style.opacity = String(o * (0.8 - up * 0.35));
      b.shadow.style.zIndex = String(z - 1);
    };

    let raf = 0;
    let last = 0;
    let clock = 0;
    let visible = true;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = last ? Math.min(0.033, (now - last) / 1000) : 0;
      last = now;
      if (paused.current) return;
      clock += dt;
      if (!turn) phase += dt * 0.035;
      phase += spin;
      spin *= Math.pow(0.93, dt * 60);
      aim(clock);
      bodies.forEach((b, i) => {
        // Intro: books burst out from the headline one after another.
        if (clock < 0.2 + i * 0.06) Object.assign(b.p, { x: W / 2, y: H * 0.52, o: 0 });
        else for (let n = 0; n < 4; n++) step(b, dt / 4);
        paint(b, drag?.b === b || b.hot ? 40 : 2 + i * 2);
      });
    };
    const still = () => {
      aim(0);
      bodies.forEach((b, i) => {
        Object.assign(b.p, b.t);
        paint(b, b.hot ? 40 : 2 + i * 2);
      });
    };
    const play = () => {
      cancelAnimationFrame(raf);
      last = 0;
      if (calm) still();
      else if (visible) raf = requestAnimationFrame(frame);
    };

    measure();
    play();
    const resize = new ResizeObserver(() => {
      measure();
      if (calm) still();
    });
    resize.observe(root);
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      play();
    });
    watch.observe(root);

    const local = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const setHot = (b: Body, hot: boolean) => {
      b.hot = hot;
      if (calm) still();
    };

    bodies.forEach((b) => {
      b.el.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && !drag && setHot(b, true), on);
      b.el.addEventListener("pointerleave", () => setHot(b, false), on);
      b.el.addEventListener("focus", () => b.el.matches(":focus-visible") && setHot(b, true), on);
      b.el.addEventListener("blur", () => setHot(b, false), on);
      b.el.addEventListener(
        "click",
        () => {
          if (suppressClick) suppressClick = false;
          else openRef.current(b.id, b.el);
        },
        on,
      );
      b.el.addEventListener(
        "pointerdown",
        (e) => {
          suppressClick = false;
          if (calm || e.button !== 0) return;
          e.stopPropagation();
          const { x, y } = local(e);
          drag = { b, id: e.pointerId, sx: x, sy: y, ox: b.p.x - x, oy: b.p.y - y, lx: x, ly: y, vx: 0, vy: 0, t: performance.now(), moved: false };
        },
        on,
      );
    });
    root.addEventListener("pointerdown", (e) => {
      if (!calm && e.button === 0) turn = { id: e.pointerId, x: e.clientX };
    }, on);

    addEventListener(
      "pointermove",
      (e) => {
        const { x, y } = local(e);
        if (e.pointerType === "mouse") {
          px = x;
          py = y;
          mx = Math.max(0, Math.min(1, x / W));
          my = Math.max(0, Math.min(1, y / H));
        }
        if (drag && e.pointerId === drag.id) {
          const now = performance.now();
          const dt = Math.max(1, now - drag.t);
          drag.vx = drag.vx * 0.6 + ((x - drag.lx) / dt) * 6.4;
          drag.vy = drag.vy * 0.6 + ((y - drag.ly) / dt) * 6.4;
          Object.assign(drag, { lx: x, ly: y, t: now });
          if (Math.hypot(x - drag.sx, y - drag.sy) > 6) drag.moved = true;
          if (drag.moved) {
            Object.assign(drag.b.p, { x: x + drag.ox, y: y + drag.oy });
            Object.assign(drag.b.v, { x: 0, y: 0 });
          }
        }
        if (turn && e.pointerId === turn.id) {
          const dx = e.clientX - turn.x;
          turn.x = e.clientX;
          spin = dx * -0.0007 + spin * 0.4;
          phase += dx * -0.0028;
        }
      },
      on,
    );
    const release = (e: PointerEvent) => {
      if (drag && e.pointerId === drag.id) {
        const { b, vx, vy, moved } = drag;
        drag = null;
        if (moved) {
          suppressClick = e.type === "pointerup";
          Object.assign(b.v, { x: vx * 60, y: vy * 60, rz: vx * 40 });
        }
      }
      if (turn && e.pointerId === turn.id) turn = null;
    };
    addEventListener("pointerup", release, on);
    addEventListener("pointercancel", release, on);

    // Scrolling the page gives the orbit a gentle push.
    let scroll = scrollY;
    addEventListener(
      "scroll",
      () => {
        // Focusing a book past the edge can nudge the page sideways; undo that.
        if (scrollX) scrollTo({ left: 0, top: scrollY, behavior: "instant" });
        if (!calm && visible) spin += Math.max(-60, Math.min(60, scrollY - scroll)) * 0.00012;
        scroll = scrollY;
      },
      { ...on, passive: true },
    );

    shuffle.current = () => {
      bodies.forEach((b) => {
        b.tilt = Math.round((Math.random() - 0.5) * 34);
        b.v.x += (Math.random() - 0.5) * 900;
        b.v.y += (Math.random() - 0.5) * 900;
        b.v.rz += (Math.random() - 0.5) * 400;
      });
      bodies = bodies
        .map((b) => [Math.random(), b] as const)
        .sort((a, b) => a[0] - b[0])
        .map(([, b]) => b);
      spin += 0.05;
      if (calm) still();
    };

    return () => {
      cancelAnimationFrame(raf);
      cleanup.abort();
      resize.disconnect();
      watch.disconnect();
    };
  }, []);

  return (
    <section id="home" data-nav="home" className="relative h-[100svh] min-h-[620px]" aria-label="Introduction">
      <div ref={stage} className="orbit absolute inset-0 z-10">
        {projects.map((p) => (
          <div key={p.id} className="contents">
            <div className="orbit-shadow" style={{ width: "var(--w)", height: "calc(var(--w) * 1.327)" }} />
            <button type="button" className="orbit-book" data-id={p.id} aria-label={`Open ${p.title}: ${p.kind}`}>
              <Book project={p} eager />
            </button>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-[52%] z-20 mx-auto w-[min(72vw,820px)] sm:w-[min(88vw,820px)] -translate-y-1/2 text-center">
        <h1 className="text-[clamp(2.75rem,6.3vw,6.25rem)] font-medium leading-[1.02] tracking-[-0.045em]">
          Hi, I’m{" "}
          <button
            type="button"
            onClick={() => shuffle.current()}
            aria-label="Shuffle the books"
            className="pointer-events-auto mx-[.04em] inline-block h-[.98em] w-[.8em] -rotate-6 overflow-hidden rounded-[.12em] align-[-.18em] shadow-[0_.08em_.2em_rgb(40_30_20/.35)] transition-transform duration-500 ease-spring hover:rotate-3 hover:scale-110 active:scale-95"
          >
            <img src="/portrait-face.webp" alt="" width={330} height={405} className="h-full w-full object-cover" />
          </button>{" "}
          Mondher, a&nbsp;UX/UI designer.
        </h1>
        <p className="mx-auto mt-5 max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground sm:text-lg">
          I turn concepts into websites, apps and dashboards that feel right for the people who use them.
        </p>
        <div className="pointer-events-auto mt-7 inline-flex flex-wrap justify-center gap-2.5">
          <a href="#contact" className="pill bg-foreground text-background">
            Let’s work together
          </a>
          <a href="#work" className="pill border border-foreground/20 bg-card">
            See the work
            <ArrowDown />
          </a>
        </div>
      </div>
    </section>
  );
}
