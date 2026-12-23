import { testimonials } from "@/lib/content";

// Quote block adapted from 21st.dev/@ncdai/components/testimonial-2
export function Testimonials() {
  return (
    <section className="wrap pt-28 sm:pt-40" aria-labelledby="kind-words">
      <h2 id="kind-words" className="section-title">
        Kind words from clients
      </h2>
      <div className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col justify-between gap-7 border-t border-foreground pt-6">
            <blockquote className="relative font-display text-xl leading-[1.42] tracking-[-0.012em]">
              <p>“{t.quote}”</p>
            </blockquote>
            <figcaption className="text-sm">
              <span className="font-medium">{t.name}</span>
              {t.role && <span className="text-muted-foreground">, {t.role}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
