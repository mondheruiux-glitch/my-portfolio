import { EditorialServiceList } from "@/components/ui/editorial-service-list";
import { Words } from "@/components/motion";
import { services } from "@/lib/content";

export function Services() {
  return (
    <section id="services" data-nav="services" className="wrap pt-28 sm:pt-40" aria-labelledby="services-title">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Words id="services-title" className="section-title" text="Services" />
          <p className="mt-5 max-w-[32ch] text-muted-foreground">
            From the first idea to a design system your team can build on.
          </p>
        </div>
        <EditorialServiceList services={services} />
      </div>
    </section>
  );
}
