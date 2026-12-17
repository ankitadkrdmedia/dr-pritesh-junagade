import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { ConditionExplorer } from "@/components/ConditionExplorer";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { conditions } from "@/lib/conditions";

export const metadata: Metadata = {
  title: "Conditions We Treat",
  description:
    "Search and browse plain-language guides to blood cancers, blood count problems, clotting and bleeding disorders, inherited blood disorders and blood conditions in children and pregnancy.",
  alternates: { canonical: "/conditions" },
};

export default function ConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Conditions we treat"
        title="Find clear answers about your blood condition."
        description="Search by condition or symptom, or browse by group. Each guide explains what the condition is, the tests used, treatment options and when to seek urgent help."
        crumbs={[{ label: "Conditions" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start">
            <ConditionExplorer items={conditions} />

            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-brand/15 bg-brand-soft p-6 lg:sticky lg:top-28">
                <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute -right-2 -top-2 h-28 w-28 opacity-50" />
                <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand shadow-sm">
                  <FlaskConical className="h-6 w-6" />
                </span>
                <h2 className="relative mt-4 font-display text-xl font-extrabold text-ink">
                  Have reports you don&apos;t understand?
                </h2>
                <p className="relative mt-2 text-[14.5px] leading-relaxed text-muted">
                  Send a photo of your blood counts or a short note about your symptoms. We will
                  help you understand what they might mean and which speciality to see.
                </p>
                <Link href="/appointment" className="btn-primary relative mt-5 w-full !px-5 !py-3 text-[13.5px]">
                  Send your reports
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="relative mt-4 text-[12px] leading-relaxed text-muted">
                  These guides are educational and do not replace medical advice. In an emergency, go to the nearest hospital.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
