import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarCheck, FileText, MessageCircle, Stethoscope } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { SpecialityCard } from "@/components/SpecialityCard";
import { specialities } from "@/lib/specialisations";

export const metadata: Metadata = {
  title: "Specialisations",
  description:
    "Six areas of specialist care at Dr. Pritesh Junagade's clinic in Nashik — clinical haematology, haemato-oncology, bone marrow transplantation, medical oncology, inherited blood disorders and thrombosis care.",
  alternates: { canonical: "/specialisations" },
};

const helpSteps = [
  { icon: FileText, title: "Start with your reports", text: "Bring your blood counts, biopsy or marrow reports and a list of current medicines. Trends matter as much as today's number." },
  { icon: Stethoscope, title: "Meet the right specialist", text: "We help you find the right speciality — haematology, haemato-oncology or transplant — based on your diagnosis and question." },
  { icon: CalendarCheck, title: "Leave with a clear plan", text: "You get a plain-language explanation of the diagnosis, the options, the costs and the next step." },
];

export default function SpecialisationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Specialisations"
        title="Specialist care for every part of the blood system."
        description="Six closely connected areas of practice — from diagnosing a puzzling blood count to bone marrow transplantation and long-term inherited disorder care."
        crumbs={[{ label: "Specialisations" }]}
      >
        <Link href="/appointment" className="btn-primary">
          <CalendarCheck className="h-4 w-4" />
          Book an Appointment
        </Link>
        <Link href="/specialisations/bone-marrow-transplantation" className="btn-secondary">
          Bone Marrow Transplant
          <ArrowRight className="h-4 w-4" />
        </Link>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <RevealGroup className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {specialities.map((item, i) => (
              <RevealItem key={item.slug} className="h-full">
                <SpecialityCard item={item} index={i} />
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="section-pad border-t border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Help choosing a speciality"
            title="Not sure where to start?"
            description="You do not need to know which speciality fits your concern. Most patients begin with a haematology consultation, and we guide you from there."
          />

          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {helpSteps.map((step, i) => {
              const StepIcon = step.icon;
              return (
                <RevealItem key={step.title} className="h-full">
                  <div className="relative h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_26px_45px_-32px_rgba(194,45,45,0.4)] sm:p-7">
                    <span className="absolute right-6 top-6 font-display text-4xl font-extrabold text-ink/[0.06]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                      <StepIcon className="h-7 w-7" />
                    </span>
                    <h3 className="mt-6 font-display text-[1.15rem] font-extrabold text-ink">{step.title}</h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{step.text}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/appointment" className="btn-primary">
              <MessageCircle className="h-4 w-4" />
              Ask the clinic
            </Link>
            <Link href="/conditions" className="link-arrow">
              Browse conditions we treat
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
