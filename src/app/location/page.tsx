import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Train, Car, Accessibility } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { LocationMap } from "@/components/LocationMap";
import { PageHero } from "@/components/PageHero";
import { Reveal, RevealGroup, RevealItem } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Location & Contact",
  description:
    "Find Dr. Pritesh Junagade's clinic at Lotus Hospital, Nashik — address, consultation hours, phone, email, directions and parking guidance.",
  alternates: { canonical: "/location" },
};

const travelTips = [
  { icon: Car, title: "By car", text: "On-site parking is available at Lotus Hospital. Allow extra time during peak morning hours." },
  { icon: Train, title: "By public transport", text: "The hospital is easily reached by auto-rickshaw or cab from central Nashik and the main bus stands." },
  { icon: Accessibility, title: "Accessibility", text: "Step-free access and lift access to the consultation floor are available. Call ahead for assistance." },
];

export default function LocationPage() {
  return (
    <>
      <PageHero
        eyebrow="Visit the clinic"
        title="Find us at Lotus Hospital, Nashik."
        description="Consultations are held at Lotus Hospital. Call or WhatsApp ahead to confirm availability, and bring your previous reports to make the most of your visit."
        crumbs={[{ label: "Location" }]}
      >
        <a href={site.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <MapPin className="h-4 w-4" />
          Get directions
        </a>
        <a href={site.phoneHref} className="btn-secondary">
          <Phone className="h-4 w-4" />
          Call the clinic
        </a>
      </PageHero>

      <section className="section-pad bg-white">
        <div className="container-x">
          <div className="grid items-stretch gap-10 lg:grid-cols-[.92fr_1.08fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="Contact details"
                title="Everything you need for your visit."
                description="If you are travelling from outside Nashik, call ahead so the team can help plan your consultation, tests and follow-up."
              />

              <Reveal delay={0.08}>
                <div className="mt-8 grid gap-4">
                  <div className="card-soft flex items-start gap-4 p-5 sm:p-6">
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                      <MapPin className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-brand">
                        Address
                      </p>
                      <p className="mt-1.5 font-display text-[16px] font-extrabold text-ink">{site.address.hospital}</p>
                      <p className="mt-1 text-[14.5px] leading-relaxed text-muted">
                        {site.address.line1}
                        <br />
                        {site.address.line2}
                      </p>
                      <a
                        href={site.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-arrow mt-3 !text-[13px]"
                      >
                        Open in Google Maps
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="card-soft p-5 sm:p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Phone className="h-5 w-5" />
                      </span>
                      <p className="mt-4 font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-muted">
                        Phone & WhatsApp
                      </p>
                      <a href={site.phoneHref} className="mt-1.5 block font-display text-[16px] font-extrabold text-ink hover:text-brand">
                        {site.phone}
                      </a>
                      <a
                        href={site.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Message on WhatsApp
                      </a>
                      <p className="mt-3 font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-muted">
                        Email
                      </p>
                      <a href={site.emailHref} className="mt-1 block break-all text-[14px] font-medium text-ink hover:text-brand">
                        {site.email}
                      </a>
                    </div>

                    <div className="card-soft p-5 sm:p-6">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
                        <Clock className="h-5 w-5" />
                      </span>
                      <p className="mt-4 font-display text-[12px] font-extrabold uppercase tracking-[0.14em] text-muted">
                        Consultation hours
                      </p>
                      <ul className="mt-2.5 space-y-2 text-[14px]">
                        {site.hours.map((h) => (
                          <li key={h.day} className="flex justify-between gap-3 border-b border-line pb-2 last:border-0 last:pb-0">
                            <span className="text-muted">{h.day}</span>
                            <span className="font-semibold text-ink">{h.time}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-[12px] leading-relaxed text-muted">
                        Appointments are by prior booking. Hours may change on public holidays.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-2xl border border-brand/15 bg-brand-soft px-5 py-4 text-[13.5px] leading-relaxed text-ink/80">
                    <ShieldCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-brand" />
                    <p>
                      For a medical emergency, go straight to the nearest hospital emergency department. Do not wait for a clinic appointment.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link href="/appointment" className="btn-primary">
                      <CalendarCheck className="h-4 w-4" />
                      Book an Appointment
                    </Link>
                    <a href={site.emailHref} className="btn-secondary">
                      <Mail className="h-4 w-4" />
                      Email the clinic
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12} className="min-h-[440px]">
              <LocationMap className="h-full min-h-[440px]" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section-pad border-t border-line bg-cloud">
        <div className="container-x">
          <SectionHeading
            align="center"
            eyebrow="Getting here"
            title="Planning your journey."
            description="A few practical notes to make reaching the clinic easy."
          />
          <RevealGroup className="mt-12 grid gap-5 md:grid-cols-3">
            {travelTips.map((t) => {
              const TipIcon = t.icon;
              return (
                <RevealItem key={t.title} className="h-full">
                  <div className="h-full rounded-3xl border border-line bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand/25 hover:shadow-[0_26px_45px_-32px_rgba(194,45,45,0.4)] sm:p-7">
                    <span className="mx-auto inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-soft p-3 text-brand">
                      <TipIcon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-[1.1rem] font-extrabold text-ink">{t.title}</h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{t.text}</p>
                  </div>
                </RevealItem>
              );
            })}
          </RevealGroup>
          <Reveal className="mt-9 text-center">
            <Link href="/patient-care" className="link-arrow">
              What to bring to your visit
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
