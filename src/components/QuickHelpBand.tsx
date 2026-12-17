import Link from "next/link";
import { ArrowRight, CalendarCheck, MessageCircle, Phone } from "lucide-react";
import { WaveLines } from "./Wave";
import { site } from "@/lib/site";

type Props = {
  eyebrow?: string;
  title: string;
  description: string;
  showBook?: boolean;
};

export function QuickHelpBand({
  eyebrow = "Need help now?",
  title,
  description,
  showBook = true,
}: Props) {
  return (
    <section className="section-pad bg-white">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2.25rem] bg-brand px-6 py-10 text-white sm:rounded-[2.75rem] sm:px-10 lg:px-14 lg:py-14">
          <WaveLines className="pointer-events-none absolute inset-x-0 bottom-0 h-48 w-full" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow eyebrow-light">{eyebrow}</span>
              <h2 className="mt-4 font-display text-[clamp(1.8rem,3.4vw,2.6rem)] font-extrabold leading-[1.12] text-white">
                {title}
              </h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/80">{description}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href={site.phoneHref} className="btn-white">
                <Phone className="h-4 w-4" />
                Call the clinic
              </a>
              <a href={site.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-white">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
              {showBook && (
                <Link href="/appointment" className="btn-white">
                  <CalendarCheck className="h-4 w-4" />
                  Book online
                  <ArrowRight className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
