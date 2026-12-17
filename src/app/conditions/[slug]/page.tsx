import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, ArrowUpRight, CalendarCheck, CheckCircle2, FileText, Phone, ShieldCheck, Stethoscope } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { conditions, getCondition } from "@/lib/conditions";
import { getSpeciality } from "@/lib/specialisations";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return conditions.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = getCondition(slug);
  if (!c) return {};
  return {
    title: `${c.name} — Causes, Symptoms & Treatment`,
    description: `${c.short} Understand symptoms, tests, treatment options and when to seek urgent help. Dr. Pritesh Junagade, Nashik.`.slice(0, 154),
    alternates: { canonical: `/conditions/${c.slug}` },
  };
}

export default async function ConditionPage({ params }: Params) {
  const { slug } = await params;
  const c = getCondition(slug);
  if (!c) notFound();
  const speciality = getSpeciality(c.speciality);
  const related = conditions.filter((x) => x.group === c.group && x.slug !== c.slug);
  const otherGroups = conditions.filter((x) => x.group !== c.group).slice(0, 5);

  const toc = [
    ["Overview", "#overview"],
    ["Symptoms", "#symptoms"],
    ["Urgent help", "#urgent"],
    ["Diagnosis", "#diagnosis"],
    ["Treatment", "#treatment"],
    ["FAQs", "#faqs"],
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <PageHero
        eyebrow={c.group}
        title={c.name}
        description={c.short}
        crumbs={[{ label: "Conditions", href: "/conditions" }, { label: c.name }]}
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
            <div className="min-w-0 space-y-12">
              {/* Overview */}
              <div id="overview" className="scroll-mt-28">
                <SectionHeading eyebrow="Overview" title="Understanding the condition." />
                <Reveal>
                  <p className="mt-5 text-[16.5px] leading-[1.85] text-ink/80">{c.summary}</p>
                  <div className="mt-6 flex items-start gap-3 rounded-2xl border border-brand/15 bg-brand-soft px-5 py-4 text-[13.5px] leading-relaxed text-ink/80">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                    <span>
                      This guide is general education and does not replace an assessment by your doctor. Your treatment plan should be based on your reports, examination and preferences.
                    </span>
                  </div>
                </Reveal>
              </div>

              {/* Symptoms */}
              <div id="symptoms" className="scroll-mt-28">
                <SectionHeading eyebrow="Symptoms" title="What you may notice." />
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {c.symptoms.map((s) => (
                    <li key={s} className="flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4 text-[14.5px] leading-relaxed text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {s}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[13.5px] text-muted">
                  Symptoms can be mild or absent. Many blood conditions are found on a routine blood test before any symptoms appear.
                </p>
              </div>

              {/* Urgent */}
              <div id="urgent" className="scroll-mt-28">
                <div className="relative overflow-hidden rounded-[2rem] border border-brand/20 bg-[#fff5f5] p-6 sm:p-8">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand/[0.06]" />
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand text-white">
                    <AlertTriangle className="h-6 w-6" />
                  </span>
                  <h2 className="relative mt-4 font-display text-[1.55rem] font-extrabold text-ink">
                    When to seek urgent medical help
                  </h2>
                  <p className="relative mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted">
                    Go to the nearest emergency department or call for urgent help if you notice:
                  </p>
                  <ul className="relative mt-5 grid gap-3 sm:grid-cols-2">
                    {c.urgent.map((u) => (
                      <li key={u} className="flex items-start gap-3 rounded-2xl bg-white p-4 text-[14.5px] font-semibold text-ink">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-white">
                          <AlertTriangle className="h-3 w-3" />
                        </span>
                        {u}
                      </li>
                    ))}
                  </ul>
                  <p className="relative mt-4 text-[13px] text-muted">
                    Do not wait for an appointment if you are seriously unwell.
                  </p>
                </div>
              </div>

              {/* Diagnosis + Treatment */}
              <div className="grid gap-10 md:grid-cols-2">
                <div id="diagnosis" className="scroll-mt-28">
                  <SectionHeading eyebrow="Diagnosis" title="How it is diagnosed." />
                  <ol className="mt-6 space-y-3">
                    {c.diagnosis.map((d, i) => (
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
                  <SectionHeading eyebrow="Treatment" title="How it is treated." />
                  <ul className="mt-6 space-y-3">
                    {c.treatment.map((t) => (
                      <li key={t} className="flex items-start gap-3.5 rounded-2xl border border-line bg-white p-4">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                          <FileText className="h-4 w-4" />
                        </span>
                        <span className="text-[14.5px] leading-relaxed text-ink/85">{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* FAQ */}
              <div id="faqs" className="scroll-mt-28">
                <SectionHeading eyebrow="FAQs" title="Questions patients often ask." />
                <div className="mt-6">
                  <Accordion items={c.faqs} />
                </div>
              </div>

              {/* Related speciality */}
              {speciality && (
                <Reveal>
                  <div className="relative overflow-hidden rounded-[2rem] bg-brand p-6 text-white sm:p-8">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10" />
                    <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-4 h-28 w-28 rounded-full border border-white/10" />
                    <p className="eyebrow eyebrow-light">Related speciality</p>
                    <h2 className="mt-3 max-w-lg font-display text-[clamp(1.5rem,3vw,2rem)] font-extrabold leading-tight">
                      {speciality.title}
                    </h2>
                    <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/80">{speciality.short}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <Link href={`/specialisations/${speciality.slug}`} className="btn-white">
                        Explore {speciality.title}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link href="/appointment" className="btn-outline-white">
                        <Stethoscope className="h-4 w-4" />
                        Book a consultation
                      </Link>
                    </div>
                  </div>
                </Reveal>
              )}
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

                <div className="card-soft p-6">
                  <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-brand">
                    Related conditions
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[14px]">
                    {(related.length ? related : otherGroups).map((r) => (
                      <li key={r.slug}>
                        <Link href={`/conditions/${r.slug}`} className="flex items-center justify-between gap-2 text-ink/75 transition hover:text-brand">
                          {r.name}
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href="/conditions" className="link-arrow mt-4 !text-[13px]">
                    All conditions
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <div className="relative overflow-hidden rounded-3xl bg-brand p-6 text-white">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full border border-white/15" />
                  <h3 className="font-display text-lg font-extrabold leading-snug">Worried about these symptoms?</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-white/80">
                    Book a consultation with your reports. We will explain what they mean.
                  </p>
                  <Link href="/appointment" className="btn-white mt-5 w-full !px-4 !py-3 text-[13.5px]">
                    <CalendarCheck className="h-4 w-4" />
                    Book an Appointment
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
