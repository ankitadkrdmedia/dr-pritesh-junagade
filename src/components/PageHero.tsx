"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";
import { Reveal } from "./Reveal";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  crumbs: Crumb[];
  children?: ReactNode;
  aside?: ReactNode;
};

export function PageHero({ eyebrow, title, description, crumbs, children, aside }: PageHeroProps) {
  return (
    <section className="hero-rays relative overflow-hidden border-b border-line/70 bg-cloud">
      <div aria-hidden="true" className="bg-dot-grid pointer-events-none absolute -right-10 top-0 h-64 w-72 opacity-70 [mask-image:linear-gradient(to_bottom_left,#000,transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-brand/[0.06] blur-2xl" />

      <div className="container-x relative pb-14 pt-8 sm:pb-16 lg:pb-20 lg:pt-10">
        <Breadcrumbs items={crumbs} />

        <div className={`mt-8 grid items-center gap-10 ${aside ? "lg:grid-cols-[1.2fr_.8fr]" : ""}`}>
          <div className="max-w-3xl">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {eyebrow}
            </motion.span>
            <motion.h1
              className="mt-4 font-display text-[clamp(2.15rem,5vw,3.5rem)] font-extrabold leading-[1.08] text-ink"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              {title}
            </motion.h1>
            <motion.div
              className="mt-5 max-w-2xl text-[17px] leading-relaxed text-muted"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            >
              {description}
            </motion.div>
            {children && (
              <motion.div
                className="mt-8 flex flex-wrap items-center gap-3"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {children}
              </motion.div>
            )}
          </div>

          {aside && (
            <Reveal delay={0.15} y={20}>
              {aside}
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
