import { DrawnRule } from "@/components/drawn";
import { Settle, Words } from "@/components/motion";
import { testimonials } from "@/lib/content";

// Quote block adapted from 21st.dev/@ncdai/components/testimonial-2
export function Testimonials() {
  return (
    <section className="wrap pt-28 sm:pt-40" aria-labelledby="kind-words">
      <Words id="kind-words" className="section-title" text="Kind words from clients" />
      <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
        {testimonials.map((t, i) => (
          <Settle key={t.name} delay={i * 0.13} y={70} rotate={[-3, 2, -2][i]} className="flex">
            <figure className="flex flex-col justify-between gap-7">
              <div className="flex flex-col gap-6">
                <DrawnRule delay={0.25 + i * 0.13} />
                <blockquote className="relative font-display text-xl leading-[1.42] tracking-[-0.012em]">
                  <p>“{t.quote}”</p>
                </blockquote>
              </div>
              <figcaption className="text-sm">
                <span className="font-medium">{t.name}</span>
                {t.role && <span className="text-muted-foreground">, {t.role}</span>}
              </figcaption>
            </figure>
          </Settle>
        ))}
      </div>
    </section>
  );
}
