import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { AppointmentCTA } from "@/components/AppointmentCTA";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ShareExperienceForm } from "@/components/forms";
import { TestimonialExplorer } from "@/components/TestimonialExplorer";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Patient Testimonials",
  description:
    "Read what patients and families say about care under Dr. Pritesh Junagade, Nashik. Every story is shared with documented written consent and initials are used to protect privacy.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Patient stories"
        title="Stories of care, in their own words."
        description="Every experience shared here is published with documented written consent. We use initials and general condition categories to protect patient privacy."
        crumbs={[{ label: "Testimonials" }]}
      />

      <section className="section-pad bg-white">
        <div className="container-x">
          <Reveal className="mb-10 flex items-start gap-3.5 rounded-2xl border border-brand/15 bg-brand-soft px-5 py-4 text-[14px] leading-relaxed text-ink/80">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            <p>
              <span className="font-semibold text-ink">Consent statement:</span> no testimonial is
              published without written consent. Quotes are edited only for length and privacy,
              never for meaning, and can be withdrawn at any time. Individual outcomes vary —
              these stories are personal experiences, not guarantees of treatment results.
            </p>
          </Reveal>

          <TestimonialExplorer items={testimonials} />

          <Reveal className="mt-10 text-center text-[13px] text-muted">
            Preview content — sample stories to be replaced with consented patient feedback before launch.
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-y border-line bg-cloud">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
            <div>
              <SectionHeading
                eyebrow="Share your experience"
                title="Were you cared for by Dr. Junagade?"
                description="If you would like to share your experience, send it to us. The team will review it, contact you, and only publish it after you give written consent."
              />
              <Reveal delay={0.1}>
                <div className="mt-8 space-y-4 rounded-3xl border border-line bg-white p-6">
                  {[
                    "Send your experience using the form or by email.",
                    "The team contacts you to confirm details and obtain written consent.",
                    "You choose how you are identified — initials only, condition category, year.",
                    "You can ask for your story to be removed at any time.",
                  ].map((step, i) => (
                    <div key={step} className="flex items-start gap-3.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-soft font-display text-[12px] font-extrabold text-brand">
                        {i + 1}
                      </span>
                      <p className="text-[14.5px] leading-relaxed text-ink/80">{step}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.12}>
              <div className="card-soft p-6 sm:p-8">
                <h3 className="font-display text-xl font-extrabold text-ink">Share your experience</h3>
                <p className="mt-1.5 text-sm text-muted">
                  Your message is reviewed privately and is not published automatically.
                </p>
                <div className="mt-6">
                  <ShareExperienceForm />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
