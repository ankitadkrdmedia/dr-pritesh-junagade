import { CalendarCheck, Clock, MessageCircle, Phone } from "lucide-react";
import { QuickForm } from "./forms";
import { WaveLines } from "./Wave";
import { site } from "@/lib/site";

type Props = {
  title?: string;
  description?: string;
  formTitle?: string;
};

export function AppointmentCTA({
  title = "Let's find the right next step for your care.",
  description = "Whether it is a first consultation, a second opinion or a transplant question, share a few details and the clinic team will get back to you to confirm an appointment.",
  formTitle = "Request an appointment",
}: Props) {
  return (
    <section className="section-pad relative bg-white" aria-labelledby="appointment-cta-title">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-brand text-white shadow-[0_40px_80px_-40px_rgba(194,45,45,0.65)] sm:rounded-[2.75rem]">
          {/* Decorative background */}
          <WaveLines className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full opacity-90" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-6 -top-10 h-52 w-52 rounded-full border border-white/10" />
          <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute left-0 top-0 h-40 w-56 opacity-20 [mask-image:linear-gradient(to_bottom_right,#000,transparent)]" />

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.02fr_.98fr] lg:items-center lg:gap-14 lg:p-14">
            <div>
              <span className="eyebrow eyebrow-light">Appointments</span>
              <h2
                id="appointment-cta-title"
                className="mt-4 max-w-lg font-display text-[clamp(1.9rem,3.6vw,2.8rem)] font-extrabold leading-[1.12] text-white"
              >
                {title}
              </h2>
              <p className="mt-4 max-w-md text-[16px] leading-relaxed text-white/80">{description}</p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.phoneHref} className="btn-white">
                  <Phone className="h-4 w-4" />
                  Call the clinic
                </a>
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp us
                </a>
              </div>

              <div className="mt-8 flex flex-col gap-2 text-[13.5px] text-white/80 sm:flex-row sm:items-center sm:gap-6">
                <span className="inline-flex items-center gap-2">
                  <Clock className="h-4 w-4 text-white" />
                  Mon – Sat consultation hours
                </span>
                <span className="inline-flex items-center gap-2">
                  <CalendarCheck className="h-4 w-4 text-white" />
                  {site.address.hospital}, {site.address.city}
                </span>
              </div>
            </div>

            <div className="rounded-[1.75rem] bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] sm:p-7">
              <h3 className="font-display text-[1.35rem] font-extrabold text-ink">{formTitle}</h3>
              <p className="mt-1.5 text-sm text-muted">
                Takes under a minute. We will confirm the slot by phone or WhatsApp.
              </p>
              <div className="mt-5">
                <QuickForm compact />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
