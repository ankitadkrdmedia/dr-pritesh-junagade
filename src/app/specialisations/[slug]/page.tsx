import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CalendarCheck, CheckCircle2, FileText, MessageCircle, Phone, Pill } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { ArticleCard } from "@/components/ArticleCard";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { TransplantForm } from "@/components/forms";
import { getSpeciality, specialities } from "@/lib/specialisations";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return specialities.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getSpeciality(slug);
  if (!item) return {};
  return {
    title: item.title,
    description: `${item.short} Dr. Pritesh Junagade, Nashik — book a consultation.`,
    alternates: { canonical: `/specialisations/${item.slug}` },
    openGraph: { title: `${item.title} | Dr. Pritesh Junagade`, description: item.short, images: [item.image] },
  };
}

export default async function SpecialityPage({ params }: Params) {
  const { slug } = await params;
  const item = getSpeciality(slug);
  if (!item) notFound();

  const isBmt = item.slug === "bone-marrow-transplantation";
  const related = specialities.filter((s) => s.slug !== item.slug).slice(0, 3);
  const relatedArticles = articles.filter((a) => a.category !== "Blood counts").slice(0, 2);
  const toc = [
    ["Who needs this care", "#who"],
    ["Conditions covered", "#conditions"],
    ["Diagnosis and tests", "#diagnosis"],
    ["Treatment options", "#treatment"],
    ["What to expect", "#expect"],
    ...(isBmt ? [["Cost & insurance", "#cost"] as [string, string]] : []),
    ["FAQs", "#faqs"],
    ...(isBmt ? [["Request an opinion", "#request-opinion"] as [string, string]] : []),
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: item.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero
        eyebrow="Specialisation"
        title={item.title}
        description={item.summary}
        crumbs={[{ label: "Specialisations", href: "/specialisations" }, { label: item.title }]}
        aside={
          <div className="relative">
            <div aria-hidden="true" className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-brand/20" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-cloud shadow-[0_30px_60px_-38px_rgba(16,24,40,0.5)]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 460px, 92vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[12px] font-bold text-brand backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-brand" />
                {isBmt ? "Flagship programme" : "Specialist care"}
              </div>
            </div>
          </div>
        }
      >
        <Link href="/appointment" className="btn-primary">
          <CalendarCheck className="h-4 w-4" />
          Book an Appointment
        </Link>
        <a href={site.phoneHref} className="btn-secondary">
          <Phone className="h-4 w-4" />
          Call the clinic
        </a>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-14">
            {/* Main content */}
            <div className="min-w-0 space-y-16">
              {/* Who */}
              <div id="who" className="scroll-mt-28">
                <SectionHeading eyebrow="Who needs this care" title="When a specialist can help." />
                <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                  {item.whoNeeds.map((w) => (
                    <li key={w} className="flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4 text-[14.5px] leading-relaxed text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {w}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Conditions */}
              <div id="conditions" className="scroll-mt-28">
                <SectionHeading eyebrow="Conditions covered" title="What we diagnose and treat." />
                <div className="mt-7 flex flex-wrap gap-2.5">
                  {item.conditions.map((c) =>
                    c.href ? (
                      <Link
                        key={c.label}
                        href={c.href}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-[14px] font-semibold text-ink/85 transition hover:border-brand hover:bg-brand hover:text-white"
                      >
                        {c.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ) : (
                      <span
                        key={c.label}
                        className="inline-flex items-center rounded-full border border-line bg-cloud px-4 py-2.5 text-[14px] font-semibold text-ink/80"
                      >
                        {c.label}
                      </span>
                    ),
                  )}
                </div>
                <p className="mt-4 text-[13.5px] text-muted">
                  This list is not exhaustive. If you have a diagnosed or suspected blood condition not listed here,{" "}
                  <Link href="/conditions" className="font-semibold text-brand underline underline-offset-4">
                    browse all conditions
                  </Link>{" "}
                  or ask the clinic.
                </p>
              </div>

              {/* Diagnosis & treatment */}
              <div className="grid gap-10 md:grid-cols-2">
                <div id="diagnosis" className="scroll-mt-28">
                  <SectionHeading eyebrow="Diagnosis" title="Tests and assessment." />
                  <ol className="mt-6 space-y-3">
                    {item.diagnosis.map((d, i) => (
                      <li key={d} className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-[12px] font-extrabold text-brand">
                          {i + 1}
                        </span>
                        <span className="text-[14.5px] leading-relaxed text-ink/85">{d}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div id="treatment" className="scroll-mt-28">
                  <SectionHeading eyebrow="Treatment" title="Options and care." />
                  <ul className="mt-6 space-y-3">
                    {item.treatments.map((t) => (
                      <li key={t} className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                          <Pill className="h-4 w-4" />
                        </span>
                        <span className="text-[14.5px] leading-relaxed text-ink/85">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* What to expect */}
              <div id="expect" className="scroll-mt-28">
                <SectionHeading
                  eyebrow="What to expect"
                  title="Your care, step by step."
                  description="No surprises — you will know what is happening, why, and what comes next."
                />
                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  {item.expect.map((step, i) => (
                    <div key={step.title} className="relative overflow-hidden rounded-3xl border border-line bg-cloud p-6">
                      <span className="absolute right-5 top-4 font-display text-4xl font-extrabold text-ink/[0.06]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-[16px] font-extrabold text-ink">{step.title}</h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{step.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* BMT cost section */}
              {isBmt && (
                <div id="cost" className="scroll-mt-28">
                  <SectionHeading
                    eyebrow="Cost, insurance & cashless"
                    title="Clear costs before you decide."
                    description="A transplant is a major decision. Financial planning should never be a mystery."
                  />
                  <div className="mt-7 grid gap-4 sm:grid-cols-3">
                    {[
                      { title: "Written estimate", text: "You receive an estimate covering evaluation, the procedure, hospital stay and medicines before admission." },
                      { title: "Insurance & cashless", text: "The hospital team helps with insurance paperwork and cashless approvals where your policy allows." },
                      { title: "Support schemes", text: "We guide families on government schemes and charitable support they may be eligible for." },
                    ].map((c) => (
                      <div key={c.title} className="rounded-3xl border border-line bg-white p-5">
                        <FileText className="h-6 w-6 text-brand" />
                        <h3 className="mt-4 font-display text-[15.5px] font-extrabold text-ink">{c.title}</h3>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{c.text}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-[13px] text-muted">
                    Cost depends on the transplant type, donor, medicines and complications. Exact figures are shared after evaluation.
                  </p>
                </div>
              )}

              {/* FAQ */}
              <div id="faqs" className="scroll-mt-28">
                <SectionHeading eyebrow="FAQs" title="Questions patients often ask." />
                <div className="mt-7">
                  <Accordion items={item.faqs} />
                </div>
              </div>

              {/* Related reading */}
              <div>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <SectionHeading eyebrow="Related reading" title="Learn more before you visit." />
                  <Link href="/blog" className="link-arrow shrink-0">
                    All articles
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  {relatedArticles.map((a) => (
                    <ArticleCard key={a.slug} article={a} />
                  ))}
                </div>
              </div>

              {/* Other specialities */}
              <Reveal>
                <div className="rounded-3xl border border-line bg-cloud p-6 sm:p-7">
                  <p className="font-display text-[13px] font-extrabold uppercase tracking-[0.14em] text-brand">
                    Explore other specialities
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    {related.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/specialisations/${r.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-4 py-2.5 text-[13.5px] font-semibold text-ink/85 transition hover:border-brand hover:text-brand"
                      >
                        {r.title}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-28 space-y-5">
                <div className="card-soft p-6">
                  <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-brand">
                    On this page
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14px]">
                    {toc.map(([label, href]) => (
                      <li key={href}>
                        <a href={href} className="flex items-center gap-2.5 text-ink/75 transition hover:text-brand">
                          <span className="h-1.5 w-1.5 rounded-full bg-brand/40" />
                          {label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative overflow-hidden rounded-3xl bg-brand p-6 text-white">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/15" />
                  <h3 className="font-display text-lg font-extrabold leading-snug">Have a question about {item.title.toLowerCase()}?</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                    Book a consultation and bring your reports. We will explain the options clearly.
                  </p>
                  <Link href="/appointment" className="btn-white mt-5 w-full !px-4 !py-3 text-[13.5px]">
                    <CalendarCheck className="h-4 w-4" />
                    Book an Appointment
                  </Link>
                  <a
                    href={site.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-full border border-white/40 px-4 py-3 font-display text-[13.5px] font-bold text-white transition hover:bg-white hover:text-brand"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp the clinic
                  </a>
                </div>
              </div>
            </aside>
          </div>

          {isBmt && (
            <div id="request-opinion" className="mt-16 scroll-mt-28 lg:mt-20">
              <div className="relative overflow-hidden rounded-[2.25rem] border border-brand/15 bg-brand-soft p-6 sm:p-8 lg:p-10">
                <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute -right-4 -top-4 h-44 w-44 opacity-50" />
                <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand/[0.05] blur-2xl" />
                <div className="relative grid items-center gap-10 lg:grid-cols-[.92fr_1.08fr]">
                  <div>
                    <span className="eyebrow">Transplant opinion</span>
                    <h2 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.35rem)] font-extrabold leading-[1.12] text-ink">
                      Request a transplant opinion.
                    </h2>
                    <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed text-muted">
                      Share the diagnosis, age and reports. The team will review the details
                      and contact you about whether transplant is an option, the likely type
                      and the next tests needed.
                    </p>
                    <div className="mt-6 space-y-3 text-[14.5px] text-ink/80">
                      <p className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-brand" />
                        Reviewed by Dr. Junagade and the transplant team
                      </p>
                      <p className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-brand" />
                        No obligation — a clear opinion, in plain language
                      </p>
                      <p className="flex items-center gap-2.5">
                        <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-brand" />
                        Reports can be shared after sending, by WhatsApp or email
                      </p>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-3">
                      <a href={site.phoneHref} className="btn-primary">
                        <Phone className="h-4 w-4" />
                        Call the clinic
                      </a>
                      <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary !bg-white">
                        <MessageCircle className="h-4 w-4" />
                        WhatsApp
                      </a>
                    </div>
                  </div>
                  <div className="rounded-[1.75rem] bg-white p-5 text-ink shadow-[0_28px_55px_-34px_rgba(16,24,40,0.4)] sm:p-8">
                    <TransplantForm />
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
