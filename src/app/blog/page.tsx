import type { Metadata } from "next";
import { BookOpen, Mail } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { BlogExplorer } from "@/components/BlogExplorer";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WaveLines } from "@/components/Wave";
import { NewsletterForm } from "@/components/forms";
import { articles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Plain-language, medically reviewed articles on blood counts, blood cancers, bone marrow transplantation, thalassaemia and living well with a blood disorder.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog & insights"
        title="Clear answers about blood health."
        description="Practical, medically reviewed reading for patients and families — written in plain language, never alarmist, always useful."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <BlogExplorer items={articles} />
        </div>
      </section>

      {/* Newsletter */}
      <section className="section-pad border-t border-line bg-cloud">
        <div className="container-x">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.25rem] bg-brand px-6 py-10 text-white sm:rounded-[2.75rem] sm:px-10 lg:px-14 lg:py-14">
              <WaveLines className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10" />
              <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-8 h-44 w-44 rounded-full border border-white/10" />

              <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
                <div>
                  <span className="eyebrow eyebrow-light">Newsletter</span>
                  <h2 className="mt-4 max-w-lg font-display text-[clamp(1.9rem,3.6vw,2.7rem)] font-extrabold leading-[1.12]">
                    The Blood Health Brief.
                  </h2>
                  <p className="mt-4 max-w-lg text-[16px] leading-relaxed text-white/80">
                    Occasional emails from Dr. Junagade&apos;s team with new articles, screening
                    reminders and practical guidance for patients and families.
                  </p>
                  <ul className="mt-6 space-y-2 text-[14px] text-white/85">
                    {["No spam — only occasional educational updates", "Written in plain language", "Unsubscribe at any time"].map((t) => (
                      <li key={t} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] sm:p-7">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <Mail className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-xl font-extrabold text-ink">Subscribe by email</h3>
                  <p className="mt-1.5 text-sm text-muted">We will only use your email for the newsletter.</p>
                  <div className="mt-5">
                    <NewsletterForm />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="mt-8 flex items-center justify-center gap-2 text-[13px] text-muted">
            <BookOpen className="h-4 w-4 text-brand" />
            All articles are educational and do not replace medical advice.
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
