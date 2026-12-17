import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/site";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

export function LegalPage({
  eyebrow,
  title,
  description,
  updated = "December 2026",
  slug,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated?: string;
  slug: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        crumbs={[{ label: title }]}
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-14">
            <div className="min-w-0 max-w-3xl">
              <p className="text-[13px] font-medium text-muted">Last updated: {updated}</p>
              <div className="mt-8 space-y-10">
                {sections.map((section, i) => (
                  <div key={section.heading} id={`section-${i + 1}`} className="scroll-mt-28">
                    <h2 className="font-display text-[clamp(1.3rem,2.4vw,1.6rem)] font-extrabold leading-snug text-ink">
                      {section.heading}
                    </h2>
                    {section.paragraphs && (
                      <div className="prose-brand mt-3 text-[15.5px]">
                        {section.paragraphs.map((p) => (
                          <p key={p}>{p}</p>
                        ))}
                      </div>
                    )}
                    {section.bullets && (
                      <ul className="mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink/80 marker:text-brand">
                        {section.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-12 rounded-3xl border border-line bg-cloud p-6 text-[14px] leading-relaxed text-muted">
                <p className="font-display text-[15px] font-extrabold text-ink">Questions about this policy?</p>
                <p className="mt-2">
                  Contact the clinic at{" "}
                  <a href={site.emailHref} className="font-semibold text-brand underline underline-offset-4">
                    {site.email}
                  </a>{" "}
                  or call{" "}
                  <a href={site.phoneHref} className="font-semibold text-brand underline underline-offset-4">
                    {site.phone}
                  </a>
                  . This page is a template and should be reviewed by a legal advisor before launch.
                </p>
              </div>
            </div>

            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">
                <div className="card-soft p-6">
                  <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-brand">
                    On this page
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14px]">
                    {sections.map((s, i) => (
                      <li key={s.heading}>
                        <a href={`#section-${i + 1}`} className="flex items-start gap-2.5 text-ink/75 transition hover:text-brand">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/40" />
                          {s.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="card-soft p-6">
                  <p className="font-display text-[14px] font-extrabold text-ink">Related policies</p>
                  <ul className="mt-3 space-y-2 text-[14px]">
                    {[
                      { label: "Privacy policy", href: "/privacy-policy" },
                      { label: "Terms of use", href: "/terms" },
                      { label: "Medical disclaimer", href: "/disclaimer" },
                    ]
                      .filter((l) => l.href !== `/${slug}`)
                      .map((l) => (
                        <li key={l.href}>
                          <Link href={l.href} className="text-ink/75 transition hover:text-brand">
                            {l.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                    <a href={site.phoneHref} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand">
                      <Phone className="h-3.5 w-3.5" /> Call
                    </a>
                    <a href={site.emailHref} className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand">
                      <Mail className="h-3.5 w-3.5" /> Email
                    </a>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
