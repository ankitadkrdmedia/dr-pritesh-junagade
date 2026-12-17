import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BadgeCheck, CheckCircle2, Microscope } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { journey, memberships, values } from "@/lib/profile";

export const metadata: Metadata = {
  title: "About Dr. Pritesh Junagade",
  description:
    "Meet Dr. Pritesh Junagade — UK-trained haematologist, haemato-oncologist and bone marrow transplant specialist in Nashik, and leader of the city's first bone marrow transplant in 2010.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Dr. Pritesh"
        title={
          <>
            Expertise with compassion, grounded in evidence.
          </>
        }
        description="Dr. Pritesh Junagade is a UK-trained haematologist, haemato-oncologist and bone marrow transplant specialist. He leads the haematology and transplant programme at Lotus Hospital, Nashik."
        crumbs={[{ label: "About" }]}
        aside={
          <div className="card-soft p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-brand-soft">
                <Image src="/images/logo-icon-red.png" alt="" width={178} height={224} className="h-10 w-auto" />
              </span>
              <div>
                <p className="font-display text-lg font-extrabold leading-tight text-ink">Dr. Pritesh Junagade</p>
                <p className="mt-1 text-[12.5px] leading-snug text-muted">
                  Haematologist · Haemato-Oncologist · BMT Specialist
                </p>
              </div>
            </div>
            <dl className="mt-6 space-y-3.5 border-t border-line pt-5 text-[14px]">
              {[
                ["Hospital", "Lotus Hospital, Nashik"],
                ["Focus", "Blood disorders, blood cancers & transplant"],
                ["Qualifications", "MRCP (UK) · FRCPath (Haematology)"],
                ["Approach", "Clear answers, honest costs, shared decisions"],
              ].map(([k, v]) => (
                <div key={k} className="flex gap-4">
                  <dt className="w-28 shrink-0 font-display text-[12px] font-extrabold uppercase tracking-[0.1em] text-brand">
                    {k}
                  </dt>
                  <dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        }
      />

      {/* Biography */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_.92fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="Biography"
                title="A career devoted to blood health."
                description="From specialist training in the UK to leading Nashik's first bone marrow transplant, Dr. Junagade's work has one focus: giving patients and families clear, evidence-based care."
              />
              <Reveal delay={0.08}>
                <div className="prose-brand mt-5 text-[16px]">
                  <p>
                    Dr. Pritesh Junagade completed his medical training and then specialised in
                    haematology in the United Kingdom. There he worked within multidisciplinary
                    teams managing leukaemia, lymphoma, myeloma, bleeding and clotting disorders,
                    and bone marrow transplantation — and earned UK specialist qualifications,
                    including MRCP (UK) and FRCPath in Haematology.
                  </p>
                  <p>
                    He returned to India with a clear purpose: to bring the same standard of
                    specialist, ethical and affordable blood care to patients in Nashik and
                    beyond. In 2010 he led the first bone marrow transplant in the city, making a
                    potentially curative treatment available closer to home.
                  </p>
                  <p>
                    Today he practises at Lotus Hospital, Nashik, where he sees adults and
                    children with blood disorders, blood cancers and inherited conditions. He
                    also works closely with referring doctors and families seeking a second
                    opinion. Whatever the concern, the conversation starts with listening and
                    ends with a plan you can understand.
                  </p>
                </div>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {[
                    "Trained in UK teaching hospitals",
                    "20+ years in haematology",
                    "Nashik's first BMT in 2010",
                    "Second opinions welcome",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-2.5 rounded-2xl border border-line bg-cloud px-4 py-3 text-[14px] font-medium text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" />
                      {item}
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="relative">
              <div aria-hidden="true" className="absolute -right-4 -top-4 h-full w-full rounded-[2.3rem] border border-brand/20" />
              <div className="img-zoom relative aspect-[4/3] overflow-hidden rounded-[2.3rem] bg-cloud shadow-[0_36px_70px_-45px_rgba(16,24,40,0.5)]">
                <Image
                  src="/images/haematology-lab.jpg"
                  alt="Microscope and blood samples on a haematology laboratory bench"
                  fill
                  sizes="(min-width: 1024px) 460px, 92vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/95 p-4 backdrop-blur">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                    <Microscope className="h-5 w-5" />
                  </span>
                  <p className="text-[13.5px] font-medium leading-snug text-ink">
                    Evidence-based diagnosis, explained in plain language.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-pad border-y border-line bg-cloud">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Professional journey"
                title="From UK training to Nashik's first transplant."
                description="A career built on specialist training, evidence and a commitment to bring world-class blood care back home."
              />
              <Reveal delay={0.1}>
                <div className="mt-8 rounded-3xl border border-line bg-white p-6">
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
                    <div className="rounded-3xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_24px_45px_-32px_rgba(194,45,45,0.42)] sm:p-6">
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

      {/* Mission & values */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Mission & values"
            title="Specialist care that stays human."
            description="Bring specialist, ethical and affordable haematology and transplant care to patients in Nashik and beyond — with honesty at every step."
          />

          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealItem key={v.title} className="h-full">
                <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-cloud p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand hover:bg-brand hover:shadow-[0_30px_55px_-30px_rgba(194,45,45,0.7)] sm:p-7">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
                    <Icon name={v.icon} className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 font-display text-[1.2rem] font-extrabold text-ink transition-colors group-hover:text-white">
                    {String(i + 1).padStart(2, "0")} · {v.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted transition-colors group-hover:text-white/80">
                    {v.text}
                  </p>
                </article>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal className="mt-10 flex justify-center">
            <Link href="/specialisations" className="btn-secondary">
              Explore areas of specialisation
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
