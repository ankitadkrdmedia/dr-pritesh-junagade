import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Icon } from "./Icon";
import type { Speciality } from "@/lib/specialisations";

export function SpecialityCard({ item, index }: { item: Speciality; index: number }) {
  return (
    <Link
      href={`/specialisations/${item.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand/25 hover:shadow-[0_28px_50px_-30px_rgba(194,45,45,0.45)] sm:p-7"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-start justify-between">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
          <Icon name={item.icon} className="h-7 w-7" />
        </span>
        <span className="font-display text-4xl font-extrabold leading-none text-ink/[0.06] transition-colors duration-300 group-hover:text-brand/10">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-6 font-display text-[1.2rem] font-extrabold leading-snug text-ink">{item.title}</h3>
      <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-muted">{item.short}</p>
      <span className="link-arrow mt-6">
        Learn more
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </Link>
  );
}
