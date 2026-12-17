import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <Reveal className={`${centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? "eyebrow-light" : ""} ${centered ? "justify-center" : ""}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`mt-4 font-display text-[clamp(1.85rem,3.6vw,2.7rem)] font-extrabold leading-[1.14] ${
          light ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[16.5px] leading-relaxed ${light ? "text-white/80" : "text-muted"}`}>
          {description}
        </p>
      )}
    </Reveal>
  );
}
