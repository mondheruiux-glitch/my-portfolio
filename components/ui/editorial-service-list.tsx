"use client";

// Adapted from 21st.dev/@ibrandify/components/editorial-service-list
import { useId, useState } from "react";
import { Plus } from "@/components/icons";
import { cn } from "@/lib/utils";

export type ServiceItem = { name: string; description: string };

export function EditorialServiceList({ services }: { services: ServiceItem[] }) {
  const [expanded, setExpanded] = useState(0);
  const id = useId();

  return (
    <div className="border-b border-border">
      {services.map((service, i) => {
        const open = expanded === i;
        return (
          <div key={service.name} className="border-t border-border">
            <h3>
              <button
                type="button"
                id={`${id}-button-${i}`}
                aria-expanded={open}
                aria-controls={`${id}-panel-${i}`}
                onClick={() => setExpanded(open ? -1 : i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left"
              >
                <span
                  className={cn(
                    "text-[clamp(1.375rem,2.4vw,2.125rem)] font-medium leading-tight tracking-[-0.03em] transition-transform duration-300",
                    !open && "group-hover:translate-x-2",
                  )}
                >
                  {service.name}
                </span>
                <span
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full transition duration-300",
                    open ? "rotate-45 bg-accent" : "bg-foreground/[.07] group-hover:bg-foreground/15",
                  )}
                >
                  <Plus />
                </span>
              </button>
            </h3>
            <div
              id={`${id}-panel-${i}`}
              role="region"
              aria-labelledby={`${id}-button-${i}`}
              inert={!open}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-400 ease-out-expo",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[60ch] pb-7 pr-12 leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
