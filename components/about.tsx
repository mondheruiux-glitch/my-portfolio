import { ArrowUpRight } from "@/components/icons";
import { about, site } from "@/lib/content";

export function About() {
  return (
    <section id="about" data-nav="about" className="wrap pt-28 sm:pt-40" aria-labelledby="about-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <img
          src="/portrait.webp"
          alt="Mondher Hentati, smiling, in glasses and a black turtleneck"
          width={730}
          height={912}
          loading="lazy"
          className="w-full max-w-md rounded-[28px] lg:max-w-none"
        />
        <div className="flex flex-col justify-between gap-10">
          <div>
            <h2 id="about-title" className="section-title">
              About me
            </h2>
            <p className="mt-8 font-display text-[clamp(1.375rem,2.1vw,1.875rem)] leading-[1.28] tracking-[-0.02em]">{about[0]}</p>
            <div className="mt-8 grid gap-6 text-muted-foreground sm:grid-cols-2 sm:gap-10">
              {about.slice(1).map((p) => (
                <p key={p} className="leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href={site.cv} target="_blank" rel="noopener" className="pill bg-foreground text-background">
              Read my CV
              <ArrowUpRight />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <p className="font-medium">40+ happy clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
