import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { InstagramIcon, LinkedinIcon, YoutubeIcon } from "./SocialIcons";
import { Logo } from "./Logo";
import { WaveTop } from "./Wave";
import { footerLinks, medicalDisclaimer, site } from "@/lib/site";

const socialIcons = { linkedin: LinkedinIcon, instagram: InstagramIcon, youtube: YoutubeIcon } as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-0">
      <div className="bg-white">
        <WaveTop fill="#C22D2D" />
      </div>

      <div className="relative overflow-hidden bg-brand text-white">
        {/* Decorative rings */}
        <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-24 h-[420px] w-[420px] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-8 h-[260px] w-[260px] rounded-full border border-white/10" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-10 h-[300px] w-[300px] rounded-full bg-white/[0.04]" />

        <div className="container-x relative pb-28 pt-12 md:pb-10 md:pt-14">
          <div className="grid gap-12 lg:grid-cols-[1.35fr_.75fr_.75fr_1.05fr]">
            {/* Brand */}
            <div>
              <Link href="/" aria-label="Dr. Pritesh Junagade — Home" className="inline-block">
                <Logo variant="white" className="h-12 w-auto" />
              </Link>
              <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/80">
                {site.brandLine}
              </p>
              <p className="mt-4 font-display text-sm font-bold tracking-wide text-white">
                Expertise with Compassion.
              </p>
              <div className="mt-6 flex items-center gap-2.5">
                {site.socials.map((s) => {
                  const SocialIcon = socialIcons[s.icon as keyof typeof socialIcons];
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition hover:-translate-y-0.5 hover:bg-white hover:text-brand"
                    >
                      <SocialIcon className="h-[17px] w-[17px]" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.16em] text-white/70">
                Explore
              </h3>
              <ul className="mt-5 space-y-3 text-[15px]">
                {footerLinks.explore.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Patients */}
            <div>
              <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.16em] text-white/70">
                For patients
              </h3>
              <ul className="mt-5 space-y-3 text-[15px]">
                {footerLinks.patients.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-white/85 transition hover:text-white hover:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-display text-[13px] font-extrabold uppercase tracking-[0.16em] text-white/70">
                Visit & contact
              </h3>
              <ul className="mt-5 space-y-4 text-[15px]">
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-white" />
                  <span className="text-white/85">
                    {site.address.hospital}
                    <br />
                    {site.address.line1}
                    <br />
                    {site.address.line2}
                  </span>
                </li>
                <li>
                  <a href={site.phoneHref} className="flex items-center gap-3 text-white/85 transition hover:text-white">
                    <Phone className="h-[18px] w-[18px] shrink-0" />
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a href={site.emailHref} className="flex items-center gap-3 break-all text-white/85 transition hover:text-white">
                    <Mail className="h-[18px] w-[18px] shrink-0" />
                    {site.email}
                  </a>
                </li>
              </ul>
              <Link
                href="/appointment"
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 font-display text-[13.5px] font-bold text-brand transition hover:-translate-y-0.5 hover:bg-white/90"
              >
                Book an Appointment
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="mt-12 border-t border-white/20 pt-6">
            <p className="max-w-4xl text-[13px] leading-relaxed text-white/70">
              <span className="font-semibold text-white/90">Medical disclaimer:</span> {medicalDisclaimer}
            </p>
            <div className="mt-5 flex flex-col gap-4 text-[13px] text-white/75 md:flex-row md:items-center md:justify-between">
              <p>© {year} Dr. Pritesh Junagade. All rights reserved.</p>
              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
                {footerLinks.legal.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="transition hover:text-white hover:underline underline-offset-4">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
