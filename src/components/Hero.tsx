"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import {
  Activity, ArrowRight, CalendarCheck, CheckCircle2, Droplet, GraduationCap, HeartPulse,
} from "lucide-react";

const trustPoints = [
  "UK-trained haematology & transplant expertise",
  "Led Nashik's first bone marrow transplant (2010)",
  "Clear explanations, honest costs",
];

const marqueeItems = [
  "UK-trained haematologist",
  "Bone marrow transplantation",
  "Blood cancers & leukaemia",
  "Thalassaemia & sickle cell care",
  "Thrombosis & anticoagulation",
  "Second opinions welcome",
  "Lotus Hospital, Nashik",
  "Expertise with Compassion.",
];

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 46]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, -30]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.105, delayChildren: 0.08 } },
  };
  const item = {
    hidden: { opacity: 0, y: 26 },
    show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
  };

  return (
    <section ref={ref} className="hero-rays relative overflow-hidden bg-white">
      {/* Decorative background */}
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute -left-8 top-10 h-56 w-64 opacity-60 [mask-image:linear-gradient(to_bottom_right,#000,transparent_80%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[560px] w-[560px] rounded-full bg-brand/[0.05] blur-2xl" />

      <div className="container-x relative pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
        <div className="grid items-center gap-14 lg:grid-cols-[1.04fr_.96fr] lg:gap-6">
          {/* Copy */}
          <motion.div variants={container} initial={reduce ? false : "hidden"} animate="show" className="relative z-10">
            <motion.div variants={item}>
              <span className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-full border border-brand/15 bg-white/90 px-4 py-2 text-[11.5px] font-semibold tracking-wide text-ink/80 shadow-[0_8px_20px_-14px_rgba(16,24,40,0.4)] backdrop-blur sm:text-[12.5px]">
                <span className="relative inline-flex h-2 w-2">
                  <span className="pulse-dot absolute inset-0 rounded-full bg-brand" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
                </span>
                Haematologist • Haemato-Oncologist • BMT Specialist
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 font-display text-[clamp(2.85rem,6.8vw,4.9rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-ink"
            >
              Expertise with
              <br />
              <span className="relative inline-block text-brand">
                Compassion
                <svg
                  viewBox="0 0 420 20"
                  fill="none"
                  aria-hidden="true"
                  className="absolute -bottom-3 left-0 h-[14px] w-full overflow-visible sm:-bottom-4 sm:h-[18px]"
                >
                  <motion.path
                    d="M6 13 C 88 4, 188 3, 268 9 C 324 13, 370 12, 412 6"
                    stroke="#C22D2D"
                    strokeWidth="5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 1.1, delay: 0.75, ease }}
                  />
                </svg>
                <span className="text-brand">.</span>
              </span>
            </motion.h1>

            <motion.p variants={item} className="mt-7 max-w-xl text-[17px] leading-relaxed text-muted sm:text-[18px]">
              Specialised, ethical and affordable care for blood disorders, blood cancers and
              bone marrow conditions — brought to Nashik with UK training and a patient-first approach.
            </motion.p>

            <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/appointment" className="btn-primary !px-6 !py-4 text-[15px]">
                <CalendarCheck className="h-[18px] w-[18px]" />
                Book an Appointment
              </Link>
              <Link href="/about" className="btn-secondary !px-6 !py-4 text-[15px]">
                Know More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.ul variants={item} className="mt-10 grid gap-2.5 sm:grid-cols-1">
              {trustPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5 text-[14px] font-medium text-ink/80">
                  <CheckCircle2 className="h-[18px] w-[18px] shrink-0 text-brand" />
                  {point}
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Portrait composition */}
          <motion.div
            className="relative mx-auto h-[470px] w-full max-w-[500px] sm:h-[560px] lg:h-[600px]"
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease }}
          >
            {/* Red paper panel */}
            <motion.div
              style={reduce ? undefined : { y: panelY }}
              className="absolute bottom-8 right-0 h-[84%] w-[70%] rotate-[3.5deg] overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand via-[#b92a2a] to-brand-deep shadow-[0_36px_60px_-30px_rgba(194,45,45,0.65)]"
            >
              <div className="bg-dot-grid absolute inset-0 opacity-30" />
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-white/15" />
              <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full border border-white/15" />
              <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full opacity-25" aria-hidden="true">
                <path d="M0 120 C90 60 200 150 400 70 L400 200 L0 200 Z" fill="#fff" />
                <path d="M0 160 C120 110 240 180 400 130 L400 200 L0 200 Z" fill="#fff" opacity=".7" />
              </svg>
            </motion.div>

            {/* Portrait */}
            <motion.div
              style={reduce ? undefined : { y: imageY }}
              className="absolute bottom-0 right-[7%] h-[90%] w-[69%] overflow-hidden rounded-[2.1rem] border-[6px] border-white bg-white shadow-[0_40px_70px_-36px_rgba(31,31,31,0.55)]"
            >
              <Image
                src="/images/dr-pritesh-portrait.jpg"
                alt="Dr. Pritesh Junagade, haematologist and bone marrow transplant specialist"
                fill
                priority
                sizes="(min-width: 1024px) 360px, 70vw"
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/25 to-transparent" />
            </motion.div>

            {/* Floating card — UK-trained */}
            <motion.div
              initial={reduce ? false : { opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.55, ease }}
              className="absolute left-0 top-[7%] z-20 sm:top-[9%]"
            >
              <div className="animate-floaty flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-3.5 pr-5 shadow-[0_24px_45px_-24px_rgba(16,24,40,0.45)] backdrop-blur sm:p-4 sm:pr-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
                  <GraduationCap className="h-[22px] w-[22px]" />
                </span>
                <div>
                  <p className="font-display text-[14px] font-extrabold leading-tight text-ink">UK-trained</p>
                  <p className="mt-0.5 text-[12px] text-muted">MRCP (UK) · FRCPath</p>
                </div>
              </div>
            </motion.div>

            {/* Floating card — 2010 */}
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.7, ease }}
              className="absolute bottom-[7%] left-0 z-20 sm:bottom-[9%]"
            >
              <div className="animate-floaty-slow relative w-[218px] overflow-hidden rounded-2xl border border-white bg-white/95 p-4 shadow-[0_24px_45px_-24px_rgba(16,24,40,0.45)] backdrop-blur sm:w-[238px] sm:p-5">
                <span className="absolute right-0 top-0 h-16 w-16 rounded-bl-[2rem] bg-brand-soft" aria-hidden="true" />
                <Activity className="absolute right-4 top-4 h-5 w-5 text-brand" aria-hidden="true" />
                <p className="font-display text-[2rem] font-extrabold leading-none tracking-tight text-brand sm:text-[2.35rem]">
                  2010
                </p>
                <p className="mt-2 font-display text-[12.5px] font-bold leading-snug text-ink sm:text-[13px]">
                  Led the first bone marrow transplant in Nashik
                </p>
              </div>
            </motion.div>

            {/* Rotating badge */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.85, ease }}
              className="absolute right-[-4px] top-[41%] z-20 hidden h-[108px] w-[108px] items-center justify-center rounded-full border border-brand/10 bg-white shadow-[0_18px_35px_-18px_rgba(16,24,40,0.45)] sm:flex"
            >
              <svg viewBox="0 0 120 120" className="animate-spin-slow absolute inset-0 h-full w-full" aria-hidden="true">
                <defs>
                  <path id="badge-circle" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text className="fill-brand font-display" style={{ fontSize: "10.2px", fontWeight: 800, letterSpacing: "2.4px" }}>
                  <textPath href="#badge-circle" startOffset="0%">
                    EXPERTISE • COMPASSION • TRUST • CARE •
                  </textPath>
                </text>
              </svg>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-[0_10px_20px_-8px_rgba(194,45,45,0.8)]">
                <HeartPulse className="h-6 w-6" />
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Credential marquee */}
      <div className="relative border-y border-brand/10 bg-brand-soft/70 py-3.5">
        <div className="marquee-mask overflow-hidden">
          <div className="animate-marquee flex w-max items-center gap-8">
            {[0, 1].map((half) => (
              <ul key={half} className="flex shrink-0 items-center gap-8" aria-hidden={half === 1}>
                {marqueeItems.map((text) => (
                  <li key={text} className="flex items-center gap-8 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-ink/70">
                    <span className="whitespace-nowrap">{text}</span>
                    <Droplet className="h-3.5 w-3.5 shrink-0 fill-brand/20 text-brand" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
