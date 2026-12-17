import Image from "next/image";
import Link from "next/link";
import {
  Activity, ArrowRight, ArrowUpRight, Award, BadgeCheck, Building2, CalendarCheck,
  CheckCircle2, Clock, Dna, Droplet, FlaskConical, GraduationCap, HeartHandshake, Mail,
  MapPin, Microscope, Phone, ShieldCheck, Stethoscope, Users, Heart,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { ArticleCard } from "@/components/ArticleCard";
import { Counter } from "@/components/Counter";
import { Icon } from "@/components/Icon";
import { LocationMap } from "@/components/LocationMap";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SpecialityCard } from "@/components/SpecialityCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { WaveLines } from "@/components/Wave";
import { articles } from "@/lib/articles";
import { conditions } from "@/lib/conditions";
import { site } from "@/lib/site";
import { journey, memberships, stats, values } from "@/lib/profile";
import { specialities } from "@/lib/specialisations";
import { testimonials } from "@/lib/testimonials";

const conditionGroups = [
  { name: "Blood cancers", icon: "Microscope", blurb: "Leukaemia, lymphoma and myeloma" },
  { name: "Blood count problems", icon: "Droplet", blurb: "Anaemia and low platelets" },
  { name: "Clotting and bleeding", icon: "ShieldCheck", blurb: "Thrombosis and haemophilia" },
  { name: "Inherited disorders", icon: "Dna", blurb: "Thalassaemia and sickle cell" },
  { name: "Special groups", icon: "Users", blurb: "Children and pregnancy" },
];

const bmtFeatures = [
  { icon: "HeartPulse", title: "Conditions treated", text: "Leukaemia, aplastic anaemia, thalassaemia, sickle cell and more" },
  { icon: "Activity", title: "Transplant types", text: "Autologous, allogeneic and haploidentical transplants" },
  { icon: "Building2", title: "Support facilities", text: "Isolation rooms, blood bank support and infection control" },
  { icon: "FileText", title: "Cost & insurance", text: "Written estimates, cashless and insurance assistance" },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* 02 — Trust indicators */}
      <section className="bg-white pb-6 pt-12 lg:pb-10 lg:pt-16" aria-label="Experience and credentials">
        <div className="container-x">
          <Reveal>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-line bg-line shadow-[0_30px_60px_-45px_rgba(16,24,40,0.35)] lg:grid-cols-5">
              {stats.map((s, i) => (
                <div
                  key={s.label}
                  className={`bg-white p-5 transition-colors duration-300 hover:bg-brand-soft/50 sm:p-7 ${
                    i === stats.length - 1 ? "col-span-2 lg:col-span-1" : ""
                  }`}
                >
                  <p className="font-display text-[clamp(1.9rem,3.4vw,2.6rem)] font-extrabold leading-none tracking-tight text-brand">
                    <Counter value={s.value} suffix={s.suffix} separator={s.separator ?? true} />
                  </p>
                  <p className="mt-3 font-display text-[14px] font-extrabold leading-snug text-ink">{s.label}</p>
                  <p className="mt-1 text-[12.5px] text-muted">{s.sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03 — About */}
      <section className="section-pad relative overflow-hidden bg-white">
        <div className="container-x">
          <div className="grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr] lg:gap-16">
            <Reveal className="relative mb-8 lg:mb-0">
              <div aria-hidden="true" className="absolute -left-4 -top-4 h-full w-full rounded-[2.3rem] border border-brand/20" />
              <div aria-hidden="true" className="bg-dot-grid absolute -bottom-6 -left-6 h-32 w-32 opacity-70" />
              <div className="img-zoom relative aspect-[5/6] overflow-hidden rounded-[2.3rem] bg-cloud shadow-[0_36px_70px_-45px_rgba(16,24,40,0.5)]">
                <Image
                  src="/images/dr-pritesh-portrait.jpg"
                  alt="Dr. Pritesh Junagade, haematologist, haemato-oncologist and bone marrow transplant specialist"
                  fill
                  sizes="(min-width: 1024px) 480px, 92vw"
                  className="object-cover object-[50%_14%]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3">
                  <span className="hidden rounded-full bg-white/90 px-3.5 py-1.5 text-[11.5px] font-bold uppercase tracking-[0.14em] text-brand backdrop-blur sm:inline-flex">
                    UK-trained specialist
                  </span>
                </div>
              </div>

              <div className="animate-floaty-slow absolute -bottom-8 right-2 flex w-[250px] items-center gap-3.5 rounded-2xl border border-line bg-white p-4 shadow-[0_26px_50px_-26px_rgba(16,24,40,0.45)] sm:right-6 sm:w-[280px] sm:p-5">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft">
                  <Image src="/images/logo-icon-red.png" alt="" width={178} height={224} className="h-7 w-auto" />
                </span>
                <div>
                  <p className="font-display text-[14.5px] font-extrabold text-ink">Patient First</p>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted">
                    Every decision starts with your question.
                  </p>
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHeading
                eyebrow="About Dr. Pritesh"
                title="A specialist who listens first."
                description="Dr. Pritesh Junagade is a UK-trained haematologist, haemato-oncologist and bone marrow transplant specialist based at Lotus Hospital, Nashik."
              />
              <Reveal delay={0.08}>
                <div className="prose-brand mt-5 text-[16px]">
                  <p>
                    He trained in haematology in the UK and returned to India to bring specialist,
                    ethical and affordable care for blood disorders and blood cancers closer to home.
                    His practice covers the full breadth of haematology — from common anaemia and
                    low platelets to leukaemia, lymphoma, myeloma and inherited blood disorders.
                  </p>
                  <p>
                    In 2010 he led the first bone marrow transplant in Nashik. Today he leads the
                    haematology and transplant programme at Lotus Hospital, supported by a
                    multidisciplinary team and a simple belief: patients and families deserve clear
                    answers, honest costs and time to be heard.
                  </p>
                </div>

                <ul className="mt-7 space-y-3">
                  {[
                    "UK specialist training and qualifications in haematology",
                    "Bone marrow transplant expertise, including Nashik's first transplant",
                    "Clear explanations, shared decisions and honest costs",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3 text-[15px] font-medium text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <Link href="/about" className="btn-primary">
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <div className="border-l-2 border-brand/25 pl-4">
                    <p className="font-display text-[15px] font-extrabold text-ink">Dr. Pritesh Junagade</p>
                    <p className="text-[12px] text-muted">Haematology · Haemato-Oncology · BMT</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Specialisations */}
      <section className="relative overflow-hidden bg-cloud section-pad">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-16 h-72 w-72 rounded-full bg-brand/[0.05] blur-2xl" />
        <div className="container-x relative">
          <SectionHeading
            align="center"
            eyebrow="Areas of specialisation"
            title="Focused expertise across six specialities."
            description="From diagnosing a puzzling blood count to complex bone marrow transplantation — one team, coordinated around your diagnosis."
          />

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialities.map((item, i) => (
              <RevealItem key={item.slug} className="h-full">
                <SpecialityCard item={item} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-10 flex flex-col items-center gap-3 text-center">
            <Link href="/specialisations" className="link-arrow">
              Explore all specialisations
              <ArrowRight className="h-4 w-4" />
            </Link>
            <p className="max-w-md text-[13px] text-muted">
              Not sure which speciality fits your concern? A general haematology consultation is
              usually the right first step.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 05 — Conditions */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-14">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Conditions we treat"
                title="From an everyday blood count to a complex diagnosis."
                description="Explore plain-language guides to the conditions we see most often — what they are, what to expect and when to seek help."
              />

              <Reveal delay={0.1}>
                <div className="relative mt-8 overflow-hidden rounded-3xl border border-brand/15 bg-brand-soft p-6">
                  <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute -right-2 -top-2 h-28 w-28 opacity-50" />
                  <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
                    <FlaskConical className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-4 font-display text-xl font-extrabold text-ink">
                    Not sure which condition?
                  </h3>
                  <p className="relative mt-2 text-[14.5px] leading-relaxed text-muted">
                    Send your blood reports or a short note about your symptoms. We will help you
                    understand the next step — no jargon, no pressure.
                  </p>
                  <Link href="/appointment" className="btn-primary relative mt-5 !px-5 !py-3 text-[13.5px]">
                    Send your reports
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <RevealGroup className="space-y-4" stagger={0.08}>
              {conditionGroups.map((group) => {
                const items = conditions.filter((c) => c.group === group.name);
                return (
                  <RevealItem key={group.name}>
                    <div className="group rounded-3xl border border-line bg-white p-5 transition-all duration-300 hover:border-brand/25 hover:shadow-[0_24px_45px_-32px_rgba(194,45,45,0.4)] sm:p-6">
                      <div className="flex items-start gap-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                          <Icon name={group.icon} className="h-[22px] w-[22px]" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <h3 className="font-display text-[1.1rem] font-extrabold text-ink">{group.name}</h3>
                            <span className="text-[12.5px] font-medium text-muted">{group.blurb}</span>
                          </div>
                          <ul className="mt-3.5 flex flex-wrap gap-2">
                            {items.map((c) => (
                              <li key={c.slug}>
                                <Link
                                  href={`/conditions/${c.slug}`}
                                  className="inline-flex items-center rounded-full border border-line bg-cloud px-3.5 py-1.5 text-[13px] font-medium text-ink/80 transition hover:border-brand hover:bg-brand hover:text-white"
                                >
                                  {c.name}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </RevealItem>
                );
              })}
              <RevealItem>
                <div className="flex flex-wrap items-center justify-between gap-3 px-1 pt-2">
                  <p className="text-[13.5px] text-muted">Looking for a specific condition or symptom?</p>
                  <Link href="/conditions" className="link-arrow">
                    Search all conditions
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </RevealItem>
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* 06 — Bone marrow transplantation */}
      <section className="relative overflow-hidden bg-brand text-white">
        <WaveLines className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-12 -top-12 h-52 w-52 rounded-full border border-white/10" />

        <div className="container-x relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_.95fr]">
            <div>
              <Reveal>
                <span className="eyebrow eyebrow-light">Bone marrow transplantation</span>
                <h2 className="mt-4 max-w-xl font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-[1.1] text-white">
                  Transplant expertise, closer to home.
                </h2>
                <p className="mt-5 max-w-xl text-[16.5px] leading-relaxed text-white/80">
                  A bone marrow transplant can be curative for some blood cancers, severe aplastic
                  anaemia and inherited disorders like thalassaemia. Dr. Junagade led Nashik&apos;s
                  first transplant in 2010 and leads a dedicated programme covering evaluation,
                  donor search, the procedure and long-term follow-up.
                </p>
              </Reveal>

              <RevealGroup className="mt-8 grid gap-3 sm:grid-cols-2">
                {bmtFeatures.map((f) => (
                  <RevealItem key={f.title}>
                    <div className="flex h-full items-start gap-3.5 rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-sm">
                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-white">
                        <Icon name={f.icon} className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-display text-[14px] font-extrabold text-white">{f.title}</p>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-white/70">{f.text}</p>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <Reveal className="mt-8 flex flex-wrap items-center gap-4">
                <Link href="/specialisations/bone-marrow-transplantation#request-opinion" className="btn-white">
                  Request a Transplant Opinion
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/specialisations/bone-marrow-transplantation"
                  className="inline-flex items-center gap-1.5 font-display text-[14px] font-bold text-white underline decoration-white/40 underline-offset-[6px] transition hover:decoration-white"
                >
                  Explore the programme
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="relative" y={28}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/20 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] sm:rounded-[2.4rem]">
                <Image
                  src="/images/transplant-unit.jpg"
                  alt="Modern bone marrow transplant isolation room with a hospital bed"
                  fill
                  sizes="(min-width: 1024px) 520px, 92vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
              </div>

              {/* Circular blood cells image from brand guidelines */}
              <div className="animate-floaty absolute -left-3 -top-10 h-28 w-28 overflow-hidden rounded-full border-4 border-white/80 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.6)] sm:-left-8 sm:-top-12 sm:h-36 sm:w-36">
                <Image
                  src="/images/blood-cells.jpg"
                  alt="Close-up illustration of red blood cells"
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-6 right-3 flex items-center gap-3.5 rounded-2xl bg-white p-4 pr-5 text-ink shadow-[0_26px_50px_-22px_rgba(0,0,0,0.55)] sm:-bottom-7 sm:right-8 sm:p-5 sm:pr-6">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <Activity className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-display text-[1.4rem] font-extrabold leading-none text-brand">2010</p>
                  <p className="mt-1 max-w-[190px] text-[12.5px] font-semibold leading-snug text-ink">
                    First bone marrow transplant in Nashik
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 07 — Professional journey */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Professional journey"
                title="From UK training to Nashik's first transplant."
                description="A career built on specialist training, evidence and a commitment to bring world-class blood care back home."
              />

              <Reveal delay={0.1}>
                <div className="mt-8 rounded-3xl border border-line bg-cloud p-6">
                  <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-brand">
                    Qualifications & memberships
                  </p>
                  <ul className="mt-4 space-y-3">
                    {memberships.map((m) => (
                      <li key={m} className="flex items-start gap-2.5 text-[14px] leading-snug text-ink/80">
                        <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" />
                        {m}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <ol className="relative">
              <span aria-hidden="true" className="absolute bottom-4 left-[19px] top-3 w-[2px] rounded-full bg-gradient-to-b from-brand via-brand/35 to-transparent" />
              {journey.map((item, i) => (
                <li key={item.title} className={`relative pl-14 sm:pl-16 ${i === journey.length - 1 ? "" : "pb-6"}`}>
                  <Reveal delay={i * 0.04} y={20}>
                    <span className="absolute left-0 top-1 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-brand/20 bg-white text-brand shadow-[0_10px_20px_-12px_rgba(194,45,45,0.5)]">
                      <Icon name={item.icon} className="h-[18px] w-[18px]" />
                    </span>
                    <div className="group rounded-3xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_24px_45px_-32px_rgba(194,45,45,0.42)] sm:p-6">
                      <span className="font-display text-[11.5px] font-extrabold uppercase tracking-[0.16em] text-brand">
                        {item.year}
                      </span>
                      <h3 className="mt-2 font-display text-[17.5px] font-extrabold leading-snug text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{item.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 08 — Approach to patient care */}
      <section className="section-pad border-y border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Approach to patient care"
            title="Care built on four principles."
            description="A frightening diagnosis deserves more than a prescription. These values shape every consultation and every treatment plan."
          />

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealItem key={v.title} className="h-full">
                <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand hover:bg-brand hover:shadow-[0_30px_55px_-30px_rgba(194,45,45,0.7)] sm:p-7">
                  <span className="absolute right-5 top-5 font-display text-4xl font-extrabold leading-none text-ink/[0.06] transition-colors duration-300 group-hover:text-white/15">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-white group-hover:text-brand">
                    <Icon name={v.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-[1.2rem] font-extrabold text-ink transition-colors duration-300 group-hover:text-white">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted transition-colors duration-300 group-hover:text-white/80">
                    {v.text}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 09 — Patient testimonials */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Patient stories"
              title="Words from the families we care for."
              description="Sample stories during design preview. Published stories will appear only with documented written consent, using initials and general condition categories."
            />
            <Reveal delay={0.1} className="shrink-0">
              <Link href="/testimonials" className="btn-secondary">
                View all testimonials
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t) => (
              <RevealItem key={t.initials + t.year} className="h-full">
                <TestimonialCard item={t} />
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-8 flex items-center justify-center gap-2 text-center text-[13px] text-muted">
            <ShieldCheck className="h-4 w-4 shrink-0 text-brand" />
            Preview content — sample stories to be replaced with consented patient feedback before launch.
          </Reveal>
        </div>
      </section>

      {/* 10 — Blogs and insights */}
      <section className="section-pad border-t border-line bg-cloud">
        <div className="container-x">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Blogs & insights"
              title="Clear answers about blood health."
              description="Practical, medically reviewed reading for patients and families — written in plain language."
            />
            <Reveal delay={0.1} className="shrink-0">
              <Link href="/blog" className="btn-secondary">
                View all articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>

          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <RevealItem key={a.slug} className="h-full">
                <ArticleCard article={a} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* 11 — Appointment CTA */}
      <AppointmentCTA />

      {/* 12 — Lotus Hospital location */}
      <section className="section-pad border-t border-line bg-cloud">
        <div className="container-x">
          <div className="grid items-stretch gap-10 lg:grid-cols-[.9fr_1.1fr]">
            <div>
              <SectionHeading
                eyebrow="Visit Lotus Hospital"
                title="Specialist care in the heart of Nashik."
                description="Consultations are held at Lotus Hospital. Call or WhatsApp ahead to confirm availability and bring your previous reports."
              />

              <Reveal delay={0.08}>
                <div className="mt-8 grid gap-4">
                  <div className="card-soft flex items-start gap-4 p-5">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-[14px] font-extrabold text-ink">{site.address.hospital}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-muted">
                        {site.address.line1}
                        <br />
                        {site.address.line2}
                      </p>
                      <a
                        href={site.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow mt-2 !text-[13px]"
                      >
                        Get directions
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="card-soft p-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Phone className="h-5 w-5" />
                      </span>
                      <p className="mt-3 font-display text-[13px] font-extrabold uppercase tracking-[0.12em] text-muted">
                        Call
                      </p>
                      <a href={site.phoneHref} className="mt-1 block font-display text-[15px] font-extrabold text-ink hover:text-brand">
                        {site.phone}
                      </a>
                      <a href={site.emailHref} className="mt-2 block break-all text-[13px] text-muted hover:text-brand">
                        {site.email}
                      </a>
                    </div>
                    <div className="card-soft p-5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Clock className="h-5 w-5" />
                      </span>
                      <p className="mt-3 font-display text-[13px] font-extrabold uppercase tracking-[0.12em] text-muted">
                        Consultation hours
                      </p>
                      <ul className="mt-2 space-y-1.5 text-[13.5px]">
                        {site.hours.map((h) => (
                          <li key={h.day} className="flex justify-between gap-3">
                            <span className="text-muted">{h.day}</span>
                            <span className="font-semibold text-ink">{h.time}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link href="/appointment" className="btn-primary">
                      <CalendarCheck className="h-4 w-4" />
                      Book an Appointment
                    </Link>
                    <a href={site.phoneHref} className="btn-secondary">
                      <Phone className="h-4 w-4" />
                      Call the clinic
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="min-h-[420px]">
              <LocationMap className="h-full min-h-[420px]" />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
