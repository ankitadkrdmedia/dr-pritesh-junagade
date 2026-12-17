"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Search } from "lucide-react";
import { conditionGroups, type Condition } from "@/lib/conditions";

export function ConditionExplorer({ items }: { items: Condition[] }) {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((c) => {
      const inGroup = group === "All" || c.group === group;
      const inQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.short.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q);
      return inGroup && inQuery;
    });
  }, [items, query, group]);

  const groups = ["All", ...conditionGroups];

  return (
    <div>
      <div className="rounded-3xl border border-line bg-white p-4 shadow-[0_18px_40px_-30px_rgba(16,24,40,0.25)] sm:p-5">
        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-brand" />
          <label htmlFor="condition-search" className="sr-only">
            Search conditions
          </label>
          <input
            id="condition-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by condition or symptom — e.g. anaemia, platelets, thalassaemia"
            className="field-input !rounded-full !py-3.5 !pl-11 !pr-5"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter by condition group">
          {groups.map((g) => {
            const active = group === g;
            return (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                aria-pressed={active}
                className={`rounded-full px-4 py-2 font-display text-[12.5px] font-bold transition ${
                  active
                    ? "bg-brand text-white shadow-[0_10px_20px_-10px_rgba(194,45,45,0.7)]"
                    : "bg-cloud text-ink/75 hover:bg-brand-soft hover:text-brand"
                }`}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <p className="text-sm text-muted" aria-live="polite">
          Showing <span className="font-semibold text-ink">{filtered.length}</span> of {items.length} conditions
        </p>
        {(query || group !== "All") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setGroup("All");
            }}
            className="text-[13px] font-semibold text-brand underline underline-offset-4"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-brand/30 bg-brand-soft/50 p-10 text-center">
          <p className="font-display text-lg font-extrabold text-ink">We couldn&apos;t find that condition.</p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
            Not every blood problem is listed here. Send your reports and the clinic will help you find the right next step.
          </p>
          <Link href="/appointment" className="btn-primary mt-5 !px-5 !py-3 text-[13.5px]">
            Send your reports
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <motion.ul layout className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/conditions/${c.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_22px_40px_-28px_rgba(194,45,45,0.45)]"
              >
                <span className="font-display text-[11px] font-bold uppercase tracking-[0.14em] text-brand">
                  {c.group}
                </span>
                <h3 className="mt-2 font-display text-[17px] font-extrabold leading-snug text-ink group-hover:text-brand">
                  {c.name}
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted">{c.short}</p>
                <span className="link-arrow mt-4 !text-[13px]">
                  Read more
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      )}
    </div>
  );
}
