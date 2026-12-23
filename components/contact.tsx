import { ArrowUpRight } from "@/components/icons";
import { site } from "@/lib/content";

// Layout adapted from 21st.dev/@scrollxui/components/footer-with-suite
const nav = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Stack", "#stack"],
];

export function Contact() {
  const link = "inline-flex min-h-11 items-center gap-1.5 font-medium underline-offset-4 hover:underline";
  return (
    <footer id="contact" data-nav="contact" className="mt-28 overflow-hidden bg-accent text-foreground sm:mt-40">
      <div className="wrap pt-20 sm:pt-28">
        <h2 className="font-display text-[clamp(3rem,8vw,7.5rem)] font-medium leading-[.94] tracking-[-0.05em]">
          Let’s work together
        </h2>
        <div className="mt-10 flex flex-wrap gap-2.5">
          <a href={`mailto:${site.email}`} className="pill bg-foreground text-background">
            {site.email}
          </a>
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
      <p
        aria-hidden="true"
        className="mt-8 select-none whitespace-nowrap text-center font-display text-[13.6vw] font-semibold leading-[.78] tracking-[-0.055em]"
        style={{ marginBottom: "-.06em" }}
      >
        {site.name}
      </p>
    </footer>
  );
}
