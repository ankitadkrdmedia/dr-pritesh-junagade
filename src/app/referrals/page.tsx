import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardList, FileText, MessageCircle, Phone, Send, Stethoscope, Users } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { PageHero } from "@/components/PageHero";
import { QuickHelpBand } from "@/components/QuickHelpBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ReferralForm } from "@/components/forms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "For Referring Doctors",
  description:
    "Refer a patient to Dr. Pritesh Junagade, haematologist and bone marrow transplant specialist in Nashik. Urgent referrals, second opinions and transplant assessments welcome.",
  alternates: { canonical: "/referrals" },
};

const referReasons = [
  "Suspected or confirmed blood cancer — leukaemia, lymphoma or myeloma",
  "Unexplained anaemia, low platelets or abnormal blood counts",
  "Bone marrow transplant assessment or second opinion",
  "Inherited blood disorders such as thalassaemia and sickle cell disease",
  "Clotting or bleeding problems, including suspected thrombosis",
  "A second opinion on a diagnosis or treatment plan",
];

const referralSteps = [
  { icon: Send, title: "Send the referral", text: "Use the form, call the clinic or WhatsApp the patient's summary and reports." },
  { icon: ClipboardList, title: "We triage", text: "The team reviews urgency and contacts the patient directly to arrange an appointment." },
  { icon: Stethoscope, title: "Assessment & plan", text: "Dr. Junagade assesses the patient, arranges any tests needed and shares a clear plan." },
  { icon: Users, title: "You stay informed", text: "With the patient's consent, we send you a summary and keep you involved in ongoing care." },
];

export default function ReferralsPage() {
  return (
    <>
      <PageHero
        eyebrow="For referring doctors"
        title="Partnering with you in your patient's care."
        description="Dr. Pritesh Junagade welcomes referrals from physicians, surgeons, paediatricians and primary care doctors across Nashik and beyond — for diagnosis, second opinions and bone marrow transplant assessment."
        crumbs={[{ label: "For Referring Doctors" }]}
      >
        <a href="#referral-form" className="btn-primary">
          <Send className="h-4 w-4" />
          Refer a patient
        </a>
        <a href={site.phoneHref} className="btn-secondary">
          <Phone className="h-4 w-4" />
          Call the clinic
        </a>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <SectionHeading
                eyebrow="When to refer"
                title="Common reasons for referral."
                description="If you are unsure whether a referral is appropriate, call or WhatsApp the clinic — we are happy to discuss."
              />
              <RevealGroup className="mt-7 space-y-3">
                {referReasons.map((r) => (
                  <RevealItem key={r}>
                    <div className="flex items-start gap-3 rounded-2xl border border-line bg-cloud p-4 text-[14.5px] leading-relaxed text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {r}
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <Reveal className="mt-8">
                <div className="rounded-3xl border border-brand/15 bg-brand-soft p-6">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand">
                      <FileText className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-[15px] font-extrabold text-ink">What to send with a referral</p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-muted">
                        A short clinical summary, recent blood counts and blood film, imaging or biopsy reports, and current medicines. For urgent cases, call the clinic directly and send the reports by WhatsApp.
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div id="referral-form" className="scroll-mt-28">
              <Reveal delay={0.08}>
                <div className="card-soft p-6 sm:p-8">
                  <span className="eyebrow">Referral form</span>
                  <h2 className="mt-3 font-display text-[1.6rem] font-extrabold leading-tight text-ink">
                    Refer a patient
                  </h2>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                    Fields marked required help us triage the referral correctly. Clinical details are shared only with the care team.
                  </p>
                  <div className="mt-7">
                    <ReferralForm />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="How it works"
            title="A simple, closed-loop referral pathway."
            description="We aim to keep referring doctors informed at every step, with the patient's consent."
          />
          <RevealGroup className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {referralSteps.map((s, i) => {
              const StepIcon = s.icon;
              return (
                <RevealItem key={s.title} className="h-full">
                  <div className="relative h-full rounded-3xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_26px_45px_-32px_rgba(194,45,45,0.4)] sm:p-7">
                    <span className="absolute right-5 top-5 font-display text-4xl font-extrabold leading-none text-ink/[0.06]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand">
                      <StepIcon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-[1.05rem] font-extrabold text-ink">{s.title}</h3>
                    <p className="mt-2 text-[14px] leading-relaxed text-muted">{s.text}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>

          <Reveal className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href={site.phoneHref} className="btn-primary">
              <Phone className="h-4 w-4" />
              Urgent referral? Call {site.phone}
            </a>
            <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <MessageCircle className="h-4 w-4" />
              WhatsApp reports
            </a>
          </Reveal>
        </div>
      </section>

      <QuickHelpBand
        eyebrow="For doctors"
        title="Need a quick discussion about a patient?"
        description="Call or WhatsApp the clinic during consultation hours. For transplant queries, the team can arrange a call with Dr. Junagade."
        showBook={false}
      />

      <AppointmentCTA />
    </>
  );
}
