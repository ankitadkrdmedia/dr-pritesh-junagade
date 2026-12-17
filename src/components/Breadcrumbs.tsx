import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const base = light ? "text-white/70" : "text-muted";
  const hover = light ? "hover:text-white" : "hover:text-brand";
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-1.5 text-[13px] font-medium ${base}`}>
      <Link href="/" className={`inline-flex items-center gap-1.5 ${hover} transition`}>
        <Home className="h-3.5 w-3.5" />
        Home
      </Link>
      {items.map((item, i) => {
        const last = i === items.length - 1;
        return (
          <span key={`${item.label}-${i}`} className="inline-flex items-center gap-1.5">
            <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            {item.href && !last ? (
              <Link href={item.href} className={`${hover} transition`}>
                {item.label}
              </Link>
            ) : (
              <span className={light ? "text-white" : "text-ink"} aria-current={last ? "page" : undefined}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}
