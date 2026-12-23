import { Settle, Words } from "@/components/motion";
import { withClaude } from "@/lib/content";

export function WithClaude() {
  return (
    <section data-nav="about" className="wrap pt-28 sm:pt-40" aria-labelledby="with-claude">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div className="flex flex-col justify-center">
          <Words id="with-claude" className="section-title" text="How I work with Claude AI" />
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed">{withClaude.intro}</p>
          <ol className="mt-10">
            {withClaude.steps.map((s, i) => (
              <li key={s.name} className="border-t border-border py-6">
                <Settle delay={i * 0.1} className="grid gap-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:gap-8">
                  <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em]">{s.name}</h3>
                  <p className="leading-relaxed text-muted-foreground">{s.text}</p>
                </Settle>
              </li>
            ))}
          </ol>
          <p className="border-t border-border pt-6 font-medium">
            All five{" "}
            <a href="#work" className="underline decoration-accent decoration-2 underline-offset-4 hover:decoration-foreground">
              featured projects
            </a>{" "}
            were built with AI help.
          </p>
        </div>
        <Settle rotate={4} y={90} className="lg:self-center">
          <img
            src={`/with-claude.webp?v=${process.env.NEXT_PUBLIC_ART_VERSION}`}
            alt="Painting: a designer’s hand draws a web page with a pencil while an orange painted hand sets a block in place"
            width={720}
            height={955}
            loading="lazy"
            className="h-auto w-full max-w-md rounded-[28px] lg:max-w-none"
          />
        </Settle>
      </div>
    </section>
  );
}
