"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { testimonialConditions, type Testimonial } from "@/lib/testimonials";
import { TestimonialCard } from "./TestimonialCard";

export function TestimonialExplorer({ items }: { items: Testimonial[] }) {
  const [filter, setFilter] = useState<string>("All");
  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((t) => t.condition === filter)),
    [filter, items],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter testimonials by condition">
        {testimonialConditions.map((c) => {
          const active = filter === c;
          return (
            <button
              key={c}
              type="button"
              onClick={() => setFilter(c)}
              aria-pressed={active}
              className={`rounded-full px-4 py-2 font-display text-[12.5px] font-bold transition ${
                active
                  ? "bg-brand text-white shadow-[0_10px_20px_-10px_rgba(194,45,45,0.7)]"
                  : "bg-cloud text-ink/75 hover:bg-brand-soft hover:text-brand"
              }`}
            >
              {c}
            </button>
          );
        })}
      </div>

      <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <motion.div
            key={t.initials + t.year}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <TestimonialCard item={t} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
