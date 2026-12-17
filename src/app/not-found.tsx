import Link from "next/link";
import { ArrowRight, Home, Phone } from "lucide-react";
import { site } from "@/lib/site";

export default function NotFound() {
  return (
    <section className="hero-rays relative overflow-hidden">
      <div className="container-x flex min-h-[68vh] flex-col items-center justify-center py-20 text-center">
        <span className="eyebrow">Page not found</span>
        <p className="mt-6 font-display text-[clamp(4rem,12vw,7rem)] font-extrabold leading-none text-brand">404</p>
        <h1 className="mt-4 max-w-xl font-display text-[clamp(1.7rem,3.6vw,2.5rem)] font-extrabold leading-tight text-ink">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-muted">
          The link may be out of date or the page may have moved. You can head back to the home
          page, browse conditions, or call the clinic for help.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            <Home className="h-4 w-4" />
            Back to home
          </Link>
          <Link href="/conditions" className="btn-secondary">
            Browse conditions
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a href={site.phoneHref} className="link-arrow ml-1">
            <Phone className="h-4 w-4" />
            {site.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
