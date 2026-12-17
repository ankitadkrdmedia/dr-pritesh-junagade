import { Quote } from "lucide-react";
import type { Testimonial } from "@/lib/testimonials";

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="card-soft relative flex h-full flex-col overflow-hidden p-6 sm:p-7">
      <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-3 text-brand/[0.07]">
        <Quote className="h-28 w-28 rotate-180" strokeWidth={1.2} />
      </span>
      <Quote className="h-7 w-7 text-brand" aria-hidden="true" />
      <blockquote className="mt-4 flex-1 text-[15.5px] leading-relaxed text-ink/85">
        &ldquo;{item.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-sm font-extrabold text-brand">
          {item.initials.replace(/\./g, "")}
        </span>
        <div className="min-w-0">
          <div className="font-display text-[14px] font-extrabold text-ink">{item.initials}</div>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[12.5px] text-muted">
            <span>{item.condition}</span>
            <span className="h-1 w-1 rounded-full bg-muted/50" />
            <span>{item.year}</span>
          </div>
        </div>
      </figcaption>
    </figure>
  );
}
