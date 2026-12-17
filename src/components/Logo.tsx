import Image from "next/image";

type LogoProps = {
  variant?: "color" | "white";
  className?: string;
  priority?: boolean;
};

export function Logo({ variant = "color", className = "h-11 w-auto", priority }: LogoProps) {
  return (
    <Image
      src={variant === "white" ? "/images/logo-white.png" : "/images/logo-transparent.png"}
      alt="Dr. Pritesh Junagade — Haematologist, Haemato-Oncologist, Bone Marrow Transplant Specialist"
      width={680}
      height={230}
      priority={priority}
      className={className}
    />
  );
}

export function LogoIcon({ variant = "color", className = "h-8 w-auto" }: { variant?: "color" | "white"; className?: string }) {
  return (
    <Image
      src={variant === "white" ? "/images/logo-icon-white.png" : "/images/logo-icon-red.png"}
      alt=""
      width={178}
      height={224}
      className={className}
      aria-hidden="true"
    />
  );
}
