"use client";

// Adapted from 21st.dev/@ibrandify/components/editorial-service-list
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { soft } from "@/components/motion";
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
          <motion.div
            key={service.name}
            data-m
            initial={{ opacity: 0, x: 90 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "0px 0px -6% 0px" }}
            transition={{ ...soft, delay: Math.min(i, 4) * 0.05 }}
            className="border-t border-border"
          >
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
            <div id={`${id}-panel-${i}`} role="region" aria-labelledby={`${id}-button-${i}`}>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 32 }}
                    className="overflow-hidden"
                  >
                    <motion.p
                      initial={{ y: 26, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 10, opacity: 0 }}
                      transition={{ ...soft, delay: 0.06 }}
                      className="max-w-[60ch] pb-7 pr-12 leading-relaxed text-muted-foreground"
                    >
                      {service.description}
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
