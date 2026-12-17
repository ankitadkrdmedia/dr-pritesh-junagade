import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarCheck, Clock, MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { QuickHelpBand } from "@/components/QuickHelpBand";
import { Reveal } from "@/components/Reveal";
import { FullAppointmentForm } from "@/components/forms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description:
    "Request an appointment with Dr. Pritesh Junagade, haematologist and bone marrow transplant specialist at Lotus Hospital, Nashik. Call, WhatsApp or send the appointment form.",
  alternates: { canonical: "/appointment" },
};

const nextSteps = [
  { title: "We contact you", text: "The clinic team reads your request and calls or messages you to confirm a convenient date and time." },
  { title: "Prepare your reports", text: "Bring your previous blood counts, reports, prescriptions and insurance details. A family member is welcome." },
  { title: "Meet Dr. Junagade", text: "A detailed consultation with time to understand your concern and a clear plan for what comes next." },
];

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Appointment"
        title="Request an appointment."
        description="Share a few details and our team will contact you to confirm a convenient slot. You do not need to know which speciality you need — we will guide you. No payment is required to request an appointment."
        crumbs={[{ label: "Appointment" }]}
      >
        <a href={site.phoneHref} className="btn-primary">
          <Phone className="h-4 w-4" />
          Call the clinic
        </a>
        <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          <MessageCircle className="h-4 w-4" />
          WhatsApp us
        </a>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[1.08fr_.92fr] lg:gap-12">
            {/* Form */}
            <Reveal>
              <div className="card-soft p-6 sm:p-8">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-soft text-brand">
                    <CalendarCheck className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-display text-[1.5rem] font-extrabold text-ink">Appointment request</h2>
                    <p className="mt-1 text-[14px] text-muted">Fields marked required help us contact you correctly.</p>
                  </div>
                </div>
                <div className="mt-7">
                  <FullAppointmentForm />
                </div>
              </div>
            </Reveal>

            {/* Side info */}
            <div className="space-y-5">
              <Reveal delay={0.08}>
                <div className="rounded-3xl bg-brand p-6 text-white sm:p-7">
                  <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.16em] text-white/70">
                    Prefer to talk?
                  </p>
                  <h3 className="mt-2 font-display text-xl font-extrabold">Call or WhatsApp the clinic</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-white/80">
                    The team can help you choose the right appointment and answer basic questions about your visit.
                  </p>
                  <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    <a href={site.phoneHref} className="btn-white !px-4 !py-3 text-[13.5px]">
                      <Phone className="h-4 w-4" />
                      Call now
                    </a>
                    <a
                      href={site.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-full border border-white/45 px-4 py-3 font-display text-[13.5px] font-bold text-white transition hover:bg-white hover:text-brand"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                  </div>
                  <p className="mt-4 font-display text-[14px] font-bold">{site.phone}</p>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="card-soft p-6 sm:p-7">
                  <h3 className="font-display text-[1.15rem] font-extrabold text-ink">What happens next</h3>
                  <ol className="mt-5 space-y-4">
                    {nextSteps.map((s, i) => (
                      <li key={s.title} className="flex gap-4">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-[12px] font-extrabold text-brand">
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

              <Reveal delay={0.18}>
                <div className="card-soft p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-[1.15rem] font-extrabold text-ink">Location & hours</h3>
                    <Link href="/location" className="link-arrow !text-[13px]">
                      Details
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <ul className="mt-4 space-y-3.5 text-[14px]">
                    <li className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" />
                      <span className="text-muted">
                        <span className="font-semibold text-ink">{site.address.hospital}</span>
                        <br />
                        {site.address.line1}, {site.address.line2}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" />
                      <span className="w-full text-muted">
                        {site.hours.map((h) => (
                          <span key={h.day} className="flex justify-between gap-3 py-0.5">
                            <span>{h.day}</span>
                            <span className="font-semibold text-ink">{h.time}</span>
                          </span>
                        ))}
                      </span>
                    </li>
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="flex items-start gap-3 rounded-2xl border border-line bg-cloud px-5 py-4 text-[13px] leading-relaxed text-muted">
                  <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" />
                  For a medical emergency, do not use this form. Go to the nearest hospital emergency department.
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <QuickHelpBand
        title="Prefer to speak with someone directly?"
        description="The clinic team is available during consultation hours to help with appointments, directions and report queries."
        showBook={false}
      />
    </>
  );
}
