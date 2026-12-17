import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, CreditCard, FileText, HeartHandshake, Phone, ShieldCheck, Users } from "lucide-react";
import { Accordion } from "@/components/Accordion";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { values } from "@/lib/profile";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Patient Care",
  description:
    "What to expect at Dr. Pritesh Junagade's clinic in Nashik — our care approach, your first visit, costs, insurance and cashless help, and support services for families.",
  alternates: { canonical: "/patient-care" },
};

const bringItems = [
  "All previous blood test reports, including older ones if you have them",
  "Bone marrow, biopsy or genetic test reports",
  "Discharge summaries and treatment records from other hospitals",
  "Current medicines and prescriptions, including supplements",
  "Insurance card or policy details, if you have cover",
  "A written list of your questions — and a family member if you wish",
];

const visitSteps = [
  { title: "Check-in and registration", text: "Our team registers you, notes your concern and collects your reports." },
  { title: "History and examination", text: "The doctor listens to your symptoms, reviews your records and examines you." },
  { title: "Reports explained", text: "Your blood counts and other tests are explained in plain language — what they show and what they do not." },
  { title: "Tests, if needed", text: "Any further blood tests, imaging or a marrow test are explained before they are arranged." },
  { title: "Your care plan", text: "You leave with a written plan: diagnosis or next test, treatment options, costs and when to return." },
];

const costCards = [
  { icon: FileText, title: "Transparent estimates", text: "Before any major treatment or admission, you receive a written estimate of expected costs so families can plan." },
  { icon: ShieldCheck, title: "Insurance & cashless", text: "Our hospital team helps with insurance paperwork and cashless authorisation where your policy allows it." },
  { icon: HeartHandshake, title: "Scheme guidance", text: "We guide eligible families on government health schemes and charitable support options they can apply for." },
];

const supportServices = [
  { icon: "Users", title: "Family meetings", text: "Time set aside for families to ask questions together and understand the plan." },
  { icon: "Droplet", title: "Transfusion support", text: "Safe blood product support coordinated with the hospital blood bank when treatment needs it." },
  { icon: "ShieldCheck", title: "Infection prevention", text: "Clear advice on protecting patients with low immunity, at home and in hospital." },
  { icon: "HeartPulse", title: "Long-term follow-up", text: "Structured follow-up after treatment or transplant so problems are caught early." },
];

const faqs = [
  { q: "How do I get an appointment?", a: "Use the appointment form on this website, call the clinic or send a WhatsApp message. The team will confirm a slot with you. For urgent symptoms, go to the nearest emergency department instead of waiting for an appointment." },
  { q: "Do I need a referral from another doctor?", a: "No. You can book directly. If you are being referred by a doctor, bringing a referral note helps, and referring doctors can use our referrals page." },
  { q: "What should I bring to my first visit?", a: "Bring all previous blood reports, marrow or biopsy reports, discharge summaries, current medicines and your insurance details if you have a policy." },
  { q: "Is a bone marrow test done in the clinic?", a: "A bone marrow test is arranged as a short day-care procedure with local anaesthetic. The reason, the steps, the risks and the cost are explained before you decide." },
  { q: "How are costs explained?", a: "You receive a written estimate before major treatment or admission. Costs depend on the diagnosis, medicines, length of stay and any complications, and are reviewed with you if the plan changes." },
  { q: "Can a family member come with me?", a: "Yes. We encourage one or two family members to attend, especially at the first visit, so everyone hears the plan together and can ask questions." },
];

export default function PatientCarePage() {
  return (
    <>
      <PageHero
        eyebrow="Patient care"
        title="Care that explains, listens and plans with you."
        description="A diagnosis or a blood test result can feel overwhelming. Here is how we look after you and your family — from the first visit through treatment and follow-up."
        crumbs={[{ label: "Patient Care" }]}
        aside={
          <div className="relative">
            <div aria-hidden="true" className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] border border-brand/20" />
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-cloud shadow-[0_30px_60px_-38px_rgba(16,24,40,0.5)]">
              <Image
                src="/images/patient-care.jpg"
                alt="A nurse comforting a patient during a hospital stay"
                fill
                priority
                sizes="(min-width: 1024px) 460px, 92vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-[12px] font-bold text-brand backdrop-blur">
                <HeartHandshake className="h-3.5 w-3.5" />
                Support at every step
              </div>
            </div>
          </div>
        }
      />

      {/* Care approach */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[.82fr_1.18fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow="Care approach"
                title="Four values, every consultation."
                description="Care is more than a prescription. It is time to listen, language you understand and a plan you feel confident about."
              />
              <Reveal delay={0.1}>
                <div className="mt-8 rounded-3xl bg-brand p-6 text-white">
                  <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-white/70">
                    Book an appointment
                  </p>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/85">
                    First visit, second opinion or follow-up — we will make space to hear your question.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link href="/appointment" className="btn-white !px-5 !py-3 text-[13.5px]">
                      <CalendarCheck className="h-4 w-4" />
                      Book now
                    </Link>
                    <a href={site.phoneHref} className="btn-outline-white !px-5 !py-3 text-[13.5px]">
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <RevealGroup className="grid gap-4 sm:grid-cols-2">
              {values.map((v) => (
                <RevealItem key={v.title} className="h-full">
                  <article className="group h-full rounded-3xl border border-line bg-cloud p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-white hover:shadow-[0_26px_45px_-32px_rgba(194,45,45,0.4)]">
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-white p-3 text-brand shadow-sm">
                      <Icon name={v.icon} className="h-7 w-7" />
                    </span>
                    <h3 className="mt-5 font-display text-[1.15rem] font-extrabold text-ink">{v.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{v.text}</p>
                  </article>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </section>

      {/* First visit */}
      <section className="section-pad border-y border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Your first visit"
            title="Come prepared, leave with clarity."
            description="A little preparation makes the first consultation more useful. Here is what to bring and what will happen."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-[2rem] border border-line bg-white p-6 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <FileText className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-[1.35rem] font-extrabold text-ink">What to bring</h3>
                <p className="mt-1.5 text-[14.5px] text-muted">If you have had tests before, those records are gold.</p>
                <ul className="mt-5 space-y-3">
                  {bringItems.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[14.5px] leading-relaxed text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-[2rem] border border-line bg-white p-6 sm:p-8">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                  <Clock className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-display text-[1.35rem] font-extrabold text-ink">What happens</h3>
                <p className="mt-1.5 text-[14.5px] text-muted">A typical first consultation takes 30–45 minutes.</p>
                <ol className="mt-5 space-y-4">
                  {visitSteps.map((s, i) => (
                    <li key={s.title} className="flex gap-4">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand font-display text-[12px] font-extrabold text-white">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-display text-[14.5px] font-extrabold text-ink">{s.title}</p>
                        <p className="mt-0.5 text-[13.5px] leading-relaxed text-muted">{s.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Costs & insurance */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <SectionHeading
            eyebrow="Costs, insurance & cashless care"
            title="Honest costs, explained upfront."
            description="We believe financial stress should not add to a health worry. Here is how costs and insurance are handled."
          />

          <RevealGroup className="mt-10 grid gap-5 md:grid-cols-3">
            {costCards.map((c) => {
              const CostIcon = c.icon;
              return (
                <RevealItem key={c.title} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-cloud p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_26px_45px_-32px_rgba(194,45,45,0.4)] sm:p-7">
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-white p-3 text-brand shadow-sm">
                      <CostIcon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-[1.15rem] font-extrabold text-ink">{c.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{c.text}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal className="mt-8 flex flex-col items-start gap-4 rounded-3xl border border-brand/15 bg-brand-soft p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-start gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-brand">
                <CreditCard className="h-5 w-5" />
              </span>
              <div>
                <p className="font-display text-[15px] font-extrabold text-ink">Ask us before you worry.</p>
                <p className="mt-1 max-w-xl text-[14px] leading-relaxed text-muted">
                  If you are unsure what your insurance covers or what a treatment will cost, ask at the front desk or call us. We will explain it plainly.
                </p>
              </div>
            </div>
            <a href={site.phoneHref} className="btn-primary shrink-0 !px-5 !py-3 text-[13.5px]">
              <Phone className="h-4 w-4" />
              {site.phone}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Support services */}
      <section className="section-pad border-y border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Support for families"
            title="You are not doing this alone."
            description="From blood product support to follow-up planning, care extends beyond the consultation room."
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {supportServices.map((s) => (
              <RevealItem key={s.title} className="h-full">
                <div className="group h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand hover:shadow-[0_26px_45px_-32px_rgba(194,45,45,0.45)]">
                  <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <Icon name={s.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-[1.05rem] font-extrabold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
          <Reveal className="mt-8 text-center">
            <Link href="/location" className="link-arrow">
              Visit Lotus Hospital — location & hours
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div>
              <SectionHeading eyebrow="FAQs" title="Questions about your visit." description="Still unsure about something? Call or WhatsApp the clinic — the team will help." />
              <Reveal className="mt-6 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn-secondary">
                  <Phone className="h-4 w-4" />
                  Call the clinic
                </a>
                <Link href="/appointment" className="btn-primary">
                  <CalendarCheck className="h-4 w-4" />
                  Book an Appointment
                </Link>
              </Reveal>
            </div>
            <Reveal delay={0.08}>
              <Accordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
