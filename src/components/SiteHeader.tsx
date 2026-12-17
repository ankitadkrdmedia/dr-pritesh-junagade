"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, CalendarCheck, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks, site } from "@/lib/site";

const BMT_HREF = "/specialisations/bone-marrow-transplantation";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (href === "/specialisations") return pathname.startsWith("/specialisations");
  if (href === "/conditions") return pathname.startsWith("/conditions");
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-ink text-white md:block">
        <div className="container-x flex h-9 items-center justify-between text-[12px] font-medium">
          <div className="flex items-center gap-6 text-white/75">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#ff9c9c]" />
              Lotus Hospital, Nashik
            </span>
            <span className="hidden items-center gap-1.5 lg:inline-flex">
              <CalendarCheck className="h-3.5 w-3.5 text-[#ff9c9c]" />
              Appointments Monday – Saturday
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href={site.phoneHref} className="inline-flex items-center gap-1.5 text-white/85 transition hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#ff9c9c]" />
              {site.phone}
            </a>
            <a
              href={site.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/85 transition hover:text-white"
            >
              WhatsApp
              <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-line/80 bg-white/90 shadow-[0_10px_40px_-24px_rgba(16,24,40,0.3)] backdrop-blur-xl"
            : "border-b border-transparent bg-white/80 backdrop-blur-md"
        }`}
      >
        <div className="container-x flex h-[70px] items-center justify-between gap-4 lg:h-[78px]">
          <Link href="/" aria-label="Dr. Pritesh Junagade — Home" className="shrink-0 transition-opacity hover:opacity-85">
            <Logo priority className="h-11 w-auto sm:h-12 lg:h-[52px]" />
          </Link>

          <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-semibold transition-colors ${
                    active ? "text-brand" : "text-ink/80 hover:text-brand"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-brand"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={site.phoneHref}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-line text-brand transition hover:border-brand hover:bg-brand-soft lg:inline-flex xl:hidden"
              aria-label={`Call ${site.phone}`}
            >
              <Phone className="h-[18px] w-[18px]" />
            </a>
            <div className="hidden sm:block">
              <Link href="/appointment" className="btn-primary !px-5 !py-3 text-[13.5px]">
                <CalendarCheck className="h-4 w-4" />
                Book an Appointment
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink transition hover:border-brand hover:text-brand xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile / tablet menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="absolute inset-0 bg-ink/45 backdrop-blur-sm" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute right-0 top-0 flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-line px-6 py-4">
                <Logo className="h-10 w-auto" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto px-6 py-6" aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {[{ label: "Home", href: "/" }, ...navLinks].map((link, i) => {
                    const active = isActive(pathname, link.href);
                    return (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 + i * 0.045, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <Link
                          href={link.href}
                          className={`flex items-center justify-between rounded-2xl px-4 py-3.5 font-display text-[17px] font-bold transition ${
                            active ? "bg-brand-soft text-brand" : "text-ink hover:bg-cloud"
                          }`}
                        >
                          {link.label}
                          <ArrowUpRight className={`h-4 w-4 ${active ? "text-brand" : "text-muted/60"}`} />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>

                <div className="mt-8 space-y-3 rounded-3xl bg-cloud p-5">
                  <Link href="/appointment" onClick={() => setOpen(false)} className="btn-primary w-full">
                    <CalendarCheck className="h-4 w-4" />
                    Book an Appointment
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <a href={site.phoneHref} className="btn-secondary !px-3 !py-3 text-[13px]">
                      <Phone className="h-4 w-4" />
                      Call
                    </a>
                    <a
                      href={site.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary !px-3 !py-3 text-[13px]"
                    >
                      WhatsApp
                    </a>
                  </div>
                  <p className="pt-1 text-center text-xs text-muted">
                    {site.address.hospital} · {site.address.city}
                  </p>
                </div>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
