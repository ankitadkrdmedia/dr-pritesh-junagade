"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { articleCategories, type Article } from "@/lib/articles";
import { ArticleCard } from "./ArticleCard";

export function BlogExplorer({ items }: { items: Article[] }) {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", ...articleCategories];
  const filtered = useMemo(
    () => (filter === "All" ? items : items.filter((a) => a.category === filter)),
    [filter, items],
  );

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        {categories.map((c) => {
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

      <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((a) => (
          <motion.div
            key={a.slug}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArticleCard article={a} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
